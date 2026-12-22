// GET /v1/gstin?q=<GSTIN or name>   Header: x-api-key
const C = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const check = a => {
  let s = 0;
  [...a].forEach((c, i) => { const v = C.indexOf(c) * (i % 2 ? 2 : 1); s += Math.floor(v / 36) + v % 36; });
  return C[(36 - s % 36) % 36];
};
const records = ['27 Sample Traders','29 Demo Software Works','19 Example Foods','33 Mock Textiles','34 Test Stationers','32 Dummy Spice House','07 Specimen Hardware','36 Placeholder Pharma']
  .map((x, i) => { const a = x.slice(0, 2) + 'ZZZCZ000' + (i + 1) + 'Z1Z'; return { gstin: a + check(a), name: x.slice(3) }; });

export default async (req) => {
  const key = process.env.API_KEY;
  if (!key || req.headers.get('x-api-key') !== key)
    return Response.json({ error: 'Invalid API key' }, { status: 401 });
  const q = (new URL(req.url).searchParams.get('q') || '').toLowerCase();
  return Response.json({ demo: true, data: records.filter(r => (r.gstin + r.name).toLowerCase().includes(q)) });
};

export const config = { path: '/v1/gstin' };
