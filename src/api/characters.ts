export type CharacterStatus = 'Alive' | 'Dead' | 'unknown'

export interface Character {
  id: number
  name: string
  status: CharacterStatus
  species: string
  gender: string
  origin: { name: string }
  location: { name: string }
  episode: string[]
  image: string
}

export interface CharactersResponse {
  info: { count: number; pages: number }
  results: Character[]
}

const API_URL = 'https://rickandmortyapi.com/api/character'

export async function fetchCharacters(
  page: number,
  signal?: AbortSignal,
  name?: string,
): Promise<CharactersResponse> {
  const params = new URLSearchParams({ page: String(page) })
  if (name) params.set('name', name)
  const res = await fetch(`${API_URL}?${params}`, { signal })
  // The API answers 404 when no character matches the name filter.
  if (res.status === 404 && name) {
    const body = (await res.json().catch(() => null)) as {
      error?: string
    } | null
    if (body?.error === 'There is nothing here') {
      return { info: { count: 0, pages: 0 }, results: [] }
    }
  }
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`)
  }
  return (await res.json()) as CharactersResponse
}
