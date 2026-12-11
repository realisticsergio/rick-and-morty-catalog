import { CharacterGrid } from './components/CharacterGrid'
import { EmptyMessage } from './components/EmptyMessage'
import { ErrorMessage } from './components/ErrorMessage'
import { Pagination } from './components/Pagination'
import { SearchInput } from './components/SearchInput'
import { Spinner } from './components/Spinner'
import { useCharacters } from './hooks/useCharacters'

export default function App() {
  const state = useCharacters()

  return (
    <div className="min-h-screen bg-slate-900 px-4 py-10">
      <main className="mx-auto max-w-6xl">
        <h1 className="mb-8 text-center text-4xl font-bold text-emerald-400">
          Rick and Morty Characters
        </h1>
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
