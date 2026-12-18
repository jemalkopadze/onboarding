import { useEffectEvent, useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './SplashScreen.css'

export default function SplashScreen({ onComplete }) {
  const line = useRef(null)
  const complete = useEffectEvent(() => onComplete?.())

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.fromTo(line.current, { xPercent: -100 }, {
          xPercent: 250,
          duration: 1.35,
          ease: 'sine.inOut',
          repeat: -1,
        })
      }
      gsap.delayedCall(1.5, () => complete())
    })
    return () => context.revert()
  }, [])

  return (
    <main className="splash">
      <svg className="splash__logo" viewBox="0 0 107 68" role="img" aria-label="Adidas">
        <path fill="currentColor" d="M0 56 20 44 34 68H7Z M22 34 42 23 69 68H42Z M46 12 66 0 107 68H78Z" />
      </svg>
      <div className="splash__status" role="status">
        Loading...
        <div className="splash__track" aria-hidden="true"><span ref={line} /></div>
      </div>
    </main>
  )
}
