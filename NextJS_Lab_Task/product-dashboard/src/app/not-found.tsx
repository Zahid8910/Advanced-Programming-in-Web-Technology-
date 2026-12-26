import Link from "next/link";

export default function NotFound() {
  return (
    <div className="fade-in mx-auto max-w-lg text-center">
      <p className="text-6xl font-bold text-brand">404</p>
      <h1 className="mt-4 text-2xl font-bold">Page not found</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-300">The requested page or product could not be found.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/" className="rounded-lg border px-4 py-2">Back to Home</Link>
        <Link href="/products" className="rounded-lg bg-brand px-4 py-2 text-white">Browse Products</Link>
      </div>
    </div>
  );
}
