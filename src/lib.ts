import champsJson from './data/champions.json'
import type { Champion, RatingKey, Tier } from './data/types'
import { PLAN } from './data/plan'
import { TEAM_GROUPS } from './data/teams'
import type { AppState } from './store'

export const CHAMPS = champsJson as Champion[]
export const BY_ID: Record<string, Champion> = Object.fromEntries(CHAMPS.map((c) => [c.id, c]))

export const BASE_RANK: Record<Champion['rarity'], number> = { Mythical: 6, Legendary: 5, Epic: 4, Rare: 3 }
export const rankOf = (s: AppState, id: string) => s.champs[id]?.rank ?? BASE_RANK[BY_ID[id]?.rarity ?? 'Epic']
export const isMaxed = (s: AppState, id: string) => rankOf(s, id) === 6 && !!s.champs[id]?.lv60

export const TIER_ORDER: Record<Tier, number> = { core: 0, next: 1, later: 2, situational: 3, vault: 4 }
export const tierOf = (id: string): Tier => PLAN[id]?.tier ?? 'situational'

export const ayuUrl = (id: string) => `https://ayumilove.net/raid-shadow-legends-${id}-skill-mastery-equip-guide/`
export const hhUrl = (id: string) => `https://hellhades.com/raid/champions/${id}/`
export const gestalUrl = (id: string) => `https://gestal.gg/champions/${id}`

// Which teams use a champion (slot or alternate).
export const USAGE: Record<string, { team: string; group: string; as: 'slot' | 'alt' }[]> = (() => {
  const m: Record<string, { team: string; group: string; as: 'slot' | 'alt' }[]> = {}
  for (const g of TEAM_GROUPS)
    for (const t of g.teams) {
      for (const sl of t.slots) (m[sl.id] ||= []).push({ team: t.title, group: g.id, as: 'slot' })
      for (const a of t.alternates || []) (m[a.id] ||= []).push({ team: t.title, group: g.id, as: 'alt' })
    }
  return m
})()

export function bestAreas(c: Champion, n = 4): RatingKey[] {
  const keys = Object.keys(c.r) as RatingKey[]
  return keys
    .filter((k) => (c.r[k] ?? 0) >= 4 && !k.startsWith('dt') && !k.endsWith('Keep'))
    .sort((a, b) => (c.r[b] ?? 0) - (c.r[a] ?? 0))
    .slice(0, n)
}

export const roleText = (role: string) => (role.toUpperCase() === 'HP' ? 'HP' : role.toLowerCase())

export const fmt = (n: number) => n.toLocaleString('en-US')
export const compact = (n: number) =>
  n >= 1e6 ? `${(n / 1e6).toFixed(n % 1e6 === 0 ? 0 : 1)}M` : n >= 1e4 ? `${Math.round(n / 1e3)}k` : fmt(n)
