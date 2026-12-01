import { useEffect, useRef } from 'react'
import { useApp } from '../App'
import { BY_ID, USAGE, ayuUrl, hhUrl, gestalUrl, rankOf, roleText, tierOf } from '../lib'
import { PLAN, HH } from '../data/plan'
import { AREA_GROUPS, AREA_LABEL } from '../data/areas'
import { Aff, Rating, Stars, TierChip } from '../components/Bits'
import type { ChampState } from '../store'

const splitKit = (kit: string) =>
  kit
    .split(/(?=\b(?:A1|A2|A3|A4|Passive|Aura)\b[^:.;]{0,40}:)/)
    .map((x) => x.trim().replace(/[;|]\s*$/, ''))
    .filter(Boolean)

export function ChampionDrawer({ id, onClose }: { id: string; onClose: () => void }) {
  const { state, update } = useApp()
  const c = BY_ID[id]
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, id])

  if (!c) return null
  const st = state.champs[id] || {}
  const set = (patch: Partial<ChampState>) => update((s) => ({ ...s, champs: { ...s.champs, [id]: { ...s.champs[id], ...patch } } }))
  const plan = PLAN[id]
  const hh = HH[id]
  const usage = USAGE[id] || []

  return (
    <div className="drawer-wrap" role="presentation" onClick={onClose}>
      <aside className="drawer" role="dialog" aria-modal="true" aria-labelledby="dr-h" onClick={(e) => e.stopPropagation()}>
        <header className={`drawer-head aff-bg-${c.affinity.toLowerCase()}`}>
          <div>
            <h2 id="dr-h">{c.name}</h2>
            <p>
              <Aff a={c.affinity} full /> {c.rarity} {roleText(c.role)}, {c.faction}
            </p>
          </div>
          <button ref={closeRef} type="button" className="close" onClick={onClose} aria-label="Close champion details">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </header>

        <div className="drawer-body">
          <section>
            <div className="plan-line">
              <TierChip t={tierOf(id)} />
              {plan?.order ? <span className="muted">Build order {plan.order}</span> : null}
              <span className="muted">Ayumilove rank {c.ayuRank}</span>
            </div>
            <p className="why">{plan?.why}</p>
          </section>

          <section className="dr-status">
            <h3>Your progress</h3>
            <div className="status-grid">
              <div>
                <span className="lbl">Rank</span>
                <Stars n={rankOf(state, id)} onSet={(r) => set({ rank: r })} label={`${c.name} rank`} />
              </div>
              <label className="field small">
                <span className="lbl">Ascension</span>
                <select id={`asc-${id}`} value={st.asc ?? 0} onChange={(e) => set({ asc: Number(e.target.value) })}>
                  {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} of 6
                    </option>
                  ))}
                </select>
              </label>
              {(
                [
                  ['lv60', 'Level 60'],
                  ['booked', 'Key skills booked'],
                  ['mastery', 'Masteries unlocked'],
                  ['geared', 'Geared for its job'],
                ] as const
              ).map(([k, label]) => (
                <label key={k} className="check small">
                  <input type="checkbox" checked={!!st[k]} onChange={() => set({ [k]: !st[k] })} />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </section>

          {usage.length > 0 && (
            <section>
              <h3>In your teams</h3>
              <ul className="usage">
                {usage.map((u, i) => (
                  <li key={i}>
                    {u.team}
                    {u.as === 'alt' ? <em> (alternate)</em> : null}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section>
            <h3>Kit in brief</h3>
            <ul className="kit">
              {splitKit(c.kit).map((k, i) => (
                <li key={i}>{k}</li>
              ))}
            </ul>
            <p className="muted small">Summarised from Ayumilove. Check exact numbers in game.</p>
          </section>

          <section>
            <h3>Ayumilove ratings</h3>
            {c.rNote && <p className="muted small">{c.rNote}</p>}
            {AREA_GROUPS.map((g) => (
              <div key={g.name} className="rgroup">
                <h4>{g.name}</h4>
                <ul>
                  {g.keys.map((k) => (
                    <li key={k}>
                      <span>{AREA_LABEL[k]}</span>
                      <Rating v={c.r[k]} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section>
            <h3>Build</h3>
            {hh && (
              <div className="build hh">
                <h4>HellHades (updated {hh.updated})</h4>
                <dl>
                  <dt>Book value</dt>
                  <dd>
                    {hh.value}, priority {hh.priority}
                  </dd>
                  <dt>PvE stats</dt>
                  <dd>{hh.stats}</dd>
                  <dt>PvE sets</dt>
                  <dd>{hh.sets}</dd>
                  <dt>Best at</dt>
                  <dd>{hh.summary}</dd>
                </dl>
              </div>
            )}
            <div className="build">
              <h4>Ayumilove</h4>
              <dl>
                <dt>Tomes to max</dt>
                <dd>{c.tomes}</dd>
                <dt>Sets</dt>
                <dd>{c.sets || '–'}</dd>
                <dt>Stats</dt>
                <dd>{c.stats || '–'}</dd>
                {c.masteries && (
                  <>
                    <dt>Masteries</dt>
                    <dd>{c.masteries}</dd>
                  </>
                )}
                <dt>Blessings</dt>
                <dd>{c.blessings || '–'}</dd>
                <dt>Obtained from</dt>
                <dd>{c.obtain}</dd>
              </dl>
            </div>
          </section>

          <section className="links">
            <a href={ayuUrl(id)} target="_blank" rel="noreferrer">
              Ayumilove guide
            </a>
            <a href={hhUrl(id)} target="_blank" rel="noreferrer">
              HellHades guide
            </a>
            <a href={gestalUrl(id)} target="_blank" rel="noreferrer">
              Gestal skill text
            </a>
          </section>
        </div>
      </aside>
    </div>
  )
}
