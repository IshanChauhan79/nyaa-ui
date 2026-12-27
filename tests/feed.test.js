import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderApp } from "./helpers/renderApp";

describe("feed", () => {
  it("shows torrents from the RSS feed", async () => {
    const { lastRequest } = renderApp();

    expect(await screen.findByText("[SubsPlease] Example - 01")).toBeInTheDocument();
    expect(screen.getByTitle("Published 27 Dec 2026, 12:49 UTC")).toBeInTheDocument();
    expect(screen.getByText("Trusted")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Download torrent file" })).toHaveAttribute(
      "href",
      "https://nyaa.si/download/1.torrent",
    );
    expect(screen.getByRole("link", { name: "Open magnet link" })).toHaveAttribute(
      "href",
      "magnet:?xt=urn:btih:abc123",
    );
    expect(lastRequest()).toBe("/nyaa-rss?page=rss");
  });

  it("expands torrent details", async () => {
    const { user } = renderApp();

    await user.click(await screen.findByRole("button", { name: "Toggle details" }));

    expect(screen.getByText("abc123")).toBeInTheDocument();
    expect(screen.getByText("27 Dec 2026, 12:49 UTC")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "View on Nyaa" })).toHaveAttribute(
      "href",
      "https://nyaa.si/view/1",
    );
  });

  it("retries and then offers a manual retry", async () => {
    const { fetchMock } = renderApp({ respond: () => new Response("", { status: 504 }) });

    expect(await screen.findByText("Something went wrong", {}, { timeout: 15000 })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Try again" })).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(3);
  }, 20000);

  it("shows an empty state", async () => {
    renderApp({ respond: () => new Response("<rss><channel></channel></rss>") });

    expect(await screen.findByText("No torrents found")).toBeInTheDocument();
  });
});
