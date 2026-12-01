import { SOURCES } from '../data/sources'

const ORDER = ['HellHades', 'Ayumilove', 'DeadwoodJedi', 'Plarium', 'RAID (official)', 'RSLTools', 'Gestal GG', 'Inteleria', 'Gameboost', 'Allthings.how', 'Alucare']

export function Sources() {
  const bySite = new Map<string, [string, (typeof SOURCES)[string]][]>()
  for (const [k, s] of Object.entries(SOURCES)) {
    if (!bySite.has(s.site)) bySite.set(s.site, [])
    bySite.get(s.site)!.push([k, s])
  }
  const sites = [...bySite.keys()].sort((a, b) => {
    const ia = ORDER.indexOf(a)
    const ib = ORDER.indexOf(b)
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib)
  })

  return (
    <section className="band">
      <div className="wrap">
        <div className="sec-head">
          <h2>Sources</h2>
          <p>
            Every recommendation in this plan points back to one of these pages. Research date: 1 December 2026, current
            patch 11.90.
          </p>
        </div>

        <div className="method">
          <h3>How the plan was put together</h3>
          <ul>
            <li>
              <b>Ratings</b> for all 117 champions come from each champion’s Ayumilove page (33 content areas, 1–5). The
              HellHades tier list loads its ratings in the browser and could not be read reliably, so HellHades is used for
              builds, book values and guides instead.
            </li>
            <li>
              <b>Builds</b> (stats, sets, which skills to book) come from HellHades champion pages, falling back to
              Ayumilove where HellHades has no page.
            </li>
            <li>
              <b>Demon Lord tunes</b> and stat targets are DeadwoodJedi’s. Always confirm speeds in the DeadwoodJedi
              calculator.
            </li>
            <li>
              <b>Game numbers</b> (brew XP, Feast and XP Barrel rules, set locations) come from Plarium; event dates from the
              official RAID site.
            </li>
            <li>
              <b>RSLTools and Gestal</b> are tools rather than rating sites: RSLTools for gear optimising and the event
              calendar, Gestal for exact skill text. Neither publishes tier ratings, so neither changed a ranking here.
            </li>
            <li>
              Where sources disagreed, the newer page won, and Plarium’s own tables beat third-party summaries for drop
              locations.
            </li>
          </ul>
        </div>

        <div className="src-grid">
          {sites.map((site) => (
            <section key={site} className="src-site-card">
              <h3>{site}</h3>
              <ul>
                {bySite.get(site)!.map(([k, s]) => (
                  <li key={k}>
                    <a href={s.url} target="_blank" rel="noreferrer">
                      {s.label}
                    </a>
                    {s.date ? <span className="muted"> ({s.date})</span> : null}
                    <p>{s.used}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}
