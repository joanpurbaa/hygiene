import { Link, useOutletContext, useParams } from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'
import { PageHead, useToast } from '../components/ui'
import { Icon } from '../components/Icon'
import { getLevel } from '../data/certificates'
import { useStore } from '../state/store'
import { formatDate, useTitle } from '../lib'
import { NotFound } from './NotFound'

export const CertificateArtifact = ({ cert }) => {
  const level = getLevel(cert.level)
  const url = `${window.location.origin}/check?id=${cert.id}`
  return (
    <figure className="certificate" aria-label={`Certificate ${cert.id}`}>
      <div className="certificate-inner">
        <div className="certificate-top">
          <p className="certificate-brand">Hygiene Pass</p>
          <p className="certificate-id mono">{cert.id}</p>
        </div>
        <p className="certificate-kind">Certificate of completion</p>
        <p className="certificate-course">{level?.name} food hygiene</p>
        <p className="certificate-this">This certifies that</p>
        <p className="certificate-name">{cert.name}</p>
        <p className="certificate-text">
          completed the {level?.name} food hygiene course and passed the test with a score of 80% or more.
        </p>
        <div className="certificate-bottom">
          <div>
            <p className="certificate-label">Pass date</p>
            <p className="certificate-value">{formatDate(cert.passedOn)}</p>
            <p className="certificate-label">Check this certificate</p>
            <p className="certificate-value small">hygienepass.co.uk/check</p>
          </div>
          <div className="certificate-qr">
            <QRCodeSVG value={url} size={96} level="M" marginSize={0} />
          </div>
        </div>
        <p className="certificate-foot">A certificate of completion. It is not an Ofqual-regulated or accredited qualification.</p>
      </div>
    </figure>
  )
}

export const CertificatePage = () => {
  const { id } = useParams()
  const { lookupCert } = useStore()
  const cert = lookupCert(id)
  const [toastNode, toast] = useToast()
  useTitle(cert ? `Certificate ${cert.id}` : '')
  if (!cert) return <NotFound />

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/check?id=${cert.id}`)
      toast('Check link copied.')
    } catch {
      toast('Copy failed. Use the check page address instead.')
    }
  }

  return (
    <>
      <div className="no-print">
        <PageHead
          crumbs={[{ label: 'Home', to: '/' }, { label: 'My certificates', to: '/account' }, { label: cert.id }]}
          title="Your certificate is ready"
          lead={`A copy has been emailed to ${cert.email}. Download and print it as often as you like, at no extra cost.`}
        />
      </div>
      <section className="section section--tight">
        <div className="wrap">
          <div className="no-print form-actions certificate-actions">
            <button type="button" className="btn btn--primary" onClick={() => window.print()}><Icon name="print" size={18} /> Print or save as PDF</button>
            <button type="button" className="btn btn--secondary" onClick={copy}><Icon name="copy" size={18} /> Copy check link</button>
            <Link to={`/check?id=${cert.id}`} className="btn btn--ghost">Open the check page</Link>
          </div>
          <CertificateArtifact cert={cert} />
          {toastNode}
        </div>
      </section>
    </>
  )
}

export const Account = () => {
  useTitle('My certificates')
  const { user, certs, done } = useStore()
  const { openSignIn } = useOutletContext()

  if (!user) {
    return (
      <>
        <PageHead title="My certificates" lead="Sign in to download, print or share a certificate you have already earned." />
        <section className="section section--tight">
          <div className="wrap">
            <div className="panel empty">
              <h2>You are not signed in</h2>
              <p>Sign in with the email you used for the test. No password needed.</p>
              <button type="button" className="btn btn--primary" onClick={openSignIn}>Sign in with email</button>
            </div>
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      <PageHead title="My certificates" lead={`Signed in as ${user.email}.`} />
      <section className="section section--tight">
        <div className="wrap">
          <div className="table-frame">
            {certs.length === 0 ? (
              <div className="empty empty--in-frame">
                <h2>No certificates yet</h2>
                <p>Take the test free. You pay only if you pass, and your certificate appears here.</p>
                <Link to="/test" className="btn btn--primary">Take the test free</Link>
              </div>
            ) : (
              <table className="table stack-table">
                <caption className="visually-hidden">Your certificates</caption>
                <thead>
                  <tr>
                    <th scope="col">Certificate</th>
                    <th scope="col">Name on certificate</th>
                    <th scope="col">Pass date</th>
                    <th scope="col">ID</th>
                    <th scope="col"><span className="visually-hidden">Actions</span></th>
                  </tr>
                </thead>
                <tbody>
                  {certs.map((c) => (
                    <tr key={c.id}>
                      <th scope="row" data-label="Certificate">{getLevel(c.level)?.name}</th>
                      <td data-label="Name">{c.name}</td>
                      <td data-label="Pass date">{formatDate(c.passedOn)}</td>
                      <td data-label="ID" className="mono">{c.id}</td>
                      <td className="row-action"><Link to={`/certificate/${c.id}`} className="link">Open and print</Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          <p className="muted small account-note">Course progress: {done.length} of 15 modules done. <Link to="/course">Open the course</Link></p>
        </div>
      </section>
    </>
  )
}
