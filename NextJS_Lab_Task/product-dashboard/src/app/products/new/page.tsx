"use client";

import { useRouter } from "next/navigation";
import ProductForm from "@/custom_components/ProductForm";
import { api } from "@/lib/api";
import { getApiError } from "@/lib/errors";

export default function NewProductPage() {
  const router = useRouter();

  async function createProduct(values: Record<string, unknown>): Promise<string | null> {
    try {
      await api.post("/products", values);
      router.push("/products");
      return null;
    } catch (error) {
      return getApiError(error);
    }
  }

  return (
    <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <h1 className="text-2xl font-bold">Add New Product</h1>
      <p className="mb-6 mt-1 text-sm text-slate-500">Enter the product information below.</p>
      <ProductForm onSubmit={createProduct} submitLabel="Create Product" />
    </div>
  );
}
