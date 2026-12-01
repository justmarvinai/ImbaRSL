import { useApp } from '../App'
import { PHASES } from '../data/roadmap'
import { TEAM_GROUPS } from '../data/teams'
import { PLAN } from '../data/plan'
import { Aff, Stars } from '../components/Bits'
import { BY_ID, rankOf, isMaxed, CHAMPS, tierOf } from '../lib'
import { requestTeamTab } from './Teams'

const CORE = Object.entries(PLAN)
  .filter(([, p]) => p.tier === 'core')
  .sort((a, b) => (a[1].order ?? 99) - (b[1].order ?? 99))
  .map(([id]) => id)

const PATH: Record<string, string> = {
  'hierophant-lazarius': 'XP Barrel to 60',
  'big-un': 'Five 5★ chickens',
  gnut: 'Five 5★ chickens',
  ninja: 'Five 5★ chickens',
  maneater: 'Feast at level 40',
  demytha: 'Feast at level 40',
  geomancer: 'Feast at level 40',
}
const JOB: Record<string, string> = {
  'hierophant-lazarius': 'Leader everywhere',
  'big-un': 'Campaign farmer',
  gnut: 'Boss control',
  ninja: 'Boss damage',
  maneater: 'Unkillable',
  demytha: 'Block Damage',
  geomancer: 'Burn and reflect',
}

const GLANCE: { label: string; team: string; group: string }[] = [
  { label: 'Campaign farmer', team: 'farmer', group: 'campaign' },
  { label: 'Demon Lord now', team: 'dl-traditional', group: 'demon-lord' },
  { label: 'Demon Lord target', team: 'dl-ninjacateater', group: 'demon-lord' },
  { label: 'Hydra', team: 'hydra-main', group: 'hydra' },
  { label: 'Chimera', team: 'chimera-main', group: 'chimera' },
  { label: 'Arena offense', team: 'arena-offense', group: 'arena' },
]

export function Start() {
  const { state, update, openChamp, go } = useApp()
  const prog = PHASES.map((p) => {
    const done = p.tasks.filter((t) => state.tasks[t.id]).length
    return { ...p, done, total: p.tasks.length }
  })
  const currentIdx = Math.max(0, prog.findIndex((p) => p.done < p.total))
  const allDone = prog.every((p) => p.done === p.total)
  const nextTasks = PHASES.flatMap((p) => p.tasks.map((t) => ({ ...t, phase: p.name }))).filter((t) => !state.tasks[t.id]).slice(0, 6)
  const vaultCount = CHAMPS.filter((c) => tierOf(c.id) === 'vault').length

  const setRank = (id: string, r: number) =>
    update((s) => ({ ...s, champs: { ...s.champs, [id]: { ...s.champs[id], rank: r } } }))
  const toggle60 = (id: string) =>
    update((s) => ({ ...s, champs: { ...s.champs, [id]: { ...s.champs[id], lv60: !s.champs[id]?.lv60 } } }))
  const toggleTask = (id: string) => update((s) => ({ ...s, tasks: { ...s.tasks, [id]: !s.tasks[id] } }))

  return (
    <>
      <section className="road-band" aria-labelledby="road-h">
        <div className="wrap">
          <div className="road-head">
            <h2 id="road-h">{allDone ? 'Every stage of the road is done' : `You are on stage ${currentIdx + 1}: ${prog[currentIdx].name}`}</h2>
            <p>{allDone ? 'Re-check the vault after each balance patch.' : prog[currentIdx].goal}</p>
          </div>
          <ol className="road">
            {prog.map((p, i) => {
              const st = p.done === p.total ? 'done' : i === currentIdx ? 'here' : 'ahead'
              return (
                <li key={p.id} className={`stop ${st}`}>
                  <button type="button" className="stop-btn" onClick={() => go('roadmap')} aria-label={`${p.name}, ${p.when}, ${p.done} of ${p.total} done`}>
                    <svg className="crest" viewBox="0 0 40 46" aria-hidden="true">
                      <path d="M20 2 37 8v15c0 10-7 17-17 21C10 40 3 33 3 23V8z" />
                      <text x="20" y="28" textAnchor="middle">{i + 1}</text>
                    </svg>
                    {st === 'here' && (
                      <svg className="token" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 2.6l2.8 6.1 6.6.7-4.9 4.5 1.4 6.5L12 17.1l-5.9 3.3 1.4-6.5L2.6 9.4l6.6-.7z" />
                      </svg>
                    )}
                    <span className="stop-name">{p.name}</span>
                    <span className="stop-when">{p.when}</span>
                    <span className="stop-bar" aria-hidden="true">
                      <span style={{ width: `${(p.done / p.total) * 100}%` }} />
                    </span>
                    <span className="stop-count">
                      {p.done}/{p.total}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      <section className="band">
        <div className="wrap start-grid">
          <div>
            <div className="sec-head">
              <h2>The core seven</h2>
              <p>Everything you need for Rank 6 is already in your Tavern. Tap a star to record a rank, tick level 60 when done.</p>
            </div>
            <ul className="banners">
              {CORE.map((id) => {
                const c = BY_ID[id]
                const r = rankOf(state, id)
                const maxed = isMaxed(state, id)
                return (
                  <li key={id} className={`banner aff-bg-${c.affinity.toLowerCase()}${maxed ? ' maxed' : ''}`}>
                    <button type="button" className="banner-name" onClick={() => openChamp(id)}>
                      {c.name}
                    </button>
                    <span className="banner-meta">
                      <Aff a={c.affinity} full /> {c.rarity}
                    </span>
                    <span className="banner-job">{JOB[id]}</span>
                    <Stars n={r} onSet={(n) => setRank(id, n)} label={`${c.name} rank`} />
                    <label className="check small">
                      <input type="checkbox" checked={!!state.champs[id]?.lv60} onChange={() => toggle60(id)} />
                      <span>Level 60</span>
                    </label>
                    <span className="banner-path">{PATH[id]}</span>
                  </li>
                )
              })}
            </ul>
          </div>
          <aside className="next" aria-labelledby="next-h">
            <h2 id="next-h">Do this next</h2>
            {nextTasks.length === 0 ? (
              <p className="muted">Every roadmap task is ticked. Review the vault after the next balance patch.</p>
            ) : (
              <ul className="tasklist">
                {nextTasks.map((t) => (
                  <li key={t.id}>
                    <label className="check">
                      <input type="checkbox" checked={!!state.tasks[t.id]} onChange={() => toggleTask(t.id)} />
                      <span>
                        {t.text}
                        <em>{t.phase}</em>
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            )}
            <button type="button" className="btn ghost" onClick={() => go('roadmap')}>
              Open the full roadmap
            </button>
          </aside>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <div className="sec-head">
            <h2>Your teams at a glance</h2>
            <p>
              Full reasons, alternates and speeds are on the Teams page. {vaultCount} champions are marked "don’t invest"
              on the Champions page.
            </p>
          </div>
          <div className="glance">
            {GLANCE.map((g) => {
              const t = TEAM_GROUPS.find((x) => x.id === g.group)!.teams.find((x) => x.id === g.team)!
              return (
                <div key={g.team} className="glance-row">
                  <button
                    type="button"
                    className="glance-label"
                    onClick={() => {
                      requestTeamTab(g.group)
                      go('teams')
                    }}
                  >
                    {g.label}
                  </button>
                  <ul className="chips">
                    {t.slots.map((s) => (
                      <li key={s.id}>
                        <button type="button" className={`chip${s.lead ? ' lead' : ''}`} onClick={() => openChamp(s.id)}>
                          <Aff a={BY_ID[s.id].affinity} />
                          {BY_ID[s.id].name}
                          {s.lead ? <span className="lead-tag">lead</span> : null}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
