import { useEffect, useState } from 'react'
import { useApp } from '../App'
import { TEAM_GROUPS, CB_TARGETS } from '../data/teams'
import type { Affinity, RatingKey, Team } from '../data/types'
import { AREA_LABEL } from '../data/areas'
import { BY_ID, CHAMPS, TIER_ORDER, isMaxed, rankOf, tierOf } from '../lib'
import { Aff, Rating, Src, Stars, TierChip } from '../components/Bits'

// Other views can ask for a tab before navigating here.
let pendingTab: string | null = null
let pendingTeam: string | null = null
export const requestTeamTab = (id: string, team?: string) => {
  pendingTab = id
  pendingTeam = team ?? null
}

const MORE = 'more'
const TABS = [...TEAM_GROUPS.map((g) => ({ id: g.id, name: g.name })), { id: MORE, name: 'Keeps, hard modes, Doom Tower' }]

// Affinity triangle: the enemy affinity of each Keep, and which of your affinities hits it weak or strong.
const KEEP_ENEMY: Partial<Record<RatingKey, Affinity | null>> = {
  arcaneKeep: null,
  voidKeep: 'Void',
  forceKeep: 'Force',
  spiritKeep: 'Spirit',
  magicKeep: 'Magic',
}
const WEAK_VS: Record<Affinity, Affinity | null> = { Force: 'Magic', Magic: 'Spirit', Spirit: 'Force', Void: null }
const STRONG_VS: Record<Affinity, Affinity | null> = { Force: 'Spirit', Magic: 'Force', Spirit: 'Magic', Void: null }

const AUTO: { name: string; intro: string; keys: RatingKey[] }[] = [
  {
    name: 'Potion Keeps',
    intro: 'Awakening and ascension potions. Enemies in each affinity Keep share its affinity, so the list puts weak-hitting champions last.',
    keys: ['arcaneKeep', 'magicKeep', 'forceKeep', 'spiritKeep', 'voidKeep'],
  },
  {
    name: 'Hard-mode dungeons',
    intro: 'Months 3 to 6 on the roadmap. HellHades: hard mode pays better per energy once you clear it consistently.',
    keys: ['fkHard', 'igHard', 'spiderHard', 'dragonHard'],
  },
  {
    name: 'Doom Tower bosses',
    intro: 'Opens at account level 40. Build for a boss only when the tower blocks you.',
    keys: ['dtFloors', 'dtMagmaDragon', 'dtNetherSpider', 'dtFrostSpider', 'dtScarabKing', 'dtGriffin', 'dtEternalDragon', 'dtDreadhorn', 'dtDarkFae'],
  },
]

function topFor(key: RatingKey, n = 5) {
  const enemy = KEEP_ENEMY[key] ?? null
  return CHAMPS.filter((c) => tierOf(c.id) !== 'vault' && (c.r[key] ?? 0) >= 4)
    .map((c) => ({
      c,
      weak: !!enemy && WEAK_VS[enemy] === c.affinity,
      strong: !!enemy && STRONG_VS[enemy] === c.affinity,
    }))
    .sort(
      (a, b) =>
        (b.c.r[key] ?? 0) - (a.c.r[key] ?? 0) ||
        Number(a.weak) - Number(b.weak) ||
        Number(b.strong) - Number(a.strong) ||
        TIER_ORDER[tierOf(a.c.id)] - TIER_ORDER[tierOf(b.c.id)] ||
        b.c.score - a.c.score,
    )
    .slice(0, n)
}

function TeamCard({ t }: { t: Team }) {
  const { state, openChamp } = useApp()
  const ready = t.slots.filter((s) => isMaxed(state, s.id)).length
  return (
    <article className="team" id={`team-${t.id}`}>
      <header className="team-head">
        <div>
          <h3>{t.title}</h3>
          <p>{t.goal}</p>
        </div>
        <span className={`ready${ready === t.slots.length ? ' all' : ''}`}>
          {ready} of {t.slots.length} at Rank 6, level 60
        </span>
      </header>

      <ol className={`slots n${t.slots.length}`}>
        {t.slots.map((s) => {
          const c = BY_ID[s.id]
          return (
            <li key={s.id} className="slot">
              <div className={`slot-head aff-bg-${c.affinity.toLowerCase()}`}>
                <button type="button" className="slot-name" onClick={() => openChamp(s.id)}>
                  {c.name}
                </button>
                {s.lead && <span className="lead-tag">lead</span>}
              </div>
              <div className="slot-body">
                <p className="slot-role">
                  <Aff a={c.affinity} /> {s.role}
                </p>
                {s.speed && (
                  <p className="slot-speed">
                    Speed <b>{s.speed}</b>
                  </p>
                )}
                <Stars n={rankOf(state, s.id)} />
                <p className="slot-why">{s.why}</p>
              </div>
            </li>
          )
        })}
      </ol>

      {t.alternates && t.alternates.length > 0 && (
        <div className="alts">
          <h4>Swaps and alternates</h4>
          <ul>
            {t.alternates.map((a) => {
              const c = BY_ID[a.id]
              return (
                <li key={a.id}>
                  <button type="button" className="inline-name" onClick={() => openChamp(a.id)}>
                    <Aff a={c.affinity} />
                    {c.name}
                  </button>
                  <span>{a.note}</span>
                </li>
              )
            })}
          </ul>
        </div>
      )}

      {t.tune && (
        <div className="tune">
          <h4>{t.tune.label}</h4>
          <ul>
            {t.tune.rows.map((r) =>
              r.speed.startsWith('deadwoodjedi.info') ? (
                <li key={r.id}>
                  <a href={`https://${r.speed}`} target="_blank" rel="noreferrer">
                    {r.id} calculator
                  </a>
                  {r.note ? <span> {r.note}</span> : null}
                </li>
              ) : (
                <li key={r.id}>
                  {BY_ID[r.id]?.name ?? r.id}: {r.speed}
                  {r.note ? <span> {r.note}</span> : null}
                </li>
              ),
            )}
          </ul>
          {t.tune.extra?.map((x, i) => (
            <p key={i} className="muted small">
              {x}
            </p>
          ))}
        </div>
      )}

      {t.notes && t.notes.length > 0 && (
        <ul className="notes">
          {t.notes.map((n, i) => (
            <li key={i}>{n}</li>
          ))}
        </ul>
      )}
      <p className="team-src">
        <Src ids={t.sources} />
      </p>
    </article>
  )
}

function CbTargets() {
  return (
    <div className="cb-targets">
      <h3>Stat targets by difficulty</h3>
      <p className="muted small">
        DeadwoodJedi’s minimums for a traditional team: Speed and Accuracy on every champion, DEF on the ones the boss hits.
      </p>
      <div className="scroll">
        <table className="mini">
          <thead>
            <tr>
              <th scope="col">Difficulty</th>
              <th scope="col" className="num">
                Speed
              </th>
              <th scope="col" className="num">
                Accuracy
              </th>
              <th scope="col" className="num">
                DEF
              </th>
            </tr>
          </thead>
          <tbody>
            {CB_TARGETS.map((r) => (
              <tr key={r.diff}>
                <th scope="row">{r.diff}</th>
                <td className="num">{r.spd}</td>
                <td className="num">{r.acc}</td>
                <td className="num">{r.def}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="team-src">
        <Src ids={['dwj-beginner']} />
      </p>
    </div>
  )
}

function AutoLists() {
  const { state, openChamp } = useApp()
  return (
    <>
      <p className="lede">
        These lists are built from Ayumilove’s rating for each area: your highest-rated champions (4 or 5), with "don’t
        invest" champions left out and, on ties, the plan’s build order first. They rank individuals, not synergy, so take
        Lazarius or a healer as the fifth slot if none is listed.
      </p>
      {AUTO.map((g) => (
        <section key={g.name} className="auto-group">
          <h3>{g.name}</h3>
          <p className="muted">{g.intro}</p>
          <div className="auto-grid">
            {g.keys.map((k) => {
              const list = topFor(k)
              const enemy = KEEP_ENEMY[k]
              return (
                <div key={k} className="auto-card">
                  <h4>{AREA_LABEL[k]}</h4>
                  {enemy !== undefined && (
                    <p className="muted small">
                      {enemy === null
                        ? 'Mixed enemy affinities.'
                        : enemy === 'Void'
                          ? 'Void enemies: no affinity advantage either way.'
                          : `${enemy} enemies: ${STRONG_VS[enemy]} champions hit strong, ${WEAK_VS[enemy]} champions hit weak.`}
                    </p>
                  )}
                  {list.length === 0 ? (
                    <p className="muted small">Nobody you own is rated 4 or 5 here.</p>
                  ) : (
                    <ol className="auto-list">
                      {list.map(({ c, weak }) => (
                        <li key={c.id}>
                          <button type="button" className="inline-name" onClick={() => openChamp(c.id)}>
                            <Aff a={c.affinity} />
                            {c.name}
                          </button>
                          <span className="auto-meta">
                            <Rating v={c.r[k]} />
                            {weak && <span className="flag weak">weak hits</span>}
                                                        {isMaxed(state, c.id) ? <span className="flag ok">built</span> : <TierChip t={tierOf(c.id)} />}
                          </span>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              )
            })}
          </div>
        </section>
      ))}
      <p className="team-src">
        <Src ids={['ayu-champs', 'hh-ig-hard', 'hh-newplayer']} />
      </p>
    </>
  )
}

export function Teams() {
  const [tab, setTab] = useState<string>(() => {
    const t = pendingTab && TABS.some((x) => x.id === pendingTab) ? pendingTab : TABS[0].id
    pendingTab = null
    return t
  })
  const group = TEAM_GROUPS.find((g) => g.id === tab)

  useEffect(() => {
    if (!pendingTeam) return
    const id = pendingTeam
    pendingTeam = null
    requestAnimationFrame(() => document.getElementById(`team-${id}`)?.scrollIntoView({ block: 'start' }))
  }, [])

  return (
    <section className="band">
      <div className="wrap">
        <div className="sec-head">
          <h2>Teams</h2>
          <p>
            Every team uses champions you own. Each slot says why that champion is there and who said so. Stars show the
            rank you have recorded; select a name for the full build.
          </p>
        </div>

        <div className="subtabs" role="tablist" aria-label="Content">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls="team-panel"
              className={tab === t.id ? 'subtab on' : 'subtab'}
              onClick={() => setTab(t.id)}
            >
              {t.name}
            </button>
          ))}
        </div>

        <div id="team-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="team-panel">
          {group ? (
            <>
              <p className="lede">{group.intro}</p>
              {group.id === 'demon-lord' && <CbTargets />}
              {group.teams.map((t) => (
                <TeamCard key={t.id} t={t} />
              ))}
            </>
          ) : (
            <AutoLists />
          )}
        </div>
      </div>
    </section>
  )
}
