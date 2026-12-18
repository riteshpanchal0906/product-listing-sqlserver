"use client";
import { useFilterStore } from "@/lib/useFilterStore";

export default function FilterBar({ categories }) {
  const { search, category, sort, setSearch, setCategory, setSort, reset } = useFilterStore();
  const input =
    "rounded-md border border-stone-300 bg-white px-3 py-2 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/30";

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <input
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by name"
        aria-label="Search products by name"
        className={`${input} sm:flex-1`}
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category" className={input}>
        <option value="All">All categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products" className={input}>
        <option value="newest">Newest first</option>
        <option value="price-asc">Price: low to high</option>
        <option value="price-desc">Price: high to low</option>
      </select>
      <button onClick={reset} className="rounded-md border border-stone-300 px-3 py-2 text-sm text-stone-700 hover:bg-stone-100">
        Clear
      </button>
    </div>
  );
}
