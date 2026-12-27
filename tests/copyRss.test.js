import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { renderApp } from "./helpers/renderApp";

const copy = (user) => user.click(screen.getByRole("button", { name: "Copy RSS URL" }));

describe("copy RSS URL", () => {
  it("copies the proxy feed URL with magnet links for the default view", async () => {
    const { user } = renderApp();

    await copy(user);

    expect(await navigator.clipboard.readText()).toBe("https://nyaa-rss-proxy.vercel.app/api/rss?page=rss&magnets");
    expect(screen.getByText("RSS URL copied.")).toBeInTheDocument();
  });

  it("includes the saved filter, search and category, and flags minimum seeders", async () => {
    const filter = {
      id: "a",
      name: "Mine",
      text: "toonshub",
      exclude: "dub",
      resolutions: ["4k"],
      codecs: [],
      category: "1_0",
      quality: "2",
      minSeeders: 5,
    };
    localStorage.setItem("savedFilters", JSON.stringify([filter]));
    const { user, lastRequest } = renderApp({ path: "?search=frieren&cat=1_2" });

    await user.click(screen.getByRole("button", { name: "Mine" }));
    await copy(user);

    const url = new URL(await navigator.clipboard.readText());
    expect(url.origin + url.pathname).toBe("https://nyaa-rss-proxy.vercel.app/api/rss");
    expect(Object.fromEntries(url.searchParams)).toEqual({
      page: "rss",
      f: "2",
      c: "1_2",
      q: "toonshub frieren (2160p|4k) -dub",
      magnets: "",
    });
    expect(url.search).toBe(`${lastRequest().slice("/nyaa-rss".length)}&magnets`);
    expect(screen.getByText("RSS URL copied. Min seeders (5) is not included.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Copy RSS URL" })).toHaveAttribute(
      "title",
      "Copy RSS URL. Min seeders (5) is not included.",
    );
  });

  it("says so when the clipboard is unavailable", async () => {
    const { user } = renderApp();
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("denied"));

    await copy(user);

    expect(screen.getByText("Could not copy the RSS URL.")).toBeInTheDocument();
  });
});
