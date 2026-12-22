// GET /v1/gstin?q=<text>        -> search demo records
// GET /v1/gstin/<GSTIN>         -> full demo profile
// Header: x-api-key
const C = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const check = a => {
  let s = 0;
  [...a].forEach((c, i) => { const v = C.indexOf(c) * (i % 2 ? 2 : 1); s += Math.floor(v / 36) + v % 36; });
  return C[(36 - s % 36) % 36];
};
const states = { '07': 'Delhi', '19': 'West Bengal', '27': 'Maharashtra', '29': 'Karnataka', '32': 'Kerala', '33': 'Tamil Nadu', '34': 'Puducherry', '36': 'Telangana' };
const types = ['Proprietorship', 'Private Limited', 'Partnership', 'Proprietorship', 'LLP', 'Partnership', 'Private Limited', 'Proprietorship'];
const turnover = ['Up to 1.5 crore', '5 to 25 crore', '1.5 to 5 crore', '1.5 to 5 crore', 'Up to 1.5 crore', '1.5 to 5 crore', '5 to 25 crore', '25 to 100 crore'];
const status = ['Active', 'Active', 'Active', 'Cancelled', 'Active', 'Suspended', 'Active', 'Active'];
const records = ['27 Sample Traders','29 Demo Software Works','19 Example Foods','33 Mock Textiles','34 Test Stationers','32 Dummy Spice House','07 Specimen Hardware','36 Placeholder Pharma']
  .map((x, i) => {
    const a = x.slice(0, 2) + 'ZZZCZ000' + (i + 1) + 'Z1Z';
    return {
      gstin: a + check(a), name: x.slice(3), state: states[x.slice(0, 2)],
      constitution: types[i], status: status[i], registeredOn: `20${17 + (i % 6)}-0${1 + (i % 9)}-15`,
      annualTurnoverBand: turnover[i],
      returnsLast3Months: status[i] === 'Active' ? ['Filed', 'Filed', i % 3 === 0 ? 'Not filed' : 'Filed'] : ['Not filed', 'Not filed', 'Not filed']
    };
  });

const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'x-api-key,content-type', 'access-control-allow-methods': 'GET,OPTIONS' };
const json = (body, status = 200) => Response.json(body, { status, headers: cors });

export default async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
  const key = process.env.API_KEY;
  if (!key || req.headers.get('x-api-key') !== key) return json({ error: 'Invalid API key' }, 401);
  const url = new URL(req.url);
  const id = decodeURIComponent(url.pathname.split('/').filter(Boolean)[2] || '').toUpperCase();
  if (id) {
    const r = records.find(r => r.gstin === id);
    return r ? json({ demo: true, data: r }) : json({ error: 'GSTIN not found in demo data' }, 404);
  }
  const q = (url.searchParams.get('q') || '').toLowerCase();
  const data = records.filter(r => (r.gstin + r.name).toLowerCase().includes(q));
  return json({ demo: true, count: data.length, data });
};

export const config = { path: ['/v1/gstin', '/v1/gstin/*'] };
