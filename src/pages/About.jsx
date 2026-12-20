import { Link } from 'react-router-dom'
import { PageHead } from '../components/ui'
import { SITE } from '../config'
import { useTitle } from '../lib'

export const About = () => {
  useTitle('About')
  return (
    <>
      <PageHead
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
        title="About Hygiene Pass"
        lead="We teach UK food hygiene for free and charge only for the certificate, after you have passed."
      />
      <section className="section section--tight">
        <div className="wrap detail-grid">
          <div className="detail-main">
            <h2>How we keep the content right</h2>
            <p>Aditya Chaudhary, founder and content editor, reviews each lesson and test question against current UK law and official guidance.</p>
            <p>Figures such as temperatures and time limits come from UK official sources. Each one is stored with its source and the date it was checked, and rechecked when law or guidance changes.</p>
            <p>Our sources are the Food Standards Agency, Food Standards Scotland, legislation.gov.uk, the NHS and the Health and Safety Executive. Temperatures are in °C.</p>

            <h2>What our certificates are</h2>
            <p>An unregulated certificate of completion. It is not an Ofqual-regulated or accredited qualification, and some employers or colleges may require one. See the <Link to="/guides/accredited-food-hygiene-certificates">guide to accredited certificates</Link>.</p>

            <h2>What we promise</h2>
            <ul className="ticks">
              <li>The course, test and retakes stay free. A Level 2 certificate costs £12, after you pass.</li>
              <li>We publish no invented reviews and no invented pass rates.</li>
              <li>If you report an error, we correct it.</li>
            </ul>

            <h2>Who we are</h2>
            <p>Hygiene Pass is a trading name of HygienePass.co.uk, based in Nepal. Write to us at <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
          </div>
          <aside className="buy-panel" aria-label="Get started">
            <h2 className="side-title">Start free</h2>
            <p className="muted">Study the course, then take the test. Pay only if you pass.</p>
            <Link to="/test" className="btn btn--primary btn--block">Take the test free</Link>
            <Link to="/contact" className="btn btn--secondary btn--block">Contact us</Link>
          </aside>
        </div>
      </section>
    </>
  )
}
