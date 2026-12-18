import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './TrackingSettings.css'

function Arrow() {
  return (
    <svg width="24" height="16" viewBox="0 0 24 16" fill="none" aria-hidden="true">
      <path d="M1 8h21m-7-7 7 7-7 7" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export default function TrackingSettings({ onContinue, onEssentialsOnly, onManageSettings }) {
  const screen = useRef(null)
  const heading = useRef(null)

  useLayoutEffect(() => {
    heading.current.focus({ preventScroll: true })
    const motion = gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(screen.current, { opacity: 0, duration: 0.35, ease: 'power1.out' })
    })
    return () => motion.revert()
  }, [])

  return (
    <main className="tracking" ref={screen} aria-labelledby="tracking-title">
      <section className="tracking__copy">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <g stroke="currentColor" strokeWidth="1.75">
            <path d="M3 9h6m8 0h12M3 23h13m8 0h5" />
            <circle cx="13" cy="9" r="4" /><circle cx="20" cy="23" r="4" />
          </g>
        </svg>
        <h1 id="tracking-title" tabIndex={-1} ref={heading}>Manage your tracking settings</h1>
        <p>We use tracking technologies to personalize your experience, understand how you use the app, and show you relevant ads.</p>
        <p>For more information, read the <a href="https://www.adidas.com/us/help/us-company-information/what-is-the-privacy-policy">ADIDAS PRIVACY NOTICE</a>.</p>
        <button className="tracking__link" type="button" onClick={onManageSettings}>Manage Settings</button>
      </section>
      <div className="tracking__actions">
        <button className="tracking__action" type="button" onClick={onContinue}>Continue <Arrow /></button>
        <button className="tracking__action tracking__action--secondary" type="button" onClick={onEssentialsOnly}>Allow essentials only <Arrow /></button>
      </div>
    </main>
  )
}
