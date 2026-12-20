import { Faq, PageHead } from '../components/ui'
import { LEVELS } from '../data/certificates'
import { gbp, useTitle } from '../lib'

const FAQ = [
  { q: 'Am I charged if I fail?', a: 'No. You pay nothing and can retake the test free.' },
  { q: 'Can I get a refund because my employer wants a different certificate?', a: 'No. That is not a reason for a refund. The certificates are certificates of completion, not regulated qualifications, so check what your employer needs before you buy.' },
  { q: 'Is buying after a pass optional?', a: 'Yes. You can pass, look at your result, and decide later.' },
]

export const Guarantee = () => {
  useTitle('Pay-after-pass guarantee')
  return (
    <>
      <PageHead
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Pay-after-pass guarantee' }]}
        title="Pay-after-pass guarantee"
        lead="The course, practice test, certificate test and retakes are free. You pay only for a certificate, and only after you have passed."
      />
      <section className="section section--tight">
        <div className="wrap detail-grid">
          <div className="detail-main">
            <h2>Prices, paid after you pass</h2>
            <div className="table-frame">
              <table className="table">
                <caption className="visually-hidden">Certificate prices</caption>
                <thead><tr><th scope="col">Certificate</th><th scope="col" className="num">Price</th></tr></thead>
                <tbody>
                  {LEVELS.map((l) => (
                    <tr key={l.slug}><th scope="row">{l.name}</th><td className="num price">{gbp(l.price)}</td></tr>
                  ))}
                  <tr><th scope="row">Team pack, per learner who passes</th><td className="num price">{gbp(9)}</td></tr>
                </tbody>
              </table>
            </div>

            <h2>If you fail</h2>
            <p>You pay nothing and no card details are taken before the test. Retake it as many times as you need.</p>

            <h2>Payments and cancellation</h2>
            <p>Whop processes payments as merchant of record. Hygiene Pass is the seller and handles refunds, which go back to the original card. Because the certificate is digital and supplied straight away, the usual 14-day cancellation right ends once supply starts, if you agreed to immediate supply.</p>

            <h2>Refunds</h2>
            <ul className="ticks">
              <li>Refunds apply if you were charged twice, charged in error, or paid but cannot get a certificate and we cannot fix it.</li>
              <li>There is no refund once a certificate has been generated and downloaded.</li>
              <li>Your rights under the Consumer Rights Act 2015 are not affected.</li>
            </ul>
            <p>To ask for a refund, email <a href="mailto:contact@hygienepass.co.uk">contact@hygienepass.co.uk</a> with your certificate ID and the email you paid with.</p>

            <h2>Mistakes on a certificate</h2>
            <p>Name or date errors are corrected and the certificate reissued free, with the same ID.</p>
          </div>
          <aside className="buy-panel" aria-label="Questions">
            <h2 className="side-title">Quick answers</h2>
            <Faq items={FAQ} />
          </aside>
        </div>
      </section>
    </>
  )
}
