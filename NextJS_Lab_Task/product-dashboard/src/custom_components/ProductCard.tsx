"use client";

import Link from "next/link";
import type { Product } from "@/types/product";
import Button from "./Button";

type Props = {
  product: Product;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

export default function ProductCard({ product, onToggle, onDelete }: Props) {
  const lowStock = Number(product.stock) < 10;

  return (
    <article className={`flex min-h-72 flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md dark:border-slate-700 dark:bg-slate-800 ${!product.isActive ? "opacity-75" : ""}`}>
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{product.category}</span>
        <div className="flex flex-wrap justify-end gap-1">
          <span className={`rounded-full px-2 py-1 text-xs font-semibold ${product.isActive ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300" : "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"}`}>
            {product.isActive ? "Active" : "Inactive"}
          </span>
          {lowStock && <span className="rounded-full bg-red-100 px-2 py-1 text-xs font-semibold text-red-700 dark:bg-red-900/40 dark:text-red-300">Low stock</span>}
        </div>
      </div>
      <h2 className="mt-3 text-lg font-bold">{product.name}</h2>
      <p className="mt-2 line-clamp-2 flex-1 text-sm text-slate-600 dark:text-slate-300">{product.description || "No description"}</p>
      <div className="mt-4 flex items-end justify-between">
        <p className="text-xl font-bold text-brand dark:text-blue-400">${Number(product.price).toFixed(2)}</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">Stock: {product.stock}</p>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-2">
        <Link href={`/products/${product.id}`} className="inline-flex min-h-10 items-center justify-center rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-700">View details</Link>
        <Button variant="secondary" onClick={() => onToggle(product.id)}>Toggle Active</Button>
        <div className="col-span-2">
          <Button variant="danger" onClick={() => onDelete(product.id)}><span className="w-full">Delete</span></Button>
        </div>
      </div>
    </article>
  );
}

