"use client";

import { useState } from "react";
import type { Product } from "@/types/product";
import Button from "./Button";

type Props = {
  initialValues?: Partial<Product>;
  onSubmit: (values: Record<string, unknown>) => Promise<string | null>;
  submitLabel: string;
};

export default function ProductForm({ initialValues, onSubmit, submitLabel }: Props) {
  const [name, setName] = useState(initialValues?.name ?? "");
  const [description, setDescription] = useState(initialValues?.description ?? "");
  const [price, setPrice] = useState(initialValues?.price?.toString() ?? "");
  const [stock, setStock] = useState(initialValues?.stock?.toString() ?? "");
  const [category, setCategory] = useState(initialValues?.category ?? "");
  const [isActive, setIsActive] = useState(initialValues?.isActive ?? true);
  const [isActiveTouched, setIsActiveTouched] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, boolean>>({});
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setFieldErrors({});

    const values: Record<string, unknown> = {
      name,
      description: description || undefined,
      price: Number(price),
      stock: stock === "" ? undefined : Number(stock),
      category,
    };
    if (initialValues || isActiveTouched) {
      values.isActive = isActive;
    }
    const message = await onSubmit(values);
    if (message) {
      setError(message);
      setFieldErrors({
        name: /name/i.test(message),
        price: /price/i.test(message),
        stock: /stock/i.test(message),
        category: /category/i.test(message),
      });
    }
    setBusy(false);
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      {error && <div className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">{error}</div>}
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-semibold">Name</label>
        <input id="name" value={name} onChange={(event) => setName(event.target.value)} className={`w-full rounded-lg border px-3 py-2 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 dark:bg-slate-900 ${fieldErrors.name ? "border-red-600" : "border-slate-300 dark:border-slate-600"}`} />
      </div>
      <div>
        <label htmlFor="description" className="mb-1 block text-sm font-semibold">Description</label>
        <textarea id="description" value={description ?? ""} onChange={(event) => setDescription(event.target.value)} rows={4} className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 dark:border-slate-600 dark:bg-slate-900" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="price" className="mb-1 block text-sm font-semibold">Price</label>
          <input id="price" type="number" step="0.01" value={price} onChange={(event) => setPrice(event.target.value)} className={`w-full rounded-lg border px-3 py-2 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 dark:bg-slate-900 ${fieldErrors.price ? "border-red-600" : "border-slate-300 dark:border-slate-600"}`} />
        </div>
        <div>
          <label htmlFor="stock" className="mb-1 block text-sm font-semibold">Stock</label>
          <input id="stock" type="number" value={stock} onChange={(event) => setStock(event.target.value)} className={`w-full rounded-lg border px-3 py-2 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 dark:bg-slate-900 ${fieldErrors.stock ? "border-red-600" : "border-slate-300 dark:border-slate-600"}`} />
        </div>
      </div>
      <div>
        <label htmlFor="category" className="mb-1 block text-sm font-semibold">Category</label>
        <input id="category" value={category} onChange={(event) => setCategory(event.target.value)} className={`w-full rounded-lg border px-3 py-2 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 dark:bg-slate-900 ${fieldErrors.category ? "border-red-600" : "border-slate-300 dark:border-slate-600"}`} />
      </div>
      <label className="flex items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={isActive} onChange={(event) => { setIsActive(event.target.checked); setIsActiveTouched(true); }} />
        Active
      </label>
      <div className="flex gap-3">
        <Button type="submit" disabled={busy}>{busy ? "Saving..." : submitLabel}</Button>
        <Button variant="secondary" onClick={() => window.history.back()}>Cancel</Button>
      </div>
    </form>
  );
}
