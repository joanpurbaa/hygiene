import { Link } from 'react-router-dom'
import { PageHead } from '../components/ui'
import { useTitle } from '../lib'

export const NotFound = () => {
  useTitle('Page not found')
  return (
    <>
      <PageHead title="That page does not exist" lead="The link may be old, or the address may have a typo. These pages are a good place to start." />
      <section className="section section--tight">
        <div className="wrap">
          <div className="form-actions">
            <Link to="/" className="btn btn--primary">Go to the home page</Link>
            <Link to="/course" className="btn btn--secondary">Study the free course</Link>
            <Link to="/check" className="btn btn--secondary">Check a certificate</Link>
          </div>
        </div>
      </section>
    </>
  )
}
