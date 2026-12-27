import { createApi, fetchBaseQuery, retry } from "@reduxjs/toolkit/query/react";
import { buildRssUrl } from "./buildRssUrl";
import { parseRss } from "./parseRss";

export const nyaaApi = createApi({
  reducerPath: "nyaaApi",
  baseQuery: retry(fetchBaseQuery({ responseHandler: "text" }), { maxRetries: 2 }),
  endpoints: (builder) => ({
    getTorrents: builder.query({
      query: buildRssUrl,
      transformResponse: parseRss,
    }),
  }),
});

export const { useGetTorrentsQuery } = nyaaApi;
