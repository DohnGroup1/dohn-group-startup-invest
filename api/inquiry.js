// Vercel serverless function: receives the contact form and stores it in Supabase.
// The Supabase service-role key stays on the server (Vercel env vars) and never reaches the browser.
//
// Required environment variables (Vercel → Project → Settings → Environment Variables):
//   SUPABASE_URL               e.g. https://xxxx.supabase.co
//   SUPABASE_SERVICE_ROLE_KEY  service_role key (Supabase → Project Settings → API)
// Optional:
//   IP_HASH_SALT               any random string (used to hash IPs for rate limiting)

const crypto = require('crypto');
const { checkPdf } = require('./_pdf');

const ALLOWED_HOSTS = ['dohngroup.com', 'www.dohngroup.com'];
const TYPES = ['pitch', 'partnership', 'speaking', 'press', 'article', 'other'];
const STAGES = ['', 'Pre-seed', 'Seed', 'Series A', 'Later / other'];
const MAX_PER_HOUR = 3;

function clean(v, max) {
  if (typeof v !== 'string') return '';
  return v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);
}

function originAllowed(req) {
  const origin = req.headers.origin || req.headers.referer || '';
  let host;
  try { host = new URL(origin).hostname; } catch (e) { return false; }
  return ALLOWED_HOSTS.includes(host) || host.endsWith('.vercel.app') || host === 'localhost';
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }
  if (!originAllowed(req)) return res.status(403).json({ error: 'Forbidden.' });

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return res.status(500).json({ error: 'Form is not configured yet. Please email alex@dohngroup.com.' });

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = null; } }
  if (!body || typeof body !== 'object') return res.status(400).json({ error: 'Invalid request.' });

  // Bot checks: honeypot filled or submitted too fast → pretend success, store nothing
  if (clean(body.fax, 200) || Number(body.elapsed) < 3000) return res.status(200).json({ ok: true });

  const row = {
    name: clean(body.name, 120),
    email: clean(body.email, 200).toLowerCase(),
    company: clean(body.company, 160) || null,
    website: clean(body.website, 300) || null,
    type: clean(body.type, 20),
    stage: clean(body.stage, 30) || null,
    message: clean(body.message, 4000),
    consent: body.consent === true,
    user_agent: clean(req.headers['user-agent'] || '', 300) || null,
  };
  const deckPath = clean(body.deck_path, 120);
  if (deckPath && !/^\d{4}-\d{2}\/[0-9a-f-]{36}\.pdf$/.test(deckPath)) return res.status(400).json({ error: 'Invalid deck upload.' });

  if (!row.name || row.name.length < 2) return res.status(400).json({ error: 'Please enter your name.' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(row.email)) return res.status(400).json({ error: 'Please enter a valid email.' });
  if (!TYPES.includes(row.type)) return res.status(400).json({ error: 'Please choose a topic.' });
  if (!STAGES.includes(row.stage || '')) return res.status(400).json({ error: 'Invalid stage.' });
  if (row.message.length < 20) return res.status(400).json({ error: 'Please write a few more words (min. 20 characters).' });
  if (!row.consent) return res.status(400).json({ error: 'Please confirm the consent checkbox.' });
  if (row.website && !/^https?:\/\//i.test(row.website)) row.website = 'https://' + row.website;

  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  row.ip_hash = crypto.createHash('sha256').update((process.env.IP_HASH_SALT || 'dohn-group') + ip).digest('hex');

  const headers = { apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' };

  try {
    // Rate limit: max N inquiries per IP per hour
    const since = new Date(Date.now() - 3600 * 1000).toISOString();
    const q = `${url}/rest/v1/inquiries?select=id&ip_hash=eq.${row.ip_hash}&created_at=gte.${encodeURIComponent(since)}`;
    const check = await fetch(q, { headers });
    if (check.ok) {
      const recent = await check.json();
      if (Array.isArray(recent) && recent.length >= MAX_PER_HOUR) {
        return res.status(429).json({ error: 'Too many messages. Please try again later or email alex@dohngroup.com.' });
      }
    }

    // Uploaded deck: must belong to this visitor, be a real PDF and carry no active content.
    if (deckPath) {
      const own = await fetch(`${url}/rest/v1/deck_uploads?select=id&path=eq.${encodeURIComponent(deckPath)}&ip_hash=eq.${row.ip_hash}`, { headers });
      const ownRows = own.ok ? await own.json() : [];
      if (!Array.isArray(ownRows) || !ownRows.length) return res.status(400).json({ error: 'Deck upload not found. Please upload again.' });
      const obj = await fetch(`${url}/storage/v1/object/authenticated/decks/${deckPath}`, { headers: { apikey: key, Authorization: 'Bearer ' + key } });
      if (!obj.ok) return res.status(400).json({ error: 'Deck upload not found. Please upload again.' });
      const verdict = checkPdf(Buffer.from(await obj.arrayBuffer()));
      if (!verdict.ok) {
        await fetch(`${url}/storage/v1/object/decks/${deckPath}`, { method: 'DELETE', headers: { apikey: key, Authorization: 'Bearer ' + key } }).catch(() => {});
        console.warn('Deck rejected', deckPath, verdict.reason);
        return res.status(400).json({ code: verdict.reason === 'active_content' ? 'deck_active' : 'deck_invalid', error: verdict.reason === 'active_content'
          ? 'This PDF contains active content (e.g. scripts or embedded files) and was rejected. Please export a plain PDF or share a link.'
          : 'This file is not a valid PDF. Please upload a PDF or share a link.' });
      }
      row.deck_path = deckPath;
    }

    const ins = await fetch(`${url}/rest/v1/inquiries`, {
      method: 'POST',
      headers: { ...headers, Prefer: 'return=minimal' },
      body: JSON.stringify(row),
    });
    if (!ins.ok) {
      console.error('Supabase insert failed', ins.status, await ins.text());
      return res.status(502).json({ error: 'Could not send right now. Please email alex@dohngroup.com.' });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('Inquiry error', e);
    return res.status(500).json({ error: 'Could not send right now. Please email alex@dohngroup.com.' });
  }
};
