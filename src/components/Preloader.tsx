import { useEffect, useState } from 'react'

const MIN_DURATION = 1200
const MAX_EXTRA_WAIT = 1400
const EXIT_DURATION = 850

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3)
}

export function Preloader() {
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    const previousOverflow = document.body.style.overflow

    root.classList.add('is-preloading')
    document.body.style.overflow = 'hidden'

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const minDuration = reduced ? 300 : MIN_DURATION
    const start = performance.now()
    let loaded = document.readyState === 'complete'
    let raf = 0
    let exitTimer = 0

    const onLoad = () => {
      loaded = true
    }
    window.addEventListener('load', onLoad)

    const finish = () => {
      setProgress(100)
      setLeaving(true)
      exitTimer = window.setTimeout(
        () => {
          setDone(true)
          document.body.style.overflow = previousOverflow
          root.classList.remove('is-preloading')
        },
        reduced ? 60 : EXIT_DURATION,
      )
    }

    const tick = (now: number) => {
      const elapsed = now - start
      const ratio = Math.min(elapsed / minDuration, 1)
      setProgress(Math.round(easeOutCubic(ratio) * 100))

      const pageReady = loaded || elapsed >= minDuration + MAX_EXTRA_WAIT
      if (ratio >= 1 && pageReady) {
        finish()
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(exitTimer)
      window.removeEventListener('load', onLoad)
      document.body.style.overflow = previousOverflow
      root.classList.remove('is-preloading')
    }
  }, [])

  if (done) return null

  return (
    <div
      className={`preloader ${leaving ? 'is-leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Chargement du site Power Terass"
    >
      <div className="preloader-backdrop" aria-hidden="true" />

      <div className="preloader-top" aria-hidden="true">
        <span>Témara · Maroc</span>
        <span>Terrassement · VRD · Engins BTP</span>
      </div>

      <div className="preloader-inner">
        <div className="preloader-brand">
          <span className="preloader-logo">
            <img src="/logo-mark.svg" alt="" width="112" height="63" />
          </span>
          <span className="preloader-name">
            POWER <em>TERASS</em>
          </span>
          <span className="preloader-tagline">On prépare le terrain. Vous bâtissez la suite.</span>
        </div>

        <div className="preloader-progress" aria-hidden="true">
          <div className="preloader-bar">
            <span style={{ width: `${progress}%` }} />
          </div>
          <div className="preloader-meta">
            <span>Préparation du terrain</span>
            <span className="preloader-percent">{String(progress).padStart(3, '0')}%</span>
          </div>
        </div>
      </div>

      <div className="preloader-foot" aria-hidden="true">
        <span>www.powerterass.ma</span>
        <span className="preloader-foot-line" />
        <span>Chantiers &amp; engins</span>
      </div>
    </div>
  )
}
