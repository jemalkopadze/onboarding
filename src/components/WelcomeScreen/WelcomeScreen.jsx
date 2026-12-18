import { useEffectEvent, useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './WelcomeScreen.css'

export default function WelcomeScreen({ onBlack, onComplete }) {
  const screen = useRef(null)
  const handleBlack = useEffectEvent(() => onBlack?.())
  const complete = useEffectEvent(() => onComplete?.())

  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const context = gsap.context(() => {
      const timeline = gsap.timeline({ onComplete: () => complete() })
        .from(screen.current, { opacity: 0, duration: reduced ? 0 : 0.22, ease: 'sine.inOut' })
        .call(() => handleBlack())
      gsap.utils.toArray('.welcome__heading', screen.current).forEach((heading, index) => {
        timeline.set(heading, { visibility: 'visible' }, index === 0 ? '+=0.12' : '>')
          .from(heading.children, {
          opacity: 0,
          y: reduced ? 0 : 10,
          duration: reduced ? 0 : 0.32,
          stagger: reduced ? 0 : 0.09,
          ease: 'power2.out',
          })
          .to(heading, { autoAlpha: 0, duration: reduced ? 0 : 0.22, ease: 'sine.inOut' }, index === 0 ? '+=1.1' : '+=1.6')
      })
    }, screen)
    return () => context.revert()
  }, [])

  return (
    <main className="welcome" ref={screen}>
      <h1 className="welcome__heading">
        <span>WELCOME TO ADIDAS. WE'RE</span>{' '}
        <span>EXCITED YOU'RE HERE.</span>
      </h1>
      <h1 className="welcome__heading">
        <span>LET'S START BY GETTING</span>{' '}
        <span>YOU READY FOR THE BEST</span>{' '}
        <span>APP EXPERIENCE.</span>
      </h1>
    </main>
  )
}
