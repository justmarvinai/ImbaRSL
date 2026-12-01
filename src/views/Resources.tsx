import { useMemo } from 'react'
import { useApp } from '../App'
import type { Affinity } from '../data/types'
import { ENERGY_PER_RUN, PATH_LABEL, RUNS_TO_MAX, TOME_PLAN, type Stock } from '../data/resources'
import { BY_ID, compact, fmt } from '../lib'
import { simulate, type Row, type Status } from '../sim'
import { Aff, Src, Stars } from '../components/Bits'

const AFFS: Affinity[] = ['Magic', 'Spirit', 'Void', 'Force']

type NumKey = Exclude<keyof Stock, 'brews'>
const FIELDS: { title: string; items: { k: NumKey | `brews.${Affinity}`; label: string }[] }[] = [
  {
    title: 'Account',
    items: [
      { k: 'level', label: 'Account level' },
      { k: 'energy', label: 'Energy' },
      { k: 'gems', label: 'Gems' },
      { k: 'silver', label: 'Silver' },
    ],
  },
  {
    title: 'XP',
    items: [
      { k: 'brews.Magic', label: 'Magic brews' },
      { k: 'brews.Spirit', label: 'Spirit brews' },
      { k: 'brews.Void', label: 'Void brews' },
      { k: 'brews.Force', label: 'Force brews' },
      { k: 'barrels', label: 'XP Barrels' },
    ],
  },
  {
    title: 'Food',
    items: [
      { k: 'c2', label: '2★ chickens' },
      { k: 'c3', label: '3★ chickens' },
      { k: 'c4', label: '4★ chickens' },
      { k: 'c5', label: '5★ chickens' },
      { k: 'feasts', label: 'Feasts' },
    ],
  },
  {
    title: 'Tomes',
    items: [
      { k: 'tomesRare', label: 'Rare tomes' },
      { k: 'tomesEpic', label: 'Epic tomes' },
      { k: 'tomesLegendary', label: 'Legendary tomes' },
      { k: 'tomesMythic', label: 'Mythical tomes' },
    ],
  },
]

const STATUS: Record<Status, string> = {
  done: 'Done',
  ready: 'Covered',
  'short-brews': 'Food covered, level in Minotaur',
  'short-food': 'Waiting for food',
  'short-both': 'Waiting for food',
}

const listNames = (ids: string[]) => {
  const n = ids.map((id) => BY_ID[id].name)
  return n.length < 2 ? n.join('') : `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}`
}

function foodText(r: Row) {
  if (r.usedPath === 'barrel') return r.rank === 6 ? 'None: starts at Rank 6' : 'None'
  if (r.usedPath === 'feast') return 'One Feast at max level'
  if (r.food.length === 0) return 'None'
  return r.food
    .map((f) => {
      const parts = []
      if (f.fromChickens) parts.push(`${f.fromChickens} chicken${f.fromChickens > 1 ? 's' : ''}`)
      if (f.crafted) parts.push(`${f.crafted} crafted`)
      if (f.short) parts.push(`${f.short} missing`)
      return `${f.k}★ ×${f.need}: ${parts.join(', ')}`
    })
    .join('; ')
}

function Meter({ have, need, aff }: { have: number; need: number; aff: Affinity }) {
  const max = Math.max(have, need, 1)
  const used = Math.min(have, need)
  const spare = Math.max(0, have - need)
  const short = Math.max(0, need - have)
  return (
    <div className="meter" role="img" aria-label={`${aff}: need ${need}, have ${have}${short ? `, short ${short}` : `, ${spare} spare`}`}>
      <span className={`m-used aff-fill-${aff.toLowerCase()}`} style={{ width: `${(used / max) * 100}%` }} />
      {spare > 0 && <span className="m-spare" style={{ width: `${(spare / max) * 100}%` }} />}
      {short > 0 && <span className="m-short" style={{ width: `${(short / max) * 100}%` }} />}
    </div>
  )
}

export function Resources() {
  const { state, update, openChamp } = useApp()
  const stock = state.stock
  const sim = useMemo(() => simulate(state), [state])

  const setField = (k: string, v: number) => {
    const n = Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0
    update((s) => {
      if (k.startsWith('brews.')) {
        const a = k.slice(6) as Affinity
        return { ...s, stock: { ...s.stock, brews: { ...s.stock.brews, [a]: n } } }
      }
      return { ...s, stock: { ...s.stock, [k]: n } }
    })
  }
  const valueOf = (k: string) => (k.startsWith('brews.') ? stock.brews[k.slice(6) as Affinity] : (stock[k as NumKey] as number))

  const covered = sim.sixStarsCovered.filter((id) => !(state.champs[id]?.rank === 6 && state.champs[id]?.lv60))
  const firstWaiting = sim.rows.find((r) => r.status === 'short-food' || r.status === 'short-both')
  const brewShort = sim.rows.filter((r) => r.status === 'short-brews')
  const craftRuns = Math.ceil((sim.crafts * (RUNS_TO_MAX[2] + RUNS_TO_MAX[3] + RUNS_TO_MAX[4])) / 3)
  const masteryUnlocks = Math.floor(stock.gems / 800)

  const tomeRows: { key: 'epic' | 'legendary' | 'rare' | 'mythic'; label: string; have: number }[] = [
    { key: 'epic', label: 'Epic tomes', have: stock.tomesEpic },
    { key: 'legendary', label: 'Legendary tomes', have: stock.tomesLegendary },
    { key: 'rare', label: 'Rare tomes', have: stock.tomesRare },
    { key: 'mythic', label: 'Mythical tomes', have: stock.tomesMythic },
  ]

  return (
    <>
      <section className="band">
        <div className="wrap">
          <div className="sec-head">
            <h2>Resources</h2>
            <p>
              Your Tavern on 1 December, spent in plan order. After each rank-up, set the new stars on the champion and lower
              the chickens and brews you used here; every table on this page recalculates.
            </p>
          </div>

          <div className="headline">
            <p>
              Today’s stock gets <b>{covered.length}</b> champions to Rank 6 and level 60
              {covered.length ? ': ' : '.'}
              {covered.map((id, i) => (
                <span key={id}>
                  <button type="button" className="inline-name" onClick={() => openChamp(id)}>
                    {BY_ID[id].name}
                  </button>
                  {i < covered.length - 2 ? ', ' : i === covered.length - 2 ? ' and ' : '.'}
                </span>
              ))}
            </p>
            {(brewShort.length > 0 || firstWaiting) && (
              <p className="muted">
                {brewShort.length > 0 && (
                  <>
                    {listNames(brewShort.map((r) => r.id))} {brewShort.length > 1 ? 'have' : 'has'} the food but not all the
                    brews, so finish leveling in Minotaur’s Labyrinth.{' '}
                  </>
                )}
                {firstWaiting && (
                  <>
                    Next in line is {BY_ID[firstWaiting.id].name}, who is waiting for food. Enter new chickens above when they
                    arrive and the queue moves on.
                  </>
                )}
              </p>
            )}
          </div>

          <form className="stock" onSubmit={(e) => e.preventDefault()}>
            {FIELDS.map((g) => (
              <fieldset key={g.title}>
                <legend>{g.title}</legend>
                {g.items.map((f) => (
                  <label key={f.k} className="field">
                    <span>{f.label}</span>
                    <input
                      id={`stock-${f.k.replace('.', '-')}`}
                      type="number"
                      inputMode="numeric"
                      min={0}
                      value={valueOf(f.k)}
                      onChange={(e) => setField(f.k, e.target.valueAsNumber)}
                    />
                  </label>
                ))}
              </fieldset>
            ))}
          </form>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <div className="sec-head">
            <h2>The build queue</h2>
            <p>
              The core seven, the "next" tier and the first specialist (Artak), in build order. Brews are counted from level 1
              of the rank you recorded; food is the rank-up cost from there to Rank 6.
            </p>
          </div>
          <div className="scroll table-wrap">
            <table className="queue stack">
              <thead>
                <tr>
                  <th scope="col">Champion</th>
                  <th scope="col">Rank</th>
                  <th scope="col">Route to Rank 6</th>
                  <th scope="col" className="num">
                    Brews
                  </th>
                  <th scope="col">Food</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {sim.rows.map((r) => (
                  <tr key={r.id} className={`st-${r.status}`}>
                    <th scope="row">
                      <button type="button" className="name-btn" onClick={() => openChamp(r.id)}>
                        <Aff a={r.affinity} />
                        <span>{BY_ID[r.id].name}</span>
                      </button>
                    </th>
                    <td data-label="Rank">
                      <Stars n={r.rank} />
                    </td>
                    <td data-label="Route to Rank 6">{r.status === 'done' ? '–' : PATH_LABEL[r.usedPath]}</td>
                    <td className="num" data-label="Brews">
                      {r.status === 'done' ? '–' : r.brewsCovered < r.brews ? `${r.brewsCovered} of ${r.brews}` : r.brews}
                    </td>
                    <td className="food" data-label="Food">{r.status === 'done' ? '–' : foodText(r)}</td>
                    <td data-label="Status">
                      <span className={`status s-${r.status}`}>{STATUS[r.status]}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted small">
            Brew counts use 18,500 XP per matching brew (Plarium) and Ayumilove’s XP per rank: 25 brews for a 4★ to 40, 53
            for a 5★ to 50 and 109 for a 6★ to 60. A Feast only works at max level for the current rank. When a row runs out
            of brews, HellHades levels six-stars in Minotaur’s Labyrinth rather than the campaign: they collect mastery
            scrolls on the way.
          </p>
          <p className="team-src">
            <Src ids={['plarium-brew', 'ayu-leveling', 'plarium-tavern', 'hh-leveling']} />
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap two-col">
          <div>
            <div className="sec-head">
              <h2>Brews by affinity</h2>
              <p>What the queue asks of each affinity against what you hold.</p>
            </div>
            <ul className="meters">
              {AFFS.map((a) => {
                const have = stock.brews[a]
                const need = sim.brewsNeed[a]
                return (
                  <li key={a}>
                    <div className="meter-head">
                      <Aff a={a} full />
                      <span>
                        need <b>{fmt(need)}</b>, have <b>{fmt(have)}</b>
                        {need > have ? (
                          <>
                            , <span className="short-txt">short {fmt(need - have)}</span>
                          </>
                        ) : (
                          <>, {fmt(have - need)} spare</>
                        )}
                      </span>
                    </div>
                    <Meter have={have} need={need} aff={a} />
                  </li>
                )
              })}
            </ul>
            <p className="muted small">
              Filled: brews the queue uses. Light: spare brews. Hatched: the shortfall to level in Minotaur’s Labyrinth. Spare Force brews are
              best kept for Force champions you build later.
            </p>
          </div>

          <div>
            <div className="sec-head">
              <h2>Food pipeline</h2>
              <p>One crafted 5★ food is a 2★ champion from the Market, ranked up three times with your chickens.</p>
            </div>
            <ol className="pipe">
              <li>
                <b>2★ to 3★</b>: level to 20, feed two 2★ chickens
              </li>
              <li>
                <b>3★ to 4★</b>: level to 30, feed three 3★ chickens
              </li>
              <li>
                <b>4★ to 5★</b>: level to 40, feed four 4★ chickens
              </li>
            </ol>
            <dl className="facts">
              <dt>Crafted 5★ food the queue uses</dt>
              <dd>{sim.crafts}</dd>
              <dt>Further crafts your leftover chickens allow</dt>
              <dd>{sim.craftsPossible}</dd>
              <dt>Chickens left after the queue</dt>
              <dd>
                2★ {sim.left.c2}, 3★ {sim.left.c3}, 4★ {sim.left.c4}, 5★ {sim.left.c5}
              </dd>
              <dt>Energy to level the crafted food</dt>
              <dd>
                about {fmt(craftRuns)} runs of 12-3, {fmt(craftRuns * ENERGY_PER_RUN)} energy of your {compact(stock.energy)}
              </dd>
            </dl>
            <p className="muted small">
              Energy is not your limit; 4★ chickens are. Each 5★ to 6★ rank-up takes five 5★ food. Run counts: HellHades,
              about 20 runs to max a 3★ and 44 for a 4★, three food per run.
            </p>
            <p className="team-src">
              <Src ids={['hh-leveling', 'hh-newplayer', 'ayu-leveling']} />
            </p>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap two-col">
          <div>
            <div className="sec-head">
              <h2>Skill tomes</h2>
              <p>Tomes match the champion’s rarity. Tick "Key skills booked" in a champion’s page when done.</p>
            </div>
            <div className="tomes">
              {tomeRows.map((t) => {
                const plan = TOME_PLAN[t.key]
                const planned = plan.reduce((n, x) => n + x.n, 0)
                return (
                  <div key={t.key} className="tome">
                    <h3>
                      {t.label}
                      <span>
                        {planned} planned of {t.have}, {Math.max(0, t.have - planned)} in reserve
                      </span>
                    </h3>
                    {plan.length === 0 ? (
                      <p className="muted small">None needed: Lazarius is your only Mythical and you hold no Mythical tomes.</p>
                    ) : (
                      <ul>
                        {plan.map((x) => (
                          <li key={x.id} className={state.champs[x.id]?.booked ? 'done' : ''}>
                            <button type="button" className="inline-name" onClick={() => openChamp(x.id)}>
                              {BY_ID[x.id].name}
                            </button>
                            <span>{x.n}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )
              })}
            </div>
            <p className="team-src">
              <Src ids={['hh-champions', 'ayu-champs']} />
            </p>
          </div>

          <div>
            <div className="sec-head">
              <h2>Gems, silver and energy</h2>
              <p>Rules from HellHades’ new player guide, applied to your numbers.</p>
            </div>
            <dl className="facts big">
              <dt>Gems: {fmt(stock.gems)}</dt>
              <dd>
                About {masteryUnlocks} mastery unlocks at 800 each. HellHades: gems go to masteries first, not to shards.
              </dd>
              <dt>Silver: {compact(stock.silver)}</dt>
              <dd>
                Upgrade artifacts mostly during Artifact Enhancement events. The 2★ Market champions for crafted food also cost
                silver, so keep a cushion.
              </dd>
              <dt>Energy: {compact(stock.energy)}</dt>
              <dd>
                About {fmt(Math.floor(stock.energy / ENERGY_PER_RUN))} Brutal 12-3 runs. Energy only refills on its own up
                to a cap, so spend a steady amount daily and keep a reserve for event tournaments.
              </dd>
            </dl>
            <p className="team-src">
              <Src ids={['hh-newplayer', 'allthings-lvl', 'hh-6star']} />
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
