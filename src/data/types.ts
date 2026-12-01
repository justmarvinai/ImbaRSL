export type Affinity = 'Magic' | 'Force' | 'Spirit' | 'Void'
export type Tier = 'core' | 'next' | 'later' | 'situational' | 'vault'

export type RatingKey =
  | 'campaign' | 'arenaDef' | 'arenaOff' | 'demonLord' | 'hydra' | 'chimera' | 'factionWars'
  | 'minotaur' | 'spider' | 'fireKnight' | 'dragon' | 'iceGolem' | 'ironTwins' | 'sandDevil' | 'shogun'
  | 'spiderHard' | 'fkHard' | 'dragonHard' | 'igHard'
  | 'arcaneKeep' | 'voidKeep' | 'forceKeep' | 'spiritKeep' | 'magicKeep'
  | 'dtFloors' | 'dtMagmaDragon' | 'dtNetherSpider' | 'dtFrostSpider' | 'dtScarabKing'
  | 'dtGriffin' | 'dtEternalDragon' | 'dtDreadhorn' | 'dtDarkFae'

export interface Champion {
  id: string
  name: string
  faction: string
  rarity: 'Mythical' | 'Legendary' | 'Epic' | 'Rare'
  role: string
  affinity: Affinity
  ayuRank: string
  usability: string
  tomes: string
  obtain: string
  r: Record<RatingKey, number | null>
  rNote: string | null
  kit: string
  blessings: string
  sets: string
  stats: string
  masteries: string
  score: number
}

export interface PlanEntry {
  tier: Tier
  order?: number
  why: string
}

export interface HHInfo {
  updated: string
  value: string
  priority: string
  stats: string
  sets: string
  summary: string
}

export interface Slot {
  id: string
  role: string
  why: string
  lead?: boolean
  speed?: string
}

export interface Team {
  id: string
  title: string
  goal: string
  slots: Slot[]
  alternates?: { id: string; note: string }[]
  notes?: string[]
  sources: string[]
  tune?: { label: string; rows: { id: string; speed: string; note?: string }[]; extra?: string[] }
}

export interface Task {
  id: string
  text: string
  detail?: string
  src?: string[]
}

export interface Phase {
  id: string
  name: string
  when: string
  goal: string
  tasks: Task[]
}
