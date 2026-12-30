import { createHash, timingSafeEqual } from 'node:crypto';

const URL = 'https://api.github.com/repos/no1can/sucessvoucher/contents/src/data/prices.json';
const hash = s => createHash('sha256').update(String(s)).digest();

export default async function handler(req, res) {
  const { ADMIN_PASSWORD, GITHUB_TOKEN } = process.env;
  if (req.method !== 'POST') return res.status(405).end();
  if (!ADMIN_PASSWORD || !GITHUB_TOKEN) return res.status(500).json({ error: 'Vercel settings missing' });
  const { password, prices } = req.body || {};
  if (!timingSafeEqual(hash(password), hash(ADMIN_PASSWORD))) {
    await new Promise(r => setTimeout(r, 1500));
    return res.status(401).json({ error: 'Wrong password' });
  }
  const ok = Object.values(prices || {}).every(p => Object.values(p).every(n => Number.isFinite(n) && n > 0));
  if (!prices || !ok) return res.status(400).json({ error: 'Every price must be above 0' });

  const headers = { Authorization: `Bearer ${GITHUB_TOKEN}`, Accept: 'application/vnd.github+json' };
  const current = await fetch(URL, { headers });
  if (!current.ok) return res.status(502).json({ error: `GitHub read failed (${current.status})` });
  const { sha } = await current.json();
  const who = { name: 'no1can', email: '182675838+no1can@users.noreply.github.com' };
  const saved = await fetch(URL, {
    method: 'PUT',
    headers,
    body: JSON.stringify({ message: 'Update prices', sha, author: who, committer: who,
      content: Buffer.from(JSON.stringify(prices, null, 2)).toString('base64') }),
  });
  if (!saved.ok) return res.status(502).json({ error: `GitHub save failed (${saved.status})` });
  res.json({ ok: true });
}
