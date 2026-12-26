"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { getApiError } from "@/lib/errors";
import type { Product } from "@/types/product";
import ProductForm from "@/custom_components/ProductForm";

export default function EditProductPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProduct() {
      try {
        const response = await api.get<{ data: Product }>(`/products/${params.id}`);
        setProduct(response.data.data);
      } catch (requestError) {
        setError(getApiError(requestError));
      }
    }
    void loadProduct();
  }, [params.id]);

  async function updateProduct(values: Record<string, unknown>): Promise<string | null> {
    try {
      await api.put(`/products/${params.id}`, values);
      router.push(`/products/${params.id}`);
      return null;
    } catch (requestError) {
      return getApiError(requestError);
    }
  }

  if (error) return <div className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-700">{error}</div>;
  if (!product) return <p>Loading...</p>;

  return (
    <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <h1 className="text-2xl font-bold">Edit Product</h1>
      <p className="mb-6 mt-1 text-sm text-slate-500">Update all editable product fields.</p>
      <ProductForm initialValues={product} onSubmit={updateProduct} submitLabel="Save Changes" />
    </div>
  );
}
