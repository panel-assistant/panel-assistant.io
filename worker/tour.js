// Serves the site's films, /tour.mp4 among them, with byte ranges. Static assets answer every Range request with the whole file,
// and Apple's media player then refuses to play it ("server incorrectly configured", -11850).
export async function handleTour(request, env) {
  const asset = await env.ASSETS.fetch(request);
  if (asset.status !== 200) return asset;
  const headers = new Headers(asset.headers);
  headers.set('accept-ranges', 'bytes');
  const range =
    request.method === 'GET' && /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range'));
  const ifRange = request.headers.get('if-range');
  if (!range || range[0] === 'bytes=-' || (ifRange && ifRange !== headers.get('etag'))) {
    return new Response(asset.body, { headers });
  }
  const film = await asset.arrayBuffer();
  const size = film.byteLength;
  // "bytes=-500" asks for the last 500 bytes; "bytes=500-" for everything from there on.
  const start = range[1] ? Number(range[1]) : Math.max(size - Number(range[2]), 0);
  const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
  if (start > end) {
    headers.set('content-range', `bytes */${size}`);
    headers.delete('content-length');
    return new Response(null, { status: 416, headers });
  }
  headers.set('content-range', `bytes ${start}-${end}/${size}`);
  headers.set('content-length', String(end - start + 1));
  return new Response(film.slice(start, end + 1), { status: 206, headers });
}
