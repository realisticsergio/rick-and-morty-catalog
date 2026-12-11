import { CharacterGrid } from './components/CharacterGrid'
import { EmptyMessage } from './components/EmptyMessage'
import { ErrorMessage } from './components/ErrorMessage'
import { Pagination } from './components/Pagination'
import { SearchInput } from './components/SearchInput'
import { Spinner } from './components/Spinner'
import { ThemeToggle } from './components/ThemeToggle'
import { useCharacters } from './hooks/useCharacters'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const state = useCharacters()
  const { theme, toggle } = useTheme()

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 dark:bg-slate-900">
      <main className="mx-auto max-w-6xl">
        <header className="mb-8 flex items-center justify-between gap-4">
          <h1 className="text-3xl font-bold text-emerald-600 sm:text-4xl dark:text-emerald-400">
            Rick and Morty Characters
          </h1>
          <ThemeToggle theme={theme} onToggle={toggle} />
        </header>
        <SearchInput value={state.query} onChange={state.setQuery} />
        {state.status === 'loading' && <Spinner />}
        {state.status === 'error' && (
          <ErrorMessage message={state.message} onRetry={state.retry} />
        )}
        {state.status === 'empty' && <EmptyMessage query={state.searchTerm} />}
        {state.status === 'success' && (
          <>
            <CharacterGrid characters={state.characters} />
            <Pagination
              page={state.page}
              totalPages={state.totalPages}
              disabled={state.isSearchPending}
              onChange={state.setPage}
            />
          </>
        )}
      </main>
    </div>
  )
}
