export default function RenderInfo({ label }: { label: string }) {
  return (
    <p className="mt-4 rounded-lg border border-slate-200 p-3 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-300">
      {label}: {new Date().toLocaleString()}
    </p>
  );
}
