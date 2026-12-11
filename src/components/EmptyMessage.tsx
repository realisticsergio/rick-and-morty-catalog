export function EmptyMessage({ query }: { query: string }) {
  return (
    <p role="status" className="py-24 text-center text-slate-700 dark:text-slate-300">
      No characters found{query ? ` for "${query}"` : ''}.
    </p>
  )
}
