"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { getApiError } from "@/lib/errors";
import type { Product } from "@/types/product";
import Button from "@/custom_components/Button";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadProducts() {
    try {
      setLoading(true);
      setError("");
      const response = await api.get<{ data: Product[] }>("/products");
      setProducts(response.data.data);
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    async function initialLoad() {
      try {
        const response = await api.get<{ data: Product[] }>("/products");
        if (active) setProducts(response.data.data);
      } catch (requestError) {
        if (active) setError(getApiError(requestError));
      } finally {
        if (active) setLoading(false);
      }
    }
    void initialLoad();
    return () => { active = false; };
  }, []);

  const totalStock = products.reduce((total, product) => total + Number(product.stock), 0);
  const activeProducts = products.filter((product) => product.isActive).length;

  return (
    <div className="fade-in space-y-8">
      <section>
        <p className="text-sm font-semibold text-brand">Welcome to Inventory.</p>
        <h1 className="mt-2 text-4xl font-bold text-brand">Product Inventory Dashboard</h1>
        <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">Manage, organize and monitor your products in one place.</p>
      </section>
      {error && <div className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300"><p>{error}</p><Button variant="secondary" onClick={loadProducts}>Retry</Button></div>}
      <section className="grid gap-4 md:grid-cols-3">
        {[["Total Products", loading ? "..." : products.length], ["Active Products", loading ? "..." : activeProducts], ["Total Stock", loading ? "..." : totalStock]].map(([label, value]) => (
          <article key={String(label)} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
            <p className="mt-2 text-4xl font-bold">{value}</p>
          </article>
        ))}
      </section>
      <div className="flex flex-wrap gap-3">
        <Link href="/products" className="rounded-lg bg-brand px-5 py-3 font-semibold text-white transition hover:bg-brand-dark">Browse Products</Link>
        <Link href="/products/new" className="rounded-lg border border-slate-300 px-5 py-3 font-semibold dark:border-slate-600">Add Product</Link>
      </div>
    </div>
  );
}
