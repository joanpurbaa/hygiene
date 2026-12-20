import { Link, useParams } from 'react-router-dom'
import { PageHead } from '../components/ui'
import { getLevel } from '../data/certificates'
import { SEGMENTS, getSegment } from '../data/segments'
import { gbp, useTitle } from '../lib'
import { NotFound } from './NotFound'

export const ForPage = () => {
  const { slug } = useParams()
  const seg = getSegment(slug)
  useTitle(seg?.title ?? '')
  if (!seg) return <NotFound />
  const level = getLevel(seg.level)

  return (
    <>
      <PageHead
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Who it is for' }, { label: seg.title }]}
        title={seg.title}
        lead={seg.lead}
      />
      <section className="section section--tight">
        <div className="wrap detail-grid">
          <div className="detail-main">
            <h2>What to know</h2>
            <ul className="ticks">
              {seg.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <h2>Worth remembering</h2>
            <ul className="plain-list">
              {seg.facts.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </div>
          <aside className="buy-panel" aria-label="Recommended certificate">
            <h2 className="side-title">Usually {level.name}</h2>
            <p className="price-big">{gbp(level.price)}</p>
            <p className="muted">Paid only after you pass. The course and test are free.</p>
            <Link to={`/test?level=${level.slug}`} className="btn btn--primary btn--block">Take the {level.name} test free</Link>
            <Link to="/course" className="btn btn--secondary btn--block">Study the free course</Link>
          </aside>
        </div>
      </section>
      <section className="section section--surface">
        <div className="wrap">
          <h2 className="section-title">Other situations</h2>
          <ul className="rows">
            {SEGMENTS.filter((s) => s.slug !== seg.slug).map((s) => (
              <li key={s.slug} className="row">
                <Link to={`/for/${s.slug}`} className="row-link">{s.title}</Link>
                <span className="row-meta">{s.short}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
