import { useApp } from '../App'
import { PHASES, UNLOCKS } from '../data/roadmap'
import { Src } from '../components/Bits'

export function Roadmap() {
  const { state, update } = useApp()
  const toggle = (id: string) => update((s) => ({ ...s, tasks: { ...s.tasks, [id]: !s.tasks[id] } }))
  const total = PHASES.reduce((n, p) => n + p.tasks.length, 0)
  const done = PHASES.reduce((n, p) => n + p.tasks.filter((t) => state.tasks[t.id]).length, 0)
  const lvl = state.stock.level

  return (
    <section className="band">
      <div className="wrap">
        <div className="sec-head">
          <h2>Roadmap</h2>
          <p>
            Seven stages from today to year one, in order. {done} of {total} tasks done. Ticks are saved in this browser.
          </p>
        </div>
        <div className="road-layout">
          <nav className="phase-index" aria-label="Stages">
            <ol>
              {PHASES.map((p, i) => {
                const d = p.tasks.filter((t) => state.tasks[t.id]).length
                return (
                  <li key={p.id}>
                    <a href={`#roadmap`} onClick={(e) => { e.preventDefault(); document.getElementById(p.id)?.scrollIntoView({ behavior: 'smooth' }) }}>
                      <span className="pi-num">{i + 1}</span>
                      <span>
                        {p.name}
                        <em>
                          {p.when}, {d}/{p.tasks.length}
                        </em>
                      </span>
                    </a>
                  </li>
                )
              })}
            </ol>
            <div className="gates">
              <h3>Account level gates</h3>
              <ul>
                {UNLOCKS.map((u) => (
                  <li key={u.level} className={lvl >= u.level ? 'open' : ''}>
                    <span className="gate-lv">{u.level}</span>
                    <span>{u.text}</span>
                  </li>
                ))}
              </ul>
              <p className="muted small">You are level {lvl}. Change it on the Resources page.</p>
            </div>
          </nav>
          <div className="phases">
            {PHASES.map((p, i) => {
              const d = p.tasks.filter((t) => state.tasks[t.id]).length
              return (
                <article key={p.id} id={p.id} className={`phase${d === p.tasks.length ? ' complete' : ''}`}>
                  <header>
                    <span className="phase-num">{i + 1}</span>
                    <div>
                      <h3>
                        {p.name} <span className="when">{p.when}</span>
                      </h3>
                      <p>{p.goal}</p>
                    </div>
                    <span className="phase-count">
                      {d}/{p.tasks.length}
                    </span>
                  </header>
                  <ul className="tasks">
                    {p.tasks.map((t) => (
                      <li key={t.id} className={state.tasks[t.id] ? 'done' : ''}>
                        <label className="check">
                          <input type="checkbox" checked={!!state.tasks[t.id]} onChange={() => toggle(t.id)} />
                          <span className="task-text">{t.text}</span>
                        </label>
                        {t.detail && <p className="task-detail">{t.detail}</p>}
                        <Src ids={t.src} />
                      </li>
                    ))}
                  </ul>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
