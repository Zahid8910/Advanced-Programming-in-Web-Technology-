import Link from "next/link";

const demonstrations = [
  ["csr", "Client-Side Rendering", "Data is requested by the browser after the page loads."],
  ["ssr", "Server-Side Rendering", "Data is requested by the server for each page request."],
  ["ssg", "Static Site Generation", "Data is requested during the production build and reused."],
];

export default function RenderingPage() {
  return (
    <div className="fade-in space-y-6">
      <h1 className="text-3xl font-bold">Rendering Demonstrations</h1>
      <div className="grid gap-5 md:grid-cols-3">
        {demonstrations.map(([route, title, description]) => (
          <article key={route} className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800">
            <h2 className="font-bold">{title}</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{description}</p>
            <Link href={`/rendering/${route}`} className="mt-4 inline-block font-semibold text-brand">View Demo</Link>
          </article>
        ))}
      </div>
    </div>
  );
}
