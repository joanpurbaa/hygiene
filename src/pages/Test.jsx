import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { DEMO, PASS_MARK } from '../config'
import { DemoNote, Field, Meter, PageHead } from '../components/ui'
import { Icon } from '../components/Icon'
import { EASE, gsap, prefersReducedMotion } from '../motion'
import { LEVELS, getLevel } from '../data/certificates'
import { getModule } from '../data/modules'
import { QUESTIONS } from '../data/questions'
import { makeCertId, useStore } from '../state/store'
import { gbp, todayIso, useTitle } from '../lib'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const Start = ({ mode, setMode, levelSlug, setLevelSlug, onStart }) => (
  <form
    className="panel test-start"
    onSubmit={(e) => {
      e.preventDefault()
      onStart()
    }}
  >
    <fieldset>
      <legend>Choose a test</legend>
      <label className="option option--wide">
        <input type="radio" className="radio" name="mode" checked={mode === 'certificate'} onChange={() => setMode('certificate')} />
        <span>
          <strong>Certificate test</strong>
          <span className="option-sub">Free. Answers are shown at the end. If you pass, you can buy your certificate. If you fail, you pay nothing and can retake it.</span>
        </span>
      </label>
      <label className="option option--wide">
        <input type="radio" className="radio" name="mode" checked={mode === 'practice'} onChange={() => setMode('practice')} />
        <span>
          <strong>Practice test</strong>
          <span className="option-sub">Free. See the right answer after every question. Scores are not saved and no certificate is issued.</span>
        </span>
      </label>
    </fieldset>

    {mode === 'certificate' && (
      <Field id="level" label="Certificate level" hint="Not sure? Level 2 suits anyone who prepares, cooks or serves open food.">
        <select id="level" className="select" value={levelSlug} onChange={(e) => setLevelSlug(e.target.value)} aria-describedby="level-hint">
          {LEVELS.map((l) => (
            <option key={l.slug} value={l.slug}>{l.name} ({gbp(l.price)} after you pass)</option>
          ))}
        </select>
      </Field>
    )}

    <dl className="facts facts--row">
      <div><dt>Questions</dt><dd>30, multiple choice</dd></div>
      <div><dt>Pass mark</dt><dd>80%</dd></div>
      <div><dt>Time limit</dt><dd>None</dd></div>
      <div><dt>Retakes</dt><dd>Free</dd></div>
    </dl>
    {DEMO && <DemoNote>This prototype runs {QUESTIONS.length} sample questions to show the flow. The live test has 30.</DemoNote>}
    <div className="form-actions">
      <button type="submit" className="btn btn--primary btn--lg">Start the test</button>
      <Link to="/course" className="btn btn--ghost">Study the course first</Link>
    </div>
  </form>
)

const Run = ({ mode, index, dir, answer, onPick, onNext, onBack }) => {
  const q = QUESTIONS[index]
  const legend = useRef(null)
  const last = index === QUESTIONS.length - 1
  const practice = mode === 'practice'
  const revealed = practice && answer !== undefined

  useEffect(() => {
    legend.current?.focus({ preventScroll: true })
  }, [index])

  return (
    <div className="panel quiz">
      <div className="quiz-top">
        <p className="quiz-count"><strong>Question {index + 1}</strong> of {QUESTIONS.length}</p>
        <Meter max={QUESTIONS.length} value={index + (answer !== undefined ? 1 : 0)} label="Test progress" />
      </div>
      <div key={index} className="q-anim" data-dir={dir}>
      <fieldset>
        <legend ref={legend} tabIndex={-1}>{q.q}</legend>
        {q.options.map((o, i) => (
          <label
            key={o}
            className="option option--wide"
            data-state={!revealed ? '' : i === q.answer ? 'correct' : i === answer ? 'wrong' : ''}
          >
            <input type="radio" className="radio" name={`q${index}`} checked={answer === i} onChange={() => onPick(i)} />
            <span>{o}</span>
          </label>
        ))}
      </fieldset>
      <div aria-live="polite" className="explain-wrap">
        {revealed && (
          <p className="explain" data-correct={answer === q.answer}>
            <strong>{answer === q.answer ? 'Correct.' : `Not quite. The answer is ${q.options[q.answer]}.`}</strong> {q.why}
          </p>
        )}
      </div>
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn--primary" onClick={onNext} disabled={answer === undefined}>
          {last ? 'See my result' : 'Next question'}
        </button>
        {index > 0 && <button type="button" className="btn btn--ghost" onClick={onBack}>Previous question</button>}
      </div>
    </div>
  )
}

const Checkout = ({ level, onPaid }) => {
  const { user } = useStore()
  const [name, setName] = useState('')
  const [email, setEmail] = useState(user?.email ?? '')
  const [agree, setAgree] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const next = {}
    if (!name.trim()) next.name = 'Enter your full name as it should appear on the certificate.'
    if (!EMAIL.test(email)) next.email = 'Enter an email address like name@example.com. We send your certificate there.'
    if (!agree) next.agree = 'Tick the box to continue.'
    return next
  }

  const submit = (e) => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length === 0) onPaid({ name: name.trim(), email })
  }

  return (
    <form className="panel checkout" onSubmit={submit} noValidate aria-labelledby="checkout-title">
      <h2 id="checkout-title">Get your {level.name} certificate</h2>
      <p className="muted">You passed, so now you pay. {gbp(level.price)}, once. No card details were taken before the test.</p>
      <Field id="cert-name" label="Name on the certificate" hint="Check the spelling. Corrections are free, but a correct name saves you an email." error={errors.name}>
        <input
          id="cert-name"
          className="input"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={() => setErrors((x) => ({ ...x, name: name.trim() ? '' : validate().name }))}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={`cert-name-hint${errors.name ? ' cert-name-error' : ''}`}
        />
      </Field>
      <Field id="cert-email" label="Email address" error={errors.email}>
        <input
          id="cert-email"
          className="input"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setErrors((x) => ({ ...x, email: EMAIL.test(email) ? '' : validate().email }))}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'cert-email-error' : undefined}
        />
      </Field>
      <div className="field">
        <label className="check">
          <input type="checkbox" className="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} aria-invalid={Boolean(errors.agree)} aria-describedby={errors.agree ? 'agree-error' : undefined} />
          <span>I want my certificate immediately. I understand my 14-day cancellation right ends once it is supplied.</span>
        </label>
        {errors.agree && <p className="field-error" id="agree-error" role="alert">{errors.agree}</p>}
      </div>
      {DEMO && <DemoNote>Payment is simulated. The live site takes payment through Whop, and no card details are entered here.</DemoNote>}
      <div className="form-actions">
        <button type="submit" className="btn btn--primary btn--lg">Pay {gbp(level.price)} and get my certificate</button>
      </div>
    </form>
  )
}


const RING_R = 52
const RING_C = 2 * Math.PI * RING_R

const ScoreRing = ({ score, total }) => {
  const ratio = score / total
  const [reduced] = useState(prefersReducedMotion)
  const [drawn, setDrawn] = useState(reduced ? ratio : 0)
  const [startText] = useState(reduced ? `${Math.round(ratio * 100)}%` : '0%')
  const num = useRef(null)
  const angle = ((PASS_MARK * 360 - 90) * Math.PI) / 180
  const at = (r) => [64 + r * Math.cos(angle), 64 + r * Math.sin(angle)]
  const [x1, y1] = at(RING_R - 10)
  const [x2, y2] = at(RING_R + 10)

  useEffect(() => {
    if (reduced) return undefined
    const frame = requestAnimationFrame(() => setDrawn(ratio))
    const o = { v: 0 }
    const tween = gsap.to(o, {
      v: Math.round(ratio * 100),
      duration: 1.1,
      delay: 0.15,
      ease: EASE.out,
      onUpdate: () => {
        if (num.current) num.current.textContent = `${Math.round(o.v)}%`
      },
    })
    return () => {
      cancelAnimationFrame(frame)
      tween.kill()
    }
  }, [ratio, reduced])

  return (
    <div className="ring" data-pass={ratio >= PASS_MARK}>
      <svg viewBox="0 0 128 128" width="128" height="128" aria-hidden="true">
        <circle className="ring-track" cx="64" cy="64" r={RING_R} />
        <circle className="ring-fill" cx="64" cy="64" r={RING_R} strokeDasharray={RING_C} strokeDashoffset={RING_C * (1 - drawn)} transform="rotate(-90 64 64)" />
        <line className="ring-mark" x1={x1} y1={y1} x2={x2} y2={y2} />
      </svg>
      <span className="ring-value mono" ref={num} aria-hidden="true">{startText}</span>
    </div>
  )
}

const Result = ({ mode, level, answers, onRetake, onPaid }) => {
  const heading = useRef(null)
  const score = answers.filter((a, i) => a === QUESTIONS[i].answer).length
  const total = QUESTIONS.length
  const pass = score / total >= PASS_MARK
  const wrong = QUESTIONS.map((q, i) => ({ q, i, picked: answers[i] })).filter((x) => x.picked !== x.q.answer)
  const topics = [...new Set(wrong.map((x) => x.q.moduleSlug))].map(getModule).filter(Boolean)

  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
  }, [])

  return (
    <div className="result">
      <div className="panel result-head" data-pass={pass}>
        <ScoreRing score={score} total={total} />
        <div className="result-text">
        <h2 ref={heading} tabIndex={-1}>
          {mode === 'practice' ? 'Practice score' : pass ? 'You passed' : 'You did not pass this time'}
        </h2>
        <p className="result-score">{score} of {total} correct. The pass mark is 80%.</p>
        <p className="muted">
          {mode === 'practice'
            ? pass
              ? 'You are above the 80% pass mark. Nothing was saved and no certificate was issued.'
              : 'The real test needs 80%. Nothing was saved, so try as many times as you like.'
            : pass
              ? 'You are above the 80% pass mark.'
              : 'You pay nothing. Review the topics below, then retake the test for free.'}
        </p>
        <div className="form-actions">
          <button type="button" className="btn btn--secondary" onClick={onRetake}>{pass && mode === 'certificate' ? 'Take it again' : 'Retake the test'}</button>
          {mode === 'practice' && <Link to="/test?mode=certificate" className="btn btn--primary">Take the certificate test</Link>}
        </div>
        </div>
      </div>

      {mode === 'certificate' && pass && <Checkout level={level} onPaid={onPaid} />}

      {wrong.length > 0 && (
        <section className="review" aria-labelledby="review-title">
          <h2 id="review-title">{mode === 'practice' ? 'Questions to review' : 'Topics to revise'}</h2>
          {mode === 'practice' ? (
            <ul className="rows rows--tall">
              {wrong.map(({ q, i, picked }) => (
                <li key={q.q} className="review-item">
                  <p><strong>{i + 1}. {q.q}</strong></p>
                  <p className="small">You answered: {q.options[picked]}. Correct answer: {q.options[q.answer]}.</p>
                  <p className="small muted">{q.why} <Link to={`/course/${q.moduleSlug}`}>Review the lesson</Link></p>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="rows">
              {topics.map((m) => (
                <li key={m.slug} className="row">
                  <Link to={`/course/${m.slug}`} className="row-link">Module {m.n}: {m.title}</Link>
                  <span className="row-meta">{m.minutes} min</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  )
}

export const Test = () => {
  useTitle('Food hygiene test')
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { addCert } = useStore()

  const [mode, setMode] = useState(params.get('mode') === 'practice' ? 'practice' : 'certificate')
  const [levelSlug, setLevelSlug] = useState(getLevel(params.get('level')) ? params.get('level') : 'level-2')
  const [phase, setPhase] = useState('start')
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [dir, setDir] = useState('next')
  const level = useMemo(() => getLevel(levelSlug), [levelSlug])

  useEffect(() => {
    if (params.get('mode') === 'practice' || params.get('mode') === 'certificate') setMode(params.get('mode'))
    setPhase('start')
  }, [params])

  const start = () => {
    setAnswers([])
    setIndex(0)
    setDir('next')
    setPhase('run')
  }

  const pick = (i) => setAnswers((a) => {
    const next = [...a]
    next[index] = i
    return next
  })

  const next = () => {
    setDir('next')
    if (index === QUESTIONS.length - 1) setPhase('result')
    else setIndex(index + 1)
  }
  const back = () => {
    setDir('back')
    setIndex(index - 1)
  }

  const paid = ({ name, email }) => {
    const cert = { id: makeCertId(), name, level: levelSlug, passedOn: todayIso(), email }
    addCert(cert)
    navigate(`/certificate/${cert.id}`)
  }

  return (
    <>
      <PageHead
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Test' }]}
        title={phase === 'start' ? 'Food hygiene test' : mode === 'practice' ? 'Practice test' : `${level.name} certificate test`}
        lead={phase === 'start' ? 'Take it free. You pay for a certificate only if you pass.' : undefined}
      />
      <section className="section section--tight">
        <div className="wrap narrow">
          <div key={phase} className="phase">
          {phase === 'start' && <Start mode={mode} setMode={setMode} levelSlug={levelSlug} setLevelSlug={setLevelSlug} onStart={start} />}
          {phase === 'run' && (
            <Run mode={mode} index={index} dir={dir} answer={answers[index]} onPick={pick} onNext={next} onBack={back} />
          )}
          {phase === 'result' && <Result mode={mode} level={level} answers={answers} onRetake={start} onPaid={paid} />}
          </div>
        </div>
      </section>
    </>
  )
}
