import type { ReactNode } from 'react'
import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useText } from './useSiteData'

type PageHeroProps = {
  eyebrow: string
  title: ReactNode
  subtitle: string
  image: string
  current: string
}

export function PageHero({ eyebrow, title, subtitle, image, current }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="page-hero-bg">
        <img src={image} alt="" />
      </div>
      <div className="page-hero-overlay" />
      <div className="container page-hero-inner">
        <nav className="breadcrumb" aria-label="Fil d'Ariane">
          <Link to="/">Accueil</Link>
          <ChevronRight size={14} />
          <span>{current}</span>
        </nav>
        <p className="eyebrow eyebrow--light">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-hero-lead">{subtitle}</p>
      </div>
    </section>
  )
}

/** Héro de page alimenté par le back-office : clés `${prefix}.hero.*`. */
export function ContentPageHero({ prefix, current }: { prefix: string; current: string }) {
  const eyebrow = useText(`${prefix}.hero.eyebrow`, '')
  const title1 = useText(`${prefix}.hero.title1`, '')
  const title2 = useText(`${prefix}.hero.title2`, '')
  const subtitle = useText(`${prefix}.hero.subtitle`, '')
  const image = useText(`${prefix}.hero.image`, '/images/about.webp')
  return (
    <PageHero
      eyebrow={eyebrow}
      title={
        <>
          {title1}
          <span className="accent">{title2}</span>
        </>
      }
      subtitle={subtitle}
      image={image}
      current={current}
    />
  )
}
