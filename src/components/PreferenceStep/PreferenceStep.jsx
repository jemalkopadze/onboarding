import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './PreferenceStep.css'

function PhoneIcon({ notification }) {
  return (
    <svg className="preference-phone" viewBox="0 0 72 64" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true" data-reveal>
      <path d="M18 3h33v57H18z M26 3l2 3h13l2-3" />
      <circle cx="34.5" cy="55" r="1.6" fill="currentColor" />
      {notification ? <>
        <path d="M31 13v33m4-33v33m4-33v33" />
        <path fill="black" d="M43 12h18v14H52l-3 3v-3h-6z" />
        <path d="M52 22l-4-4c-2-3 2-5 4-2 2-3 6-1 4 2z" />
      </> : <>
        <circle cx="34.5" cy="25" r="5" />
        <path d="m24 40 6-6h9l6 6" />
      </>}
    </svg>
  )
}

export default function PreferenceStep({ step, title, children, action, options, onComplete }) {
  const root = useRef(null)
  const heading = useRef(null)
  const exit = useRef(null)

  useLayoutEffect(() => {
    heading.current.focus({ preventScroll: true })
    const motion = gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-reveal]', { opacity: 0, x: 12, duration: 0.4, stagger: 0.06, ease: 'power2.out' })
    }, root)
    return () => {
      motion.revert()
      exit.current?.kill()
    }
  }, [])

  function advance(value) {
    if (root.current.inert) return
    root.current.inert = true
    const finish = () => onComplete?.(value)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return finish()
    exit.current = gsap.to(root.current.querySelector('.preference-step__group'), {
      opacity: 0, x: -12, duration: 0.22, onComplete: finish,
    })
  }

  return (
    <main className="preference-step" ref={root} aria-labelledby="slide-title">
      <div className="preference-step__progress" role="img" aria-label={`Step ${step} of 3`}>
        {[1, 2, 3].map(number => <span key={number} className={step === number ? 'active' : undefined} />)}
      </div>
      <div className="preference-step__group">
        <div className="preference-step__copy">
          {!options && <PhoneIcon notification={step === 1} />}
          <h1 id="slide-title" ref={heading} tabIndex={-1} data-reveal>{title}</h1>
          <p data-reveal>{children}</p>
          {options && <div className="shopping-options">
            {options.map(option => <button key={option} type="button" data-reveal onClick={() => advance(option)}>{option}</button>)}
          </div>}
        </div>
        {action && <button type="button" className="preference-step__continue" onClick={() => advance()} data-reveal>
          {action}<span aria-hidden="true">&rarr;</span>
        </button>}
      </div>
    </main>
  )
}
