import { useCallback, useEffect, useState } from 'react'
import { fetchCharacters, type Character } from '../api/characters'

type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'empty' }
  | { status: 'success'; characters: Character[]; totalPages: number }

export function useCharacters() {
  const [page, setPage] = useState(1)
  const [attempt, setAttempt] = useState(0)
  const [query, setQueryRaw] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [state, setState] = useState<State>({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()
    fetchCharacters(page, controller.signal, debouncedQuery)
      .then((data) => {
        if (controller.signal.aborted) return
        if (data.results.length === 0) {
          setState({ status: 'empty' })
          return
        }
        setState({
          status: 'success',
          characters: data.results,
          totalPages: data.info.pages,
        })
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return
        setState({
          status: 'error',
          message: err instanceof Error ? err.message : 'Unknown error',
        })
      })
    return () => controller.abort()
  }, [page, attempt, debouncedQuery])

  useEffect(() => {
    const next = query.trim()
    if (next === debouncedQuery) return
    const timer = setTimeout(() => {
      setState({ status: 'loading' })
      setPage(1)
      setDebouncedQuery(next)
    }, 400)
    return () => clearTimeout(timer)
  }, [query, debouncedQuery])

  const retry = useCallback(() => {
    setState({ status: 'loading' })
    setAttempt((a) => a + 1)
  }, [])

  const totalPages = state.status === 'success' ? state.totalPages : undefined

  const changePage = useCallback(
    (next: number) => {
      if (!Number.isInteger(next) || next < 1 || next === page) return
      if (totalPages !== undefined && next > totalPages) return
      setState({ status: 'loading' })
      setPage(next)
    },
    [page, totalPages],
  )

  return {
    ...state,
    page,
    setPage: changePage,
    retry,
    query,
    setQuery: setQueryRaw,
    searchTerm: debouncedQuery,
    isSearchPending: query.trim() !== debouncedQuery,
  }
}
