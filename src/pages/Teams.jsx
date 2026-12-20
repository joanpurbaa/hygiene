import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { DEMO } from '../config'
import { DemoNote, Faq, Field, PageHead, SearchInput, Status, useToast } from '../components/ui'
import { Icon } from '../components/Icon'
import { StepsRail } from '../components/StepsRail'
import { useModal } from '../components/useModal'
import { prefersReducedMotion } from '../motion'
import { LEVELS, getLevel } from '../data/certificates'
import { BUSINESS, ROLES } from '../data/seed'
import { useStore } from '../state/store'
import { addYears, formatDate, todayIso, useTitle } from '../lib'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const STATUSES = ['All statuses', 'Passed', 'Studying', 'Invited']
const STATUS_TONE = { Passed: 'pass', Studying: 'info', Invited: 'idle' }

const FAQ = [
  { q: 'Are team certificates accredited?', a: 'No. Like individual certificates, they are certificates of completion and not accredited or regulated qualifications.' },
  { q: 'Can a new starter use a certificate from a previous employer?', a: 'Yes, if it suits the role and you can check it. Look for the name, level, completion date and a way to verify it.' },
  { q: 'Do agency and temporary staff need training?', a: 'Yes. Anyone who handles food needs training that suits the work, whoever employs them.' },
  { q: 'Is a certificate part of registering my food business?', a: 'No. Registration with your council is a separate step, and it is free.' },
]

const refresher = (person) => {
  if (person.status !== 'Passed' || !person.passedOn) return { text: '\u2013', tone: 'idle' }
  const due = addYears(person.passedOn, 3)
  const today = todayIso()
  if (due < today) return { text: `Overdue since ${formatDate(due)}`, tone: 'danger' }
  const soon = addYears(today, 0)
  const sixMonths = new Date(`${soon}T00:00:00`)
  sixMonths.setMonth(sixMonths.getMonth() + 6)
  if (due <= sixMonths.toISOString().slice(0, 10)) return { text: `Due ${formatDate(due)}`, tone: 'warn' }
  return { text: formatDate(due), tone: 'idle' }
}

const InviteSheet = ({ open, onClose, onAdd }) => {
  const dialog = useModal(open, onClose)
  const empty = { name: '', email: '', role: ROLES[1], level: 'level-2' }
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (open) {
      setForm(empty)
      setErrors({})
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const rules = {
    name: (v) => (v.trim() ? '' : 'Enter the person’s full name.'),
    email: (v) => (EMAIL.test(v) ? '' : 'Enter an email address like name@example.com.'),
  }
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))
  const blur = (key) => () => setErrors((x) => ({ ...x, [key]: rules[key](form[key]) }))

  const submit = (e) => {
    e.preventDefault()
    const next = { name: rules.name(form.name), email: rules.email(form.email) }
    setErrors(next)
    if (next.name || next.email) return
    onAdd({ ...form, name: form.name.trim(), status: 'Invited', passedOn: '', certId: '' })
  }

  return (
    <dialog {...dialog} className="dialog sheet" aria-labelledby="invite-title">
      <form className="dialog-body" onSubmit={submit} noValidate>
        <h2 id="invite-title">Invite a staff member</h2>
        <p className="muted">They get an email with a link to the free course and test. You pay only if they pass.</p>
        <Field id="inv-name" label="Full name" error={errors.name}>
          <input id="inv-name" className="input" value={form.name} onChange={set('name')} onBlur={blur('name')} autoComplete="off" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'inv-name-error' : undefined} />
        </Field>
        <Field id="inv-email" label="Email address" error={errors.email}>
          <input id="inv-email" className="input" type="email" value={form.email} onChange={set('email')} onBlur={blur('email')} autoComplete="off" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'inv-email-error' : undefined} />
        </Field>
        <Field id="inv-role" label="Role">
          <select id="inv-role" className="select" value={form.role} onChange={set('role')}>
            {ROLES.map((r) => <option key={r}>{r}</option>)}
          </select>
        </Field>
        <Field id="inv-level" label="Certificate level" hint="Level 2 suits anyone who prepares, cooks or serves open food.">
          <select id="inv-level" className="select" value={form.level} onChange={set('level')} aria-describedby="inv-level-hint">
            {LEVELS.filter((l) => l.slug !== 'allergen').map((l) => <option key={l.slug} value={l.slug}>{l.name}</option>)}
          </select>
        </Field>
        <div className="form-actions">
          <button type="submit" className="btn btn--primary">Send invite</button>
          <button type="button" className="btn btn--ghost" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </dialog>
  )
}

const RemoveDialog = ({ person, onClose, onConfirm }) => {
  const dialog = useModal(Boolean(person), onClose)
  const last = useRef(null)
  if (person) last.current = person
  const shown = person ?? last.current
  return (
    <dialog {...dialog} className="dialog" aria-labelledby="remove-title">
      <div className="dialog-body">
        <h2 id="remove-title">Remove {shown?.name} from the team?</h2>
        <p>This removes their place and record from this dashboard. It does not cancel a certificate they already hold.</p>
        <div className="form-actions">
          <button type="button" className="btn btn--danger" onClick={() => person && onConfirm(person)}>Remove {shown?.name}</button>
          <button type="button" className="btn btn--ghost" onClick={onClose}>Keep on team</button>
        </div>
      </div>
    </dialog>
  )
}

const TEAM_STEPS = [
  { title: 'Buy places', text: 'One place per team member. You are only charged for those who pass.' },
  { title: 'Invite staff', text: 'Send an invite by email or share a link.' },
  { title: 'They study and test', text: 'Free, on a phone if they prefer. Retakes cost nothing.' },
  { title: 'Certificates arrive', text: 'Passes appear in your dashboard, ready to export as a training record.' },
]

const exportCsv = (staff) => {
  const head = ['Name', 'Email', 'Role', 'Level', 'Status', 'Pass date', 'Certificate ID', 'Refresher due']
  const rows = staff.map((p) => [
    p.name, p.email, p.role, getLevel(p.level)?.name ?? '', p.status, p.passedOn, p.certId,
    p.status === 'Passed' ? addYears(p.passedOn, 3) : '',
  ])
  const csv = [head, ...rows].map((r) => r.map((c) => `"${String(c).replaceAll('"', '""')}"`).join(',')).join('\n')
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = 'training-record.csv'
  a.click()
  URL.revokeObjectURL(url)
}

const Dashboard = () => {
  const { staff, addStaff, removeStaff } = useStore()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState(STATUSES[0])
  const [inviteOpen, setInviteOpen] = useState(false)
  const [removing, setRemoving] = useState(null)
  const [fresh, setFresh] = useState(null)
  const [leaving, setLeaving] = useState(null)
  const [toastNode, toast] = useToast()

  const visible = useMemo(
    () => staff.filter((p) =>
      (status === STATUSES[0] || p.status === status) &&
      `${p.name} ${p.role}`.toLowerCase().includes(query.trim().toLowerCase())),
    [staff, query, status],
  )
  const count = (s) => staff.filter((p) => p.status === s).length

  return (
    <div className="dash">
      <div className="dash-head">
        <div>
          <h3 id="dash-title">{BUSINESS}</h3>
          <p className="muted" aria-live="polite">
            {count('Passed')} of {staff.length} passed. {count('Studying')} studying. {count('Invited')} invited.
          </p>
        </div>
        <div className="dash-actions">
          <button type="button" className="btn btn--secondary" onClick={() => { exportCsv(staff); toast('Training record downloaded.') }}>
            <Icon name="download" size={18} /> Export training record
          </button>
          <button type="button" className="btn btn--primary" onClick={() => setInviteOpen(true)}>
            <Icon name="plus" size={18} /> Invite staff
          </button>
        </div>
      </div>

      <div className="toolbar">
        <Field id="dash-search" label="Search staff">
          <SearchInput id="dash-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Name or role" />
        </Field>
        <Field id="dash-status" label="Status">
          <select id="dash-status" className="select" value={status} onChange={(e) => setStatus(e.target.value)}>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>
      </div>

      <div className="table-frame">
        <table className="table stack-table dash-table" aria-labelledby="dash-title">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Role</th>
              <th scope="col">Level</th>
              <th scope="col">Status</th>
              <th scope="col">Pass date</th>
              <th scope="col">Certificate ID</th>
              <th scope="col">Refresher</th>
              <th scope="col"><span className="visually-hidden">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {visible.map((p) => {
              const r = refresher(p)
              return (
                <tr key={p.id} className={p.id === fresh ? 'row-fresh' : undefined} data-leaving={leaving === p.id}>
                  <th scope="row" data-label="Name">
                    {p.name}
                    <span className="row-note row-note--block">{p.email}</span>
                  </th>
                  <td data-label="Role">{p.role}</td>
                  <td data-label="Level">{getLevel(p.level)?.name}</td>
                  <td data-label="Status"><Status tone={STATUS_TONE[p.status]}>{p.status}</Status></td>
                  <td data-label="Pass date">{formatDate(p.passedOn)}</td>
                  <td data-label="Certificate ID" className="mono">{p.certId || '\u2013'}</td>
                  <td data-label="Refresher"><Status tone={r.tone === 'idle' ? 'plain' : r.tone}>{r.text}</Status></td>
                  <td className="row-action">
                    <button type="button" className="link-btn link-btn--danger" onClick={() => setRemoving(p)}>
                      Remove<span className="visually-hidden"> {p.name}</span>
                    </button>
                  </td>
                </tr>
              )
            })}
            {visible.length === 0 && (
              <tr className="empty-row">
                <td colSpan={8}>
                  <div className="empty empty--in-frame">
                    <h3>{staff.length === 0 ? 'No staff yet' : 'No staff match'}</h3>
                    <p>{staff.length === 0 ? 'Invite your first team member to start the record.' : 'Try a different name, or show every status.'}</p>
                    {staff.length === 0 ? (
                      <button type="button" className="btn btn--primary" onClick={() => setInviteOpen(true)}>Invite staff</button>
                    ) : (
                      <button type="button" className="btn btn--secondary" onClick={() => { setQuery(''); setStatus(STATUSES[0]) }}>Clear search and filter</button>
                    )}
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {toastNode}

      <InviteSheet
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        onAdd={(person) => {
          const id = addStaff(person)
          setInviteOpen(false)
          setQuery('')
          setStatus(STATUSES[0])
          setFresh(id)
          toast(`Invite sent to ${person.name}.`)
        }}
      />
      <RemoveDialog
        person={removing}
        onClose={() => setRemoving(null)}
        onConfirm={(p) => {
          setRemoving(null)
          setLeaving(p.id)
          window.setTimeout(() => {
            removeStaff(p.id)
            setLeaving(null)
            toast(`${p.name} removed from the team.`)
          }, prefersReducedMotion() ? 0 : 260)
        }}
      />
    </div>
  )
}

export const Teams = () => {
  useTitle('Food hygiene training for staff')
  return (
    <>
      <PageHead
        crumbs={[{ label: 'Home', to: '/' }, { label: 'For teams' }]}
        title="Food hygiene training for your staff"
        lead="£9 per learner who passes, for teams of 10 or more. Staff study and test free on any device. You pay only for those who pass, and one dashboard keeps every pass date and certificate ID."
      >
        <p className="notice"><Status tone="warn">Opening soon</Status>{' '} Team packs are not on sale yet. Until they open, staff can buy individual certificates. <Link to="/contact">Ask us to tell you when they open</Link>.</p>
      </PageHead>

      <section className="section section--tight" aria-labelledby="teams-how">
        <div className="wrap">
          <h2 id="teams-how" className="section-title section-title--solo">How a team pack works</h2>
          <StepsRail steps={TEAM_STEPS} />
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="dash-section">
        <div className="wrap">
          <h2 id="dash-section" className="section-title">Dashboard preview</h2>
          {DEMO && <DemoNote>Try inviting a person, filtering the table, removing someone, or exporting the record. Data is made up and saved only in this browser.</DemoNote>}
          <Dashboard />
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow">
          <h2 className="section-title">Questions from managers</h2>
          <Faq items={FAQ} />
        </div>
      </section>
    </>
  )
}
