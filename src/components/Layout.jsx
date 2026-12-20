import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { DEMO, SITE } from '../config'
import { ScrollTrigger } from '../motion'
import { useStore } from '../state/store'
import { Icon } from './Icon'
import { SignInDialog } from './SignInDialog'

const NAV = [
  { to: '/certificates', label: 'Certificates' },
  { to: '/course', label: 'Free course' },
  { to: '/test', label: 'Practice test' },
  { to: '/guides', label: 'Guides' },
  { to: '/teams', label: 'For teams' },
]

const Brand = () => (
  <Link to="/" className="brand" aria-label="Hygiene Pass, home">
    <svg className="brand-mark" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="currentColor" />
      <path d="M14.7 6v12.4a4.2 4.2 0 1 0 2.6 0V6" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19.2 12.4l2.4 2.4 4-4.2" fill="none" stroke="#3DD6A0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <span>Hygiene Pass</span>
  </Link>
)

const useScrollState = () => {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    let last = window.scrollY
    let ticking = false
    const update = () => {
      const y = window.scrollY
      setScrolled(y > 8)
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 360)
        last = y
      }
      ticking = false
    }
    const onScroll = () => {
      if (ticking) return
      ticking = true
      window.requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return { scrolled, hidden }
}

const Header = ({ onSignIn }) => {
  const { user, signOut } = useStore()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { scrolled, hidden } = useScrollState()
  const mobile = useRef(null)

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (mobile.current) mobile.current.inert = !open
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="site-header" data-scrolled={scrolled || open} data-hidden={hidden && !open}>
      <div className="wrap header-inner">
        <Brand />
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className="nav-link">{n.label}</NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <NavLink to="/check" className="nav-link">Check a certificate</NavLink>
          {user ? (
            <>
              <NavLink to="/account" className="nav-link">My certificates</NavLink>
              <button type="button" className="btn btn--ghost btn--sm" onClick={signOut}>Sign out</button>
            </>
          ) : (
            <button type="button" className="btn btn--ghost btn--sm" onClick={onSignIn}>Sign in</button>
          )}
          <Link to="/test" className="btn btn--primary btn--sm">Take the test free</Link>
        </div>
        <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>
          <span className="menu-icon" data-open={open} aria-hidden="true">
            <Icon name="menu" />
            <Icon name="close" />
          </span>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      <div id="mobile-nav" ref={mobile} className="mobile-nav" data-open={open}>
        <div className="mobile-nav-inner">
          <nav className="wrap" aria-label="Main, mobile">
            <ul>
              {[...NAV, { to: '/check', label: 'Check a certificate' }, ...(user ? [{ to: '/account', label: 'My certificates' }] : [])].map((n, i) => (
                <li key={n.to} style={{ '--i': i }}><NavLink to={n.to}>{n.label}</NavLink></li>
              ))}
            </ul>
            <div className="mobile-nav-actions">
              <Link to="/test" className="btn btn--primary btn--block">Take the test free</Link>
              {user ? (
                <button type="button" className="btn btn--secondary btn--block" onClick={signOut}>Sign out</button>
              ) : (
                <button type="button" className="btn btn--secondary btn--block" onClick={onSignIn}>Sign in</button>
              )}
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}

const FooterCol = ({ title, links }) => (
  <div className="footer-col">
    <h2 className="footer-title">{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
      ))}
    </ul>
  </div>
)

const Footer = () => {
  const { resetDemo } = useStore()
  const navigate = useNavigate()
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-about">
            <Brand />
            <p>Food hygiene certificates for UK food handlers. The course and test are free. You pay for the certificate only after you pass.</p>
            <p className="footer-contact">
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              <br />
              <a href={SITE.whatsappHref}>WhatsApp {SITE.whatsapp}</a>
            </p>
          </div>
          <FooterCol title="Certificates" links={[
            { to: '/certificates/level-1', label: 'Level 1' },
            { to: '/certificates/level-2', label: 'Level 2' },
            { to: '/certificates/level-3', label: 'Level 3' },
            { to: '/certificates/allergen', label: 'Allergen awareness' },
            { to: '/check', label: 'Check a certificate' },
          ]} />
          <FooterCol title="Learn" links={[
            { to: '/course', label: 'Free course' },
            { to: '/test', label: 'Practice test' },
            { to: '/guides', label: 'Guides' },
            { to: '/pass-guarantee', label: 'Pay-after-pass guarantee' },
          ]} />
          <FooterCol title="Who it is for" links={[
            { to: '/for/catering', label: 'Catering and kitchens' },
            { to: '/for/selling-food', label: 'Selling food' },
            { to: '/for/schools', label: 'Schools' },
            { to: '/for/scotland', label: 'Scotland' },
            { to: '/teams', label: 'Teams' },
          ]} />
          <FooterCol title="Company" links={[
            { to: '/about', label: 'About' },
            { to: '/contact', label: 'Contact' },
            { to: '/terms', label: 'Terms' },
            { to: '/privacy', label: 'Privacy' },
          ]} />
        </div>
        <div className="footer-base">
          <p>Hygiene Pass certificates are certificates of completion, not Ofqual-regulated or accredited qualifications.</p>
          {DEMO && (
            <p className="footer-demo">
              Prototype for review. Names, certificate IDs and payments are made up.{' '}
              <button type="button" className="link-btn" onClick={() => { resetDemo(); navigate('/') }}>Reset demo data</button>
            </p>
          )}
        </div>
      </div>
    </footer>
  )
}

export const Layout = () => {
  const { pathname } = useLocation()
  const main = useRef(null)
  const [signInOpen, setSignInOpen] = useState(false)
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [pathname])

  // Layout changes (accordions, filters, route swaps) move scroll-trigger positions.
  useEffect(() => {
    let frame = 0
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => ScrollTrigger.refresh())
    })
    ro.observe(main.current)
    return () => {
      ro.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header onSignIn={() => setSignInOpen(true)} />
      <main id="main" ref={main} tabIndex={-1}>
        <div key={pathname} className="route">
          <Outlet context={{ openSignIn: () => setSignInOpen(true) }} />
        </div>
      </main>
      <Footer />
      <SignInDialog open={signInOpen} onClose={() => setSignInOpen(false)} />
    </>
  )
}
