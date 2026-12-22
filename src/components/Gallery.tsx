import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { Reveal } from './Reveal'

export type GalleryItem = {
  image: string
  alt: string
  title: string
  caption: string
  category?: string
  layout: string
}

type GalleryProps = {
  items: GalleryItem[]
  /** Nombre de photos affichées (aperçu). Sans limite : toute la galerie. */
  limit?: number
  /** Affiche les filtres par thème (Terrassement, Réseaux, Voirie). */
  showFilters?: boolean
}

/**
 * Galerie de chantiers : grille en mosaïque (grandes et petites tuiles),
 * filtres par thème et visionneuse plein écran (flèches, clavier, glissement).
 */
export function Gallery({ items, limit, showFilters = true }: GalleryProps) {
  const categories = Array.from(new Set(items.map((item) => item.category).filter(Boolean))) as string[]
  const [filter, setFilter] = useState('Tous')
  const [open, setOpen] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchX = useRef<number | null>(null)

  const filtered = filter === 'Tous' ? items : items.filter((item) => item.category === filter)
  const shown = typeof limit === 'number' ? filtered.slice(0, limit) : filtered
  const count = shown.length

  const step = useCallback(
    (dir: number) => {
      setOpen((current) => (current === null ? current : (current + dir + count) % count))
    },
    [count],
  )

  useEffect(() => {
    if (open === null) return
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(null)
      else if (event.key === 'ArrowRight') step(1)
      else if (event.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [open, step])

  const current = open !== null ? shown[open] : null

  return (
    <div className="gallery">
      {showFilters && categories.length > 1 && (
        <div className="gallery-filters" role="group" aria-label="Filtrer la galerie par thème">
          {['Tous', ...categories].map((cat) => {
            const total = cat === 'Tous' ? items.length : items.filter((item) => item.category === cat).length
            return (
              <button
                key={cat}
                type="button"
                className={`gallery-filter${filter === cat ? ' is-active' : ''}`}
                aria-pressed={filter === cat}
                onClick={() => {
                  setFilter(cat)
                  setOpen(null)
                }}
              >
                {cat}
                <span>{total}</span>
              </button>
            )
          })}
        </div>
      )}

      <div className="gallery-grid">
        {shown.map((item, index) => (
          <Reveal
            key={`${item.image}-${index}`}
            delay={(index % 4) * 70}
            className={`gallery-item gallery-item--${item.layout === 'tall' ? 'tall' : 'wide'}`}
          >
            <button
              type="button"
              className="gallery-card"
              onClick={() => setOpen(index)}
              aria-label={`Agrandir la photo : ${item.title || item.alt}`}
            >
              <figure>
                <img src={item.image} alt={item.alt} loading="lazy" />
                <figcaption>
                  {item.caption && <span>{item.caption}</span>}
                  <strong>{item.title}</strong>
                </figcaption>
                <span className="gallery-zoom" aria-hidden="true">
                  <Maximize2 size={16} />
                </span>
              </figure>
            </button>
          </Reveal>
        ))}
      </div>

      {current && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Galerie photo plein écran"
          onClick={(event) => {
            if (event.target === event.currentTarget) setOpen(null)
          }}
          onTouchStart={(event) => {
            touchX.current = event.touches[0]?.clientX ?? null
          }}
          onTouchEnd={(event) => {
            const startX = touchX.current
            touchX.current = null
            if (startX === null) return
            const dx = (event.changedTouches[0]?.clientX ?? startX) - startX
            if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1)
          }}
        >
          <button
            ref={closeRef}
            type="button"
            className="lightbox-btn lightbox-close"
            onClick={() => setOpen(null)}
            aria-label="Fermer la galerie"
          >
            <X size={22} />
          </button>

          {count > 1 && (
            <button
              type="button"
              className="lightbox-btn lightbox-prev"
              onClick={() => step(-1)}
              aria-label="Photo précédente"
            >
              <ChevronLeft size={26} />
            </button>
          )}

          <figure className="lightbox-figure" onClick={(event) => event.stopPropagation()}>
            <img key={current.image + String(open)} src={current.image} alt={current.alt} />
            <figcaption>
              {count > 1 && (
                <span className="lightbox-count">
                  {String((open ?? 0) + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                </span>
              )}
              <strong>{current.title}</strong>
              {current.caption && <em>{current.caption}</em>}
            </figcaption>
          </figure>

          {count > 1 && (
            <button
              type="button"
              className="lightbox-btn lightbox-next"
              onClick={() => step(1)}
              aria-label="Photo suivante"
            >
              <ChevronRight size={26} />
            </button>
          )}
        </div>
      )}
    </div>
  )
}
