import { configureStore } from "@reduxjs/toolkit";
import { filtersReducer } from "../features/filters/filtersSlice";
import { saveFilters } from "../features/filters/filtersStorage";
import { nyaaApi } from "../features/torrents/api/nyaaApi";

export const createStore = () => {
  const store = configureStore({
    reducer: {
      filters: filtersReducer,
      [nyaaApi.reducerPath]: nyaaApi.reducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(nyaaApi.middleware),
  });

  store.subscribe(() => saveFilters(store.getState().filters.saved));

  return store;
};
