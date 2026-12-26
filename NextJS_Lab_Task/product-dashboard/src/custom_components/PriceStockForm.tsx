"use client";

import { useState } from "react";
import Button from "./Button";

type Props = {
  price: number | string;
  stock: number;
  onSubmit: (price: number, stock: number) => Promise<string | null>;
};

export default function PriceStockForm({ price, stock, onSubmit }: Props) {
  const [newPrice, setNewPrice] = useState(String(price));
  const [newStock, setNewStock] = useState(String(stock));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [invalidFields, setInvalidFields] = useState({ price: false, stock: false });

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setInvalidFields({ price: false, stock: false });
    const message = await onSubmit(Number(newPrice), Number(newStock));
    if (message) {
      setError(message);
      setInvalidFields({
        price: /price/i.test(message),
        stock: /stock/i.test(message),
      });
    }
    setBusy(false);
  }

  return (
    <form onSubmit={submit} className="mt-6 space-y-3 rounded-lg border border-slate-200 p-4 dark:border-slate-700">
      <h2 className="font-bold">Update price and stock</h2>
      {error && <p className="rounded bg-red-50 p-2 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">{error}</p>}
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="patch-price" className="mb-1 block text-sm font-semibold">Price</label>
          <input id="patch-price" aria-invalid={invalidFields.price} type="number" step="0.01" value={newPrice} onChange={(event) => setNewPrice(event.target.value)} className={`w-full rounded-lg border px-3 py-2 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 dark:bg-slate-900 ${invalidFields.price ? "border-red-600" : "border-slate-300 dark:border-slate-600"}`} />
        </div>
        <div>
          <label htmlFor="patch-stock" className="mb-1 block text-sm font-semibold">Stock</label>
          <input id="patch-stock" aria-invalid={invalidFields.stock} type="number" value={newStock} onChange={(event) => setNewStock(event.target.value)} className={`w-full rounded-lg border px-3 py-2 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 dark:bg-slate-900 ${invalidFields.stock ? "border-red-600" : "border-slate-300 dark:border-slate-600"}`} />
        </div>
      </div>
      <Button type="submit" disabled={busy}>{busy ? "Updating..." : "Update"}</Button>
    </form>
  );
}
