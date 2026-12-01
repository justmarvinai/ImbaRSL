import { useRef, useState } from 'react'
import { useApp } from '../App'
import { freshState, normalize, type AppState } from '../store'

type Msg = { kind: 'ok' | 'err'; text: string } | null

export function Backup({ replace }: { replace: (s: AppState) => void }) {
  const { state } = useApp()
  const [msg, setMsg] = useState<Msg>(null)
  const [paste, setPaste] = useState('')
  const [showRaw, setShowRaw] = useState(false)
  const [confirmReset, setConfirmReset] = useState(false)
  const rawRef = useRef<HTMLTextAreaElement>(null)
  const json = JSON.stringify(state, null, 1)

  const ticked = Object.values(state.tasks).filter(Boolean).length
  const ranked = Object.keys(state.champs).length

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(json)
      setMsg({ kind: 'ok', text: 'Copied. Paste it into a note or a message to yourself.' })
    } catch {
      setShowRaw(true)
      setMsg({ kind: 'err', text: 'This browser blocked the clipboard. The backup is shown below: select it all and copy it.' })
      setTimeout(() => rawRef.current?.select(), 0)
    }
  }

  const load = (text: string) => {
    try {
      const parsed = JSON.parse(text)
      if (!parsed || typeof parsed !== 'object' || !('tasks' in parsed) || !('champs' in parsed)) {
        setMsg({ kind: 'err', text: 'That text is not a backup from this planner. Copy the whole backup, including the first and last brace.' })
        return
      }
      replace(normalize(parsed))
      setPaste('')
      setMsg({ kind: 'ok', text: 'Backup loaded. Your ticks, ranks and stock are restored.' })
    } catch {
      setMsg({ kind: 'err', text: 'That text is not valid JSON. Copy the whole backup, including the first and last brace.' })
    }
  }

  const onFile = (f: File | undefined) => {
    if (!f) return
    f.text().then(load, () => setMsg({ kind: 'err', text: 'That file could not be read. Try pasting its contents instead.' }))
  }

  return (
    <section className="band">
      <div className="wrap narrow">
        <div className="sec-head">
          <h2>Backup</h2>
          <p>
            Your progress lives in this browser only: {ticked} roadmap tasks ticked, {ranked} champions with a recorded
            status. Copy a backup to move it to another device or keep it safe.
          </p>
        </div>

        {msg && (
          <p className={`notice ${msg.kind}`} role="status">
            {msg.text}
          </p>
        )}

        <div className="backup-block">
          <h3>Copy your progress</h3>
          <div className="row">
            <button type="button" className="btn" onClick={copy}>
              Copy backup
            </button>
            <button type="button" className="btn ghost" onClick={() => setShowRaw((v) => !v)} aria-expanded={showRaw}>
              {showRaw ? 'Hide backup text' : 'Show backup text'}
            </button>
          </div>
          {showRaw && <textarea ref={rawRef} className="raw" readOnly value={json} rows={8} aria-label="Backup text" />}
        </div>

        <div className="backup-block">
          <h3>Restore a backup</h3>
          <label className="field">
            <span>Paste backup text</span>
            <textarea id="restore-text" rows={5} value={paste} onChange={(e) => setPaste(e.target.value)} placeholder='{"v":1,"tasks":…}' />
          </label>
          <div className="row">
            <button type="button" className="btn" disabled={!paste.trim()} onClick={() => load(paste)}>
              Restore from text
            </button>
            <label className="btn ghost file-btn">
              Restore from a file
              <input type="file" accept=".json,.txt,application/json,text/plain" onChange={(e) => onFile(e.target.files?.[0])} />
            </label>
          </div>
        </div>

        <div className="backup-block danger">
          <h3>Start over</h3>
          <p className="muted">Clears every tick, rank and stock change and puts back the numbers from your account file.</p>
          {confirmReset ? (
            <div className="row">
              <button
                type="button"
                className="btn danger"
                onClick={() => {
                  replace(freshState())
                  setConfirmReset(false)
                  setMsg({ kind: 'ok', text: 'Everything is back to the 1 December starting point.' })
                }}
              >
                Yes, clear my progress
              </button>
              <button type="button" className="btn ghost" onClick={() => setConfirmReset(false)}>
                Keep my progress
              </button>
            </div>
          ) : (
            <button type="button" className="btn ghost" onClick={() => setConfirmReset(true)}>
              Clear my progress
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
