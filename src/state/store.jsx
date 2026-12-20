import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { SEED_CERTS, SEED_STAFF } from '../data/seed'

const KEY = 'hygiene-pass-demo-v1'
const StoreContext = createContext(null)

const read = () => {
  try {
    const raw = window.localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const write = (value) => {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(value))
  } catch {
    /* storage can be unavailable; the demo still works in memory */
  }
}

const ID_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
const block = () => Array.from({ length: 4 }, () => ID_CHARS[Math.floor(Math.random() * ID_CHARS.length)]).join('')
export const makeCertId = () => `HP-${block()}-${block()}`

export const StoreProvider = ({ children }) => {
  const saved = useMemo(read, [])
  const [user, setUser] = useState(saved?.user ?? null)
  const [certs, setCerts] = useState(saved?.certs ?? [])
  const [done, setDone] = useState(saved?.done ?? [])
  const [staff, setStaff] = useState(saved?.staff ?? SEED_STAFF)

  useEffect(() => {
    write({ user, certs, done, staff })
  }, [user, certs, done, staff])

  const signIn = useCallback((email) => setUser({ email }), [])
  const signOut = useCallback(() => setUser(null), [])
  const addCert = useCallback((cert) => setCerts((c) => [cert, ...c]), [])
  const toggleDone = useCallback(
    (n) => setDone((d) => (d.includes(n) ? d.filter((x) => x !== n) : [...d, n])),
    [],
  )
  const addStaff = useCallback((person) => {
    const id = `s${Date.now()}`
    setStaff((s) => [...s, { id, ...person }])
    return id
  }, [])
  const removeStaff = useCallback((id) => setStaff((s) => s.filter((p) => p.id !== id)), [])
  const lookupCert = useCallback(
    (id) => [...certs, ...SEED_CERTS].find((c) => c.id.toLowerCase() === id.trim().toLowerCase()) ?? null,
    [certs],
  )
  const resetDemo = useCallback(() => {
    setUser(null)
    setCerts([])
    setDone([])
    setStaff(SEED_STAFF)
  }, [])

  const value = useMemo(
    () => ({ user, certs, done, staff, signIn, signOut, addCert, toggleDone, addStaff, removeStaff, lookupCert, resetDemo }),
    [user, certs, done, staff, signIn, signOut, addCert, toggleDone, addStaff, removeStaff, lookupCert, resetDemo],
  )
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
