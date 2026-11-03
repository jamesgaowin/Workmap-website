import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Clock, Expand, Pause, Play, RotateCcw, Shrink } from 'lucide-react'
import './FocusingDemo.css'

const MIN_FOCUS = 5
const MAX_FOCUS = 90
const MIN_BREAK = 1
const MAX_BREAK = 30
const DEFAULT_FOCUS = 25
const DEFAULT_BREAK = 5
const DEMO_TASK = 'Draft Q2 project plan'

function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n))
}

/** Match product formatClock (seconds → mm:ss). */
function formatClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds))
  const m = Math.floor(s / 60)
  const r = s % 60
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`
}

function postHint() {
  const ua = typeof navigator === 'undefined' ? '' : navigator.userAgent
  return /Mac|iPhone|iPad/i.test(ua) ? '(CMD+ENTER)' : '(CTRL+ENTER)'
}

const SIGN_UP_URL = 'https://workmap.aim.link/sign_up'

function DemoSignUpNote({ className = '' }) {
  return (
    <p className={`wm-focus-demo-note${className ? ` ${className}` : ''}`}>
      <a href={SIGN_UP_URL} target="_blank" rel="noopener noreferrer">
        Sign up
      </a>{' '}
      to save comment.
      <br />
      Make every minutes count.
    </p>
  )
}

/** App FocusDial geometry helpers (minutes on a 60-minute clock). */
function point(minutes, radius) {
  const rad = (minutes / 60) * Math.PI * 2 - Math.PI / 2
  return [100 + Math.cos(rad) * radius, 100 + Math.sin(rad) * radius]
}

function handEnds(minutes, tip, tail) {
  const [x2, y2] = point(minutes, tip)
  const [x1, y1] = point(minutes + 30, tail)
  return { x1, y1, x2, y2 }
}

function FocusDial({
  uid,
  focusMinutes,
  breakMinutes,
  remainingSeconds,
  phase,
  running,
  idle,
}) {
  const totalPhase = phase === 'focus' ? focusMinutes * 60 : breakMinutes * 60
  const elapsedSec = Math.max(0, totalPhase - remainingSeconds)
  const phaseMinutes = elapsedSec / 60
  const minuteValue = phase === 'break' ? focusMinutes + phaseMinutes : phaseMinutes
  const secondValue = elapsedSec % 60
  const minute = handEnds(minuteValue, 58, 16)
  const second = handEnds(secondValue, 74, 20)
  const [wx, wy] = point(focusMinutes, 78)
  const [rx, ry] = point(focusMinutes + breakMinutes, 70)

  const ticks = Array.from({ length: 60 }, (_, i) => {
    const major = i % 5 === 0
    const [x1, y1] = point(i, major ? 80 : 84)
    const [x2, y2] = point(i, 90)
    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className={major ? 'is-major' : undefined} />
  })

  const numerals = [0, 10, 20, 30, 40, 50].map((n) => {
    const [x, y] = point(n === 0 ? 0 : n, 66)
    return (
      <text key={n} x={x} y={y} textAnchor="middle" dominantBaseline="middle">
        {n === 0 ? '60' : n}
      </text>
    )
  })

  const wash = idle ? '' : phase === 'break' ? ' is-break' : ' is-focus'
  const live = running ? ' is-live' : ''

  return (
    <div className="wm-focus-dial" aria-hidden={false}>
      <svg viewBox="0 0 200 200" role="img" aria-label={phase === 'focus' ? 'Work' : 'Rest'}>
        <defs>
          <linearGradient id={`${uid}-bezel`} x1="16%" y1="6%" x2="86%" y2="96%">
            <stop offset="0%" stopColor="#f8f3ec" />
            <stop offset="22%" stopColor="#e4d9cc" />
            <stop offset="48%" stopColor="#c9baa8" />
            <stop offset="74%" stopColor="#a89484" />
            <stop offset="100%" stopColor="#7d6f62" />
          </linearGradient>
          <radialGradient id={`${uid}-face`} cx="50%" cy="42%" r="72%">
            <stop offset="0%" stopColor="#fffdfb" />
            <stop offset="72%" stopColor="#f7f1e8" />
            <stop offset="100%" stopColor="#efe4d6" />
          </radialGradient>
          <radialGradient id={`${uid}-wash-work`} cx="50%" cy="48%" r="62%">
            <stop offset="0%" stopColor="#f8ddd4" stopOpacity="0.9" />
            <stop offset="42%" stopColor="#f6d3c8" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#f8ddd4" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${uid}-wash-rest`} cx="50%" cy="48%" r="62%">
            <stop offset="0%" stopColor="#d9f0e6" stopOpacity="0.92" />
            <stop offset="42%" stopColor="#cfe8dc" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#d9f0e6" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle className="wm-focus-dial__case" style={{ fill: `url(#${uid}-bezel)` }} cx="100" cy="100" r="98" />
        <circle className="wm-focus-dial__groove" cx="100" cy="100" r="93" />
        <circle className="wm-focus-dial__lip" cx="100" cy="100" r="91.15" />
        <circle className="wm-focus-dial__face" style={{ fill: `url(#${uid}-face)` }} cx="100" cy="100" r="90" />
        {wash ? (
          <circle
            className={`wm-focus-dial__wash${wash}${live}`}
            style={{ fill: `url(#${uid}-wash-${phase === 'break' ? 'rest' : 'work'})` }}
            cx="100"
            cy="100"
            r="88"
          />
        ) : null}
        <g className="wm-focus-dial__ticks">{ticks}</g>
        <g className="wm-focus-dial__numerals">{numerals}</g>
        {breakMinutes > 0 ? (
          <>
            <line className="wm-focus-dial__hand wm-focus-dial__hand--rest" x1="100" y1="100" x2={rx} y2={ry} />
            <circle className="wm-focus-dial__rest-tip" cx={rx} cy={ry} r="3.2" />
          </>
        ) : null}
        <line className="wm-focus-dial__hand wm-focus-dial__hand--work" x1="100" y1="100" x2={wx} y2={wy} />
        <circle className="wm-focus-dial__work-tip" cx={wx} cy={wy} r="3.4" />
        <line
          className="wm-focus-dial__hand wm-focus-dial__hand--minute"
          x1={minute.x1}
          y1={minute.y1}
          x2={minute.x2}
          y2={minute.y2}
        />
        <line
          className="wm-focus-dial__hand wm-focus-dial__hand--second"
          x1={second.x1}
          y1={second.y1}
          x2={second.x2}
          y2={second.y2}
        />
        <circle className="wm-focus-dial__cap" cx="100" cy="100" r="4.5" />
      </svg>
    </div>
  )
}

function minutesAt(clientX, rect) {
  const ratio = rect.width <= 0 ? 0 : (clientX - rect.left) / rect.width
  return Math.round(clamp(ratio, 0, 1) * 60)
}

function DurationSlider({ focusMinutes, breakMinutes, disabled, onChange, hideLabels = false }) {
  const trackRef = useRef(null)
  const workPct = (focusMinutes / 60) * 100
  const restPct = (breakMinutes / 60) * 100
  const endPct = ((focusMinutes + breakMinutes) / 60) * 100

  const drag = (kind, event) => {
    if (disabled) return
    event.preventDefault()
    const move = (ev) => {
      const rect = trackRef.current?.getBoundingClientRect()
      if (!rect) return
      const mark = minutesAt(ev.clientX, rect)
      if (kind === 'work') {
        const nextWork = clamp(mark, MIN_FOCUS, Math.min(MAX_FOCUS, 60 - MIN_BREAK))
        const nextBreak = clamp(breakMinutes, MIN_BREAK, Math.max(MIN_BREAK, 60 - nextWork))
        onChange(nextWork, nextBreak)
        return
      }
      const nextWork = clamp(focusMinutes, MIN_FOCUS, MAX_FOCUS)
      const end = Math.min(60, Math.max(nextWork + MIN_BREAK, mark))
      onChange(nextWork, clamp(end - nextWork, MIN_BREAK, MAX_BREAK))
    }
    const stop = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', stop)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', stop)
    move(event.nativeEvent)
  }

  return (
    <div
      className={`wm-focus-range${disabled ? ' is-disabled' : ''}${hideLabels ? ' wm-focus-range--bare' : ''}`}
    >
      <div className="wm-focus-range__track" ref={trackRef}>
        <div className="wm-focus-range__work" style={{ width: `${workPct}%` }} />
        {breakMinutes > 0 ? (
          <div className="wm-focus-range__rest" style={{ left: `${workPct}%`, width: `${restPct}%` }} />
        ) : null}
        <button
          type="button"
          className="wm-focus-range__thumb wm-focus-range__thumb--work"
          style={{ left: `${workPct}%` }}
          disabled={disabled}
          aria-label="Focus minutes"
          onPointerDown={(e) => drag('work', e)}
        />
        <button
          type="button"
          className="wm-focus-range__thumb wm-focus-range__thumb--rest"
          style={{ left: `${endPct}%` }}
          disabled={disabled}
          aria-label="Break minutes"
          onPointerDown={(e) => drag('rest', e)}
        />
      </div>
      {hideLabels ? null : (
        <div className="wm-focus-range__labels">
          <span>
            Focus <strong className="wm-focus-range__mins wm-focus-range__mins--work">{focusMinutes}</strong>
            <span className="wm-focus-range__unit">m</span>
          </span>
          <span>
            Break <strong className="wm-focus-range__mins wm-focus-range__mins--rest">{breakMinutes}</strong>
            <span className="wm-focus-range__unit">m</span>
          </span>
        </div>
      )}
    </div>
  )
}

/**
 * Interactive Focusing for the marketing site (local timer only, no persistence).
 * Full mode is embedded in page flow; mini mode is a fixed transparent dock.
 * Icons / chrome match in-app Focusing (lucide-react).
 */
export default function FocusingDemo({
  compact = false,
  onCompactChange,
  showModeToggle = true,
  embedSlotId = 'wm-focusing-embed',
}) {
  const uid = useId().replace(/:/g, '')
  const [focusMinutes, setFocusMinutes] = useState(DEFAULT_FOCUS)
  const [breakMinutes, setBreakMinutes] = useState(DEFAULT_BREAK)
  const [phase, setPhase] = useState('focus')
  const [status, setStatus] = useState('idle') // idle | running | paused
  const [remainingSeconds, setRemainingSeconds] = useState(DEFAULT_FOCUS * 60)
  const [comment, setComment] = useState('')
  const [log, setLog] = useState([])
  const [historyOpen, setHistoryOpen] = useState(false)
  const [miniOpen, setMiniOpen] = useState(false)
  const [embedEl, setEmbedEl] = useState(null)
  const endAtRef = useRef(null)
  const running = status === 'running'
  const idle = status === 'idle'

  const resetSession = useCallback(() => {
    setStatus('idle')
    endAtRef.current = null
    setPhase('focus')
    setRemainingSeconds(focusMinutes * 60)
  }, [focusMinutes])

  const handleDurationChange = useCallback(
    (nextFocus, nextBreak) => {
      const f = clamp(nextFocus, MIN_FOCUS, MAX_FOCUS)
      const b = clamp(nextBreak, MIN_BREAK, MAX_BREAK)
      setFocusMinutes(f)
      setBreakMinutes(b)
      if (status === 'idle' && phase === 'focus') {
        setRemainingSeconds(f * 60)
      }
    },
    [status, phase],
  )

  const toggleRun = () => {
    if (status === 'running') {
      setStatus('paused')
      endAtRef.current = null
      return
    }
    endAtRef.current = Date.now() + remainingSeconds * 1000
    setStatus('running')
  }

  useEffect(() => {
    if (status !== 'running') return undefined
    const tick = () => {
      const endAt = endAtRef.current
      if (!endAt) return
      const left = Math.max(0, Math.ceil((endAt - Date.now()) / 1000))
      setRemainingSeconds(left)
      if (left <= 0) {
        if (phase === 'focus') {
          setPhase('break')
          const next = breakMinutes * 60
          setRemainingSeconds(next)
          endAtRef.current = Date.now() + next * 1000
        } else {
          setPhase('focus')
          const next = focusMinutes * 60
          setRemainingSeconds(next)
          endAtRef.current = Date.now() + next * 1000
        }
      }
    }
    tick()
    const id = window.setInterval(tick, 250)
    return () => window.clearInterval(id)
  }, [status, phase, focusMinutes, breakMinutes])

  // Full mode portals into the Focusing module slot when present; wait for tab switch.
  useEffect(() => {
    if (compact || typeof document === 'undefined') {
      setEmbedEl(null)
      return undefined
    }
    let tries = 0
    const find = () => {
      const el = document.getElementById(embedSlotId)
      if (el) {
        setEmbedEl(el)
        return true
      }
      setEmbedEl(null)
      return false
    }
    if (find()) return undefined
    const id = window.setInterval(() => {
      tries += 1
      if (find() || tries > 80) {
        window.clearInterval(id)
        // Only fall back to mini if the slot never appeared (e.g. left the site section).
        if (!document.getElementById(embedSlotId)) {
          onCompactChange?.(true)
        }
      }
    }, 50)
    return () => window.clearInterval(id)
  }, [compact, embedSlotId, onCompactChange])

  const addComment = () => {
    const text = comment.trim()
    if (!text || status === 'idle') return
    const total = phase === 'focus' ? focusMinutes * 60 : breakMinutes * 60
    const elapsed = Math.max(0, total - remainingSeconds)
    setLog((prev) => [{ id: `${Date.now()}`, elapsed, text }, ...prev].slice(0, 12))
    setComment('')
  }

  const elapsedInPhase = useMemo(() => {
    const total = phase === 'focus' ? focusMinutes * 60 : breakMinutes * 60
    return Math.max(0, total - remainingSeconds)
  }, [phase, focusMinutes, breakMinutes, remainingSeconds])

  const setCompact = (v) => {
    onCompactChange?.(v)
  }

  const primaryLabel = status === 'running' ? 'Pause' : status === 'paused' ? 'Resume' : 'Start'
  const canPost = Boolean(comment.trim()) && status !== 'idle'
  const hint = postHint()

  const dialProps = {
    focusMinutes,
    breakMinutes,
    remainingSeconds,
    phase,
    running,
    idle,
  }

  const miniNode = (
    <div
      className={`wm-focus-host wm-focus-host--mini${miniOpen ? ' is-open' : ''}`}
      role="region"
      aria-label="Focusing mini demo"
      onPointerDown={() => setMiniOpen(true)}
    >
      {showModeToggle ? (
        <button
          type="button"
          className="wm-focus-icon-btn wm-focus-mini__expand"
          aria-label="Full timer"
          title="Full timer"
          onClick={() => setCompact(false)}
        >
          <Expand size={16} strokeWidth={1.75} />
        </button>
      ) : null}
      <div className="wm-focus-panel">
        <div className="wm-focus-mini">
          <p className="wm-focus-mini__title">Enter Flow</p>
          <div
            className={`wm-focus-mini__dial${miniOpen ? ' is-open' : ''}`}
            onPointerDown={(e) => {
              if (e.target instanceof Element && e.target.closest('button')) return
              setMiniOpen(true)
            }}
          >
            <FocusDial uid={`${uid}m`} {...dialProps} />
            <div className="wm-focus-mini__elapsed">
              <span>{phase === 'break' ? 'On Break' : 'FOCUSING'}</span>
              <strong>{formatClock(elapsedInPhase)}</strong>
            </div>
            <div className="wm-focus-mini__tools">
              <button
                type="button"
                className="wm-focus-icon-btn"
                aria-label={primaryLabel}
                onClick={toggleRun}
              >
                {status === 'running' ? (
                  <Pause size={16} strokeWidth={1.75} />
                ) : (
                  <Play size={16} strokeWidth={1.75} />
                )}
              </button>
              <button
                type="button"
                className="wm-focus-icon-btn"
                aria-label="Reset"
                disabled={status === 'idle'}
                onClick={resetSession}
              >
                <RotateCcw size={16} strokeWidth={1.75} />
              </button>
            </div>
          </div>
          <DurationSlider
            focusMinutes={focusMinutes}
            breakMinutes={breakMinutes}
            disabled={status === 'running'}
            onChange={handleDurationChange}
            hideLabels
          />
          <form
            className="wm-focus-comment wm-focus-comment--mini"
            onSubmit={(e) => {
              e.preventDefault()
              addComment()
            }}
          >
            <div className="wm-focus-comment__box">
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Note this moment"
                title={hint}
                aria-label="Session comment"
                rows={2}
                onKeyDown={(e) => {
                  if (e.key !== 'Enter' || e.nativeEvent.isComposing) return
                  if (!e.metaKey && !e.ctrlKey) return
                  e.preventDefault()
                  addComment()
                }}
              />
            </div>
          </form>
          <DemoSignUpNote className="wm-focus-demo-note--mini" />
        </div>
      </div>
    </div>
  )

  const fullNode = (
    <div className="wm-focus-host wm-focus-host--embedded" role="region" aria-label="Focusing demo">
      <div className="wm-focus-shell">
        <div className="wm-focus-panel">
          <header className="wm-focus-bar">
            <div className="wm-focus-bar__title">
              <h2>Focusing</h2>
              <button
                type="button"
                className={`wm-focus-icon-btn${historyOpen ? ' is-on' : ''}`}
                aria-label="Focus history"
                aria-pressed={historyOpen}
                onClick={() => setHistoryOpen((open) => !open)}
              >
                <Clock size={16} strokeWidth={1.75} />
              </button>
            </div>
            <div className="wm-focus-bar__actions">
              {showModeToggle ? (
                <button
                  type="button"
                  className="wm-focus-icon-btn"
                  aria-label="Minimize"
                  title="Mini mode"
                  onClick={() => setCompact(true)}
                >
                  <Shrink size={16} strokeWidth={1.75} />
                </button>
              ) : null}
            </div>
          </header>

          {historyOpen ? (
            <div className="wm-focus-history" aria-label="Focus history">
              {log.length === 0 ? (
                <p className="wm-focus-history__empty">No focus logs yet.</p>
              ) : (
                <ol>
                  {log.map((item) => (
                    <li key={item.id}>
                      <div className="wm-focus-history__meta">
                        <time>{formatClock(item.elapsed)}</time>
                      </div>
                      <p className="wm-focus-history__comment">{item.text}</p>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          ) : (
            <>
              <div className="wm-focus-task">
                <div className="wm-focus-task__head">
                  <span className="wm-focus-task__label">Todo</span>
                </div>
                <div className="wm-focus-task__pick" title={DEMO_TASK}>
                  {DEMO_TASK}
                </div>
              </div>

              <DurationSlider
                focusMinutes={focusMinutes}
                breakMinutes={breakMinutes}
                disabled={status === 'running'}
                onChange={handleDurationChange}
              />

              <FocusDial uid={uid} {...dialProps} />

              <div className="wm-focus-readouts">
                <div>
                  <span>{phase === 'break' ? 'On Break' : 'FOCUSING'}</span>
                  <strong>{formatClock(elapsedInPhase)}</strong>
                </div>
                <div>
                  <span>Remaining</span>
                  <strong>{formatClock(remainingSeconds)}</strong>
                </div>
              </div>

              <div className="wm-focus-controls">
                <button type="button" className="is-primary" onClick={toggleRun}>
                  {primaryLabel}
                </button>
                <button type="button" onClick={resetSession} disabled={status === 'idle'}>
                  Reset
                </button>
              </div>

              <form
                className="wm-focus-comment"
                onSubmit={(e) => {
                  e.preventDefault()
                  addComment()
                }}
              >
                <label className="wm-focus-task__label" htmlFor={`${uid}-comment`}>
                  Comment
                </label>
                <div className="wm-focus-comment__box">
                  <textarea
                    id={`${uid}-comment`}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Note this moment"
                    title={hint}
                    aria-label="Session comment"
                    rows={3}
                    onKeyDown={(e) => {
                      if (e.key !== 'Enter' || e.nativeEvent.isComposing) return
                      if (!e.metaKey && !e.ctrlKey) return
                      e.preventDefault()
                      addComment()
                    }}
                  />
                  {!comment.trim() ? <span className="wm-focus-comment__hint">{hint}</span> : null}
                  <button type="submit" disabled={!canPost}>
                    POST
                  </button>
                </div>
              </form>

              {log.length > 0 ? (
                <ol className="wm-focus-log" aria-label="Session notes">
                  {log.map((item) => (
                    <li key={item.id}>
                      <time>{formatClock(item.elapsed)}</time>
                      <p>{item.text}</p>
                    </li>
                  ))}
                </ol>
              ) : null}

              <DemoSignUpNote />
            </>
          )}
        </div>
      </div>
    </div>
  )

  // Mini docks site-wide; full portals into the Focusing module embed slot.
  if (typeof document === 'undefined') return null
  if (compact) {
    return createPortal(miniNode, document.body)
  }
  if (embedEl) {
    return createPortal(fullNode, embedEl)
  }
  return null
}
