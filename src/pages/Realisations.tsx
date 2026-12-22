import { useState } from 'react'
import { Check } from 'lucide-react'
import type { Project } from '../data'
import { usePageMeta } from '../components/usePageMeta'
import { Reveal } from '../components/Reveal'
import { CTASection, ContentPageHero, ProjectCard } from '../components/Sections'
import { useSectionTitle } from '../components/useSectionTitle'
import { useGallery, useProjects, useText } from '../components/useSiteData'

const baseFilters = ['Tous', 'Terrassement', 'VRD & réseaux', "Location d'engins"] as const
type Filter = (typeof baseFilters)[number] | string

export default function Realisations() {
  usePageMeta(
    useText('seo.realisations.title', 'Réalisations — Terrassement, VRD et location d’engins | Power Terass'),
    useText(
      'seo.realisations.description',
      'Découvrez les réalisations Power Terass : ZOYA Zen Hills, Blue Valley, El Mansouria et la location d’engins pour la galerie Ain Chock.',
    ),
  )
  const projects = useProjects()
  const gallery = useGallery()
  const [filter, setFilter] = useState<Filter>('Tous')
  const [pageTitle1, pageTitle2] = useSectionTitle('realisations.page', 'Ce que nous avons ', 'mis en œuvre.')
  const [galleryTitle1, galleryTitle2] = useSectionTitle('realisations.gallery', 'Chantiers ', 'en images.')

  const extra = Array.from(new Set(projects.map((p) => p.category))).filter(
    (c) => !(baseFilters as readonly string[]).includes(c),
  )
  const filters: Filter[] = [...baseFilters, ...extra]

  const filtered: Project[] = filter === 'Tous' ? projects : projects.filter((p) => p.category === filter)
  const showFeatured = filter === 'Tous'
  const blueValley = projects.find((project) => project.id === 'blue-valley')
  const elMansouria = projects.find((project) => project.id === 'el-mansouria')
  const showVrdCaseStudies = filter === 'Tous' || filter === 'VRD & réseaux'

  return (
    <>
      <ContentPageHero prefix="realisations" current="Réalisations" />

      <section className="section projects-page-section">
        <div className="container">
          <div className="projects-top">
            <Reveal>
              <div>
                <p className="eyebrow">{useText('realisations.page.eyebrow', 'Références chantiers')}</p>
                <h2>
                  {pageTitle1}
                  <span className="accent-dark">{pageTitle2}</span>
                </h2>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="project-filters" role="group" aria-label="Filtrer les réalisations">
                {filters.map((item) => {
                  const count =
                    item === 'Tous'
                      ? projects.length
                      : projects.filter((p) => p.category === item).length
                  return (
                    <button
                      key={item}
                      type="button"
                      className={`filter-btn ${filter === item ? 'is-active' : ''}`}
                      aria-pressed={filter === item}
                      onClick={() => setFilter(item)}
                    >
                      {item}
                      <span>{count}</span>
                    </button>
                  )
                })}
              </div>
            </Reveal>
          </div>

          <div className="projects-grid projects-grid--page">
            {filtered.map((project, index) => {
              const featured = showFeatured && index === 0
              return (
                <Reveal
                  key={project.id}
                  delay={index * 80}
                  className={`project-reveal ${featured ? 'project-reveal--featured' : ''}`}
                >
                  <ProjectCard project={project} featured={featured} />
                </Reveal>
              )
            })}
          </div>

          {filtered.length === 0 && (
            <p className="empty-state">Aucune réalisation dans cette catégorie pour le moment.</p>
          )}

          {showVrdCaseStudies && blueValley && (
            <Reveal>
              <article className="valley-panel" aria-labelledby="blue-valley-detail-title">
                <div className="valley-media">
                  <img
                    src={blueValley.image}
                    alt="Fossé de protection extérieure de la Résidence Blue Valley à El Menzeh"
                    loading="lazy"
                  />
                  <span className="valley-tag">Étude de cas · VRD & réseaux</span>
                </div>
                <div className="valley-body">
                  <p className="eyebrow eyebrow--light">Chantier en détail</p>
                  <h2 id="blue-valley-detail-title">
                    Blue Valley :{' '}
                    <span className="accent">protéger la résidence des eaux de ruissellement.</span>
                  </h2>
                  <p className="valley-lead">{blueValley.longDescription}</p>
                  <ul className="valley-list">
                    {blueValley.scope.map((item) => (
                      <li key={item}>
                        <span className="valley-check">
                          <Check size={13} strokeWidth={3} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="valley-stats">
                    {blueValley.stats.map((stat) => (
                      <div key={stat.label}>
                        <strong>{stat.value}</strong>
                        <span>{stat.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {showVrdCaseStudies && elMansouria && (
            <Reveal>
              <article className="valley-panel valley-panel--reverse" aria-labelledby="el-mansouria-detail-title">
                <div className="valley-media">
                  <img
                    src={elMansouria.image}
                    alt="Conduite de refoulement et réfection de voirie du chantier El Mansouria Lot 08"
                    loading="lazy"
                  />
                  <span className="valley-tag">Étude de cas · VRD & réseaux</span>
                </div>
                <div className="valley-body">
                  <p className="eyebrow eyebrow--light">Chantier en détail</p>
                  <h2 id="el-mansouria-detail-title">
                    El Mansouria :{' '}
                    <span className="accent">858 ml de conduite DN 900 sous la voirie.</span>
                  </h2>
                  <p className="valley-lead">{elMansouria.longDescription}</p>
                  <ul className="valley-list">
                    {elMansouria.scope.map((item) => (
                      <li key={item}>
                        <span className="valley-check">
                          <Check size={13} strokeWidth={3} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="valley-stats">
                    {elMansouria.stats.map((stat) => (
                      <div key={stat.label}>
                        <strong>{stat.value}</strong>
                        <span>{stat.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          )}
          <div className="gallery-block">
            <Reveal>
              <div className="gallery-head">
                <div>
                  <p className="eyebrow">{useText('realisations.gallery.eyebrow', 'En images')}</p>
                  <h2>
                    {galleryTitle1}
                    <span className="accent-dark">{galleryTitle2}</span>
                  </h2>
                </div>
                <p>
                  {useText(
                    'realisations.gallery.text',
                    'Pelles, bulldozers, tranchées et camions : quelques instants de chantier, au plus près du terrain.',
                  )}
                </p>
              </div>
            </Reveal>
            <div className="gallery-grid">
              {gallery.map((item, index) => (
                <Reveal
                  key={item.image}
                  delay={index * 80}
                  className={`gallery-item gallery-item--${item.layout}`}
                >
                  <figure>
                    <img src={item.image} alt={item.alt} loading="lazy" />
                    <figcaption>
                      <span>{item.caption}</span>
                      <strong>{item.title}</strong>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title={useText('cta.realisationsTitle', 'Votre projet sera-t-il le prochain ?')}
        text={useText(
          'cta.realisationsText',
          "Envoyez-nous le plan de masse, le CCTP ou simplement l'idée de votre projet. Nous vous aidons à cadrer le périmètre et les moyens.",
        )}
      />
    </>
  )
}
