import { screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { renderApp } from "./helpers/renderApp";

vi.mock("../src/config/filters", () => import("./fixtures/filters"));

describe("filters", () => {
  it("combines a preset filter, search and category", async () => {
    const { user, lastRequest } = renderApp();

    await user.click(screen.getByRole("button", { name: "SubsPlease" }));
    await user.type(screen.getByRole("searchbox"), "one piece{Enter}");
    await user.click(await screen.findByRole("button", { name: "Anime - English-translated" }));

    await waitFor(() => expect(lastRequest()).toBe("/nyaa-rss?page=rss&c=1_2&q=SubsPlease+one+piece"));
    expect(window.location.search).toBe("?search=one+piece&cat=1_2");
  });

  it("clears URL filters from the logo", async () => {
    const { user } = renderApp({ path: "?search=naruto&cat=1_2" });

    await user.click(screen.getByRole("button", { name: "SubsPlease" }));
    await user.click(screen.getByRole("link", { name: "NyaaUi" }));

    expect(window.location.search).toBe("");
    expect(screen.getByRole("searchbox")).toHaveValue("");
    expect(screen.getByRole("button", { name: "SubsPlease" })).toHaveAttribute("aria-pressed", "false");
  });
});
