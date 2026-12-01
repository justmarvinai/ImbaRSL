import type { Affinity, Tier } from '../data/types'
import { TIER_LABEL } from '../data/plan'
import { SOURCES } from '../data/sources'

export function Aff({ a, full }: { a: Affinity; full?: boolean }) {
  return (
    <span className={`aff aff-${a.toLowerCase()}`} title={`${a} affinity`}>
      <i aria-hidden="true" />
      {full ? a : a[0]}
    </span>
  )
}

export function TierChip({ t }: { t: Tier }) {
  return <span className={`tier tier-${t}`}>{TIER_LABEL[t]}</span>
}

const STAR = 'M12 2.6l2.8 6.1 6.6.7-4.9 4.5 1.4 6.5L12 17.1l-5.9 3.3 1.4-6.5L2.6 9.4l6.6-.7z'

export function Stars({ n, onSet, label }: { n: number; onSet?: (r: number) => void; label?: string }) {
  return (
    <span className="stars" role={onSet ? 'group' : 'img'} aria-label={label ?? `Rank ${n} of 6`}>
      {[1, 2, 3, 4, 5, 6].map((i) =>
        onSet ? (
          <button
            key={i}
            type="button"
            className={i <= n ? 'star on' : 'star'}
            aria-label={`Set rank ${i}`}
            aria-pressed={i <= n}
            onClick={() => onSet(i)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={STAR} />
            </svg>
          </button>
        ) : (
          <svg key={i} viewBox="0 0 24 24" className={i <= n ? 'star on' : 'star'} aria-hidden="true">
            <path d={STAR} />
          </svg>
        ),
      )}
    </span>
  )
}

export function Src({ ids }: { ids?: string[] }) {
  if (!ids?.length) return null
  const bySite = new Map<string, string[]>()
  for (const k of ids) {
    const s = SOURCES[k]
    if (!s) continue
    if (!bySite.has(s.site)) bySite.set(s.site, [])
    bySite.get(s.site)!.push(k)
  }
  return (
    <span className="src">
      {[...bySite.entries()].map(([site, keys]) => (
        <span key={site} className="src-site">
          {site}:{' '}
          {keys.map((k, i) => (
            <span key={k}>
              <a href={SOURCES[k].url} target="_blank" rel="noreferrer">
                {SOURCES[k].label}
              </a>
              {i < keys.length - 1 ? ', ' : ''}
            </span>
          ))}
        </span>
      ))}
    </span>
  )
}

export function Rating({ v }: { v: number | null | undefined }) {
  if (v == null) return <span className="rt rt-na" aria-label="not rated">–</span>
  return <span className={`rt rt-${v}`}>{v}</span>
}
