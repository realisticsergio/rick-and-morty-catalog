import type { Character } from '../api/characters'
import { statusColor } from './statusColor'

interface Props {
  character: Character
  onSelect: (character: Character) => void
}

export function CharacterCard({ character, onSelect }: Props) {
  return (
    <article className="relative overflow-hidden rounded-lg bg-white shadow-lg transition hover:shadow-xl has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-emerald-500 dark:bg-slate-800">
      <img
        src={character.image}
        alt={character.name}
        loading="lazy"
        className="aspect-square w-full object-cover"
      />
      <div className="p-4">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
          <button
            type="button"
            onClick={() => onSelect(character)}
            className="block w-full cursor-pointer truncate text-left outline-none after:absolute after:inset-0 after:content-['']"
          >
            {character.name}
          </button>
        </h2>
        <p className="mt-1 flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
          <span
            className={`h-2.5 w-2.5 rounded-full ${statusColor[character.status] ?? 'bg-slate-400'}`}
          />
          {character.status}
        </p>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{character.species}</p>
      </div>
    </article>
  )
}
