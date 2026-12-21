/* Booking proxy: a Cloudflare Worker in front of the Redwand booking service.
   The booking service sends no CORS headers, so the site calls this Worker instead.
   It forwards ONLY these two routes to env.BOOKING_ORIGIN and adds CORS for the
   origins listed in env.ALLOW (comma-separated, e.g. "https://framerymedia.github.io"):
     GET  /api/public/slots
     POST /api/public/book
   Everything else gets 404. The visitor's IP is passed on in cf-connecting-ip
   (and x-forwarded-for / x-real-ip) so the booking service can rate-limit. */
const ROUTES = { '/api/public/slots': 'GET', '/api/public/book': 'POST' };

function allowed(env, origin) {
  if (!origin) return false;
  return String(env.ALLOW || '').split(',').map(s => s.trim().replace(/\/+$/, '')).filter(Boolean).includes(origin);
}
function cors(env, origin) {
  const h = { 'Vary': 'Origin' };
  if (allowed(env, origin)) {
    h['Access-Control-Allow-Origin'] = origin;
    h['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS';
    h['Access-Control-Allow-Headers'] = 'Content-Type, Accept';
    h['Access-Control-Max-Age'] = '86400';
  }
  return h;
}
function json(status, body, extra) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...extra } });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || '';
    const ch = cors(env, origin);
    const method = ROUTES[url.pathname];

    if (!method) return json(404, { message: 'Not found' }, ch);
    if (request.method === 'OPTIONS') return new Response(null, { status: allowed(env, origin) ? 204 : 403, headers: ch });
    if (request.method !== method) return json(405, { message: 'Method not allowed' }, { ...ch, Allow: method + ', OPTIONS' });
    // browsers on other sites may not use this proxy
    if (origin && !allowed(env, origin)) return json(403, { message: 'Origin not allowed' }, ch);
    if (!env.BOOKING_ORIGIN) return json(500, { message: 'BOOKING_ORIGIN is not set' }, ch);

    const target = new URL(url.pathname + url.search, env.BOOKING_ORIGIN);
    const ip = request.headers.get('cf-connecting-ip') || '';
    const headers = new Headers({ Accept: 'application/json' });
    if (ip) { headers.set('cf-connecting-ip', ip); headers.set('x-forwarded-for', ip); headers.set('x-real-ip', ip); }
    const ua = request.headers.get('User-Agent'); if (ua) headers.set('User-Agent', ua);
    const init = { method, headers, redirect: 'manual' };
    if (method === 'POST') {
      const body = await request.text();
      if (body.length > 20000) return json(413, { message: 'Request too large' }, ch);
      headers.set('Content-Type', 'application/json');
      init.body = body;
    }

    let res;
    try { res = await fetch(target.toString(), init); }
    catch (e) { return json(502, { message: 'Booking service unreachable' }, ch); }

    const out = new Headers(ch);
    out.set('Content-Type', res.headers.get('Content-Type') || 'application/json');
    out.set('Cache-Control', 'no-store');
    return new Response(res.body, { status: res.status, headers: out });
  }
};
