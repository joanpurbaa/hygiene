import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, prefersReducedMotion, useGSAP } from '../motion'

// A sequence with a progress rail that fills as the reader scrolls through it.
export const StepsRail = ({ steps }) => {
  const root = useRef(null)

  useGSAP(
    () => {
      const items = gsap.utils.toArray('.rail-step', root.current)
      const fill = root.current.querySelector('.rail-fill')
      const mark = (p) => items.forEach((el, i) => el.classList.toggle('is-reached', p >= i / items.length - 0.001))

      if (prefersReducedMotion()) {
        gsap.set(fill, { scaleX: 1, scaleY: 1 })
        mark(1)
        return
      }
      mark(0)
      const mm = gsap.matchMedia()
      mm.add({ wide: '(min-width: 961px)', narrow: '(max-width: 960px)' }, (ctx) => {
        const { wide } = ctx.conditions
        gsap.fromTo(
          fill,
          wide ? { scaleX: 0, scaleY: 1 } : { scaleX: 1, scaleY: 0 },
          {
            scaleX: 1,
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: root.current,
              start: wide ? 'top 78%' : 'top 72%',
              end: wide ? 'bottom 58%' : 'bottom 62%',
              scrub: 0.6,
              onUpdate: (st) => mark(st.progress),
            },
          },
        )
      })
    },
    { scope: root },
  )

  return (
    <div className="rail" ref={root}>
      <div className="rail-track" aria-hidden="true"><span className="rail-fill" /></div>
      <ol className="rail-steps">
        {steps.map((s, i) => (
          <li key={s.title} className="rail-step">
            <span className="rail-dot mono" aria-hidden="true">{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            {s.to && <Link to={s.to} className="link">{s.cta}</Link>}
          </li>
        ))}
      </ol>
    </div>
  )
}
