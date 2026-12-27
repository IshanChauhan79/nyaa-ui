const ALLOWED_ORIGIN = "https://ishanchauhan79.github.io";
const UPSTREAM_URL = "https://nyaa.si/?page=rss";
const FORWARDED_PARAMS = ["q", "c", "f"];
const ALLOWED_METHODS = "GET, HEAD, OPTIONS";
const CACHE_SECONDS = 300;
const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36";

const reply = (status, headers, body = null) =>
  new Response(body, {
    status,
    headers: { "Access-Control-Allow-Origin": ALLOWED_ORIGIN, Vary: "Origin", ...headers },
  });

const buildUpstreamUrl = (requestUrl) => {
  const { searchParams } = new URL(requestUrl);
  const url = new URL(UPSTREAM_URL);

  for (const name of FORWARDED_PARAMS) {
    const value = searchParams.get(name);
    if (value) url.searchParams.set(name, value);
  }
  if (searchParams.has("magnets")) url.searchParams.set("magnets", "");

  return url;
};

const proxyFeed = async ({ method, url }) => {
  try {
    const upstream = await fetch(buildUpstreamUrl(url), { method, headers: { "User-Agent": USER_AGENT } });
    const cacheHeaders = upstream.ok
      ? { "Cache-Control": `public, max-age=${CACHE_SECONDS}`, "Vercel-CDN-Cache-Control": `max-age=${CACHE_SECONDS}` }
      : { "Cache-Control": "no-store" };
    const headers = { "Content-Type": upstream.headers.get("Content-Type") ?? "application/xml", ...cacheHeaders };

    return reply(upstream.status, headers, upstream.body);
  } catch {
    return reply(502, { "Cache-Control": "no-store" });
  }
};

export default {
  async fetch(request) {
    const origin = request.headers.get("Origin");
    if (origin && origin !== ALLOWED_ORIGIN) return new Response(null, { status: 403 });
    if (request.method === "OPTIONS") return reply(204, { "Access-Control-Allow-Methods": ALLOWED_METHODS });
    if (request.method !== "GET" && request.method !== "HEAD") return reply(405, { Allow: ALLOWED_METHODS });

    return proxyFeed(request);
  },
};
