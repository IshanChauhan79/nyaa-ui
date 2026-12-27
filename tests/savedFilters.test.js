import { screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { renderApp } from "./helpers/renderApp";

vi.mock("../src/config/filters", () => import("./fixtures/filters"));

const createFilter = async (user, fill) => {
  await user.click(screen.getByRole("button", { name: "New filter" }));
  await fill();
  await user.click(screen.getByRole("button", { name: "Save filter" }));
};

const readStorage = () => JSON.parse(localStorage.getItem("savedFilters"));

describe("saved filters", () => {
  it("saves, applies and removes a filter", async () => {
    const { user, lastRequest } = renderApp();

    await createFilter(user, async () => {
      await user.type(screen.getByLabelText("Filter name"), "4K HEVC");
      await user.type(screen.getByLabelText("Contains text"), "toonshub");
      await user.type(screen.getByLabelText("Exclude words"), "dub  batch");
      await user.click(screen.getByLabelText("4K"));
      await user.click(screen.getByLabelText("HEVC / x265"));
      await user.selectOptions(screen.getByLabelText("Category"), "1_2");
      await user.selectOptions(screen.getByLabelText("Uploads"), "2");
    });

    expect(readStorage()).toEqual([
      {
        id: expect.any(String),
        name: "4K HEVC",
        text: "toonshub",
        exclude: "dub  batch",
        resolutions: ["4k"],
        codecs: ["hevc"],
        category: "1_2",
        quality: "2",
        minSeeders: 0,
      },
    ]);

    await waitFor(() =>
      expect(Object.fromEntries(new URLSearchParams(lastRequest().split("?")[1]))).toEqual({
        page: "rss",
        f: "2",
        c: "1_2",
        q: "toonshub (2160p|4k) (hevc|x265|h265|h.265) -dub -batch",
      }),
    );

    await user.click(screen.getByRole("button", { name: "Remove 4K HEVC" }));

    expect(screen.queryByRole("button", { name: "4K HEVC" })).not.toBeInTheDocument();
    expect(readStorage()).toEqual([]);
  });

  it("hides torrents below the minimum seeders", async () => {
    const { user } = renderApp();
    await screen.findByText("[SubsPlease] Example - 01");

    await createFilter(user, async () => {
      await user.type(screen.getByLabelText("Filter name"), "Popular");
      await user.clear(screen.getByLabelText("Minimum seeders"));
      await user.type(screen.getByLabelText("Minimum seeders"), "100");
    });

    expect(await screen.findByText("No torrents found")).toBeInTheDocument();
  });

  it("restores saved filters next to the presets", () => {
    localStorage.setItem("savedFilters", JSON.stringify([{ id: "a", name: "Mine" }]));
    renderApp();

    expect(screen.getByRole("button", { name: "Mine" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "SubsPlease" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Remove SubsPlease" })).not.toBeInTheDocument();
  });
});
