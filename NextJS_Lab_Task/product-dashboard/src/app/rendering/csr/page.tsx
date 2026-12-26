"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { getApiError } from "@/lib/errors";
import type { Product } from "@/types/product";

export default function CsrPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [received, setReceived] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        setError("");
        const response = await api.get<{ data: Product[] }>("/products");
        setProducts(response.data.data);
        setReceived(new Date().toLocaleString());
      } catch (requestError) {
        setError(getApiError(requestError));
      }
    }
    void load();
  }, []);

  return (
    <div className="fade-in">
      <h1 className="text-3xl font-bold">Client-Side Rendering</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-300">The browser requests this data after JavaScript loads.</p>
      {error ? <p className="mt-4 rounded bg-red-50 p-3 text-red-700">{error}</p> : products.length === 0 ? <p className="mt-4">Loading...</p> : (
        <>
          <p className="mt-4 text-sm">Browser received data: {received}</p>
          <ul className="mt-4 list-disc pl-6">{products.map((product) => <li key={product.id}>{product.name}</li>)}</ul>
        </>
      )}
    </div>
  );
}
