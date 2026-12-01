import { useApp } from '../App'
import { PLACES, SETS } from '../data/gear'
import { HH, PLAN } from '../data/plan'
import { TEAM_GROUPS } from '../data/teams'
import { BY_ID, TIER_ORDER, compact, tierOf } from '../lib'
import { Aff, Src } from '../components/Bits'
import { requestTeamTab } from './Teams'

const setTokens = (s: string) =>
  s
    .replace(/Base form:/i, '')
    .split(/[,/→]/)
    .map((x) => x.trim())
    .filter(Boolean)

// Champions in your build tiers whose HellHades PvE sets include the given set.
const wearers = (match: string[]) =>
  Object.keys(HH)
    .filter((id) => BY_ID[id] && ['core', 'next', 'later'].includes(tierOf(id)))
    .filter((id) => setTokens(HH[id].sets).some((t) => match.includes(t)))
    .sort((a, b) => TIER_ORDER[tierOf(a)] - TIER_ORDER[tierOf(b)] || (PLAN[a]?.order ?? 99) - (PLAN[b]?.order ?? 99))

const groupOfTeam = (teamId: string) => TEAM_GROUPS.find((g) => g.teams.some((t) => t.id === teamId))?.id

export function Farming() {
  const { state, openChamp, go } = useApp()
  const energy = state.stock.energy

  return (
    <>
      <section className="band">
        <div className="wrap two-col wide-left">
          <div>
            <div className="sec-head">
              <h2>Where your energy goes</h2>
              <p>
                You have {compact(energy)} energy banked. Spend it in this order, and only on stages your team clears on
                auto every time.
              </p>
            </div>
            <ol className="priority">
              <li>
                <b>Brutal 12-3 with Big ’Un</b> whenever the build queue on the Resources page needs food leveled. Three
                food slots per run, 8 energy each. Not Nightmare: 16 energy a run, much tougher waves, slower runs.
              </li>
              <li>
                <b>Dragon’s Lair to stage 13</b>, the first stage with 6★ gear, then farm Speed sets.
              </li>
              <li>
                <b>Spider’s Den toward stage 20</b> for accessories and silver. AoE carries you through stage 14.
              </li>
              <li>
                <b>Fire Knight and Ice Golem</b> up to the first stage you cannot auto; farm Savage and Regeneration from
                month 2.
              </li>
              <li>
                <b>Event tournaments</b>: when one rewards a dungeon you already farm, spend your reserve there.
              </li>
            </ol>
            <p className="team-src">
              <Src ids={['hh-gear-new', 'hh-newplayer', 'hh-leveling', 'ayu-spider', 'hh-6star']} />
            </p>
          </div>
          <aside className="rules">
            <h3>Rules that save energy</h3>
            <ul>
              <li>Never spend energy on content you cannot beat repeatedly.</li>
              <li>
                Energy only refills on its own up to a cap, so spend some every day and keep your banked energy for
                tournaments.
              </li>
              <li>Prepare food before Champion Training events and tournaments, without delaying important rank-ups.</li>
              <li>Upgrade artifacts with silver mostly during Artifact Enhancement events.</li>
              <li>Core gear to +12 now; artifacts can go to +16 from account level 40.</li>
            </ul>
            <p className="team-src">
              <Src ids={['hh-newplayer', 'hh-6star', 'allthings-lvl']} />
            </p>
          </aside>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <div className="sec-head">
            <h2>What each place is for</h2>
            <p>Open team jumps to the team for that place on the Teams page.</p>
          </div>
          <div className="scroll table-wrap">
            <table className="places stack">
              <thead>
                <tr>
                  <th scope="col">Place</th>
                  <th scope="col">What it gives you</th>
                  <th scope="col">When</th>
                  <th scope="col">Team</th>
                </tr>
              </thead>
              <tbody>
                {PLACES.map((p) => {
                  const g = p.team ? groupOfTeam(p.team) : undefined
                  return (
                    <tr key={p.name}>
                      <th scope="row">{p.name}</th>
                      <td data-label="What it gives you">{p.drops}</td>
                      <td data-label="When">
                        {p.when} <Src ids={p.src} />
                      </td>
                      <td data-label="Team">
                        {g ? (
                          <button
                            type="button"
                            className="link-btn"
                            onClick={() => {
                              requestTeamTab(g, p.team)
                              go('teams')
                            }}
                          >
                            Open team
                          </button>
                        ) : (
                          <span className="muted">–</span>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="sec-head">
            <h2>Sets your champions want</h2>
            <p>
              Who wants each set comes from the HellHades PvE build of every champion you plan to build. Locations are
              Plarium’s; verdicts are HellHades’ 2025 set review.
            </p>
          </div>
          <div className="scroll table-wrap">
            <table className="sets stack">
              <thead>
                <tr>
                  <th scope="col">Set</th>
                  <th scope="col">Where it drops</th>
                  <th scope="col">Who in your plan wears it</th>
                  <th scope="col">Verdict</th>
                </tr>
              </thead>
              <tbody>
                {SETS.map((s) => {
                  const who = wearers(s.match)
                  return (
                    <tr key={s.name}>
                      <th scope="row">{s.name}</th>
                      <td data-label="Where it drops">{s.where}</td>
                      <td data-label="Who in your plan wears it">
                        {who.length === 0 ? (
                          <span className="muted">Nobody yet</span>
                        ) : (
                          <ul className="chips tight">
                            {who.map((id) => (
                              <li key={id}>
                                <button type="button" className="chip small" onClick={() => openChamp(id)}>
                                  <Aff a={BY_ID[id].affinity} />
                                  {BY_ID[id].name}
                                </button>
                              </li>
                            ))}
                          </ul>
                        )}
                      </td>
                      <td data-label="Verdict">
                        {s.verdict} <Src ids={s.src} />
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}
