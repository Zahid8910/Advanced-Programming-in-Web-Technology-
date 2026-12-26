import axios from "axios";
import RenderInfo from "@/custom_components/RenderInfo";
import type { Product } from "@/types/product";

export const dynamic = "force-dynamic";

export default async function SsrPage() {
  let products: Product[] = [];
  let error = "";
  try {
    const response = await axios.get<{ data: Product[] }>("http://localhost:4000/products");
    products = response.data.data;
  } catch (requestError) {
    error = axios.isAxiosError(requestError) ? String(requestError.response?.data ?? requestError.message) : "Unable to load products";
  }

  return (
    <div className="fade-in">
      <h1 className="text-3xl font-bold">Server-Side Rendering</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-300">The server requests this data for each request.</p>
      <RenderInfo label="Server rendered" />
      {error ? <p className="mt-4 rounded bg-red-50 p-3 text-red-700">{error}</p> : <ul className="mt-4 list-disc pl-6">{products.map((product) => <li key={product.id}>{product.name}</li>)}</ul>}
    </div>
  );
}
