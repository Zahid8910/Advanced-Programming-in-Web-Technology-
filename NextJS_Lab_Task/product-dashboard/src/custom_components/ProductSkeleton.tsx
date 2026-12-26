export default function ProductSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="h-72 animate-pulse rounded-xl border border-slate-200 bg-slate-200 p-5 dark:border-slate-700 dark:bg-slate-700">
          <div className="h-4 w-24 rounded bg-slate-300 dark:bg-slate-600" />
          <div className="mt-5 h-6 w-3/4 rounded bg-slate-300 dark:bg-slate-600" />
          <div className="mt-3 h-12 w-full rounded bg-slate-300 dark:bg-slate-600" />
        </div>
      ))}
    </div>
  );
}

