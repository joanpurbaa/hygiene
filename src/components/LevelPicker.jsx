import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { getLevel } from '../data/certificates'
import { gbp } from '../lib'

const JOBS = [
  { id: 'open', label: 'I prepare, cook or serve open food', level: 'level-2' },
  { id: 'wrapped', label: 'I only handle wrapped or low-risk food', level: 'level-1' },
  { id: 'lead', label: 'I supervise staff or run a kitchen', level: 'level-3' },
  { id: 'orders', label: 'I take orders, serve or label food', level: 'allergen' },
]

export const LevelPicker = ({ initial = 'open' }) => {
  const [pick, setPick] = useState(initial)
  const name = useId()
  const list = useRef(null)
  const indicator = useRef(null)
  const first = useRef(true)
  const level = getLevel(JOBS.find((j) => j.id === pick).level)

  const place = (instant) => {
    const active = list.current?.querySelector('[data-active="true"]')
    const ind = indicator.current
    if (!active || !ind) return
    ind.style.transition = instant ? 'none' : ''
    ind.style.transform = `translateY(${active.offsetTop}px)`
    ind.style.height = `${active.offsetHeight}px`
  }

  useLayoutEffect(() => {
    place(first.current)
    first.current = false
  }, [pick])

  useEffect(() => {
    const ro = new ResizeObserver(() => place(true))
    ro.observe(list.current)
    return () => ro.disconnect()
  }, [])

  return (
    <div className="picker">
      <fieldset className="picker-options">
        <legend className="picker-legend">What do you do at work?</legend>
        <div className="picker-list" ref={list}>
          <span className="picker-indicator" ref={indicator} aria-hidden="true" />
          {JOBS.map((j) => (
            <label key={j.id} className="picker-option" data-active={pick === j.id}>
              <input type="radio" className="radio" name={name} value={j.id} checked={pick === j.id} onChange={() => setPick(j.id)} />
              <span>{j.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="picker-result" aria-live="polite">
        <div key={level.slug} className="picker-card">
          <div className="picker-card-head">
            <h3 className="picker-level">{level.name}</h3>
            <p className="picker-price">
              <span className="picker-amount">{gbp(level.price)}</span>
              <span className="picker-after">after you pass</span>
            </p>
          </div>
          <p className="picker-summary">{level.summary}</p>
          <p className="picker-covers"><strong>What it covers.</strong> {level.covers}</p>
          <ul className="ticks ticks--compact">
            {level.examples.map((e) => <li key={e}>{e}</li>)}
          </ul>
          <div className="form-actions">
            <Link to={`/test?level=${level.slug}`} className="btn btn--primary">Take the {level.name} test free</Link>
            <Link to={`/certificates/${level.slug}`} className="btn btn--ghost">See {level.name} details</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
