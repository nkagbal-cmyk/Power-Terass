import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import { usePageMeta } from '../components/usePageMeta'
import { Reveal } from '../components/Reveal'
import { CTASection, ContentPageHero } from '../components/Sections'
import { useSectionTitle } from '../components/useSectionTitle'
import { useArray, useFleet, useRentalSteps, useText, useValue } from '../components/useSiteData'

const defaultHighlights = [
  { value: '6–8', label: 'pelles hydrauliques mobilisables' },
  { value: '14–16', label: 'camions-bennes 8x4' },
  { value: '2', label: 'pelles équipées de BRH 3–4 t' },
]

const defaultRentalSteps = [
  {
    number: '01',
    title: 'Décrivez le besoin',
    text: 'Type de machine, durée, nature du terrain, accès et contraintes du site. Nous vous conseillons sur le dimensionnement.',
  },
  {
    number: '02',
    title: 'Nous mobilisons',
    text: "L'engin et son conducteur sont positionnés au créneau convenu, avec les équipements adaptés à la mission.",
  },
  {
    number: '03',
    title: 'Suivi & facturation',
    text: 'Les heures et les interventions sont suivies. Vous recevez une facturation claire, à la journée, à la semaine ou au marché.',
  },
]

export default function Engins() {
  usePageMeta(
    useText('seo.engins.title', 'Nos engins — Location de pelles, BRH, camions et chargeuses | Power Terass'),
    useText(
      'seo.engins.description',
      "Location d'engins BTP avec chauffeur : pelles hydrauliques 25–40 t CAT, Volvo et Doosan, BRH 3–4 t, camions-bennes 8x4, chargeuses et moyens topographiques.",
    ),
  )
  const fleet = useFleet()
  const rawHighlights = useValue('engins.highlights', null) as { value: string; label: string }[] | null
  const highlights = Array.isArray(rawHighlights) && rawHighlights.length > 0 ? rawHighlights : defaultHighlights
  const rentalSteps = useRentalSteps() ?? defaultRentalSteps
  const brands = useArray('engins.rental.brands', ['CATERPILLAR', 'VOLVO', 'DOOSAN'])
  const [pageTitle1, pageTitle2] = useSectionTitle('engins.page', 'Les bons moyens, ', 'au bon moment.')
  const [rentalTitle1, rentalTitle2] = useSectionTitle('engins.rental', 'Un engin, un conducteur, ', 'zéro mauvaise surprise.')

  return (
    <>
      <ContentPageHero prefix="engins" current="Nos engins" />

      <section className="section fleet-page-section">
        <div className="container">
          <div className="fleet-highlights">
            {highlights.map((item, index) => (
              <Reveal key={item.label} delay={index * 80}>
                <div className="fleet-highlight">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="section-head fleet-page-head">
            <Reveal>
              <div>
                <p className="eyebrow">{useText('engins.page.eyebrow', 'Le parc')}</p>
                <h2>
                  {pageTitle1}
                  <span className="accent-dark">{pageTitle2}</span>
                </h2>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="section-head-side">
                <p>
                  {useText(
                    'engins.page.sideText',
                    "Le nombre d'engins est ajusté à chaque phase et à la cadence requise. En cas d'intempéries ou d'aléa, le parc peut être renforcé pour tenir le planning.",
                  )}
                </p>
              </div>
            </Reveal>
          </div>

          <div className="fleet-grid">
            {fleet.map((item, index) => (
              <Reveal key={item.number} delay={index * 65}>
                <article className="fleet-card">
                  <div className="fleet-card-top">
                    <span className="fleet-card-num">{item.number}</span>
                    <span className="fleet-card-cap">{item.capacity}</span>
                  </div>
                  <h3>{item.name}</h3>
                  <p className="fleet-card-brands">{item.brands}</p>
                  <p className="fleet-card-desc">{item.description}</p>
                  <Link to="/contact" className="fleet-card-link">
                    {useText('engins.hero.cta', 'Demander ce moyen')}
                    <ArrowUpRight size={17} />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section rental-section">
        <div className="container">
          <div className="rental-head">
            <Reveal>
              <div>
                <p className="eyebrow eyebrow--light">{useText('engins.rental.eyebrow', 'Location avec chauffeur')}</p>
                <h2>
                  {rentalTitle1}
                  <span className="accent">{rentalTitle2}</span>
                </h2>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <p className="rental-lead">
                {useText(
                  'engins.rental.lead',
                  "Vous n'avez pas à gérer la conduite, l'entretien courant ni la disponibilité des machines. Nous mettons à disposition des pelles équipées de godets et de brise-roches, opérées par nos conducteurs.",
                )}
              </p>
            </Reveal>
          </div>

          <div className="rental-grid">
            {rentalSteps.map((step, index) => (
              <Reveal key={step.number} delay={index * 90}>
                <div className="rental-step">
                  <span className="rental-step-num">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={140}>
            <div className="brands-row">
              <div className="brands-label">
                <span className="check-icon">
                  <Check size={14} strokeWidth={3} />
                </span>
                {useText('engins.rental.brandsLabel', 'Marques que nous exploitons')}
              </div>
              <div className="brands-list">
                {brands.map((brand) => (
                  <span key={brand}>{brand}</span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        title={useText('cta.enginsTitle', 'Un engin à mobiliser ? Dites-nous lequel.')}
        text={useText(
          'cta.enginsText',
          'Précisez le type de machine, la durée et le lieu du chantier. Nous revenons vers vous rapidement avec la disponibilité et les conditions.',
        )}
      />
    </>
  )
}
