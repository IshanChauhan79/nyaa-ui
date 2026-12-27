import { parseTorrent } from "./parseTorrent";

export const parseRss = (xml) => {
  const feed = new DOMParser().parseFromString(xml, "application/xml");

  return Array.from(feed.getElementsByTagName("item"), parseTorrent);
};
