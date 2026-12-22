import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  ChevronRight,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'
import type { Project } from '../data'
import { Reveal } from './Reveal'
import { useCompany, useText } from './useSiteData'
import { PageHero, ContentPageHero } from './PageHero'

export { PageHero, ContentPageHero }

export function CTASection({ title, text }: { title?: string; text?: string }) {
  const company = useCompany()
  const eyebrow = useText('cta.eyebrow', 'Votre chantier, notre terrain')
  const ctaTitle = useText('cta.title', 'Un terrain à préparer ? Parlons-en.')
  const ctaText = useText(
    'cta.text',
    "Décrivez-nous votre projet, votre parcelle ou votre besoin en engins. Notre équipe vous répond avec une proposition claire, adaptée au terrain et au délai.",
  )
  const button = useText('cta.button', 'Demander un devis')
  const waPre = useText(
    'cta.preMessage',
    'Bonjour Power Terass, je souhaite échanger au sujet d’un projet de terrassement / VRD.',
  )
  const waAria = useText('cta.whatsapp', 'Contacter Power Terass sur WhatsApp')
  const waLabel = useText('cta.whatsappLabel', 'WhatsApp')
  const waText = encodeURIComponent(waPre)
  return (
    <section className="cta-section">
      <div className="container">
        <Reveal>
          <div className="cta-panel">
            <div className="cta-bg" />
            <div className="cta-content">
              <p className="eyebrow eyebrow--light">{eyebrow}</p>
              <h2>{title ?? ctaTitle}</h2>
              <p>{text ?? ctaText}</p>
              <div className="cta-actions">
                <Link to="/contact" className="btn btn--primary">
                  {button}
                  <ArrowUpRight size={18} />
                </Link>
                <a href={company.phonePrimaryHref} className="btn btn--ghost">
                  <Phone size={17} />
                  {company.phonePrimary}
                </a>
                <a
                  href={`https://wa.me/${company.whatsapp}?text=${waText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="cta-wa"
                  aria-label={waAria}
                >
                  <MessageCircle size={19} />
                  {waLabel}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

type ProjectCardProps = {
  project: Project
  featured?: boolean
  linkTo?: string
}

export function ProjectCard({ project, featured = false, linkTo }: ProjectCardProps) {
  const media = (
    <>
      <img src={project.image} alt={project.title} loading="lazy" />
      <span className="project-tag">{project.category}</span>
      <span className="project-year">{project.year}</span>
    </>
  )

  return (
    <article
      id={project.id}
      className={`project-card ${featured ? 'project-card--featured' : ''}`}
    >
      {linkTo ? (
        <Link to={linkTo} className="project-media" aria-label={`Voir ${project.title}`}>
          {media}
        </Link>
      ) : (
        <div className="project-media">{media}</div>
      )}
      <div className="project-body">
        <p className="project-meta">
          <MapPin size={15} />
          {project.location}
          <span className="project-meta-dot" />
          {project.client}
        </p>
        <h3>{project.title}</h3>
        <p className="project-desc">{project.description}</p>
        <div className="project-stats">
          {project.stats.map((stat) => (
            <div key={stat.label} className="project-stat">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
        {featured && (
          <ul className="project-scope">
            {project.scope.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        {linkTo && (
          <Link to={linkTo} className="text-link">
            Voir la réalisation
            <ArrowUpRight size={16} />
          </Link>
        )}
      </div>
    </article>
  )
}

export type { ReactNode }
