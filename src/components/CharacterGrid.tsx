import type { Character } from '../api/characters'
import { CharacterCard } from './CharacterCard'

interface Props {
  characters: Character[]
  onSelect: (character: Character) => void
}

export function CharacterGrid({ characters, onSelect }: Props) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {characters.map((c) => (
        <CharacterCard key={c.id} character={c} onSelect={onSelect} />
      ))}
    </div>
  )
}
