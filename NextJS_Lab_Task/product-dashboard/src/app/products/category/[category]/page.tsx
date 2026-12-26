"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { api } from "@/lib/api";
import { getApiError } from "@/lib/errors";
import type { Product } from "@/types/product";
import ProductCard from "@/custom_components/ProductCard";
import ProductSkeleton from "@/custom_components/ProductSkeleton";

export default function CategoryPage() {
  const params = useParams<{ category: string }>();
  const category = decodeURIComponent(params.category);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function initialLoad() {
      try {
        const response = await api.get<{ data: Product[] }>(`/products/category/${encodeURIComponent(category)}`);
        if (active) setProducts(response.data.data);
      } catch (requestError) {
        if (active) setError(getApiError(requestError));
      } finally {
        if (active) setLoading(false);
      }
    }
    void initialLoad();
    return () => { active = false; };
  }, [category]);

  async function toggleProduct(id: number) {
    try {
      const response = await api.patch<{ data: Product }>(`/products/${id}/toggle`);
      setProducts((current) => current.map((product) => product.id === id ? response.data.data : product));
    } catch (requestError) {
      setError(getApiError(requestError));
    }
  }

  async function deleteProduct(id: number) {
    if (!window.confirm("Delete this product?")) return;
    try {
      await api.delete(`/products/${id}`);
      setProducts((current) => current.filter((product) => product.id !== id));
    } catch (requestError) {
      setError(getApiError(requestError));
    }
  }

  return (
    <div className="fade-in space-y-6">
      <Link href="/products" className="text-sm font-semibold text-brand">All Products</Link>
      <h1 className="text-3xl font-bold">{category}</h1>
      {error && <div className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-700">{error}</div>}
      {loading ? <ProductSkeleton /> : products.length === 0 ? <p>No products in this category.</p> : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => <ProductCard key={product.id} product={product} onToggle={toggleProduct} onDelete={deleteProduct} />)}
        </div>
      )}
    </div>
  );
}
