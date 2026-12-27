import { NYAA_PROXY_PATH, NYAA_PROXY_URL, NYAA_RSS_URL } from "../../../config/nyaa";

const isLocal = import.meta.env.DEV || ["localhost", "127.0.0.1"].includes(location.hostname);

export const RSS_ENDPOINT = (isLocal ? NYAA_PROXY_PATH : NYAA_PROXY_URL) + new URL(NYAA_RSS_URL).search;
