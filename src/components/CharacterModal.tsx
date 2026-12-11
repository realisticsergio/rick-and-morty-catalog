import { useEffect, useRef } from 'react'
import type { Character } from '../api/characters'
import { statusColor } from './statusColor'

function isShown(value: string | null | undefined): value is string {
  if (value == null) return false
  const v = value.trim()
  return v !== '' && v.toLowerCase() !== 'unknown'
}

interface Props {
  character: Character | null
  onClose: () => void
}

export function CharacterModal({ character, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const pressedOnBackdrop = useRef(false)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (character && !dialog.open) dialog.showModal()
    if (!character && dialog.open) dialog.close()
  }, [character])

  const episodes = character?.episode?.length
  const fields: [string, string | null | undefined][] = character
    ? [
        ['Status', character.status],
        ['Species', character.species],
        ['Gender', character.gender],
        ['Origin', character.origin?.name],
        ['Location', character.location?.name],
        ['Episodes', episodes ? String(episodes) : null],
      ]
    : []
  const visible = fields.filter(([, v]) => isShown(v))

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onMouseDown={(e) => {
        pressedOnBackdrop.current = e.target === ref.current
      }}
      onClick={(e) => {
        if (pressedOnBackdrop.current && e.target === ref.current) onClose()
        pressedOnBackdrop.current = false
      }}
      aria-label={character && isShown(character.name) ? character.name : 'Character details'}
      className="m-auto max-h-[90vh] w-[min(28rem,calc(100vw-2rem))] overflow-hidden rounded-xl bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-black/60 dark:bg-slate-800 dark:text-white"
    >
      {character && (
        <div className="relative max-h-[90vh] overflow-y-auto">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-2 right-2 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-emerald-400"
          >
            ✕
          </button>
          {isShown(character.image) && (
            <img
              src={character.image}
              alt={isShown(character.name) ? character.name : ''}
              className="aspect-square w-full object-cover"
            />
          )}
          <div className="p-5">
            {isShown(character.name) && <h2 className="text-2xl font-bold">{character.name}</h2>}
            <dl className="mt-4 space-y-2 text-sm">
              {visible.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4">
                  <dt className="text-slate-500 dark:text-slate-400">{label}</dt>
                  <dd className="flex items-center gap-2 text-right font-medium">
                    {label === 'Status' && (
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${statusColor[character.status] ?? 'bg-slate-400'}`}
                      />
                    )}
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}
    </dialog>
  )
}
