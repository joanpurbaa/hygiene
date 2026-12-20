import { useCallback, useEffect, useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from './Icon'

export const Crumbs = ({ items }) => (
  <nav className="crumbs" aria-label="Breadcrumb">
    <ol>
      {items.map((item, i) => (
        <li key={item.label}>
          {item.to && i < items.length - 1 ? <Link to={item.to}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
        </li>
      ))}
    </ol>
  </nav>
)

export const PageHead = ({ title, lead, crumbs, children }) => (
  <header className="page-head">
    <div className="wrap">
      {crumbs && <Crumbs items={crumbs} />}
      <h1 className="page-title">{title}</h1>
      {lead && <p className="lede">{lead}</p>}
      {children}
    </div>
  </header>
)

export const Field = ({ id, label, hint, error, children }) => (
  <div className="field" data-invalid={Boolean(error)}>
    <label className="field-label" htmlFor={id}>{label}</label>
    {hint && <p className="field-hint" id={`${id}-hint`}>{hint}</p>}
    {children}
    {error && <p className="field-error" id={`${id}-error`} role="alert">{error}</p>}
  </div>
)

export const SearchInput = ({ id, ...props }) => (
  <div className="input-icon">
    <Icon name="search" className="input-icon-glyph" />
    <input id={id} type="search" className="input" autoComplete="off" {...props} />
  </div>
)

const Disclosure = ({ q, a }) => {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <div className="disc" data-open={open}>
      <h3 className="disc-heading">
        <button type="button" className="disc-trigger" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
          <span>{q}</span>
          <span className="disc-icon" aria-hidden="true" />
        </button>
      </h3>
      <div id={id} className="disc-panel">
        <div className="disc-inner">
          <p>{a}</p>
        </div>
      </div>
    </div>
  )
}

export const Faq = ({ items }) => (
  <div className="faq">
    {items.map((item) => <Disclosure key={item.q} {...item} />)}
  </div>
)

export const Status = ({ tone = 'idle', children }) => (
  <span className="status" data-tone={tone}>{children}</span>
)

export const DemoNote = ({ children }) => (
  <p className="demo-note"><strong>Demo build.</strong> {children}</p>
)

export const Meter = ({ value, max, label }) => (
  <div className="meter" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}>
    <span className="meter-fill" style={{ transform: `scaleX(${max ? value / max : 0})` }} />
  </div>
)

// Small confirmation toast. Returns [node, show].
export const useToast = () => {
  const [toast, setToast] = useState(null)
  const show = useCallback((text) => setToast({ id: Date.now(), text }), [])
  useEffect(() => {
    if (!toast) return undefined
    const t = window.setTimeout(() => setToast(null), 3200)
    return () => window.clearTimeout(t)
  }, [toast])
  const node = (
    <div className="toast-region" role="status" aria-live="polite">
      {toast && (
        <div key={toast.id} className="toast">
          <Icon name="check" size={18} />
          <span>{toast.text}</span>
        </div>
      )}
    </div>
  )
  return [node, show]
}
