import { useState } from 'react'
import { DEMO, SITE } from '../config'
import { DemoNote, Field, PageHead } from '../components/ui'
import { useTitle } from '../lib'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const TOPICS = ['A question about a level or the test', 'A name error on my certificate', 'A payment problem', 'A refund request', 'A problem taking the test', 'An employer check', 'Something else']

const NEEDS = [
  ['Name error', 'The certificate ID and the correct spelling.'],
  ['Payment', 'The email you used and the payment date.'],
  ['Refund', 'The certificate ID, your email and the reason.'],
  ['Test problem', 'The level, your device and browser, and what happened.'],
  ['Employer check', 'The certificate ID and the holder’s name.'],
]

export const Contact = () => {
  useTitle('Contact')
  const [form, setForm] = useState({ topic: TOPICS[0], name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const rules = {
    name: (v) => (v.trim() ? '' : 'Enter your name.'),
    email: (v) => (EMAIL.test(v) ? '' : 'Enter an email address like name@example.com, so we can reply.'),
    message: (v) => (v.trim().length >= 10 ? '' : 'Tell us a little more, at least a sentence.'),
  }
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const blur = (k) => () => setErrors((x) => ({ ...x, [k]: rules[k](form[k]) }))

  const submit = (e) => {
    e.preventDefault()
    const next = { name: rules.name(form.name), email: rules.email(form.email), message: rules.message(form.message) }
    setErrors(next)
    if (!next.name && !next.email && !next.message) setSent(true)
  }

  return (
    <>
      <PageHead
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        title="Contact us"
        lead="We read every message. Include the details on the right and we can usually fix things in one reply."
      />
      <section className="section section--tight">
        <div className="wrap detail-grid">
          {sent ? (
            <div className="panel empty result" role="status">
              <h2>Message sent</h2>
              <p>Thanks, {form.name.trim()}. We will reply to {form.email}.</p>
              {DEMO && <DemoNote>Nothing was sent. The live form posts to the support inbox.</DemoNote>}
              <button type="button" className="btn btn--secondary" onClick={() => { setSent(false); setForm({ topic: TOPICS[0], name: '', email: '', message: '' }) }}>Send another message</button>
            </div>
          ) : (
            <form className="panel" onSubmit={submit} noValidate>
              <Field id="c-topic" label="What is this about?">
                <select id="c-topic" className="select" value={form.topic} onChange={set('topic')}>
                  {TOPICS.map((t) => <option key={t}>{t}</option>)}
                </select>
              </Field>
              <Field id="c-name" label="Your name" error={errors.name}>
                <input id="c-name" className="input" value={form.name} onChange={set('name')} onBlur={blur('name')} autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'c-name-error' : undefined} />
              </Field>
              <Field id="c-email" label="Email address" error={errors.email}>
                <input id="c-email" type="email" className="input" value={form.email} onChange={set('email')} onBlur={blur('email')} autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'c-email-error' : undefined} />
              </Field>
              <Field id="c-message" label="Your message" hint="Never send card details." error={errors.message}>
                <textarea id="c-message" className="textarea" rows={6} value={form.message} onChange={set('message')} onBlur={blur('message')} aria-invalid={Boolean(errors.message)} aria-describedby={`c-message-hint${errors.message ? ' c-message-error' : ''}`} />
              </Field>
              <div className="form-actions">
                <button type="submit" className="btn btn--primary">Send message</button>
              </div>
            </form>
          )}

          <aside className="buy-panel" aria-label="Other ways to reach us and what to include">
            <h2 className="side-title">Reach us directly</h2>
            <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a><br /><a href={SITE.whatsappHref}>WhatsApp {SITE.whatsapp}</a></p>
            <h2 className="side-title">What to include</h2>
            <dl className="facts facts--stack">
              {NEEDS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </aside>
        </div>
      </section>
    </>
  )
}
