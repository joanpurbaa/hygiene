import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'
import { EASE, ScrollTrigger, gsap, prefersReducedMotion, useGSAP } from '../motion'
import { SEED_CERTS } from '../data/seed'
import { getLevel } from '../data/certificates'
import { formatDate } from '../lib'
import { Field } from './ui'
import { Icon } from './Icon'

const SAMPLE = SEED_CERTS[1]

export const ScanDemo = () => {
  const root = useRef(null)
  const tl = useRef(null)
  const navigate = useNavigate()
  const [id, setId] = useState('')
  const [reduced] = useState(prefersReducedMotion)
  const level = getLevel(SAMPLE.level)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const t = gsap.timeline({ paused: true, defaults: { ease: EASE.out } })
      t.from('.cert-mini', { y: 28, autoAlpha: 0, duration: 0.8 })
        .fromTo('.scan-beam', { top: '0%', autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15 }, '-=0.15')
        .to('.scan-beam', { top: '100%', duration: 0.9, ease: EASE.inOut })
        .to('.scan-beam', { autoAlpha: 0, duration: 0.15 })
        .from('.scan-card', { y: 24, autoAlpha: 0, scale: 0.97, duration: 0.6 }, '-=0.05')
        .from('.scan-card-mark', { scale: 0.25, autoAlpha: 0, duration: 0.4 }, '-=0.35')
        .from('.scan-card-row', { y: 6, autoAlpha: 0, stagger: 0.06, duration: 0.35 }, '-=0.3')
      tl.current = t
      ScrollTrigger.create({ trigger: '.scan-stage', start: 'top 72%', once: true, onEnter: () => t.play() })
    },
    { scope: root },
  )

  const submit = (e) => {
    e.preventDefault()
    navigate(`/check${id.trim() ? `?id=${encodeURIComponent(id.trim().toUpperCase())}` : ''}`)
  }

  return (
    <div className="scan" ref={root}>
      <div className="scan-copy">
        <h2 id="scan-title" className="section-title">Employers check a certificate in seconds</h2>
        <p className="lede">
          Every certificate carries an ID and a QR code. Scanning it, or typing the ID, opens a page with the holder&rsquo;s name, level and pass date. No account needed.
        </p>
        <form onSubmit={submit} className="scan-form">
          <Field id="home-check" label="Certificate ID" hint="Format HP-XXXX-XXXX. To try it, use HP-DEMO-0000.">
            <div className="inline-input">
              <input
                id="home-check"
                className="input mono"
                value={id}
                onChange={(e) => setId(e.target.value)}
                autoComplete="off"
                spellCheck="false"
                aria-describedby="home-check-hint"
              />
              <button type="submit" className="btn btn--secondary">Check certificate</button>
            </div>
          </Field>
        </form>
      </div>

      <div className="scan-stage">
        <div className="cert-mini" aria-hidden="true">
          <div className="cert-mini-inner">
            <div className="cert-mini-top">
              <span className="cert-mini-brand">Hygiene Pass</span>
              <span className="mono">{SAMPLE.id}</span>
            </div>
            <p className="cert-mini-kind">Certificate of completion</p>
            <p className="cert-mini-course">{level.name} food hygiene</p>
            <p className="cert-mini-name">{SAMPLE.name}</p>
            <div className="cert-mini-bottom">
              <div>
                <p className="cert-mini-label">Pass date</p>
                <p className="cert-mini-value">{formatDate(SAMPLE.passedOn)}</p>
              </div>
              <div className="cert-mini-qr">
                <QRCodeSVG value={`https://hygienepass.co.uk/check?id=${SAMPLE.id}`} size={76} level="M" marginSize={0} />
                <span className="scan-beam" />
              </div>
            </div>
          </div>
        </div>

        <div className="scan-card" aria-hidden="true">
          <div className="scan-card-head">
            <span className="scan-card-mark"><Icon name="check" size={18} /></span>
            <div>
              <p className="scan-card-title">Valid certificate</p>
              <p className="scan-card-url">hygienepass.co.uk/check</p>
            </div>
          </div>
          <dl className="scan-card-list">
            <div className="scan-card-row"><dt>Name</dt><dd>{SAMPLE.name}</dd></div>
            <div className="scan-card-row"><dt>Certificate</dt><dd>{level.name}</dd></div>
            <div className="scan-card-row"><dt>Passed</dt><dd>{formatDate(SAMPLE.passedOn)}</dd></div>
          </dl>
        </div>

        <p className="visually-hidden">
          Example: scanning the QR code on {SAMPLE.name}&rsquo;s {level.name} certificate shows it as valid, with the name, level and pass date.
        </p>
        {!reduced && (
          <button type="button" className="replay" onClick={() => tl.current?.restart()}>
            <Icon name="scan" size={18} /> Replay the scan
          </button>
        )}
      </div>
    </div>
  )
}
