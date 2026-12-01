import { useApp } from '../App'
import { DAILY, EVENTS, WEEKLY } from '../data/roadmap'
import { today, weekOf } from '../store'
import { Src } from '../components/Bits'

const ARBITER_TRAPS = [
  { name: 'Upgrade a Champion to Rank 5', tip: 'Not retroactive: keep one cheap epic below Rank 5 until the mission is active.' },
  { name: 'Upgrade a Champion to Level 50', tip: 'Not retroactive: leave one Rank 5 champion short of level 50.' },
  { name: 'Ascend a Champion to level 5 of Ascension', tip: 'Not retroactive: hold one champion at ascension 4.' },
  { name: 'Upgrade 2 Affinity Bonuses to Level 4', tip: 'Save Great Hall medals for two affinities instead of spreading them.' },
]

export function Routine() {
  const { state, update } = useApp()
  const day = today()
  const week = weekOf()
  const dailyDone = state.daily.day === day ? state.daily.done : {}
  const weeklyDone = state.weekly.week === week ? state.weekly.done : {}

  const toggleDaily = (id: string) =>
    update((s) => {
      const done = s.daily.day === day ? s.daily.done : {}
      return { ...s, daily: { day, done: { ...done, [id]: !done[id] } } }
    })
  const toggleWeekly = (id: string) =>
    update((s) => {
      const done = s.weekly.week === week ? s.weekly.done : {}
      return { ...s, weekly: { week, done: { ...done, [id]: !done[id] } } }
    })

  const dCount = DAILY.filter((d) => dailyDone[d.id]).length
  const wCount = WEEKLY.filter((w) => weeklyDone[w.id]).length
  const dayLabel = new Date(day + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <>
      <section className="band">
        <div className="wrap two-col">
          <div className="routine">
            <div className="sec-head">
              <h2>Today</h2>
              <p>
                {dayLabel}. {dCount} of {DAILY.length} done. The list clears itself each new day.
              </p>
            </div>
            <ul className="tasklist big">
              {DAILY.map((d) => (
                <li key={d.id} className={dailyDone[d.id] ? 'done' : ''}>
                  <label className="check">
                    <input type="checkbox" checked={!!dailyDone[d.id]} onChange={() => toggleDaily(d.id)} />
                    <span>{d.text}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
          <div className="routine">
            <div className="sec-head">
              <h2>This week</h2>
              <p>
                {wCount} of {WEEKLY.length} done. Clears every Monday.
              </p>
            </div>
            <ul className="tasklist big">
              {WEEKLY.map((w) => (
                <li key={w.id} className={weeklyDone[w.id] ? 'done' : ''}>
                  <label className="check">
                    <input type="checkbox" checked={!!weeklyDone[w.id]} onChange={() => toggleWeekly(w.id)} />
                    <span>{w.text}</span>
                  </label>
                </li>
              ))}
            </ul>
            <p className="team-src">
              <Src ids={['dwj-beginner', 'gb-1190', 'inteleria-chimera', 'hh-arbiter']} />
            </p>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <div className="sec-head">
            <h2>Events and dates</h2>
            <p>What is running as of 1 December 2026 and what it means for this account.</p>
          </div>
          <ol className="events">
            {EVENTS.map((e) => (
              <li key={e.title}>
                <div className="ev-when">{e.when}</div>
                <div className="ev-body">
                  <h3>{e.title}</h3>
                  <p>{e.text}</p>
                  <Src ids={e.src} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="sec-head">
            <h2>Arbiter missions that punish rushing</h2>
            <p>HellHades flags these as missions to plan around. Check your mission list before you rank or ascend.</p>
          </div>
          <ul className="traps">
            {ARBITER_TRAPS.map((t) => (
              <li key={t.name}>
                <b>{t.name}</b>
                <span>{t.tip}</span>
              </li>
            ))}
          </ul>
          <p className="team-src">
            <Src ids={['hh-arbiter', 'inteleria-arbiter']} />
          </p>
        </div>
      </section>
    </>
  )
}
