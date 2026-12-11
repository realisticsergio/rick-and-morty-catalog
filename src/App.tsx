import { useState } from 'react'
import { CharacterGrid } from './components/CharacterGrid'
import { CharacterModal } from './components/CharacterModal'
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
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const selected =
    state.status === 'success'
      ? (state.characters.find((c) => c.id === selectedId) ?? null)
      : null
  // The selected character is gone from the list (page, search or status changed): drop the stale id.
  if (selectedId !== null && !selected) setSelectedId(null)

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
            <CharacterGrid characters={state.characters} onSelect={(c) => setSelectedId(c.id)} />
            <Pagination
              page={state.page}
              totalPages={state.totalPages}
              disabled={state.isSearchPending}
              onChange={state.setPage}
            />
          </>
        )}
      </main>
      <CharacterModal character={selected} onClose={() => setSelectedId(null)} />
    </div>
  )
}
