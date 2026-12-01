import type { Affinity } from './data/types'
import { QUEUE, CRAFT_COST, brewsFor, type Path, type Stock } from './data/resources'
import { BY_ID, rankOf } from './lib'
import type { AppState } from './store'

export type Status = 'done' | 'ready' | 'short-brews' | 'short-food' | 'short-both'

export interface Row {
  id: string
  path: Path
  usedPath: Path
  rank: number
  affinity: Affinity
  brews: number
  brewsCovered: number
  food: { k: number; need: number; fromChickens: number; crafted: number; short: number }[]
  crafted: number
  status: Status
}

export interface Sim {
  rows: Row[]
  brewsNeed: Record<Affinity, number>
  brewsLeft: Record<Affinity, number>
  crafts: number
  craftsPossible: number
  left: { c2: number; c3: number; c4: number; c5: number; feasts: number; barrels: number }
  sixStarsCovered: string[]
}

const sumBrews = (from: number) => {
  let n = 0
  for (let r = from; r <= 6; r++) n += brewsFor(r)
  return n
}

// Walks the build queue in order and spends your stock the way the roadmap does.
export function simulate(state: AppState, stock: Stock = state.stock): Sim {
  const brewsLeft = { ...stock.brews }
  const brewsNeed: Record<Affinity, number> = { Magic: 0, Force: 0, Spirit: 0, Void: 0 }
  let { c2, c3, c4, c5, feasts, barrels } = stock
  let crafts = 0
  const rows: Row[] = []

  for (const q of QUEUE) {
    const c = BY_ID[q.id]
    if (!c) continue
    const rank = rankOf(state, q.id)
    const lv60 = !!state.champs[q.id]?.lv60
    const base: Omit<Row, 'status'> = {
      id: q.id,
      path: q.path,
      usedPath: q.path,
      rank,
      affinity: c.affinity,
      brews: 0,
      brewsCovered: 0,
      food: [],
      crafted: 0,
    }
    if (rank === 6 && lv60) {
      rows.push({ ...base, status: 'done' })
      continue
    }

    let path: Path = q.path
    if (path === 'barrel') {
      if (barrels > 0) barrels--
      else path = 'craft'
    } else if (path === 'feast' && rank < 6) {
      if (feasts > 0) feasts--
      else path = 'craft'
    }

    const brews = path === 'barrel' ? 0 : rank === 6 ? brewsFor(6) : path === 'feast' ? brewsFor(rank) + brewsFor(6) : sumBrews(rank)
    const covered = Math.min(brews, brewsLeft[c.affinity])
    brewsLeft[c.affinity] -= covered
    brewsNeed[c.affinity] += brews

    const food: Row['food'] = []
    let crafted = 0
    if (path !== 'feast' && path !== 'barrel') {
      for (let k = Math.max(rank, 1); k <= 5; k++) {
        const need = k
        let got = 0
        let made = 0
        if (k === 5) {
          const take = Math.min(need, c5)
          c5 -= take
          got = take
          while (got + made < need && c4 >= CRAFT_COST.c4 && c3 >= CRAFT_COST.c3 && c2 >= CRAFT_COST.c2) {
            c4 -= CRAFT_COST.c4
            c3 -= CRAFT_COST.c3
            c2 -= CRAFT_COST.c2
            made++
          }
        } else if (k === 4) {
          got = Math.min(need, c4)
          c4 -= got
        } else if (k === 3) {
          got = Math.min(need, c3)
          c3 -= got
        } else if (k === 2) {
          got = Math.min(need, c2)
          c2 -= got
        }
        crafted += made
        food.push({ k, need, fromChickens: got, crafted: made, short: need - got - made })
        // A champion stuck at this rank cannot use higher-rank food yet.
        if (need - got - made > 0) break
      }
    }
    crafts += crafted
    const brewShort = covered < brews
    const foodShort = food.some((f) => f.short > 0)
    rows.push({
      ...base,
      usedPath: path,
      brews,
      brewsCovered: covered,
      food,
      crafted,
      status: brewShort && foodShort ? 'short-both' : brewShort ? 'short-brews' : foodShort ? 'short-food' : 'ready',
    })
  }

  const craftsPossible = Math.min(Math.floor(c4 / CRAFT_COST.c4), Math.floor(c3 / CRAFT_COST.c3), Math.floor(c2 / CRAFT_COST.c2))
  return {
    rows,
    brewsNeed,
    brewsLeft,
    crafts,
    craftsPossible,
    left: { c2, c3, c4, c5, feasts, barrels },
    sixStarsCovered: rows.filter((r) => r.status === 'ready' || r.status === 'short-brews').map((r) => r.id),
  }
}
