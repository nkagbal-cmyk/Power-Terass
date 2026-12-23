import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import { usePageMeta } from '../components/usePageMeta'
import { Reveal } from '../components/Reveal'
import { CTASection, ContentPageHero } from '../components/Sections'
import { useArray, useServices, useText } from '../components/useSiteData'

export default function Services() {
  usePageMeta(
    useText('seo.services.title', 'Nos services — Terrassement, VRD, réseaux & engins | Power Terass'),
    useText(
      'seo.services.description',
      'Terrassements généraux, terrassement rocheux, fouilles profondes, VRD et voiries, réseaux et assainissement, fossés de protection et eaux pluviales, location d’engins avec chauffeur, démolition et ouvrages : découvrez les prestations Power Terass.',
    ),
  )
  const services = useServices()
  const badges = useArray('services.intro.badges2', [
    'Tout le Maroc',
    'Terrassement · VRD · Réseaux',
    'Chantiers privés & promoteurs',
  ])

  return (
    <>
      <ContentPageHero prefix="services" current="Services" />

      <section className="section services-list-section">
        <div className="container">
          <div className="service-list-intro">
            <Reveal>
              <p className="lead">
                {useText(
                  'services.intro.lead',
                  'Chaque prestation peut être réalisée seule ou intégrée à un lot plus large. Dans tous les cas, un interlocuteur unique suit le chantier, du premier relevé à la réception.',
                )}
              </p>
            </Reveal>
            <Reveal delay={100}>
              <div className="service-list-badges">
                {badges.map((badge) => (
                  <span key={badge}>{badge}</span>
                ))}
              </div>
            </Reveal>
          </div>

          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <article
                key={service.id}
                id={service.id}
                className={`service-detail ${index % 2 === 1 ? 'is-reversed' : ''}`}
              >
                <Reveal className="service-detail-text">
                  <div className="service-detail-head">
                    <span className="service-detail-icon">
                      <Icon size={27} strokeWidth={1.9} />
                    </span>
                    <span className="service-detail-num">
                      {service.number} / {String(services.length).padStart(2, '0')}
                    </span>
                  </div>
                  <h2>{service.title}</h2>
                  <p className="service-detail-desc">{service.description}</p>
                  <ul className="service-detail-list">
                    {service.bullets.map((bullet) => (
                      <li key={bullet}>
                        <span className="check-icon">
                          <Check size={14} strokeWidth={3} />
                        </span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className="btn btn--dark">
                    {useText('services.hero.cta', 'Parler de ce besoin')}
                    <ArrowUpRight size={18} />
                  </Link>
                </Reveal>

                <Reveal delay={130} className="service-detail-media">
                  <img src={service.image} alt={service.title} loading="lazy" />
                  <span className="service-media-num">{service.number}</span>
                  <span className="service-media-label">{service.title}</span>
                </Reveal>
              </article>
            )
          })}
        </div>
      </section>

      <CTASection
        title={useText('cta.servicesTitle', "Plusieurs lots à confier ? Nous coordonnons l'ensemble.")}
        text={useText(
          'cta.servicesText',
          'Terrassement, réseaux et voirie peuvent être regroupés dans un même marché. Dites-nous ce que vous avez prévu, nous vous proposons un découpage clair.',
        )}
      />
    </>
  )
}
