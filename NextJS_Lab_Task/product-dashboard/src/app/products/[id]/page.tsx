"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { getApiError } from "@/lib/errors";
import type { Product } from "@/types/product";
import Button from "@/custom_components/Button";
import PriceStockForm from "@/custom_components/PriceStockForm";

export default function ProductDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadProduct() {
    try {
      setLoading(true);
      setError("");
      const response = await api.get<{ data: Product }>(`/products/${params.id}`);
      setProduct(response.data.data);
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
        setError("");
        const response = await api.get<{ data: Product }>(`/products/${params.id}`);
        if (active) setProduct(response.data.data);
      } catch (requestError) {
        if (active) setError(getApiError(requestError));
      } finally {
        if (active) setLoading(false);
      }
    }
    void initialLoad();
    return () => { active = false; };
  }, [params.id]);

  async function toggleProduct() {
    if (!product) return;
    try {
      const response = await api.patch<{ data: Product }>(`/products/${product.id}/toggle`);
      setProduct(response.data.data);
    } catch (requestError) {
      setError(getApiError(requestError));
    }
  }

  async function updatePriceStock(price: number, stock: number): Promise<string | null> {
    if (!product) return "Product not loaded";
    try {
      const response = await api.patch<{ data: Product }>(`/products/${product.id}`, { price, stock });
      setProduct(response.data.data);
      return null;
    } catch (requestError) {
      return getApiError(requestError);
    }
  }

  async function deleteProduct() {
    if (!product || !window.confirm("Delete this product?")) return;
    try {
      await api.delete(`/products/${product.id}`);
      router.push("/products");
    } catch (requestError) {
      setError(getApiError(requestError));
    }
  }

  if (loading) return <p>Loading...</p>;
  if (error) return <div className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-700">{error}<Button variant="secondary" onClick={loadProduct}>Retry</Button></div>;
  if (!product) return null;

  return (
    <div className="fade-in mx-auto max-w-4xl space-y-6">
      <Link href="/products" className="text-sm font-semibold text-brand">Back to products</Link>
      <section className="grid gap-6 rounded-xl border border-slate-200 bg-white p-6 md:grid-cols-2 dark:border-slate-700 dark:bg-slate-800">
        <div>
          <span className="text-sm text-slate-500">{product.category}</span>
          <h1 className="mt-2 text-3xl font-bold">{product.name}</h1>
          <p className="mt-3 text-slate-600 dark:text-slate-300">{product.description || "No description"}</p>
          <p className="mt-5 text-2xl font-bold text-brand dark:text-blue-400">${Number(product.price).toFixed(2)}</p>
          <p className="mt-2">Stock: {product.stock}</p>
          <p className="mt-2">Status: {product.isActive ? "Active" : "Inactive"}</p>
        </div>
        <dl className="space-y-3 text-sm">
          <div><dt className="text-slate-500">Product ID</dt><dd>{product.id}</dd></div>
          <div><dt className="text-slate-500">Created</dt><dd>{new Date(product.createdAt).toLocaleString()}</dd></div>
          <div><dt className="text-slate-500">Updated</dt><dd>{new Date(product.updatedAt).toLocaleString()}</dd></div>
        </dl>
      </section>
      <div className="flex flex-wrap gap-3">
        <Link href={`/products/${product.id}/edit`} className="rounded-lg border px-4 py-2 font-semibold">Edit</Link>
        <Button variant="secondary" onClick={toggleProduct}>Toggle Active</Button>
        <Button variant="danger" onClick={deleteProduct}>Delete</Button>
      </div>
      <PriceStockForm price={product.price} stock={product.stock} onSubmit={updatePriceStock} />
    </div>
  );
}
