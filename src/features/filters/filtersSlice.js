import { createSlice } from "@reduxjs/toolkit";
import { loadFilters } from "./filtersStorage";

const filtersSlice = createSlice({
  name: "filters",
  initialState: () => ({ saved: loadFilters(), selectedId: "" }),
  reducers: {
    filterSaved(state, { payload }) {
      state.saved.push(payload);
      state.selectedId = payload.id;
    },
    filterRemoved(state, { payload }) {
      state.saved = state.saved.filter((filter) => filter.id !== payload);
      if (state.selectedId === payload) state.selectedId = "";
    },
    filterToggled(state, { payload }) {
      state.selectedId = state.selectedId === payload ? "" : payload;
    },
    filterCleared(state) {
      state.selectedId = "";
    },
  },
});

export const { filterSaved, filterRemoved, filterToggled, filterCleared } = filtersSlice.actions;
export const filtersReducer = filtersSlice.reducer;
