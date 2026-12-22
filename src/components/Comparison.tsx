import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './Reveal'
import { useSectionTitle } from './useSectionTitle'
import { useText, useValue } from './useSiteData'

type Row = { label: string; value: string }

export function Comparison() {
  const [title1, title2] = useSectionTitle(
    'comparison',
    'Du terrain brut ',
    'à la plateforme livrée.',
  )
  const rows: Row[] = (useValue('comparison.rows', null) as Row[] | null) ?? []
  const banner = (useValue('comparison.banner', null) as
    | { image?: string; alt?: string; caption?: string }
    | null) ?? null

  return (
    <section className="section comparison-section" aria-labelledby="comparison-title">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <div>
              <p className="eyebrow">{useText('comparison.eyebrow', 'Avant / après')}</p>
              <h2 id="comparison-title">
                {title1}
                <span className="accent-dark">{title2}</span>
              </h2>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="section-head-side">
              <p>
                {useText(
                  'comparison.sideText',
                  'Sur le chantier ZOYA, Zen Hills, le terrain a été décapé, terrassé en pleine masse et réglé à ± 5 cm. Les photos réelles sont dans la galerie.',
                )}
              </p>
              <Link to="/realisations#zoya" className="text-link">
                {useText('comparison.link', 'Voir le chantier ZOYA')}
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="comparison-grid">
          <Reveal>
            <figure className="comparison-figure before">
              <img
                src="/images/gallery-bulldozer.webp"
                alt="Terrain au départ, bulldozer en préparation de plateforme"
                loading="lazy"
              />
              <figcaption>
                <span>Avant</span>
                <strong>Terrain naturel à décaper</strong>
                <small>ZOYA — Éco-Cité de Zenata</small>
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={110}>
            <figure className="comparison-figure after">
              <img
                src="/images/gallery-pelle-336d.webp"
                alt="Pelle CAT 336D chargeant un camion-benne sur un chantier terrassé"
                loading="lazy"
              />
              <figcaption>
                <span>Après</span>
                <strong>Plateforme livrée au gros œuvre</strong>
                <small>ZOYA — Éco-Cité de Zenata</small>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {banner && (
          <Reveal delay={120}>
            <figure className="comparison-banner">
              <img src={banner.image || '/images/project-zoya.webp'} alt={banner.alt || ''} loading="lazy" />
              {banner.caption && <figcaption>{banner.caption}</figcaption>}
            </figure>
          </Reveal>
        )}

        {rows.length > 0 && (
          <Reveal delay={140}>
            <div className="comparison-details">
              <div className="comparison-details-head">
                <p className="eyebrow">Le chantier ZOYA en chiffres</p>
                <h3>Ce que cela représente concrètement.</h3>
              </div>
              <dl className="comparison-dl">
                {rows.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
