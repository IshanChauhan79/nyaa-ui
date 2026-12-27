import { afterEach, describe, expect, it, vi } from "vitest";

const loadEndpoint = async ({ dev = false, hostname = "ishanchauhan79.github.io" } = {}) => {
  vi.resetModules();
  vi.stubEnv("DEV", dev);
  vi.stubGlobal("location", { hostname });

  const { RSS_ENDPOINT } = await import("../src/features/torrents/api/rssEndpoint");
  return RSS_ENDPOINT;
};

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("RSS endpoint", () => {
  it("uses the Vercel proxy in production", async () => {
    expect(await loadEndpoint()).toBe("https://nyaa-rss-proxy.vercel.app/api/rss?page=rss");
  });

  it.each([
    ["the dev server", { dev: true }],
    ["preview on localhost", { hostname: "localhost" }],
    ["preview on 127.0.0.1", { hostname: "127.0.0.1" }],
  ])("uses the local proxy on %s", async (_name, options) => {
    expect(await loadEndpoint(options)).toBe("/nyaa-rss?page=rss");
  });
});
