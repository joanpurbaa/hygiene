import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { About } from './pages/About'
import { Account, CertificatePage } from './pages/Certificate'
import { CertificateLevel, Certificates } from './pages/Certificates'
import { Check } from './pages/Check'
import { Contact } from './pages/Contact'
import { Course, Lesson } from './pages/Course'
import { ForPage } from './pages/ForPage'
import { Guarantee } from './pages/Guarantee'
import { GuideDetail, Guides } from './pages/Guides'
import { Home } from './pages/Home'
import { Legal } from './pages/Legal'
import { NotFound } from './pages/NotFound'
import { Teams } from './pages/Teams'
import { Test } from './pages/Test'

export const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="certificates" element={<Certificates />} />
      <Route path="certificates/:slug" element={<CertificateLevel />} />
      <Route path="course" element={<Course />} />
      <Route path="course/:slug" element={<Lesson />} />
      <Route path="test" element={<Test />} />
      <Route path="certificate/:id" element={<CertificatePage />} />
      <Route path="account" element={<Account />} />
      <Route path="check" element={<Check />} />
      <Route path="teams" element={<Teams />} />
      <Route path="guides" element={<Guides />} />
      <Route path="guides/:slug" element={<GuideDetail />} />
      <Route path="for/:slug" element={<ForPage />} />
      <Route path="pass-guarantee" element={<Guarantee />} />
      <Route path="about" element={<About />} />
      <Route path="contact" element={<Contact />} />
      <Route path="terms" element={<Legal kind="terms" />} />
      <Route path="privacy" element={<Legal kind="privacy" />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
)
