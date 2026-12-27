import { NYAA_PROXY_PATH, NYAA_RSS_URL } from "../../../config/nyaa";

export const RSS_ENDPOINT = import.meta.env.DEV
  ? NYAA_PROXY_PATH + new URL(NYAA_RSS_URL).search
  : NYAA_RSS_URL;
