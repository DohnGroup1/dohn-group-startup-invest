// Vercel serverless function: hands out a one-time signed upload URL for a pitch deck (PDF only).
// The file goes straight from the browser into a PRIVATE Supabase Storage bucket ("decks"),
// never by email. The bucket itself only accepts application/pdf up to 20 MB.
// The PDF is verified later in /api/inquiry before the inquiry is stored.

const crypto = require('crypto');

const ALLOWED_HOSTS = ['dohngroup.com', 'www.dohngroup.com'];
const MAX_BYTES = 20 * 1024 * 1024;
const MAX_UPLOADS_PER_HOUR = 5;

function originAllowed(req) {
  const origin = req.headers.origin || req.headers.referer || '';
  let host;
  try { host = new URL(origin).hostname; } catch (e) { return false; }
  return ALLOWED_HOSTS.includes(host) || host.endsWith('.vercel.app') || host === 'localhost';
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'Method not allowed.' }); }
  if (!originAllowed(req)) return res.status(403).json({ error: 'Forbidden.' });

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return res.status(500).json({ error: 'Upload is not configured yet. Please share your deck as a link.' });

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = null; } }
  if (!body || typeof body !== 'object') return res.status(400).json({ error: 'Invalid request.' });

  const size = Number(body.size);
  const name = String(body.name || '').toLowerCase();
  const type = String(body.type || '').toLowerCase();
  if (!name.endsWith('.pdf') || (type && type !== 'application/pdf')) return res.status(400).json({ error: 'Only PDF files are accepted.' });
  if (!(size > 0) || size > MAX_BYTES) return res.status(400).json({ error: 'The PDF must be smaller than 20 MB.' });

  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  const ipHash = crypto.createHash('sha256').update((process.env.IP_HASH_SALT || 'dohn-group') + ip).digest('hex');
  const headers = { apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' };

  try {
    const since = new Date(Date.now() - 3600 * 1000).toISOString();
    const chk = await fetch(`${url}/rest/v1/deck_uploads?select=id&ip_hash=eq.${ipHash}&created_at=gte.${encodeURIComponent(since)}`, { headers });
    if (chk.ok) {
      const recent = await chk.json();
      if (Array.isArray(recent) && recent.length >= MAX_UPLOADS_PER_HOUR) {
        return res.status(429).json({ error: 'Too many uploads. Please try again later or share a link.' });
      }
    }

    const d = new Date();
    const path = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}/${crypto.randomUUID()}.pdf`;

    const sign = await fetch(`${url}/storage/v1/object/upload/sign/decks/${path}`, { method: 'POST', headers, body: '{}' });
    if (!sign.ok) {
      console.error('Sign upload failed', sign.status, await sign.text());
      return res.status(502).json({ error: 'Upload is not available right now. Please share a link instead.' });
    }
    const j = await sign.json();
    const rel = j.url || j.signedURL || '';
    if (!rel) return res.status(502).json({ error: 'Upload is not available right now. Please share a link instead.' });

    await fetch(`${url}/rest/v1/deck_uploads`, {
      method: 'POST',
      headers: { ...headers, Prefer: 'return=minimal' },
      body: JSON.stringify({ path, ip_hash: ipHash }),
    });

    return res.status(200).json({ path, uploadUrl: `${url}/storage/v1${rel.startsWith('/') ? '' : '/'}${rel}` });
  } catch (e) {
    console.error('Deck URL error', e);
    return res.status(500).json({ error: 'Upload is not available right now. Please share a link instead.' });
  }
};
