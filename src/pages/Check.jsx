import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Faq, Field, PageHead } from '../components/ui'
import { Icon } from '../components/Icon'
import { getLevel } from '../data/certificates'
import { useStore } from '../state/store'
import { formatDate, useTitle } from '../lib'

const FAQ = [
  { q: 'Is there a government certificate I can check?', a: 'No. Neither gov.uk nor the Food Standards Agency issues a food handler certificate. Councils inspect businesses but do not issue certificates, so a check can only confirm what the issuing provider holds.' },
  { q: 'I forgot which provider I used.', a: 'Search your email for “food hygiene”, “certificate” or the name of your course. The provider name and a certificate ID are usually in the PDF or the receipt.' },
  { q: 'How do I get a copy from a previous employer?', a: 'Ask the employer for the certificate ID or the original PDF. A copy from the provider is the cleanest route, because the ID and QR code stay valid.' },
  { q: 'Can the name on a certificate be changed?', a: 'Yes, for certificates we issued. Email contact@hygienepass.co.uk with the certificate ID and the correct spelling. Corrections are free and keep the same ID.' },
]

export const Check = () => {
  useTitle('Check a certificate')
  const [params, setParams] = useSearchParams()
  const { lookupCert } = useStore()
  const [value, setValue] = useState(params.get('id') ?? '')
  const queried = params.get('id')
  const result = queried ? lookupCert(queried) : null

  useEffect(() => setValue(params.get('id') ?? ''), [params])

  const submit = (e) => {
    e.preventDefault()
    const v = value.trim().toUpperCase()
    if (v) setParams({ id: v })
  }

  return (
    <>
      <PageHead
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Check a certificate' }]}
        title="Check a certificate"
        lead="Enter the certificate ID, or scan the QR code on the PDF. Checking is free and needs no account."
      />
      <section className="section section--tight">
        <div className="wrap narrow">
          <form onSubmit={submit} className="panel check-form" noValidate>
            <Field id="cert-id" label="Certificate ID" hint="Looks like HP-XXXX-XXXX. To try it, use HP-DEMO-0000.">
              <input
                id="cert-id"
                className="input mono"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck="false"
                aria-describedby="cert-id-hint"
              />
            </Field>
            <button type="submit" className="btn btn--primary">Check certificate</button>
          </form>

          <div aria-live="polite" className="check-result-wrap">
            {queried && result && (
              <div key={queried} className="panel result result-ok">
                <h2 className="result-title"><span className="result-mark"><Icon name="check" size={20} /></span>Valid certificate</h2>
                <dl className="facts facts--stack">
                  <div><dt>Name</dt><dd>{result.name}</dd></div>
                  <div><dt>Certificate</dt><dd>{getLevel(result.level)?.name} food hygiene</dd></div>
                  <div><dt>Pass date</dt><dd>{formatDate(result.passedOn)}</dd></div>
                  <div><dt>Certificate ID</dt><dd className="mono">{result.id}</dd></div>
                  <div><dt>Issued by</dt><dd>Hygiene Pass</dd></div>
                </dl>
                <p className="small muted">This is a certificate of completion, not a regulated qualification. It has no legal expiry date, and many employers expect a refresher about every 3 years.</p>
              </div>
            )}
            {queried && !result && (
              <div key={queried} className="panel result result-no">
                <h2 className="result-title"><span className="result-mark"><Icon name="cross" size={20} /></span>No certificate found for {queried}</h2>
                <p>Check each character, then try again. Letter O and number 0, and I and 1, are easy to mix up. If it still fails, ask the person for the original PDF.</p>
                <p className="small muted">A certificate from another provider has to be checked with that provider.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="wrap split split--3">
          <div>
            <h2>For employers</h2>
            <p>Check each staff member’s certificate ID with the issuing provider and keep a record. The law puts the training duty on the food business, and does not name a specific certificate.</p>
          </div>
          <div>
            <h2>Spotting a fake</h2>
            <ul className="ticks ticks--no">
              <li>No certificate ID.</li>
              <li>A QR code that opens another domain.</li>
              <li>Details that do not match the person.</li>
              <li>No named training provider.</li>
            </ul>
          </div>
          <div>
            <h2>Lost your certificate?</h2>
            <p>Sign in and open <strong>My certificates</strong> to download it again. Extra copies are free. <Link to="/account">Go to my certificates</Link></p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow">
          <h2 className="section-title">Common questions</h2>
          <Faq items={FAQ} />
        </div>
      </section>
    </>
  )
}
