"use client";
import { useEffect, useMemo, useState } from "react";
import AddProductForm from "@/components/AddProductForm";
import FilterBar from "@/components/FilterBar";
import ProductList from "@/components/ProductList";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/products")
      .then(async (res) => {
        if (!res.ok) throw new Error((await res.json()).error || "Failed to load products.");
        return res.json();
      })
      .then(setProducts)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(id) {
    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (res.ok) setProducts((prev) => prev.filter((p) => p.id !== id));
    else setError((await res.json()).error || "Could not delete the product.");
  }

  const categories = useMemo(() => [...new Set(products.map((p) => p.category))].sort(), [products]);

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:py-12">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-stone-900">Product catalogue</h1>
        <p className="mt-1 text-stone-600">Search, filter and add products.</p>
      </header>

      <section aria-labelledby="add" className="rounded-md border border-stone-300 bg-stone-50 p-4">
        <h2 id="add" className="mb-3 font-semibold text-stone-900">Add a product</h2>
        <AddProductForm onAdded={(p) => setProducts((prev) => [p, ...prev])} />
      </section>

      <section aria-labelledby="list" className="space-y-4">
        <h2 id="list" className="font-semibold text-stone-900">Products ({products.length})</h2>
        <FilterBar categories={categories} />
        {loading && <p className="py-10 text-center text-stone-600">Loading products…</p>}
        {error && <p role="alert" className="rounded-md bg-red-50 p-3 text-red-800">{error}</p>}
        {!loading && !error && <ProductList products={products} onDelete={handleDelete} />}
      </section>
    </main>
  );
}
