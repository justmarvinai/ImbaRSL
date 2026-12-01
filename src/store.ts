import { useCallback, useEffect, useRef, useState } from 'react'
import { START_STOCK, type Stock } from './data/resources'

export interface ChampState {
  rank?: number
  lv60?: boolean
  asc?: number
  booked?: boolean
  mastery?: boolean
  geared?: boolean
}

export interface AppState {
  v: 1
  tasks: Record<string, boolean>
  champs: Record<string, ChampState>
  daily: { day: string; done: Record<string, boolean> }
  weekly: { week: string; done: Record<string, boolean> }
  stock: Stock
  updated: string
}

const KEY = 'rsl-plan-v1'

export const today = () => new Date().toISOString().slice(0, 10)
export const weekOf = (d = new Date()) => {
  const x = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
  const day = (x.getUTCDay() + 6) % 7
  x.setUTCDate(x.getUTCDate() - day)
  return x.toISOString().slice(0, 10)
}

export const freshState = (): AppState => ({
  v: 1,
  tasks: {},
  champs: {},
  daily: { day: today(), done: {} },
  weekly: { week: weekOf(), done: {} },
  stock: structuredClone(START_STOCK),
  updated: new Date().toISOString(),
})

export function normalize(raw: unknown): AppState {
  const base = freshState()
  if (!raw || typeof raw !== 'object') return base
  const r = raw as Partial<AppState>
  const s: AppState = {
    ...base,
    tasks: typeof r.tasks === 'object' && r.tasks ? r.tasks : {},
    champs: typeof r.champs === 'object' && r.champs ? r.champs : {},
    daily: r.daily && typeof r.daily.day === 'string' ? r.daily : base.daily,
    weekly: r.weekly && typeof r.weekly.week === 'string' ? r.weekly : base.weekly,
    stock: { ...base.stock, ...(r.stock || {}), brews: { ...base.stock.brews, ...(r.stock?.brews || {}) } },
    updated: typeof r.updated === 'string' ? r.updated : base.updated,
  }
  if (s.daily.day !== today()) s.daily = { day: today(), done: {} }
  if (s.weekly.week !== weekOf()) s.weekly = { week: weekOf(), done: {} }
  return s
}

function load(): AppState {
  try {
    const t = localStorage.getItem(KEY)
    return t ? normalize(JSON.parse(t)) : freshState()
  } catch {
    return freshState()
  }
}

export function useAppState() {
  const [state, setState] = useState<AppState>(load)
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* storage unavailable: the plan still works for this visit */
    }
  }, [state])
  const update = useCallback((fn: (s: AppState) => AppState) => {
    setState((prev) => ({ ...fn(prev), updated: new Date().toISOString() }))
  }, [])
  return [state, update, setState] as const
}

export type Update = (fn: (s: AppState) => AppState) => void
