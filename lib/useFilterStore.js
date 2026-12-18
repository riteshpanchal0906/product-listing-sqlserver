import { create } from "zustand";

// One store for the filters: search text + selected category.
export const useFilterStore = create((set) => ({
  search: "",
  category: "All",
  sort: "newest", // "newest" | "price-asc" | "price-desc"
  setSearch: (search) => set({ search }),
  setCategory: (category) => set({ category }),
  setSort: (sort) => set({ sort }),
  reset: () => set({ search: "", category: "All", sort: "newest" }),
}));
