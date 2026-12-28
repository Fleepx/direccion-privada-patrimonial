import { useEffect, useState } from 'react'
import { heroPhotos } from '../content.js'
import { photoSources } from '../photos.js'
import { homeHeroSizes, isPhotoReady } from '../preload.js'

const interval = 5000

export default function HeroSlides() {
  const [slides, setSlides] = useState(heroPhotos)
  const [{ active, previous }, setView] = useState({ active: heroPhotos[0].id, previous: null })
  const [ready, setReady] = useState(() => (isPhotoReady(heroPhotos[0].photo) ? [heroPhotos[0].id] : []))
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  const position = slides.findIndex((slide) => slide.id === active)
  const [next, following] = [1, 2].map((step) => slides[(position + step) % slides.length].id)
  const canAdvance = !still && next !== active && ready.includes(next)

  useEffect(() => {
    if (!canAdvance) return undefined
    const timer = setTimeout(() => setView({ active: next, previous: active }), interval)
    return () => clearTimeout(timer)
  }, [canAdvance, next, active])

  const markReady = (id) => setReady((current) => (current.includes(id) ? current : [...current, id]))
  const discard = (id) => {
    if (slides.length === 1) return
    if (id === active) setView({ active: next, previous: null })
    setSlides((current) => current.filter((slide) => slide.id !== id))
  }

  return (
    <div className="hero-slides" aria-hidden="true">
      {slides
        .filter(({ id }) => id === active || ready.includes(id) || ([next, following].includes(id) && ready.length > 0 && !still))
        .map(({ id, photo, focus, focusNarrow }) => (
          <div key={id} className={`hero-slide${id === active && ready.includes(id) ? ' is-active' : ''}${id === active || id === previous ? ' is-moving' : ''}`}>
            <img
              sizes={homeHeroSizes}
              {...photoSources(photo)}
              decoding={id === heroPhotos[0].id ? 'sync' : 'async'}
              style={{ '--focus': focus, '--focus-narrow': focusNarrow }}
              alt=""
              onLoad={() => markReady(id)}
              onError={() => discard(id)}
            />
          </div>
        ))}
    </div>
  )
}
