import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronRight,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react'
import { usePageMeta } from '../components/usePageMeta'
import { Reveal } from '../components/Reveal'
import { CTASection, ProjectCard } from '../components/Sections'
import { Estimateur } from '../components/Estimateur'
import { AccessCheck } from '../components/AccessCheck'
import { Comparison } from '../components/Comparison'
import { Faq } from '../components/Faq'
import { FormSuivi } from '../components/FormSuivi'
import { Gallery } from '../components/Gallery'
import { HeroSlider } from '../components/HeroSlider'
import { useSectionTitle } from '../components/useSectionTitle'
import {
  useArray,
  useCompany,
  useFleet,
  useGallery,
  useProjects,
  useServices,
  useStats,
  useSteps,
  useText,
  useValues,
} from '../components/useSiteData'

function QuickQuote() {
  const company = useCompany()
  const types = useArray('home.quickquote.types', [
    'Terrassement général',
    'Terrassement rocheux & rippage',
    'Fouilles profondes & purges',
    'VRD & voiries',
    'Réseaux & assainissement',
    "Location d'engins avec chauffeur",
    'Démolition & fouilles',
    'Autre demande',
  ])
  const title = useText('home.quickquote.title', 'Devis express')
  const subtitle = useText('home.quickquote.subtitle', 'Réponse sous 24 h ouvrées')
  const [type, setType] = useState(types[0])
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const subject = encodeURIComponent(`Demande de devis — ${type} — ${name}`)
    const body = encodeURIComponent(
      `Bonjour Power Terass,\n\nNom : ${name}\nTéléphone : ${phone}\nType de projet : ${type}\n\nJe souhaite un devis pour mon chantier.`,
    )
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <form className="quick-quote" onSubmit={handleSubmit} aria-label="Demande de devis express">
      <p className="quick-quote-title">
        <span>{title}</span>
        <small>{subtitle}</small>
      </p>
      <div className="quick-quote-fields">
        <label>
          <span className="sr-only">Type de projet</span>
          <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Type de projet">
            {types.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="sr-only">Votre nom</span>
          <input
            type="text"
            required
            placeholder="Votre nom"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label>
          <span className="sr-only">Votre téléphone</span>
          <input
            type="tel"
            required
            placeholder="Téléphone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </label>
        <button type="submit" className="btn btn--primary">
          Envoyer
          <Send size={16} />
        </button>
      </div>
      {sent && (
        <p className="quick-quote-note" role="status">
          Votre messagerie s’ouvre avec le message pré-rempli. Vous pouvez aussi nous appeler au{' '}
          <a href={company.phonePrimaryHref}>{company.phonePrimary}</a>.
        </p>
      )}
    </form>
  )
}

export default function Home() {
  usePageMeta(
    useText('seo.home.title', 'Power Terass — Terrassement, VRD & location d\'engins BTP au Maroc'),
    useText(
      'seo.home.description',
      "Entreprise marocaine de terrassement, VRD, réseaux, fouilles profondes et location d'engins BTP avec chauffeur. Basée à Témara, nous intervenons sur le Grand Casablanca et tout le Maroc.",
    ),
  )

  const company = useCompany()
  const stats = useStats()
  const methods = useSteps()
  const values = useValues()
  const services = useServices()
  const fleet = useFleet()
  const projects = useProjects()
  const gallery = useGallery()
  const clients = useArray('home.clients', ['ZEN HILLS', 'OMNIDIOR IMMOBILIER', 'ZOYA · ZENATA', 'BLUE VALLEY'])
  const introPoints = useArray('home.intro.points', [
    'Étude de terrain et implantation topographique',
    'Moyens mécaniques adaptés à chaque phase',
    'Suivi qualité et sécurité sur toute la durée',
    'Planning partagé en réunion hebdomadaire',
  ])

  const [heroTitle1, heroTitle2] = useSectionTitle('home.hero', 'On prépare le terrain.', 'Vous bâtissez la suite.')
  const [introTitle1, introTitle2] = useSectionTitle(
    'home.intro',
    'Une entreprise de terrain, ',
    'rigoureuse du premier coup de pelle à la réception.',
  )
  const [svcTitle1, svcTitle2] = useSectionTitle('home.services', 'Du décapage à la réception, ', 'un seul interlocuteur.')
  const [methodTitle1, methodTitle2] = useSectionTitle('home.method', 'Un chantier maîtrisé, ', 'phase par phase.')
  const [fleetTitle1, fleetTitle2] = useSectionTitle('home.fleet', 'Des machines prêtes. ', 'Des conducteurs expérimentés.')
  const [projTitle1, projTitle2] = useSectionTitle('home.projects', 'Des chantiers réels, ', 'des repères concrets.')
  const [galTitle1, galTitle2] = useSectionTitle('home.gallery', 'Notre terrain, ', 'notre réalité.')
  const [valTitle1, valTitle2] = useSectionTitle('home.values', 'Ce qui ne se négocie pas ', 'sur un chantier.')

  const featured = projects.slice(0, 3)

  return (
    <>
      <section className="hero">
        <HeroSlider />
        <div className="hero-overlay" />

        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="hero-kicker">
              <span className="hero-kicker-dot" />
              <span>{useText('home.hero.kicker', 'Terrassement · VRD · Engins BTP')}</span>
              <span className="hero-kicker-sep" />
              <span>{useText('home.hero.kickerPlace', 'Témara, Maroc')}</span>
            </p>
            <h1>
              {heroTitle1}
              <br />
              <span>{heroTitle2}</span>
            </h1>
            <p className="hero-lead">
              {useText(
                'home.hero.lead',
                'Power Terass réalise vos terrassements généraux, voiries, réseaux et assainissement. Nous mettons aussi à votre disposition des engins BTP entretenus, avec leurs conducteurs.',
              )}
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn--primary btn--lg">
                {useText('home.hero.ctaPrimary', 'Demander un devis')}
                <ArrowUpRight size={19} />
              </Link>
              <Link to="/realisations" className="btn btn--ghost btn--lg">
                {useText('home.hero.ctaSecondary', 'Voir nos réalisations')}
                <ChevronRight size={18} />
              </Link>
              <a href={company.phonePrimaryHref} className="hero-phone">
                <Phone size={17} />
                {company.phonePrimary}
              </a>
            </div>
          </div>
        </div>

        <div className="container hero-foot">
          <div className="hero-stats">
            {stats.map((stat) => (
              <div className="hero-stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
          <a href="#intro" className="hero-scroll" aria-label="Découvrir Power Terass">
            <span>{useText('home.hero.scroll', 'Découvrir')}</span>
            <span className="hero-scroll-icon">
              <ArrowDown size={16} />
            </span>
          </a>
        </div>
      </section>

      <section className="quick-quote-strip" aria-label="Devis express">
        <div className="container">
          <QuickQuote />
        </div>
      </section>

      <section className="trust-strip" aria-label="Ils nous font confiance">
        <div className="container trust-inner">
          <span className="trust-label">{useText('home.clients.label', 'Ils nous font confiance')}</span>
          <div className="marquee">
            <div className="marquee-track">
              {[0, 1].map((group) => (
                <div className="marquee-group" key={group} aria-hidden={group === 1}>
                  {clients.map((client) => (
                    <span className="trust-item" key={`${group}-${client}`}>
                      {client}
                      <span className="trust-diamond" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section intro-section" id="intro">
        <div className="container intro-grid">
          <Reveal>
            <div className="intro-copy">
              <p className="eyebrow">{useText('home.intro.eyebrow', 'Qui sommes-nous')}</p>
              <h2>
                {introTitle1}
                <span className="accent-dark">{introTitle2}</span>
              </h2>
              <p className="lead">
                {useText(
                  'home.intro.lead',
                  "Basée à Témara, Power Terass accompagne les promoteurs, les entreprises de construction et les maîtres d'ouvrage sur leurs travaux de terrassement, de VRD et de réseaux.",
                )}
              </p>
              <p>
                {useText(
                  'home.intro.text',
                  "Notre approche est simple : des moyens mécaniques adaptés, une équipe présente sur le chantier et un suivi topographique à chaque étape. Du décapage au réglage final, chaque cote compte.",
                )}
              </p>
              <ul className="check-list">
                {introPoints.map((point) => (
                  <li key={point}>
                    <span className="check-icon">
                      <Check size={14} strokeWidth={3} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <Link to="/a-propos" className="btn btn--dark">
                {useText('home.intro.cta', 'Découvrir notre approche')}
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="intro-media">
              <div className="intro-img">
                <img
                  src={useText('home.intro.image', '/images/about.webp')}
                  alt={useText('home.intro.imageAlt', 'Équipe Power Terass et pelle CAT 323D lors de la pose d’une conduite')}
                  loading="lazy"
                />
              </div>
              <div className="intro-stat">
                <span>{useText('home.intro.statLabel', 'Chantier ZOYA · Zen Hills')}</span>
                <strong>{useText('home.intro.statValue', '79 914 m³')}</strong>
                <small>{useText('home.intro.statNote', 'terrassés en 6 phases')}</small>
              </div>
              <div className="intro-badge">
                <span className="intro-badge-dot" />
                {useText('home.intro.badge', 'Éco-Cité de Zenata')}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--surface services-section">
        <div className="container">
          <div className="section-head">
            <Reveal>
              <div>
                <p className="eyebrow">{useText('home.services.eyebrow', 'Nos métiers')}</p>
                <h2>
                  {svcTitle1}
                  <span className="accent-dark">{svcTitle2}</span>
                </h2>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="section-head-side">
                <p>
                  {useText(
                    'home.services.sideText',
                    'Neuf familles de prestations pour préparer, équiper et viabiliser votre foncier, avec des équipes et des engins mobilisés selon les contraintes du site.',
                  )}
                </p>
                <Link to="/services" className="text-link">
                  {useText('home.services.link', 'Tous les services')}
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <Reveal key={service.id} delay={index * 60}>
                  <Link to={`/services#${service.id}`} className="service-card">
                    <div className="service-card-top">
                      <span className="service-icon">
                        <Icon size={25} strokeWidth={1.9} />
                      </span>
                      <span className="service-num">{service.number}</span>
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.summary}</p>
                    <div className="service-card-foot">
                      <span>En savoir plus</span>
                      <span className="service-arrow">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <Comparison />

      <Estimateur />

      <AccessCheck />

      <section className="section method-section">
        <div className="container method-grid">
          <div className="method-left">
            <Reveal>
              <p className="eyebrow eyebrow--light">{useText('home.method.eyebrow', 'Notre méthode')}</p>
              <h2>
                {methodTitle1}
                <span className="accent">{methodTitle2}</span>
              </h2>
              <p className="method-lead">
                {useText(
                  'home.method.lead',
                  "Chaque opération suit le même fil : on mesure, on implante, on décape, on excave par passes et on réceptionne. Les points d'arrêt qualité bloquent la suite tant qu'ils ne sont pas validés.",
                )}
              </p>
            </Reveal>
            <Reveal delay={120}>
              <div className="method-media">
                <img
                  src={useText('home.method.image', '/images/method.webp')}
                  alt={useText('home.method.imageAlt', 'Pelle hydraulique et trépied de topographie en bord de tranchée sur un chantier Power Terass')}
                  loading="lazy"
                />
                <div className="method-float">
                  <span className="method-float-icon">
                    <ShieldCheck size={22} />
                  </span>
                  <div>
                    <strong>{useText('home.method.floatTitle', 'Qualité contrôlée')}</strong>
                    <span>{useText('home.method.floatText', 'Relevé, implantation, réception')}</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="method-steps">
            {methods.map((step, index) => (
              <Reveal key={step.number} delay={index * 70}>
                <div className="method-step">
                  <span className="method-step-num">{step.number}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section fleet-section">
        <div className="container">
          <div className="section-head section-head--dark">
            <Reveal>
              <div>
                <p className="eyebrow eyebrow--light">{useText('home.fleet.eyebrow', 'Nos moyens')}</p>
                <h2>
                  {fleetTitle1}
                  <span className="accent">{fleetTitle2}</span>
                </h2>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="section-head-side">
                <p>
                  {useText(
                    'home.fleet.sideText',
                    "Pelles hydrauliques, brise-roches, camions-bennes et moyens topographiques : notre parc est dimensionné pour absorber les cadences d'un chantier résidentiel ou d'un lot VRD.",
                  )}
                </p>
                <Link to="/engins" className="text-link text-link--light">
                  {useText('home.fleet.link', 'Voir le parc et les capacités')}
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="fleet-preview-grid">
            <Reveal>
              <div className="fleet-visual">
                <img
                  src={useText('home.fleet.image', '/images/fleet.webp')}
                  alt={useText('home.fleet.imageAlt', 'Deux pelles CAT 336D et camions-bennes sur un chantier de terrassement Power Terass')}
                  loading="lazy"
                />
                <div className="fleet-visual-card">
                  <span>{useText('home.fleet.cardLabel', 'Parc mobilisable')}</span>
                  <strong>{useText('home.fleet.cardValue', '6–8 pelles')}</strong>
                  <small>{useText('home.fleet.cardNote', 'dont 2 équipées BRH')}</small>
                </div>
              </div>
            </Reveal>

            <div className="fleet-list">
              {fleet.map((item, index) => (
                <Reveal key={item.number} delay={index * 55}>
                  <Link to="/engins" className="fleet-row">
                    <span className="fleet-row-num">{item.number}</span>
                    <div className="fleet-row-main">
                      <h3>{item.name}</h3>
                      <p>{item.brands}</p>
                    </div>
                    <span className="fleet-row-cap">{item.capacity}</span>
                    <ArrowUpRight size={19} className="fleet-row-arrow" />
                  </Link>
                </Reveal>
              ))}
              <Reveal delay={360}>
                <Link to="/engins" className="btn btn--primary fleet-cta">
                  {useText('home.fleet.cta', 'Découvrir le parc')}
                  <ArrowUpRight size={18} />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section projects-section">
        <div className="container">
          <div className="section-head">
            <Reveal>
              <div>
                <p className="eyebrow">{useText('home.projects.eyebrow', 'Réalisations')}</p>
                <h2>
                  {projTitle1}
                  <span className="accent-dark">{projTitle2}</span>
                </h2>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="section-head-side">
                <p>
                  {useText(
                    'home.projects.sideText',
                    "Résidences, lotissements, réseaux et location d'engins : voici quelques opérations sur lesquelles nos équipes sont engagées.",
                  )}
                </p>
                <Link to="/realisations" className="text-link">
                  {useText('home.projects.link', 'Toutes les réalisations')}
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="projects-grid">
            {featured.map((project, index) => (
              <Reveal
                key={project.id}
                delay={index === 0 ? 0 : 110 + index * 40}
                className={`project-reveal ${index === 0 ? 'project-reveal--featured' : ''}`}
              >
                <ProjectCard
                  project={project}
                  featured={index === 0}
                  linkTo={`/realisations#${project.id}`}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section home-gallery-section" id="galerie">
        <div className="container">
          <div className="section-head">
            <Reveal>
              <div>
                <p className="eyebrow">{useText('home.gallery.eyebrow', 'Chantiers en images')}</p>
                <h2>
                  {galTitle1}
                  <span className="accent-dark">{galTitle2}</span>
                </h2>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="section-head-side">
                <p>
                  {useText(
                    'home.gallery.text',
                    'Pelles, tranchées, conduites et enrobés : des photos prises sur nos chantiers, au plus près du terrain.',
                  )}
                </p>
                <Link to="/realisations#galerie" className="text-link">
                  {useText('home.gallery.cta', 'Voir toute la galerie')}
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </Reveal>
          </div>

          <Gallery items={gallery} limit={6} showFilters={false} />
        </div>
      </section>

      <FormSuivi />

      <section className="section values-section">
        <div className="container">
          <Reveal>
            <div className="values-head">
              <div>
                <p className="eyebrow eyebrow--light">{useText('home.values.eyebrow', 'Nos engagements')}</p>
                <h2>
                  {valTitle1}
                  <span className="accent">{valTitle2}</span>
                </h2>
              </div>
            </div>
          </Reveal>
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

      <Faq />

      <CTASection />
    </>
  )
}
