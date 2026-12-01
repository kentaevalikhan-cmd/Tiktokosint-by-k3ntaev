export default {
  async fetch(req) {
    const url = new URL(req.url).searchParams.get('url');
    if (!url) return new Response('need ?url=', { status: 400 });
    const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36' } });
    return new Response(r.body, { status: r.status, headers: {
      'content-type': r.headers.get('content-type') || 'text/html',
      'access-control-allow-origin': '*'
    }});
  }
};
