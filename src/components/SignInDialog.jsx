import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../state/store'
import { Field } from './ui'
import { useModal } from './useModal'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const SignInDialog = ({ open, onClose }) => {
  const modal = useModal(open, onClose)
  const { signIn } = useStore()
  const navigate = useNavigate()
  const [step, setStep] = useState('email')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (open) {
      setStep('email')
      setError('')
    }
  }, [open])

  const send = (e) => {
    e.preventDefault()
    if (!EMAIL.test(email)) {
      setError('Enter an email address like name@example.com.')
      return
    }
    setError('')
    setStep('sent')
  }

  const finish = () => {
    signIn(email)
    onClose()
    navigate('/account')
  }

  return (
    <dialog {...modal} className="dialog" aria-labelledby="signin-title">
      <div className="dialog-body">
        <div key={step} className="dialog-step">
          <h2 id="signin-title">{step === 'email' ? 'Sign in with email' : 'Check your inbox'}</h2>
          {step === 'email' ? (
            <form onSubmit={send} noValidate>
              <p className="muted">No password. We email you a link, and it signs you in or creates your account.</p>
              <Field id="signin-email" label="Email address" error={error}>
                <input
                  id="signin-email"
                  className="input"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'signin-email-error' : undefined}
                />
              </Field>
              <div className="form-actions">
                <button type="submit" className="btn btn--primary">Send sign-in link</button>
                <button type="button" className="btn btn--ghost" onClick={onClose}>Cancel</button>
              </div>
            </form>
          ) : (
            <div>
              <p>We sent a sign-in link to <strong>{email}</strong>. It works once and expires in 15 minutes.</p>
              <p className="demo-note"><strong>Demo build.</strong> No email is sent. Continue to see the signed-in account.</p>
              <div className="form-actions">
                <button type="button" className="btn btn--primary" onClick={finish}>Open my account</button>
                <button type="button" className="btn btn--ghost" onClick={() => setStep('email')}>Use a different email</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </dialog>
  )
}
