import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { DEMO } from '../config'
import { DemoNote, Field, PageHead, SearchInput } from '../components/ui'
import { GUIDES, GUIDE_TOPICS, getGuide } from '../data/guides'
import { useTitle } from '../lib'
import { NotFound } from './NotFound'

export const Guides = () => {
  useTitle('Guides')
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState('All')

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return GUIDES.filter(
      (g) => (topic === 'All' || g.topic === topic) && (!q || `${g.title} ${g.summary}`.toLowerCase().includes(q)),
    )
  }, [query, topic])

  return (
    <>
      <PageHead
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Guides' }]}
        title="Food hygiene guides"
        lead="Plain answers on costs, validity, the law and choosing a course. Written for UK food handlers and the people who hire them."
      />
      <section className="section section--tight">
        <div className="wrap">
          <div className="toolbar toolbar--guides">
            <Field id="guide-search" label="Search guides">
              <SearchInput id="guide-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="For example: cost, expiry, HACCP" />
            </Field>
            <div className="topic-filter" role="group" aria-label="Filter by topic">
              {GUIDE_TOPICS.map((t) => (
                <button key={t} type="button" className="chip-btn" aria-pressed={topic === t} onClick={() => setTopic(t)}>{t}</button>
              ))}
            </div>
          </div>

          <p className="small muted" role="status">{list.length} of {GUIDES.length} guides</p>
          <div className="table-frame list-frame">
            {list.length === 0 ? (
              <div className="empty empty--in-frame">
                <h2>No guides match</h2>
                <p>Nothing matches “{query}” in {topic === 'All' ? 'any topic' : topic}. Try a shorter word, or show every topic.</p>
                <button type="button" className="btn btn--secondary" onClick={() => { setQuery(''); setTopic('All') }}>Clear search and filter</button>
              </div>
            ) : (
              <ul key={topic} className="guide-list">
                {list.map((g, i) => (
                  <li key={g.slug} style={{ '--i': Math.min(i, 8) }}>
                    <Link to={`/guides/${g.slug}`} className="guide-item">
                      <span className="guide-title">{g.title}</span>
                      <span className="guide-summary">{g.summary}</span>
                      <span className="guide-meta">{g.topic}. {g.minutes} min read.</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

export const GuideDetail = () => {
  const { slug } = useParams()
  const guide = getGuide(slug)
  useTitle(guide?.title ?? '')
  if (!guide) return <NotFound />
  const related = GUIDES.filter((g) => g.topic === guide.topic && g.slug !== guide.slug).slice(0, 3)

  return (
    <>
      <PageHead
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Guides', to: '/guides' }, { label: guide.topic }]}
        title={guide.title}
        lead={guide.summary}
      >
        <p className="small muted">{guide.topic}. {guide.minutes} min read.</p>
      </PageHead>
      <section className="section section--tight">
        <div className="wrap detail-grid">
          <article className="detail-main">
            {DEMO && <DemoNote>Short sample text. The live guide runs to the full article.</DemoNote>}
            <h2>The short version</h2>
            <ul className="ticks">
              {guide.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <p>Hygiene Pass certificates are certificates of completion, not regulated qualifications. If a job or college asks for a regulated award, check that before you choose a course.</p>
          </article>
          <aside className="buy-panel" aria-label="Next step">
            <h2 className="side-title">Ready to get certified?</h2>
            <p className="muted">Study the course and take the test free. Pay only if you pass.</p>
            <Link to="/test" className="btn btn--primary btn--block">Take the test free</Link>
            <Link to="/course" className="btn btn--secondary btn--block">Study the free course</Link>
          </aside>
        </div>
      </section>
      {related.length > 0 && (
        <section className="section section--surface">
          <div className="wrap">
            <h2 className="section-title">More on {guide.topic.toLowerCase()}</h2>
            <ul className="rows">
              {related.map((g) => (
                <li key={g.slug} className="row">
                  <Link to={`/guides/${g.slug}`} className="row-link">{g.title}</Link>
                  <span className="row-meta">{g.minutes} min read</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}
