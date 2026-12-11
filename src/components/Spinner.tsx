export function Spinner() {
  return (
    <div
      role="status"
      className="flex flex-col items-center gap-3 py-24 text-slate-700 dark:text-slate-300"
    >
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-300 border-t-emerald-500 dark:border-slate-600 dark:border-t-emerald-400" />
      <span>Loading characters…</span>
    </div>
  )
}
