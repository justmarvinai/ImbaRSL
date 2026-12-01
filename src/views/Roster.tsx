import { useMemo, useState } from 'react'
import { useApp } from '../App'
import { CHAMPS, TIER_ORDER, tierOf, rankOf, roleText } from '../lib'
import { TABLE_COLS, AREA_LABEL, AREA_SHORT } from '../data/areas'
import { TIER_HELP, TIER_LABEL, PLAN } from '../data/plan'
import type { Affinity, RatingKey, Tier } from '../data/types'
import { Aff, Rating, Stars, TierChip } from '../components/Bits'

type SortKey = 'plan' | 'name' | 'score' | RatingKey
const TIERS: Tier[] = ['core', 'next', 'later', 'situational', 'vault']
const AFFS: Affinity[] = ['Magic', 'Force', 'Spirit', 'Void']

export function Roster() {
  const { state, openChamp } = useApp()
  const [q, setQ] = useState('')
  const [tier, setTier] = useState<Tier | 'all'>('all')
  const [aff, setAff] = useState<Affinity | 'all'>('all')
  const [rar, setRar] = useState<string>('all')
  const [sort, setSort] = useState<SortKey>('plan')

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase()
    const list = CHAMPS.filter(
      (c) =>
        (tier === 'all' || tierOf(c.id) === tier) &&
        (aff === 'all' || c.affinity === aff) &&
        (rar === 'all' || c.rarity === rar) &&
        (!needle || c.name.toLowerCase().includes(needle) || c.faction.toLowerCase().includes(needle) || c.kit.toLowerCase().includes(needle)),
    )
    const byPlan = (a: (typeof CHAMPS)[number], b: (typeof CHAMPS)[number]) =>
      TIER_ORDER[tierOf(a.id)] - TIER_ORDER[tierOf(b.id)] || (PLAN[a.id]?.order ?? 99) - (PLAN[b.id]?.order ?? 99) || b.score - a.score
    return [...list].sort((a, b) => {
      if (sort === 'plan') return byPlan(a, b)
      if (sort === 'name') return a.name.localeCompare(b.name)
      if (sort === 'score') return b.score - a.score || byPlan(a, b)
      return (b.r[sort] ?? 0) - (a.r[sort] ?? 0) || byPlan(a, b)
    })
  }, [q, tier, aff, rar, sort])

  const counts = Object.fromEntries(TIERS.map((t) => [t, CHAMPS.filter((c) => tierOf(c.id) === t).length])) as Record<Tier, number>

  const th = (key: SortKey, label: string, title?: string) => (
    <th scope="col" aria-sort={sort === key ? (key === 'name' || key === 'plan' ? 'ascending' : 'descending') : 'none'} className={key !== 'name' && key !== 'plan' ? 'num' : undefined}>
      <button type="button" className={sort === key ? 'sort on' : 'sort'} onClick={() => setSort(key)} title={title ?? `Sort by ${label}`}>
        {label}
      </button>
    </th>
  )

  return (
    <section className="band">
      <div className="wrap">
        <div className="sec-head">
          <h2>Champions</h2>
          <p>
            All 117 of yours, with the plan’s verdict and Ayumilove’s 1–5 ratings. "All-round" is a weighted average of those
            ratings with Demon Lord counted three times and Hydra twice. Select a name for kit, build and status.
          </p>
        </div>

        <div className="tier-key">
          {TIERS.map((t) => (
            <button key={t} type="button" className={`tier-card${tier === t ? ' on' : ''}`} onClick={() => setTier(tier === t ? 'all' : t)} aria-pressed={tier === t}>
              <span className="tk-top">
                <TierChip t={t} />
                <b>{counts[t]}</b>
              </span>
              <span className="tk-help">{TIER_HELP[t]}</span>
            </button>
          ))}
        </div>

        <div className="filters">
          <label className="field">
            <span>Search</span>
            <input id="roster-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, faction or skill effect" />
          </label>
          <label className="field">
            <span>Plan</span>
            <select id="roster-tier" value={tier} onChange={(e) => setTier(e.target.value as Tier | 'all')}>
              <option value="all">All tiers</option>
              {TIERS.map((t) => (
                <option key={t} value={t}>
                  {TIER_LABEL[t]}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Affinity</span>
            <select id="roster-aff" value={aff} onChange={(e) => setAff(e.target.value as Affinity | 'all')}>
              <option value="all">All affinities</option>
              {AFFS.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Rarity</span>
            <select id="roster-rar" value={rar} onChange={(e) => setRar(e.target.value)}>
              <option value="all">All rarities</option>
              <option>Mythical</option>
              <option>Legendary</option>
              <option>Epic</option>
              <option>Rare</option>
            </select>
          </label>
          <p className="muted small count">
            {rows.length} shown
          </p>
        </div>

        <div className="scroll table-wrap">
          <table className="roster">
            <thead>
              <tr>
                {th('name', 'Champion')}
                {th('plan', 'Plan')}
                <th scope="col">Yours</th>
                {th('score', 'All-round', 'Weighted Ayumilove average')}
                {TABLE_COLS.map((k) => (
                  <th key={k} scope="col" className="num">
                    <button type="button" className={sort === k ? 'sort on' : 'sort'} onClick={() => setSort(k)} title={`Sort by ${AREA_LABEL[k]}`}>
                      {AREA_SHORT[k]}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => (
                <tr key={c.id} className={`row-${tierOf(c.id)}`}>
                  <th scope="row">
                    <button type="button" className="name-btn" onClick={() => openChamp(c.id)}>
                      <Aff a={c.affinity} />
                      <span>
                        {c.name}
                        <em>
                          {c.rarity} {roleText(c.role)}, {c.faction}
                        </em>
                      </span>
                    </button>
                  </th>
                  <td>
                    <TierChip t={tierOf(c.id)} />
                  </td>
                  <td>
                    <Stars n={rankOf(state, c.id)} />
                  </td>
                  <td className="num">{c.score.toFixed(1)}</td>
                  {TABLE_COLS.map((k) => (
                    <td key={k} className="num">
                      <Rating v={c.r[k]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="muted small">
          Column key: DL Demon Lord, Hyd Hydra, Chi Chimera, Spi Spider, FK Fire Knight, Dra Dragon, IG Ice Golem, A-off and
          A-def Arena, Camp Campaign. Every other area is in each champion’s page.
        </p>
      </div>
    </section>
  )
}
