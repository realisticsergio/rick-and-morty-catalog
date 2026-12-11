interface Props {
  value: string
  onChange: (value: string) => void
}

export function SearchInput({ value, onChange }: Props) {
  return (
    <div className="mx-auto mb-8 max-w-md">
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by name…"
        aria-label="Search characters by name"
        className="w-full rounded-lg bg-slate-800 px-4 py-2 text-white placeholder-slate-400 outline-none ring-1 ring-slate-600 focus:ring-emerald-400"
      />
    </div>
  )
}
