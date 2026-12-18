"use client";
import { useMemo } from "react";
import { useFilterStore } from "@/lib/useFilterStore";

const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 });

export default function ProductList({ products }) {
  const { search, category, sort } = useFilterStore();

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        (!q || p.name.toLowerCase().includes(q))
    );
    if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
    return filtered;
  }, [products, search, category, sort]);

  if (visible.length === 0)
    return <p className="py-10 text-center text-stone-600">No products match your filters.</p>;

  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {visible.map((p) => (
        <li key={p.id} className="flex items-start justify-between gap-3 rounded-md border border-stone-300 bg-white p-4">
          <div>
            <h3 className="font-semibold text-stone-900">{p.name}</h3>
            <p className="mt-1 text-sm text-stone-600">{p.category}</p>
          </div>
          <p className="shrink-0 font-semibold text-teal-900">{rupees.format(p.price)}</p>
        </li>
      ))}
    </ul>
  );
}
