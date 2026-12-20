import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { LevelPicker } from '../components/LevelPicker'
import { Probe } from '../components/Probe'
import { ScanDemo } from '../components/ScanDemo'
import { StepsRail } from '../components/StepsRail'
import { Faq, Status } from '../components/ui'
import { FAQ_HOME, getLevel } from '../data/certificates'
import { GUIDES } from '../data/guides'
import { BUSINESS, SEED_STAFF } from '../data/seed'
import { EASE, SplitText, gsap, prefersReducedMotion, useGSAP } from '../motion'
import { addYears, formatDate, todayIso, useTitle } from '../lib'

const STEPS = [
  { title: 'Study the course', text: '15 short modules, about 3 hours in total. No sign-up needed.', to: '/course', cta: 'Open the course' },
  { title: 'Practise', text: 'Answers are explained as you go, and each one links back to its lesson.', to: '/test?mode=practice', cta: 'Start practising' },
  { title: 'Take the test', text: '30 questions, 80% to pass. Retake it as often as you need, free.', to: '/test', cta: 'Take the test free' },
  { title: 'Pay after you pass', text: '\u00a312 for Level 2. Download the PDF and print it as often as you like.', to: '/pass-guarantee', cta: 'Read the guarantee' },
]

const Hero = () => {
  const root = useRef(null)

  useGSAP(
    (ctx, contextSafe) => {
      if (prefersReducedMotion()) return undefined
      const title = root.current.querySelector('.hero-title')
      const side = root.current.querySelectorAll('.hero-side > *')
      gsap.set([title, ...side], { autoAlpha: 0 })
      let alive = true
      const run = contextSafe(() => {
        if (!alive) return
        const split = SplitText.create(title, { type: 'lines', mask: 'lines' })
        gsap.set(title, { autoAlpha: 1 })
        gsap
          .timeline({ onComplete: () => split.revert() })
          .from(split.lines, { yPercent: 110, duration: 1, stagger: 0.09, ease: EASE.strong })
          .fromTo(side, { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.08, ease: EASE.out }, 0.4)
      })
      document.fonts.ready.then(run)
      return () => {
        alive = false
      }
    },
    { scope: root },
  )

  return (
    <section className="hero" ref={root}>
      <div className="wrap hero-grid">
        <h1 className="display hero-title">Take the food hygiene test free. Pay &pound;12 only if you pass.</h1>
        <div className="hero-side">
          <p className="lede">
            Study 15 short modules, then take a 30-question test with free retakes. Your PDF certificate has an ID and a QR code that employers scan to check it.
          </p>
          <div className="hero-actions">
            <Link to="/test" className="btn btn--primary btn--lg">Take the test free</Link>
            <Link to="/course" className="btn btn--secondary btn--lg">Study the free course</Link>
          </div>
          <p className="hero-note">A certificate of completion, not a regulated qualification. Level 1 is &pound;7, Level 3 is &pound;19.</p>
        </div>
      </div>
    </section>
  )
}

const refresher = (p) => {
  if (p.status !== 'Passed') return { tone: 'plain', text: '\u2013' }
  const due = addYears(p.passedOn, 3)
  return due < todayIso() ? { tone: 'danger', text: 'Overdue' } : { tone: 'plain', text: formatDate(due) }
}

const TeamPreview = () => {
  const rows = SEED_STAFF.slice(1, 5)
  const passed = SEED_STAFF.filter((p) => p.status === 'Passed').length
  return (
    <figure className="team-preview">
      <figcaption className="team-preview-head">
        <span className="team-preview-name">{BUSINESS}</span>
        <span className="small muted">{passed} of {SEED_STAFF.length} passed</span>
      </figcaption>
      <table className="table table--compact">
        <caption className="visually-hidden">Example team training record</caption>
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Level</th>
            <th scope="col">Status</th>
            <th scope="col">Refresher</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((p) => {
            const r = refresher(p)
            return (
              <tr key={p.id}>
                <th scope="row">{p.name}</th>
                <td>{getLevel(p.level)?.name}</td>
                <td><Status tone={p.status === 'Passed' ? 'pass' : p.status === 'Studying' ? 'info' : 'idle'}>{p.status}</Status></td>
                <td><Status tone={r.tone}>{r.text}</Status></td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </figure>
  )
}

export const Home = () => {
  useTitle('')
  return (
    <>
      <Hero />
      <Probe />

      <section className="section" aria-labelledby="how-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="how-title" className="section-title">From first lesson to certificate</h2>
            <p className="section-aside">Everything before the certificate is free.</p>
          </div>
          <StepsRail steps={STEPS} />
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="levels-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="levels-title" className="section-title">Which certificate do you need?</h2>
            <Link to="/certificates" className="link">Compare all four certificates</Link>
          </div>
          <LevelPicker />
        </div>
      </section>

      <section className="section" aria-labelledby="scan-title">
        <div className="wrap">
          <ScanDemo />
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="status-title">
        <div className="wrap">
          <h2 id="status-title" className="section-title section-title--solo">What the certificate is, and what it is not</h2>
          <div className="compare">
            <div className="compare-col">
              <h3>It is</h3>
              <ul className="ticks">
                <li>A certificate of completion for a course that follows Food Standards Agency and Food Standards Scotland guidance.</li>
                <li>Checkable. The ID and QR code open a page with your name, level and pass date.</li>
                <li>Proof of training. The law asks food businesses to train staff, and does not name a certificate.</li>
              </ul>
            </div>
            <div className="compare-col compare-col--no">
              <h3>It is not</h3>
              <ul className="ticks ticks--no">
                <li>An Ofqual-regulated or accredited qualification.</li>
                <li>A government-issued certificate. None exists for food handlers.</li>
                <li>A substitute for what your employer asks for. Some employers and colleges require a regulated qualification, so ask before you start.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="team-title">
        <div className="wrap team-band">
          <div className="team-copy">
            <h2 id="team-title" className="section-title">Training a team?</h2>
            <p className="lede">&pound;9 per learner who passes, for teams of 10 or more. Staff who do not finish cost nothing, and one dashboard keeps every pass date, certificate ID and refresher date.</p>
            <Link to="/teams" className="btn btn--secondary">See the team dashboard</Link>
          </div>
          <TeamPreview />
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="guides-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="guides-title" className="section-title">From the guides</h2>
            <Link to="/guides" className="link">All {GUIDES.length} guides</Link>
          </div>
          <ul className="link-rows">
            {GUIDES.slice(0, 5).map((g) => (
              <li key={g.slug}>
                <Link to={`/guides/${g.slug}`} className="link-row">
                  <span className="link-row-title">{g.title}</span>
                  <span className="link-row-meta">{g.minutes} min read</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="wrap faq-layout">
          <div>
            <h2 id="faq-title" className="section-title">Questions people ask</h2>
            <p className="muted">Something else? <Link to="/contact">Ask us</Link> or <a href="https://wa.me/9779819398117">message us on WhatsApp</a>.</p>
          </div>
          <Faq items={FAQ_HOME} />
        </div>
      </section>
    </>
  )
}
