import type { Character, CharacterStatus } from '../api/characters'

const statusColor: Record<CharacterStatus, string> = {
  Alive: 'bg-emerald-500',
  Dead: 'bg-red-500',
  unknown: 'bg-slate-400',
}

export function CharacterCard({ character }: { character: Character }) {
  return (
    <article className="overflow-hidden rounded-lg bg-slate-800 shadow-lg">
      <img
        src={character.image}
        alt={character.name}
        loading="lazy"
        className="aspect-square w-full object-cover"
      />
      <div className="p-4">
        <h2 className="truncate text-lg font-semibold text-white">
          {character.name}
        </h2>
        <p className="mt-1 flex items-center gap-2 text-sm text-slate-300">
          <span
            className={`h-2.5 w-2.5 rounded-full ${statusColor[character.status] ?? 'bg-slate-400'}`}
          />
          {character.status}
        </p>
        <p className="mt-1 text-sm text-slate-400">{character.species}</p>
      </div>
    </article>
  )
}
