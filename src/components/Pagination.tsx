interface Props {
  page: number
  totalPages: number
  disabled?: boolean
  onChange: (page: number) => void
}

const btn =
  'rounded bg-slate-200 px-4 py-2 text-slate-900 hover:bg-slate-300 dark:bg-slate-700 dark:text-white dark:hover:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-40'

export function Pagination({ page, totalPages, disabled, onChange }: Props) {
  return (
    <nav className="mt-8 flex items-center justify-center gap-4">
      <button
        type="button"
        className={btn}
        disabled={disabled || page <= 1}
        onClick={() => onChange(page - 1)}
      >
        Prev
      </button>
      <span className="text-slate-700 dark:text-slate-300">
        Page {page} of {totalPages}
      </span>
      <button
        type="button"
        className={btn}
        disabled={disabled || page >= totalPages}
        onClick={() => onChange(page + 1)}
      >
        Next
      </button>
    </nav>
  )
}
