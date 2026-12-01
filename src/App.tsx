import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { useAppState, type AppState, type Update } from './store'
import { Start } from './views/Start'
import { Roadmap } from './views/Roadmap'
import { Roster } from './views/Roster'
import { Teams } from './views/Teams'
import { Resources } from './views/Resources'
import { Farming } from './views/Farming'
import { Routine } from './views/Routine'
import { Sources } from './views/Sources'
import { Backup } from './views/Backup'
import { ChampionDrawer } from './views/ChampionDrawer'

const VIEWS = [
  { id: 'start', label: 'Start' },
  { id: 'roadmap', label: 'Roadmap' },
  { id: 'champions', label: 'Champions' },
  { id: 'teams', label: 'Teams' },
  { id: 'resources', label: 'Resources' },
  { id: 'farming', label: 'Gear and energy' },
  { id: 'routine', label: 'Daily and events' },
  { id: 'sources', label: 'Sources' },
  { id: 'backup', label: 'Backup' },
] as const
type ViewId = (typeof VIEWS)[number]['id']

interface Ctx {
  state: AppState
  update: Update
  openChamp: (id: string) => void
  go: (v: ViewId) => void
}
const AppCtx = createContext<Ctx | null>(null)
export const useApp = () => {
  const c = useContext(AppCtx)
  if (!c) throw new Error('App context missing')
  return c
}

const readHash = (): ViewId => {
  const h = (typeof location !== 'undefined' ? location.hash : '').replace('#', '')
  return (VIEWS.find((v) => v.id === h)?.id ?? 'start') as ViewId
}

export default function App() {
  const [state, update, setState] = useAppState()
  const [view, setView] = useState<ViewId>(readHash)
  const [champ, setChamp] = useState<string | null>(null)

  useEffect(() => {
    const on = () => {
      setView(readHash())
      setChamp(null)
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])

  const go = useCallback((v: ViewId) => {
    if (location.hash !== `#${v}`) location.hash = v
    setView(v)
    setChamp(null)
    window.scrollTo({ top: 0 })
  }, [])

  const ctx: Ctx = { state, update, openChamp: setChamp, go }

  return (
    <AppCtx.Provider value={ctx}>
      <header className="masthead">
        <div className="wrap mast-in">
          <div className="mast-title">
            <h1>Raid account plan</h1>
            <p>
              Level {state.stock.level}, low spender, 117 champions. Researched on 1 December 2026 for patch 11.90
              from HellHades, Ayumilove and DeadwoodJedi.
            </p>
          </div>
          <nav className="tabs" aria-label="Sections">
            {VIEWS.map((v) => (
              <a
                key={v.id}
                href={`#${v.id}`}
                className={view === v.id ? 'tab on' : 'tab'}
                aria-current={view === v.id ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault()
                  go(v.id)
                }}
              >
                {v.label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main id="main">
        {view === 'start' && <Start />}
        {view === 'roadmap' && <Roadmap />}
        {view === 'champions' && <Roster />}
        {view === 'teams' && <Teams />}
        {view === 'resources' && <Resources />}
        {view === 'farming' && <Farming />}
        {view === 'routine' && <Routine />}
        {view === 'sources' && <Sources />}
        {view === 'backup' && <Backup replace={setState} />}
      </main>
      <footer className="foot">
        <div className="wrap">
          <p>
            Ratings: Ayumilove (one page per champion). Builds and book values: HellHades. Speed tunes: DeadwoodJedi.
            Your ticks and ranks are saved in this browser only; use Backup to move them.
          </p>
          <p>Unofficial fan planner. RAID: Shadow Legends is a trademark of Plarium.</p>
        </div>
      </footer>
      {champ && <ChampionDrawer id={champ} onClose={() => setChamp(null)} />}
    </AppCtx.Provider>
  )
}
