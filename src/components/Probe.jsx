import { useCallback, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { EASE, ScrollTrigger, gsap, prefersReducedMotion, useGSAP } from '../motion'

const MIN = -30
const MAX = 100
const START = 22

const ZONES = [
  { from: -30, to: -18, tone: 'freeze', label: 'Freezer' },
  { from: -18, to: 0, tone: 'frozen', label: '' },
  { from: 0, to: 8, tone: 'chill', label: 'Chilled' },
  { from: 8, to: 63, tone: 'danger', label: 'Danger zone' },
  { from: 63, to: 70, tone: 'hot', label: 'Hot hold' },
  { from: 70, to: 100, tone: 'cook', label: 'Cooked' },
]

const THRESHOLDS = [-18, 0, 8, 63, 70]

const PRESETS = [
  { label: 'Fridge', v: 4 },
  { label: 'Counter', v: 22 },
  { label: 'Hot hold', v: 65 },
  { label: 'Cooked', v: 75 },
]

const describe = (v) => {
  if (v <= -18) return { tone: 'freeze', title: 'Freezer', text: 'Freezers should hold -18\u00b0C or below. This reading is right.' }
  if (v <= 0) return { tone: 'frozen', title: 'Frozen, but too warm', text: 'Above the -18\u00b0C freezer advice. Check the freezer and the stock inside it.' }
  if (v <= 5) return { tone: 'chill', title: 'Fridge', text: 'Good. Set fridges to 5\u00b0C or below.' }
  if (v <= 8) return { tone: 'chill', title: 'Chilled, near the limit', text: 'Still legal for chilled food (8\u00b0C or below), but above the 5\u00b0C fridge advice. Check the setting.' }
  if (v < 63) return { tone: 'danger', title: 'Danger zone', text: 'Bacteria multiply fastest between 8\u00b0C and 63\u00b0C, and can double in 10 to 20 minutes. Chilled food here breaks the 8\u00b0C limit.' }
  if (v < 65) return { tone: 'hot', title: 'Hot holding', text: 'Hot food must be held at 63\u00b0C or above. This keeps it safe, but it is not cooking.' }
  if (v < 70) return { tone: 'hot', title: 'Hot holding', text: 'Safe for holding. Held at 65\u00b0C for 10 minutes at the centre also counts as cooking.' }
  return { tone: 'cook', title: 'Cooking temperature', text: '70\u00b0C for 2 minutes at the centre. Equivalents: 75\u00b0C for 30 seconds, or 80\u00b0C for 6 seconds.' }
}

const pct = (v) => ((v - MIN) / (MAX - MIN)) * 100

export const Probe = () => {
  const root = useRef(null)
  const proxy = useRef({ v: START })
  const intro = useRef(null)
  const [value, setValue] = useState(START)
  const [touched, setTouched] = useState(false)
  const info = describe(value)

  // Writes straight to the DOM so the needle and readout never re-render React per frame.
  const paint = useCallback(() => {
    const el = root.current
    if (!el) return
    const v = proxy.current.v
    const n = String(Math.round(v))
    el.style.setProperty('--pos', `${pct(v)}%`)
    el.querySelector('.readout-num').textContent = n
    el.querySelector('.gauge-tag').textContent = `${n}\u00b0`
  }, [])

  const { contextSafe } = useGSAP(
    () => {
      if (prefersReducedMotion()) return
      proxy.current.v = MIN
      paint()
      gsap.set('.gauge-seg', { scaleX: 0 })
      gsap.set('.instrument-status', { autoAlpha: 0, y: 8 })
      const tl = gsap.timeline({ paused: true })
      tl.to('.gauge-seg', { scaleX: 1, duration: 0.7, stagger: 0.06, ease: EASE.out })
        .to(proxy.current, { v: START, duration: 1.4, ease: EASE.out, onUpdate: paint }, 0.15)
        .to('.instrument-status', { autoAlpha: 1, y: 0, duration: 0.5, ease: EASE.out }, 1.05)
      intro.current = tl
      ScrollTrigger.create({ trigger: root.current, start: 'top 85%', once: true, onEnter: () => tl.play() })
    },
    { scope: root },
  )

  const moveTo = contextSafe((v, duration) => {
    if (intro.current) {
      intro.current.progress(1).kill()
      intro.current = null
    }
    setTouched(true)
    setValue(v)
    if (prefersReducedMotion()) {
      proxy.current.v = v
      paint()
      return
    }
    gsap.to(proxy.current, { v, duration, ease: EASE.out, overwrite: true, onUpdate: paint })
  })

  return (
    <section className="instrument-wrap" aria-labelledby="probe-title">
      <div className="wrap">
        <div className="instrument" ref={root} data-tone={info.tone} style={{ '--pos': `${pct(START)}%` }}>
          <div className="instrument-head">
            <div>
              <h2 id="probe-title" className="instrument-title">Probe check</h2>
              <p className="instrument-hint">Drag the needle, or jump to a common reading.</p>
            </div>
            <div className="presets" role="group" aria-label="Jump to a common temperature">
              {PRESETS.map((p) => (
                <button key={p.label} type="button" className="preset" aria-pressed={touched && value === p.v} onClick={() => moveTo(p.v, 0.8)}>
                  {p.label} <span className="mono">{p.v}&deg;C</span>
                </button>
              ))}
            </div>
          </div>

          <div className="instrument-body">
            <p className="readout" aria-hidden="true">
              <span className="readout-num mono">{START}</span>
              <span className="readout-unit mono">&deg;C</span>
            </p>
            <div className="instrument-status" aria-live={touched ? 'polite' : 'off'}>
              <div key={info.title} className="status-swap">
                <p className="instrument-status-title">{info.title}</p>
                <p className="instrument-status-text">{info.text}</p>
              </div>
            </div>
          </div>

          <div className="gauge">
            <div className="gauge-ruler" aria-hidden="true" />
            <div className="gauge-band" aria-hidden="true">
              {ZONES.map((z) => (
                <span
                  key={z.from}
                  className="gauge-seg"
                  data-tone={z.tone}
                  data-active={z.tone === info.tone}
                  style={{ width: `${((z.to - z.from) / (MAX - MIN)) * 100}%` }}
                />
              ))}
            </div>
            <div className="gauge-needle" aria-hidden="true">
              <span className="gauge-tag mono">{START}&deg;</span>
            </div>
            <input
              className="gauge-input"
              type="range"
              min={MIN}
              max={MAX}
              step={1}
              value={value}
              onChange={(e) => moveTo(Number(e.target.value), 0.2)}
              aria-label="Food temperature in degrees Celsius"
              aria-valuetext={`${value} degrees Celsius, ${info.title}`}
            />
            <div className="gauge-scale" aria-hidden="true">
              {THRESHOLDS.map((t) => (
                <span key={t} className="gauge-num mono" style={{ left: `${pct(t)}%` }}>{t}</span>
              ))}
            </div>
            <div className="gauge-zones" aria-hidden="true">
              {ZONES.filter((z) => z.label).map((z) => (
                <span
                  key={z.from}
                  className="gauge-zone"
                  data-tone={z.tone}
                  data-active={z.tone === info.tone}
                  style={{ left: `${pct(z.from)}%`, width: `${pct(z.to) - pct(z.from)}%` }}
                >
                  {z.label}
                </span>
              ))}
            </div>
          </div>

          <p className="instrument-foot">
            England, Wales and Northern Ireland figures. Scotland differs for reheating and hot holding.{' '}
            <Link to="/course/temperature-control">Read the temperature module</Link>
          </p>
        </div>
      </div>
    </section>
  )
}
