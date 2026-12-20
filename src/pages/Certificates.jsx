import { Link, useParams } from 'react-router-dom'
import { Faq, PageHead } from '../components/ui'
import { LevelPicker } from '../components/LevelPicker'
import { LEVELS, getLevel } from '../data/certificates'
import { MODULES } from '../data/modules'
import { gbp, useTitle } from '../lib'
import { NotFound } from './NotFound'

export const Certificates = () => {
  useTitle('Certificates')
  return (
    <>
      <PageHead
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Certificates' }]}
        title="Food hygiene certificates"
        lead="Four certificates, all paid only after you pass. The course, practice test and retakes are free at every level."
      />
      <section className="section section--tight">
        <div className="wrap">
          <ul className="rows rows--tall">
            {LEVELS.map((l) => (
              <li key={l.slug} className="level-row">
                <div className="level-row-main">
                  <h2>{l.name}{l.recommended && <span className="row-note">Most food handlers</span>}</h2>
                  <p>{l.summary}</p>
                  <p className="small muted">{l.who}</p>
                </div>
                <div className="level-row-side">
                  <p className="price-big">{gbp(l.price)}<span className="small muted"> after you pass</span></p>
                  <Link to={`/certificates/${l.slug}`} className="btn btn--secondary">See {l.name}</Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section section--surface">
        <div className="wrap">
          <h2 className="section-title section-title--solo">Not sure which one?</h2>
          <LevelPicker />
        </div>
      </section>
    </>
  )
}

const LEVEL_FAQ = [
  { q: 'Does the certificate expire?', a: 'There is no legal expiry date. Your pass date is printed on it, and employers commonly expect a refresher about every 3 years.' },
  { q: 'What if I fail?', a: 'You pay nothing and can retake the test as many times as you like.' },
  { q: 'Is it a regulated qualification?', a: 'No. It is a certificate of completion. Jobs that need a regulated qualification, such as a City & Guilds award, need a different course.' },
]

export const CertificateLevel = () => {
  const { slug } = useParams()
  const level = getLevel(slug)
  useTitle(level ? `${level.name} food hygiene certificate` : '')
  if (!level) return <NotFound />
  const others = LEVELS.filter((l) => l.slug !== level.slug)

  return (
    <>
      <PageHead
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Certificates', to: '/certificates' }, { label: level.name }]}
        title={level.slug === 'allergen' ? 'Allergen awareness certificate' : `${level.name} food hygiene certificate`}
        lead={level.summary}
      />
      <section className="section section--tight">
        <div className="wrap detail-grid">
          <div className="detail-main">
            <h2>Who it is for</h2>
            <p>{level.who}.</p>
            <ul className="ticks">
              {level.examples.map((e) => <li key={e}>{e}</li>)}
            </ul>

            <h2>What it covers</h2>
            <p>{level.covers}</p>
            {level.slug === 'level-2' && (
              <ol className="module-list">
                {MODULES.map((m) => (
                  <li key={m.slug}><Link to={`/course/${m.slug}`}>{m.title}</Link></li>
                ))}
              </ol>
            )}

            <h2>Questions</h2>
            <Faq items={LEVEL_FAQ} />
          </div>

          <aside className="buy-panel" aria-label="Price and how to get it">
            <p className="price-big">{gbp(level.price)}</p>
            <p className="muted">Paid only after you pass. Download and printing are included.</p>
            <dl className="facts">
              <div><dt>Test</dt><dd>30 questions, 80% to pass</dd></div>
              <div><dt>Retakes</dt><dd>Free</dd></div>
              <div><dt>Certificate</dt><dd>PDF with ID and QR code</dd></div>
              <div><dt>Course</dt><dd>Free, no sign-up</dd></div>
            </dl>
            <Link to={`/test?level=${level.slug}`} className="btn btn--primary btn--block">Take the {level.slug === 'allergen' ? 'allergen' : level.name} test free</Link>
            <Link to="/course" className="btn btn--secondary btn--block">Study the free course</Link>
          </aside>
        </div>
      </section>

      <section className="section section--surface">
        <div className="wrap">
          <h2 className="section-title">Other certificates</h2>
          <ul className="rows">
            {others.map((l) => (
              <li key={l.slug} className="row">
                <Link to={`/certificates/${l.slug}`} className="row-link">{l.name}</Link>
                <span className="row-meta">{gbp(l.price)} after you pass</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
