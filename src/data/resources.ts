import type { Affinity } from './types'

export interface Stock {
  level: number
  energy: number
  gems: number
  silver: number
  brews: Record<Affinity, number>
  barrels: number
  c2: number
  c3: number
  c4: number
  c5: number
  feasts: number
  tomesRare: number
  tomesEpic: number
  tomesLegendary: number
  tomesMythic: number
}

// From the account file you uploaded (1 Dec 2026).
export const START_STOCK: Stock = {
  level: 27,
  energy: 102000,
  gems: 8920,
  silver: 63000000,
  brews: { Force: 667, Magic: 555, Spirit: 520, Void: 566 },
  barrels: 1,
  c2: 37,
  c3: 67,
  c4: 82,
  c5: 17,
  feasts: 3,
  tomesRare: 25,
  tomesEpic: 115,
  tomesLegendary: 13,
  tomesMythic: 0,
}

// Total XP from level 1 to max for each rank (Ayumilove leveling guide).
export const XP_TO_MAX: Record<number, number> = { 1: 22761, 2: 81326, 3: 200681, 4: 449082, 5: 963806, 6: 2010669 }
// XP per brew of the champion's own affinity (Plarium patch notes).
export const XP_PER_BREW = 18500
export const brewsFor = (rank: number) => Math.ceil(XP_TO_MAX[rank] / XP_PER_BREW)

export type Path = 'barrel' | 'feast' | 'chickens' | 'craft'
export const PATH_LABEL: Record<Path, string> = {
  barrel: 'XP Barrel',
  feast: 'Feast',
  chickens: '5★ chickens',
  craft: 'Chickens and crafted food',
}

// Build queue in plan order (Champions page): the core seven, then the "next" tier.
// Core champions use the Barrel, Feasts and 5★ chickens you own; everyone after them uses chickens and crafted food.
export const QUEUE: { id: string; path: Path }[] = [
  { id: 'hierophant-lazarius', path: 'barrel' },
  { id: 'big-un', path: 'chickens' },
  { id: 'gnut', path: 'chickens' },
  { id: 'maneater', path: 'feast' },
  { id: 'demytha', path: 'feast' },
  { id: 'geomancer', path: 'feast' },
  { id: 'ninja', path: 'chickens' },
  { id: 'seeker', path: 'craft' },
  { id: 'tayrel', path: 'craft' },
  { id: 'royal-guard', path: 'craft' },
  { id: 'coldheart', path: 'craft' },
  { id: 'helicath', path: 'craft' },
  { id: 'scyl-of-the-drakes', path: 'craft' },
  { id: 'visix-the-unbowed', path: 'craft' },
  { id: 'corvis-the-corruptor', path: 'craft' },
  { id: 'valeria', path: 'craft' },
  { id: 'loki-the-deceiver', path: 'craft' },
  { id: 'artak', path: 'craft' },
  { id: 'seer', path: 'craft' },
]

// HellHades counts about 20 runs of Brutal 12-3 to max a 3★ and 44 for a 4★ (three food slots per run).
// The 2★ figure is scaled from the same XP per run.
export const RUNS_TO_MAX: Record<number, number> = { 2: 8, 3: 20, 4: 44 }
export const ENERGY_PER_RUN = 8
// Crafting one 5★ food from a 2★ Market champion: level it, rank it with two 2★ chickens,
// level again, rank with three 3★ chickens, level again, rank with four 4★ chickens.
export const CRAFT_COST = { c2: 2, c3: 3, c4: 4 }

export const TOME_PLAN = {
  epic: [
    { id: 'maneater', n: 11 },
    { id: 'demytha', n: 15 },
    { id: 'geomancer', n: 15 },
    { id: 'seeker', n: 9 },
    { id: 'tayrel', n: 12 },
    { id: 'royal-guard', n: 12 },
    { id: 'seer', n: 6 },
  ],
  legendary: [
    { id: 'gnut', n: 12 },
    { id: 'ninja', n: 1 },
  ],
  rare: [{ id: 'coldheart', n: 12 }],
  mythic: [] as { id: string; n: number }[],
}
