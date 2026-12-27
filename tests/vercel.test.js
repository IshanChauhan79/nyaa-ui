import { describe, expect, it, vi } from "vitest";
import handler from "../vercel-proxy/api/rss";

const ORIGIN = "https://ishanchauhan79.github.io";

const call = ({ query = "?page=rss", origin = ORIGIN, respond = () => new Response("<rss/>") } = {}) => {
  const fetchMock = vi.fn(async () => respond());
  vi.stubGlobal("fetch", fetchMock);
  const headers = origin ? { Origin: origin } : {};
  const response = handler.fetch(new Request(`https://proxy.example/api/rss${query}`, { headers }));

  return { response, fetchMock };
};

describe("Vercel RSS proxy", () => {
  it("fetches only the nyaa.si feed and caches success", async () => {
    const { response, fetchMock } = call({ query: "?page=view&q=a+b&c=1_2&f=2&u=someone" });
    const result = await response;

    expect(fetchMock.mock.lastCall[0].href).toBe("https://nyaa.si/?page=rss&q=a+b&c=1_2&f=2");
    expect(result.headers.get("Access-Control-Allow-Origin")).toBe(ORIGIN);
    expect(result.headers.get("Vercel-CDN-Cache-Control")).toBe("max-age=300");
  });

  it("serves torrent clients, which send no origin, with magnet links on request", async () => {
    const { response, fetchMock } = call({ query: "?page=rss&q=frieren&magnets", origin: null });
    const result = await response;

    expect(result.status).toBe(200);
    expect(result.headers.get("Vary")).toBe("Origin");
    expect(result.headers.get("Access-Control-Allow-Origin")).toBe(ORIGIN);
    expect(fetchMock.mock.lastCall[0].href).toBe("https://nyaa.si/?page=rss&q=frieren&magnets=");
  });

  it("passes upstream errors through with CORS headers and no caching", async () => {
    const result = await call({ respond: () => new Response("", { status: 429 }) }).response;

    expect(result.status).toBe(429);
    expect(result.headers.get("Access-Control-Allow-Origin")).toBe(ORIGIN);
    expect(result.headers.get("Cache-Control")).toBe("no-store");
    expect(result.headers.get("Vercel-CDN-Cache-Control")).toBeNull();
  });

  it("rejects other origins without contacting nyaa.si", async () => {
    const { response, fetchMock } = call({ origin: "https://evil.example" });

    expect((await response).status).toBe(403);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
