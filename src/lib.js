import { useEffect } from 'react'

export const useTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | Hygiene Pass` : 'Hygiene Pass | Food hygiene certificates, pay only if you pass'
  }, [title])
}

export const formatDate = (iso) =>
  iso
    ? new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    : '\u2013'

export const addYears = (iso, years) => {
  if (!iso) return ''
  const d = new Date(`${iso}T00:00:00`)
  d.setFullYear(d.getFullYear() + years)
  return d.toISOString().slice(0, 10)
}

export const todayIso = () => new Date().toISOString().slice(0, 10)
export const gbp = (n) => `\u00a3${n}`
