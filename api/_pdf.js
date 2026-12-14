// PDF safety check for uploaded decks (no network, pure Node).
// Rejects anything that is not a real PDF, and PDFs that carry active content
// (JavaScript, launch actions, embedded files, rich media, XFA forms, form submits).
// Also looks inside compressed (Flate) streams and decodes #xx-escaped names,
// the two usual ways active content is hidden.

const zlib = require('zlib');

const MAX_BYTES = 20 * 1024 * 1024;
const MAX_INFLATE_PER_STREAM = 8 * 1024 * 1024;
const MAX_INFLATE_TOTAL = 80 * 1024 * 1024;
const RISKY = /\/(JavaScript|JS|Launch|EmbeddedFiles?|RichMedia|XFA|SubmitForm|ImportData)(?![A-Za-z0-9])/;

function normNames(s) {
  // /J#61vaScript -> /JavaScript
  return s.replace(/#([0-9A-Fa-f]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
}

function checkPdf(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 64) return { ok: false, reason: 'empty' };
  if (buf.length > MAX_BYTES) return { ok: false, reason: 'too_large' };
  const head = buf.subarray(0, 1024).toString('latin1');
  if (head.indexOf('%PDF-') !== 0) return { ok: false, reason: 'not_pdf' };
  const tail = buf.subarray(Math.max(0, buf.length - 4096)).toString('latin1');
  if (tail.indexOf('%%EOF') === -1) return { ok: false, reason: 'truncated' };

  const raw = buf.toString('latin1');
  if (RISKY.test(normNames(raw))) return { ok: false, reason: 'active_content' };

  // Scan compressed streams (object streams can hide dictionaries).
  const re = /stream\r?\n/g;
  let m, total = 0;
  while ((m = re.exec(raw))) {
    const start = m.index + m[0].length;
    const end = raw.indexOf('endstream', start);
    if (end === -1) break;
    const dict = raw.slice(Math.max(0, m.index - 400), m.index);
    re.lastIndex = end + 9;
    if (!/FlateDecode/.test(dict) || /\/Subtype\s*\/Image/.test(dict)) continue;
    let out;
    try {
      out = zlib.inflateSync(buf.subarray(start, end), { maxOutputLength: MAX_INFLATE_PER_STREAM });
    } catch (e) { continue; }
    total += out.length;
    if (RISKY.test(normNames(out.toString('latin1')))) return { ok: false, reason: 'active_content' };
    if (total > MAX_INFLATE_TOTAL) break;
  }
  return { ok: true };
}

module.exports = { checkPdf };
