import { DemoNote, PageHead } from '../components/ui'
import { DEMO, SITE } from '../config'
import { useTitle } from '../lib'

const COPY = {
  terms: {
    title: 'Terms',
    lead: 'The rules for using Hygiene Pass and buying a certificate.',
    sections: [
      ['What you are buying', 'A digital certificate of completion, supplied immediately after you pass. It is not a regulated qualification.'],
      ['Payment and refunds', 'You pay only after passing. Refund rules are set out in the pay-after-pass guarantee.'],
      ['Using the site', 'The course and test are for your own learning. Do not share your sign-in link or copy the course.'],
    ],
  },
  privacy: {
    title: 'Privacy',
    lead: 'What we collect, why, and how long we keep it.',
    sections: [
      ['What we collect', 'Your email, your name for the certificate, your test results and, if you buy, the payment reference from our payment provider. We never see your card number.'],
      ['Why', 'To sign you in, issue and verify your certificate, and answer your questions.'],
      ['Your rights', `Ask to see, correct or delete your data at ${SITE.email}.`],
    ],
  },
}

export const Legal = ({ kind }) => {
  const doc = COPY[kind]
  useTitle(doc.title)
  return (
    <>
      <PageHead crumbs={[{ label: 'Home', to: '/' }, { label: doc.title }]} title={doc.title} lead={doc.lead} />
      <section className="section section--tight">
        <div className="wrap narrow">
          {DEMO && <DemoNote>Placeholder summary. Replace with the full legal text from the live site.</DemoNote>}
          {doc.sections.map(([h, p]) => (
            <div key={h}>
              <h2>{h}</h2>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
