import { useEffectEvent, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { clubScenes } from './scenes'
import './AdiClubExperience.css'

function BackgroundMedia({ video, poster, reduced, active, next }) {
  const [failed, setFailed] = useState(false)
  const player = useRef(null)
  useLayoutEffect(() => {
    const element = player.current
    if (!element) return
    if (active) element.play().catch(() => {})
    else element.pause()
    return () => element.pause()
  }, [active, reduced, video])
  return (
    <div className="club-media" aria-hidden="true">
      {poster && <img src={poster} loading="eager" fetchPriority={active || next ? 'high' : 'low'} alt="" onError={event => { event.currentTarget.hidden = true }} />}
      {video && !failed && !reduced && (
        <video preload="none" ref={player} src={video} poster={poster || undefined} muted loop playsInline
          onError={() => setFailed(true)} />
      )}
    </div>
  )
}

function StoryHeader({ index, scenes, onSelect, onClose }) {
  return (
    <header className="club-header">
      <div className="club-progress" role="group" aria-label="Promotional scenes">
        {scenes.map((scene, i) => (
          <button key={scene.id} type="button" aria-label={`Show ${scene.heading}`}
            aria-current={i === index ? 'step' : undefined} onClick={() => onSelect(i)}>
            <span><i /></span>
          </button>
        ))}
      </div>
      <div className="club-brand" aria-label="adidas adiClub" role="img">
        <svg aria-hidden="true" viewBox="0 0 107 68" width="35">
          <path fill="currentColor" d="M0 56 20 44 34 68H7Z M22 34 42 23 69 68H42Z M46 12 66 0 107 68H78Z" />
        </svg>
        <span>adiClub</span>
      </div>
      <button className="club-close" type="button" onClick={onClose} aria-label="Close adiClub experience">&times;</button>
    </header>
  )
}

const symbols = {
  shipping: <><path d="M2 5h12v11H2zm12 4h4l4 5v2h-8" /><circle cx="6" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></>,
  gift: <><path d="M3 9h18v4H3zm2 4v8h14v-8M12 9v12" /><path d="M12 9C4 9 5 2 9 4c2 1 3 5 3 5s1-4 3-5c4-2 5 5-3 5Z" /></>,
  swap: <path d="M4 11a8 8 0 0 1 14-5l2 2m0-5v5h-5M20 13a8 8 0 0 1-14 5l-2-2m0 5v-5h5" />,
  lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2" /></>,
}

function SceneContent({ scene, active }) {
  return (
    <div className="club-content" aria-hidden={!active}>
      <span className="club-mask"><span className="club-line">
        <span className="club-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="26" fill="none" stroke="currentColor" strokeWidth="1.7">
            {symbols[scene.icon]}
          </svg>
        </span>
      </span></span>
      <h1 className="club-mask"><span className="club-line">{scene.heading}</span></h1>
      {scene.subtitle && <p className="club-mask"><span className="club-line">{scene.subtitle}</span></p>}
    </div>
  )
}
function SceneActions({ onJoin, onLogin }) {
  return (
    <div className="club-actions">
      <button type="button" onClick={onJoin}>JOIN ADICLUB <span aria-hidden="true">&rarr;</span></button>
      <button type="button" onClick={onLogin}>LOGIN <span aria-hidden="true">&rarr;</span></button>
    </div>
  )
}

export default function AdiClubExperience({ scene, scenes = clubScenes, onClose, onJoin, onLogin, onSceneComplete }) {
  const stories = scene ? [scene] : scenes
  const root = useRef(null)
  const suppressClick = useRef(false)
  const [playback, setPlayback] = useState({ index: 0 })
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const index = playback.index
  const active = stories[index]
  const complete = useEffectEvent(() => {
    onSceneComplete?.(active.id)
    if (index + 1 < stories.length) setPlayback({ index: index + 1 })
  })

  useLayoutEffect(() => {
    root.current.focus({ preventScroll: true })
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useLayoutEffect(() => {
    if (!active) return
    const select = gsap.utils.selector(root.current)
    const media = select('.club-media')
    const content = select('.club-content')
    const fills = select('.club-progress i')
    const timeline = gsap.timeline({ onComplete: () => complete() })
    const fade = reduced ? 0 : 0.55
    // Start from the current painted frame, including during rapid manual changes.
    media.forEach((layer, i) => {
      timeline.to(layer, { opacity: i === index ? 1 : 0, duration: fade }, 0)
    })
    content.forEach((layer, i) => {
      const lines = layer.querySelectorAll('.club-line')
      if (i === index) {
        const hidden = Number(gsap.getProperty(layer, 'opacity')) === 0
        if (hidden) timeline.set(lines, { yPercent: reduced ? 0 : 105 }, 0)
        timeline.to(lines, { yPercent: 0, duration: fade, stagger: reduced ? 0 : 0.07, ease: 'power2.out' }, 0)
      } else {
        timeline.to(lines, { yPercent: reduced ? 0 : -105, duration: fade }, 0)
      }
      timeline.to(layer, { opacity: i === index ? 1 : 0, duration: fade }, 0)
    })
    const surfaces = media[index].children
    if (surfaces.length) {
      timeline.set(surfaces, { scale: 1, xPercent: 0, yPercent: 0 }, 0)
      if (!reduced) {
        timeline.to(surfaces, {
          scale: 1.15, xPercent: index % 2 ? -2 : 2, yPercent: -1.5,
          duration: active.duration, ease: 'none',
        }, 0)
      }
    }
    timeline.set(fills, { scaleX: i => Number(i < index) }, 0)
      .to(fills[index], { scaleX: 1, duration: active.duration, ease: reduced ? 'steps(1)' : 'none' }, 0)
    const surface = root.current
    const slideLayers = content.map((layer, i) => [layer, media[i]])
    let gesture = null
    let snap = null


    function down(event) {
      if (!event.isPrimary || event.button !== 0 || gesture) return
      suppressClick.current = false
      if (snap) return
      gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false }
      timeline.pause()
      // Keep taps targeted at their original control, even with pointer capture.
      event.target.setPointerCapture(event.pointerId)
    }

    function move(event) {
      if (!gesture || gesture.id !== event.pointerId) return
      const dx = event.clientX - gesture.x
      if (!gesture.dragging) {
        if (Math.abs(dx) < 7 || Math.abs(dx) <= Math.abs(event.clientY - gesture.y)) return
        gesture.dragging = true
        suppressClick.current = true
        content.forEach(layer => gsap.set(layer.querySelectorAll('.club-line'), { yPercent: 0 }))
      }
      const width = surface.clientWidth
      const neighbor = index + (dx < 0 ? 1 : -1)
      const hasNeighbor = Boolean(slideLayers[neighbor])
      const offset = gsap.utils.clamp(-width, width, dx) * (hasNeighbor ? 1 : 0.15)
      const fraction = Math.abs(offset) / width
      slideLayers.forEach((layers, i) => {
        const incoming = i === neighbor
        const x = incoming ? offset - Math.sign(dx) * width : offset
        const opacity = reduced && hasNeighbor
          ? (i === index ? 1 - fraction : incoming ? fraction : 0)
          : Number(i === index || incoming)
        gsap.set(layers[0], { x: reduced ? 0 : x, opacity })
        const backgroundOpacity = i === index ? (hasNeighbor ? 1 - fraction : 1) : incoming ? fraction : 0
        gsap.set(layers[1], { x: reduced ? 0 : x * 0.04, opacity: backgroundOpacity })
      })
      gesture.offset = offset
      gesture.neighbor = neighbor
    }

    function finish(event) {
      if (!gesture || gesture.id !== event.pointerId) return
      const { dragging, offset, neighbor } = gesture
      gesture = null
      if (!dragging) {
        timeline.resume()
        return
      }
      const width = surface.clientWidth
      const advance = event.type === 'pointerup' && slideLayers[neighbor]
        && Math.abs(offset) >= Math.min(80, width * 0.18)
      const target = advance ? neighbor : index
      snap = gsap.timeline({ onComplete: () => setPlayback({ index: target }) })
      slideLayers.forEach((layers, i) => {
        if (i !== index && i !== neighbor) return
        const x = i === target ? 0 : Math.sign(i - target) * width
        snap.to(layers, {
          x: layer => reduced ? 0 : x * (layer === 0 ? 1 : 0.04), opacity: Number(i === target),
          duration: reduced ? 0 : 0.32, ease: 'power2.out',
        }, 0)
      })
    }

    function click(event) {
      if (suppressClick.current && event.detail !== 0) {
        event.preventDefault()
        event.stopPropagation()
      }
    }

    surface.addEventListener('pointerdown', down)
    surface.addEventListener('pointermove', move)
    surface.addEventListener('pointerup', finish)
    surface.addEventListener('pointercancel', finish)
    surface.addEventListener('lostpointercapture', finish)
    surface.addEventListener('click', click, true)
    return () => {
      timeline.kill()
      snap?.kill()
      gsap.set([...media, ...content], { x: 0 })
      surface.removeEventListener('pointerdown', down)
      surface.removeEventListener('pointermove', move)
      surface.removeEventListener('pointerup', finish)
      surface.removeEventListener('pointercancel', finish)
      surface.removeEventListener('lostpointercapture', finish)
      surface.removeEventListener('click', click, true)
    }
  }, [active, index, playback, reduced])

  return (
    <main className="club" ref={root} tabIndex={-1} aria-label="adiClub">
      {stories.map((item, i) => (
        <BackgroundMedia key={item.id} video={item.video} poster={item.poster} reduced={reduced} active={i === index} next={i === index + 1} />
      ))}
      <div className="club-overlay" aria-hidden="true" />
      <StoryHeader scenes={stories} index={index} onSelect={i => setPlayback({ index: i })} onClose={onClose} />
      <div className="club-stage">
        {stories.map((item, i) => <SceneContent key={item.id} scene={item} active={i === index} />)}
      </div>
      <SceneActions onJoin={onJoin} onLogin={onLogin} />
    </main>
  )
}




