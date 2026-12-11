import type { CharacterStatus } from '../api/characters'

export const statusColor: Record<CharacterStatus, string> = {
  Alive: 'bg-emerald-500',
  Dead: 'bg-red-500',
  unknown: 'bg-slate-400',
}
