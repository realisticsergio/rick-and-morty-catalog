interface Props {
  message: string
  onRetry: () => void
}

export function ErrorMessage({ message, onRetry }: Props) {
  return (
    <div
      role="alert"
      className="mx-auto max-w-md rounded-lg border border-red-300 bg-red-50 dark:border-red-500/50 dark:bg-red-950/40 p-6 text-center"
    >
      <p className="font-semibold text-red-800 dark:text-red-300">
        Couldn't load characters. Check your connection and try again.
      </p>
      <p className="mt-1 text-sm text-red-700 dark:text-red-400/80">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 rounded bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-400"
      >
        Retry
      </button>
    </div>
  )
}
