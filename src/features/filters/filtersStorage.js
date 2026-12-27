const STORAGE_KEY = "savedFilters";

export const loadFilters = () => JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];

export const saveFilters = (filters) => localStorage.setItem(STORAGE_KEY, JSON.stringify(filters));
