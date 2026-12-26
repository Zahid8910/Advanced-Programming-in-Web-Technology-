"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { getApiError } from "@/lib/errors";
import type { Product } from "@/types/product";
import ProductCard from "@/custom_components/ProductCard";
import ProductSkeleton from "@/custom_components/ProductSkeleton";
import Button from "@/custom_components/Button";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [keyword, setKeyword] = useState("");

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

  async function search(event: React.FormEvent) {
    event.preventDefault();
    const trimmedKeyword = keyword.trim();
    if (!trimmedKeyword) {
      await loadProducts();
      setKeyword("");
      return;
    }
    try {
      setLoading(true);
      setError("");
      const response = await api.get<{ data: Product[] }>("/products/search", { params: { keyword: trimmedKeyword } });
      setProducts(response.data.data);
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setLoading(false);
    }
  }

  async function toggleProduct(id: number) {
    try {
      setError("");
      const response = await api.patch<{ data: Product }>(`/products/${id}/toggle`);
      setProducts((current) => current.map((product) => product.id === id ? response.data.data : product));
    } catch (requestError) {
      setError(getApiError(requestError));
    }
  }

  async function deleteProduct(id: number) {
    if (!window.confirm("Delete this product?")) return;
    try {
      setError("");
      await api.delete(`/products/${id}`);
      setProducts((current) => current.filter((product) => product.id !== id));
    } catch (requestError) {
      setError(getApiError(requestError));
    }
  }

  const categories = Array.from(new Set(products.map((product) => product.category)));

  return (
    <div className="fade-in space-y-6">
      <p className="text-sm text-slate-500">Home / Products</p>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Product Inventory</h1>
          <p className="mt-1 text-slate-600 dark:text-slate-300">Browse and manage inventory records.</p>
        </div>
        <Link href="/products/new" className="rounded-lg bg-brand px-4 py-3 text-sm font-semibold text-white hover:bg-brand-dark">Add Product</Link>
      </div>
      <form onSubmit={search} className="flex flex-col gap-2 sm:flex-row">
        <input value={keyword} onChange={(event) => setKeyword(event.target.value)} placeholder="Search products" className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 dark:border-slate-600 dark:bg-slate-900" />
        <Button type="submit">Search</Button>
        <Button variant="secondary" onClick={() => { setKeyword(""); void loadProducts(); }}>Clear Search</Button>
      </form>
      <div className="flex flex-wrap gap-2">
        <Link href="/products" className="rounded-full border px-3 py-1 text-sm">All Products</Link>
        {categories.map((category) => <Link key={category} href={`/products/category/${encodeURIComponent(category)}`} className="rounded-full border px-3 py-1 text-sm hover:border-brand hover:text-brand">{category}</Link>)}
      </div>
      {error && <div className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300"><p>{error}</p><Button variant="secondary" onClick={loadProducts}>Retry</Button></div>}
      {loading ? <ProductSkeleton /> : products.length === 0 ? <div className="rounded-xl border border-dashed p-10 text-center text-slate-500">No matching products found.</div> : (
        <>
          <p className="text-sm font-medium text-slate-500">{products.length} products</p>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => <ProductCard key={product.id} product={product} onToggle={toggleProduct} onDelete={deleteProduct} />)}
          </div>
        </>
      )}
    </div>
  );
}
