import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useSlides, useText } from './useSiteData'

const DURATION = 6500

/**
 * Slider du héros (accueil) : photos de chantier en fondu, changement
 * automatique toutes les 6,5 s, pause au survol, flèches, pastilles et
 * glissement au doigt. Les slides viennent du back-office (table « slides »).
 */
export function HeroSlider() {
  const slides = useSlides()
  const fallbackImage = useText('home.hero.image', '/images/hero.webp')
  const fallbackAlt = useText('home.hero.imageAlt', 'Chantier Power Terass')
  const list =
    slides.length > 0 ? slides : [{ image: fallbackImage, alt: fallbackAlt, title: '', caption: '' }]
  const count = list.length

  const [index, setIndex] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [reduced, setReduced] = useState(false)
  const touchX = useRef<number | null>(null)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => setReduced(mq.matches)
    apply()
    mq.addEventListener?.('change', apply)
    return () => mq.removeEventListener?.('change', apply)
  }, [])

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  useEffect(() => {
    if (index >= count) setIndex(0)
  }, [count, index])

  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count])
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count])

  const paused = hovered || hidden || reduced

  useEffect(() => {
    if (paused || count < 2) return
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % count), DURATION)
    return () => window.clearTimeout(id)
  }, [index, paused, count])

  const active = list[Math.min(index, count - 1)] ?? list[0]

  return (
    <div
      className={`hero-slider${paused ? ' is-paused' : ''}${reduced ? ' is-reduced' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
      onTouchStart={(event) => {
        touchX.current = event.touches[0]?.clientX ?? null
      }}
      onTouchEnd={(event) => {
        const startX = touchX.current
        touchX.current = null
        if (startX === null) return
        const dx = (event.changedTouches[0]?.clientX ?? startX) - startX
        if (Math.abs(dx) > 45) {
          if (dx < 0) next()
          else prev()
        }
      }}
    >
      <div className="hero-slides">
        {list.map((slide, i) => (
          <div
            key={`${slide.image}-${i}`}
            className={`hero-slide${i === index ? ' is-active' : ''}`}
            aria-hidden={i !== index}
          >
            <img
              src={slide.image}
              alt={i === index ? slide.alt : ''}
              loading={i <= 1 ? 'eager' : 'lazy'}
              fetchPriority={i === 0 ? 'high' : 'low'}
              decoding="async"
            />
          </div>
        ))}
      </div>

      {count > 1 && (
        <div className="hero-slider-ui">
          <div className="hero-slider-caption">
            <span className="hero-slider-count">
              {String(index + 1).padStart(2, '0')}
              <i>/</i>
              {String(count).padStart(2, '0')}
            </span>
            {active.title && <strong>{active.title}</strong>}
            {active.caption && <span>{active.caption}</span>}
          </div>

          <div className="hero-slider-nav">
            <button type="button" className="hero-slider-arrow" onClick={prev} aria-label="Photo précédente">
              <ChevronLeft size={20} />
            </button>
            <div className="hero-slider-dots" role="tablist" aria-label="Choisir une photo">
              {list.map((slide, i) => (
                <button
                  key={`dot-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Photo ${i + 1} : ${slide.title || slide.alt}`}
                  className={`hero-slider-dot${i === index ? ' is-active' : ''}`}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
            <button type="button" className="hero-slider-arrow" onClick={next} aria-label="Photo suivante">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
