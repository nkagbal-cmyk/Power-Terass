import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, Mail, MapPin, Phone } from 'lucide-react'
import { usePageMeta } from '../components/usePageMeta'
import { Reveal } from '../components/Reveal'
import { CTASection, ContentPageHero } from '../components/Sections'
import { useSectionTitle } from '../components/useSectionTitle'
import {
  fill,
  useCommitments,
  useCompany,
  useRoles,
  useRituals,
  useSteps,
  useText,
  useValues,
} from '../components/useSiteData'

const defaultCommitments = [
  'Relevé contradictoire avant tout terrassement',
  'Points d’arrêt qualité validés avant la phase suivante',
  'Réunion de chantier hebdomadaire avec la MOE et le MOD',
  'Mode opératoire validé avant toute intervention au voisinage d’ouvrages existants',
  'Essais d’étanchéité et contrôle des soudures avant réception des réseaux',
  'Interlocuteur unique pour le suivi du marché',
]

export default function APropos() {
  usePageMeta(
    useText('seo.apropos.title', 'À propos — Power Terass, entreprise de terrassement à Témara'),
    useText(
      'seo.apropos.description',
      "Power Terass est une entreprise marocaine de terrassement, VRD, réseaux et location d'engins BTP basée à Témara. Découvrez notre méthode, nos engagements et nos informations légales.",
    ),
  )
  const company = useCompany()
  const commitments = useCommitments() ?? defaultCommitments
  const roles = useRoles()
  const rituals = useRituals()
  const steps = useSteps()
  const values = useValues()

  const [aboutTitle1, aboutTitle2] = useSectionTitle('apropos.about', 'Née à Témara, ', 'tournée vers les grands chantiers.')
  const [dirTitle1, dirTitle2] = useSectionTitle('apropos.director', 'Une direction ', 'proche du terrain.')
  const [orgTitle1, orgTitle2] = useSectionTitle('apropos.org', 'Une équipe complète, ', 'un seul interlocuteur.')
  const [valTitle1, valTitle2] = useSectionTitle('apropos.values', 'Quatre principes, ', 'sur chaque chantier.')
  const [tlTitle1, tlTitle2] = useSectionTitle('apropos.timeline', "De l'implantation à la réception, ", 'cinq étapes.')
  const [idTitle1, idTitle2] = useSectionTitle('apropos.identity', 'Une entreprise ', 'identifiable et assurée.')

  const identity = [
    { label: 'Raison sociale', value: company.legalName },
    { label: 'Siège social', value: company.city },
    { label: 'RC', value: company.rc },
    { label: 'IF', value: company.if },
    { label: 'ICE', value: company.ice },
    { label: 'CNSS', value: company.cnss },
    { label: 'Patente', value: company.patente },
    { label: 'Site web', value: company.website },
  ]

  const directorText = fill(
    useText(
      'apropos.director.text',
      "{name}, {role}, dirige Power Terass et engage l'entreprise sur chaque marché : des moyens adaptés, un planning tenu et une exécution contrôlée du premier relevé à la réception.",
    ),
    { name: company.director.name, role: company.director.role.toLowerCase() },
  )

  return (
    <>
      <ContentPageHero prefix="apropos" current="À propos" />

      <section className="section about-section">
        <div className="container about-grid">
          <Reveal>
            <div className="about-copy">
              <p className="eyebrow">{useText('apropos.about.eyebrow', 'Notre entreprise')}</p>
              <h2>
                {aboutTitle1}
                <span className="accent-dark">{aboutTitle2}</span>
              </h2>
              <p className="lead">
                {useText(
                  'apropos.about.lead',
                  "Power Terass réalise des travaux de terrassement, de VRD, de réseaux et d'assainissement pour les promoteurs immobiliers, les entreprises de construction et les maîtres d'ouvrage privés.",
                )}
              </p>
              <p>
                {useText(
                  'apropos.about.p2',
                  "Notre force, ce sont des équipes de terrain soudées et un parc mécanique adapté aux opérations résidentielles comme aux chantiers linéaires. Nous intervenons du décapage initial jusqu'à la remise de la plateforme au gros œuvre.",
                )}
              </p>
              <p>
                {useText(
                  'apropos.about.p3',
                  'Chaque chantier est organisé autour de trois priorités : la sécurité des intervenants, la justesse des cotes et le respect du planning contractuel.',
                )}
              </p>
              <ul className="check-list">
                {commitments.map((item) => (
                  <li key={item}>
                    <span className="check-icon">
                      <Check size={14} strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="btn btn--dark">
                {useText('apropos.about.cta', 'Travailler avec nous')}
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="about-media">
              <img
                src={useText('apropos.about.image', '/images/about.webp')}
                alt={useText('apropos.about.imageAlt', 'Chantier de terrassement Power Terass avec pelle hydraulique et camion-benne')}
                loading="lazy"
              />
              <div className="about-location">
                <span className="about-location-icon">
                  <MapPin size={20} />
                </span>
                <div>
                  <strong>{useText('apropos.about.locationTitle', 'Témara, Maroc')}</strong>
                  <span>{useText('apropos.about.locationText', 'Grand Casablanca · Rabat · tout le Maroc')}</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section director-section" aria-labelledby="direction-title">
        <div className="container director-grid">
          <Reveal>
            <div className="director-card">
              <span className="director-card-mark" aria-hidden="true">
                {company.director.name
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((part) => part[0] ?? '')
                  .join('')
                  .toUpperCase()}
              </span>
              <div className="director-card-body">
                <span className="director-card-label">Direction générale</span>
                <strong className="director-card-name">{company.director.name}</strong>
                <span className="director-card-role">{company.director.role}</span>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="director-copy">
              <p className="eyebrow">{useText('apropos.director.eyebrow', 'La direction')}</p>
              <h2 id="direction-title">
                {dirTitle1}
                <span className="accent-dark">{dirTitle2}</span>
              </h2>
              <p>{directorText}</p>
              <div className="director-links">
                <a href={company.phonePrimaryHref} className="director-link">
                  <span className="director-link-icon">
                    <Phone size={17} />
                  </span>
                  <span>
                    <small>Ligne directe</small>
                    <strong>{company.phonePrimary}</strong>
                  </span>
                </a>
                <a href={`mailto:${company.email}`} className="director-link">
                  <span className="director-link-icon">
                    <Mail size={17} />
                  </span>
                  <span>
                    <small>E-mail</small>
                    <strong>{company.email}</strong>
                  </span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section org-section" aria-labelledby="organisation-title">
        <div className="container">
          <div className="section-head">
            <Reveal>
              <div>
                <p className="eyebrow">{useText('apropos.org.eyebrow', 'Organisation de chantier')}</p>
                <h2 id="organisation-title">
                  {orgTitle1}
                  <span className="accent-dark">{orgTitle2}</span>
                </h2>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="section-head-side">
                <p>
                  {useText(
                    'apropos.org.sideText',
                    "Direction de projet, conduite de travaux, encadrement, topographie, maintenance et équipes d'engins : chaque fonction a sa responsabilité sur le chantier.",
                  )}
                </p>
              </div>
            </Reveal>
          </div>

          <div className="org-grid">
            {roles.map((item, index) => (
              <Reveal key={item.role} delay={index * 60}>
                <div className="org-card">
                  <span className="org-num">0{index + 1}</span>
                  <h3>{item.role}</h3>
                  <p>{item.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="org-rituals">
            {rituals.map((item, index) => (
              <Reveal key={item.label} delay={index * 80}>
                <div className="org-ritual">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                  <p>{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section values-section">
        <div className="container">
          <div className="values-head">
            <Reveal>
              <div>
                <p className="eyebrow eyebrow--light">{useText('apropos.values.eyebrow', 'Nos valeurs')}</p>
                <h2>
                  {valTitle1}
                  <span className="accent">{valTitle2}</span>
                </h2>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <p className="values-lead">
                {useText(
                  'apropos.values.lead',
                  "Ils guident nos choix techniques, notre organisation et la relation que nous construisons avec chaque maître d'ouvrage.",
                )}
              </p>
            </Reveal>
          </div>
          <div className="values-grid">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 80}>
                <div className="value-card">
                  <span className="value-num">0{index + 1}</span>
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section timeline-section">
        <div className="container">
          <div className="section-head">
            <Reveal>
              <div>
                <p className="eyebrow">{useText('apropos.timeline.eyebrow', 'Notre méthode')}</p>
                <h2>
                  {tlTitle1}
                  <span className="accent-dark">{tlTitle2}</span>
                </h2>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="section-head-side">
                <p>
                  {useText(
                    'apropos.timeline.sideText',
                    'Un processus éprouvé sur les terrassements généraux, transposable aux voiries, aux réseaux et aux ouvrages.',
                  )}
                </p>
              </div>
            </Reveal>
          </div>

          <div className="timeline">
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 70}>
                <div className="timeline-step">
                  <span className="timeline-num">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--surface identity-section">
        <div className="container identity-grid">
          <Reveal>
            <div className="identity-copy">
              <p className="eyebrow">{useText('apropos.identity.eyebrow', 'Informations légales')}</p>
              <h2>
                {idTitle1}
                <span className="accent-dark">{idTitle2}</span>
              </h2>
              <p>
                {useText(
                  'apropos.identity.text',
                  "Retrouvez ci-contre nos identifiants administratifs. Les attestations d'assurance et documents contractuels sont transmis sur demande dans le cadre de chaque marché.",
                )}
              </p>
              <a href={`mailto:${company.email}`} className="text-link">
                {useText('apropos.identity.link', 'Demander nos documents')}
                <ArrowUpRight size={17} />
              </a>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="identity-card">
              <dl>
                {identity.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        title={useText('cta.aproposTitle', 'Envie de construire quelque chose de solide ?')}
        text={useText(
          'cta.aproposText',
          'Confiez-nous la préparation de votre terrain. Nous vous répondons avec une approche claire, des moyens précis et un planning réaliste.',
        )}
      />
    </>
  )
}
