import { NYAA_PROXY_URL, NYAA_RSS_URL } from "../../../config/nyaa";
import { buildSearchQuery } from "../../filters/buildSearchQuery";
import { EMPTY_FILTER } from "../../filters/emptyFilter";
import { RSS_ENDPOINT } from "./rssEndpoint";

const withViewParams = (baseUrl, { category, search, filter = EMPTY_FILTER }) => {
  const values = {
    f: filter.quality,
    c: category || filter.category,
    q: buildSearchQuery(search, filter),
  };
  const params = new URLSearchParams(Object.entries(values).filter(([, value]) => value));

  return params.size ? `${baseUrl}&${params}` : baseUrl;
};

export const buildRssUrl = (view) => withViewParams(RSS_ENDPOINT, view);

export const buildPublicRssUrl = (view) =>
  `${withViewParams(NYAA_PROXY_URL + new URL(NYAA_RSS_URL).search, view)}&magnets`;
