"use client";
import { useState } from "react";

export default function AddProductForm({ onAdded }) {
  const [form, setForm] = useState({ name: "", category: "", price: "" });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      onAdded(data); // new product appears in the list, no page reload
      setForm({ name: "", category: "", price: "" });
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  const input =
    "w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/30";

  return (
    <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-[2fr_1.2fr_1fr_auto] sm:items-end">
      <label className="text-sm font-medium text-stone-700">
        Name
        <input name="name" value={form.name} onChange={update} className={`${input} mt-1`} placeholder="Wireless Mouse" />
      </label>
      <label className="text-sm font-medium text-stone-700">
        Category
        <input name="category" value={form.category} onChange={update} className={`${input} mt-1`} placeholder="Accessories" />
      </label>
      <label className="text-sm font-medium text-stone-700">
        Price (₹)
        <input name="price" type="number" step="0.01" value={form.price} onChange={update} className={`${input} mt-1`} placeholder="799" />
      </label>
      <button
        disabled={saving}
        className="rounded-md bg-teal-800 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-900 disabled:opacity-60"
      >
        {saving ? "Saving…" : "Add product"}
      </button>
      {error && (
        <p role="alert" className="text-sm text-red-700 sm:col-span-4">
          {error}
        </p>
      )}
    </form>
  );
}
