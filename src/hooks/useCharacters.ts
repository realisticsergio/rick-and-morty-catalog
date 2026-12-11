import { useCallback, useEffect, useState } from 'react'
import { fetchCharacters, type Character } from '../api/characters'

type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; characters: Character[]; totalPages: number }

export function useCharacters() {
  const [page, setPage] = useState(1)
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState<State>({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()
    // Every run of the effect starts a request, so it owns the loading state.
    setState({ status: 'loading' })
    fetchCharacters(page, controller.signal)
      .then((data) => {
        if (controller.signal.aborted) return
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
  }, [page, attempt])

  const retry = useCallback(() => {
    setAttempt((a) => a + 1)
  }, [])

  const totalPages = state.status === 'success' ? state.totalPages : undefined

  const changePage = useCallback(
    (next: number) => {
      if (!Number.isInteger(next) || next < 1 || next === page) return
      if (totalPages !== undefined && next > totalPages) return
      setPage(next)
    },
    [page, totalPages],
  )

  return { ...state, page, setPage: changePage, retry }
}
