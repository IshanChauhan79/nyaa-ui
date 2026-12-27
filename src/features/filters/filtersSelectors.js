import { PRESET_FILTERS } from "../../config/filters";

export const selectSavedFilters = (state) => state.filters.saved;

export const selectSelectedFilterId = (state) => state.filters.selectedId;

export const selectActiveFilter = (state) =>
  [...PRESET_FILTERS, ...state.filters.saved].find((filter) => filter.id === state.filters.selectedId);
