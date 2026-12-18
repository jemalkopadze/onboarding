import { useEffectEvent, useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './ClosingMessageScreen.css'

export default function ClosingMessageScreen({ onComplete }) {
  const heading = useRef(null)
  const complete = useEffectEvent(() => onComplete?.())

  useLayoutEffect(() => {
    heading.current.focus({ preventScroll: true })
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const context = gsap.context(() => {
      gsap.timeline({ onComplete: () => complete() })
        .from('.closing__line', {
          yPercent: reduced ? 0 : 110,
          opacity: 0,
          duration: reduced ? 0 : 0.32,
          stagger: 0.1,
          ease: 'power3.out',
        })
        .to('.closing__line', {
          yPercent: reduced ? 0 : -110,
          opacity: 0,
          duration: reduced ? 0 : 0.25,
          stagger: reduced ? 0 : 0.08,
          ease: 'power2.in',
        }, '+=0.9')
    }, heading)
    return () => context.revert()
  }, [])

  return (
    <main className="closing">
      <h1 ref={heading} tabIndex={-1} aria-label="That's it! Time to play.">
        <span className="closing__mask"><span className="closing__line">THAT'S IT!</span></span>
        <span className="closing__mask"><span className="closing__line">TIME TO PLAY.</span></span>
      </h1>
    </main>
  )
}
