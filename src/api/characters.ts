export type CharacterStatus = 'Alive' | 'Dead' | 'unknown'

export interface Character {
  id: number
  name: string
  status: CharacterStatus
  species: string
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
): Promise<CharactersResponse> {
  const res = await fetch(`${API_URL}?page=${page}`, { signal })
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`)
  }
  return (await res.json()) as CharactersResponse
}
