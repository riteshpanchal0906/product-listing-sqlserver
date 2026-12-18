import { create } from "zustand";

// One store for the filters: search text + selected category.
export const useFilterStore = create((set) => ({
  search: "",
  category: "All",
  setSearch: (search) => set({ search }),
  setCategory: (category) => set({ category }),
  reset: () => set({ search: "", category: "All" }),
}));
