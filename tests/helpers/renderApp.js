import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createElement } from "react";
import { vi } from "vitest";
import { App } from "../../src/app/App";
import { RSS_FIXTURE } from "../fixtures/rss";

export const renderApp = ({ path = "", respond = () => new Response(RSS_FIXTURE) } = {}) => {
  const fetchMock = vi.fn(async () => respond());
  vi.stubGlobal("fetch", fetchMock);
  window.history.pushState({}, "", `${import.meta.env.BASE_URL}${path}`);

  const user = userEvent.setup();
  render(createElement(App));

  const lastRequest = () => {
    const url = new URL(fetchMock.mock.lastCall[0].url);
    return url.pathname + url.search;
  };

  return { user, fetchMock, lastRequest };
};
