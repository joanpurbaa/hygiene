import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Meter, PageHead, Status } from '../components/ui'
import { Icon } from '../components/Icon'
import { gsap, useGSAP } from '../motion'
import { MODULES, getModule } from '../data/modules'
import { useStore } from '../state/store'
import { useTitle } from '../lib'
import { NotFound } from './NotFound'

export const Course = () => {
  useTitle('Free food hygiene course')
  const { done } = useStore()
  const next = MODULES.find((m) => !done.includes(m.n)) ?? MODULES[0]
  const count = done.length

  return (
    <>
      <PageHead
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Free course' }]}
        title="Free food hygiene course"
        lead="15 short modules in teaching order, about 3 hours in total. Start at module 1 or jump to the one you need. No sign-up, and it works on a phone."
      />
      <section className="section section--tight">
        <div className="wrap">
          <div className="panel progress-panel">
            <div>
              <p className="progress-text"><strong>{count} of {MODULES.length} modules done</strong></p>
              <Meter max={MODULES.length} value={count} label="Course progress" />
            </div>
            <Link to={`/course/${next.slug}`} className="btn btn--primary">
              {count === 0 ? 'Start module 1' : count === MODULES.length ? 'Review module 1' : `Continue with module ${next.n}`}
            </Link>
          </div>

          <ol className="rows rows--tall module-rows">
            {MODULES.map((m) => (
              <li key={m.slug} className="row module-row">
                <span className="module-n mono" aria-hidden="true">{m.n}</span>
                <div className="module-main">
                  <Link to={`/course/${m.slug}`} className="row-link">{m.title}</Link>
                  <span className="row-meta">{m.minutes} min{m.mostTested ? ', most tested' : ''}</span>
                </div>
                <Status tone={done.includes(m.n) ? 'pass' : 'idle'}>{done.includes(m.n) ? 'Done' : 'Not started'}</Status>
              </li>
            ))}
          </ol>

          <div className="panel next-steps">
            <h2>Ready to be tested?</h2>
            <p>Practise with the sample questions first. Scores are not saved and no certificate is issued.</p>
            <div className="form-actions">
              <Link to="/test" className="btn btn--primary">Take the test free</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

const PracticeQuestion = ({ item, index }) => {
  const [picked, setPicked] = useState(null)
  const name = `q-${index}`
  const correct = picked === item.answer
  return (
    <fieldset className="practice">
      <legend>{item.q}</legend>
      {item.options.map((o, i) => (
        <label key={o} className="option" data-state={picked === null ? '' : i === item.answer ? 'correct' : i === picked ? 'wrong' : ''}>
          <input type="radio" className="radio" name={name} checked={picked === i} onChange={() => setPicked(i)} />
          <span>{o}</span>
        </label>
      ))}
      <div aria-live="polite" className="explain-wrap">
        {picked !== null && (
          <p className="explain" data-correct={correct}>
            <strong>{correct ? 'Correct.' : `Not quite. The answer is ${item.options[item.answer]}.`}</strong> {item.why}
          </p>
        )}
      </div>
    </fieldset>
  )
}

const ReadProgress = ({ target }) => {
  const bar = useRef(null)
  useGSAP(() => {
    gsap.fromTo(bar.current, { scaleX: 0 }, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { trigger: target.current, start: 'top 20%', end: 'bottom 85%', scrub: true },
    })
  }, { dependencies: [target] })
  return <div className="read-progress" aria-hidden="true"><span ref={bar} /></div>
}

export const Lesson = () => {
  const article = useRef(null)
  const { slug } = useParams()
  const mod = getModule(slug)
  const { done, toggleDone } = useStore()
  useTitle(mod ? `Module ${mod.n}: ${mod.title}` : '')
  if (!mod) return <NotFound />
  const prev = MODULES[mod.n - 2]
  const next = MODULES[mod.n]
  const isDone = done.includes(mod.n)

  return (
    <>
      <PageHead
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Free course', to: '/course' }, { label: `Module ${mod.n}` }]}
        title={mod.title}
        lead={mod.intro}
      >
        <p className="small muted">Module {mod.n} of {MODULES.length}. About {mod.minutes} minutes.{mod.mostTested ? ' This module is most tested.' : ''}</p>
      </PageHead>

      <ReadProgress target={article} />
      <section className="section section--tight">
        <div className="wrap lesson-grid">
          <article className="lesson" ref={article}>
            <h2>What to know</h2>
            <ul className="ticks">
              {mod.points.map((p) => <li key={p}>{p}</li>)}
            </ul>

            {mod.steps && (
              <>
                <h2>The 7 principles in order</h2>
                <ol className="seq">
                  {mod.steps.map((s) => <li key={s}>{s}</li>)}
                </ol>
              </>
            )}

            {mod.boards && (
              <>
                <h2>Colour-coded boards</h2>
                <p>Most UK kitchens use this colour code for chopping boards and knives, so raw and ready-to-eat food never share equipment.</p>
                <ul className="boards">
                  {mod.boards.map((b) => (
                    <li key={b.colour}>
                      <span className="board-swatch" style={{ background: b.hex }} aria-hidden="true" />
                      <span className="board-colour">{b.colour}</span>
                      <span className="board-use">{b.use}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {mod.allergens && (
              <>
                <h2>The 14 allergens</h2>
                <ul className="allergen-list">
                  {mod.allergens.map((a) => <li key={a}>{a}</li>)}
                </ul>
              </>
            )}

            {mod.table && (
              <div className="table-frame">
                <table className="table">
                  <caption>{mod.table.caption}</caption>
                  <thead>
                    <tr>{mod.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {mod.table.rows.map((r) => (
                      <tr key={r[0]}>
                        <th scope="row">{r[0]}</th>
                        <td className="mono">{r[1]}</td>
                        <td>{r[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <h2>Practice questions</h2>
            {mod.questions.map((q, i) => <PracticeQuestion key={q.q} item={q} index={i} />)}

            <div className="lesson-actions">
              <button type="button" className={`btn ${isDone ? 'btn--secondary' : 'btn--primary'}`} onClick={() => toggleDone(mod.n)} aria-pressed={isDone}>
                <span className="swap-icon" data-on={isDone} aria-hidden="true"><Icon name="check" size={18} /></span>
                {isDone ? 'Done. Mark as not done' : 'Mark module as done'}
              </button>
              <div className="pager">
                {prev ? <Link to={`/course/${prev.slug}`} className="link">Previous: {prev.title}</Link> : <span />}
                {next ? <Link to={`/course/${next.slug}`} className="link">Next: {next.title}</Link> : <Link to="/test" className="link">Take the test</Link>}
              </div>
            </div>
          </article>

          <aside className="lesson-side" aria-label="Course modules">
            <h2 className="side-title">All modules</h2>
            <ol className="side-list">
              {MODULES.map((m) => (
                <li key={m.slug}>
                  <Link to={`/course/${m.slug}`} aria-current={m.slug === mod.slug ? 'page' : undefined}>
                    <span className="mono">{m.n}</span> {m.title}
                  </Link>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>
    </>
  )
}
