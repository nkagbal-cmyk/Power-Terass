import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, X } from 'lucide-react'
import { Reveal } from './Reveal'
import { useSectionTitle } from './useSectionTitle'
import { useText, useValue } from './useSiteData'

type Machine = {
  name: string
  use: string
  width: number
  height: number
  weight: number
}

const DEFAULT_MACHINES: Machine[] = [
  {
    name: 'Pelle hydraulique 25–40 t',
    use: 'Terrassement, chargement, rippage',
    width: 3.4,
    height: 3.3,
    weight: 40,
  },
  {
    name: 'Pelle 30 t équipée BRH',
    use: 'Brise-roche hydraulique, bancs cimentés',
    width: 3.4,
    height: 3.5,
    weight: 38,
  },
  {
    name: 'Camion-benne 8x4',
    use: 'Évacuation des déblais',
    width: 2.55,
    height: 3.5,
    weight: 32,
  },
  {
    name: 'Chargeuse sur pneus',
    use: 'Reprise des stocks, entretien des pistes',
    width: 3.0,
    height: 3.4,
    weight: 20,
  },
]

const format = (value: number) => value.toLocaleString('fr-FR', { maximumFractionDigits: 1 })
const num = (value: unknown, fallback: number) =>
  typeof value === 'number' && Number.isFinite(value) ? value : fallback

export function AccessCheck() {
  const rawMachines = useValue('access.machines', null) as Machine[] | null
  const machines = Array.isArray(rawMachines) && rawMachines.length > 0 ? rawMachines : DEFAULT_MACHINES
  const defaults = (useValue('access.defaults', null) as { width?: number; height?: number; weight?: number } | null) ?? {}
  const [width, setWidth] = useState(num(defaults.width, 4))
  const [height, setHeight] = useState(num(defaults.height, 4.5))
  const [weight, setWeight] = useState(num(defaults.weight, 40))
  const [title1, title2] = useSectionTitle('access', 'Votre accès laisse-t-il passer ', 'l’engin ?')

  const results = machines.map((machine) => {
    const ok = width >= machine.width && height >= machine.height && weight >= machine.weight
    return { machine, ok }
  })
  const passing = results.filter((item) => item.ok)

  return (
    <section className="section access-section" id="acces">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <div>
              <p className="eyebrow">{useText('access.eyebrow', 'Accès au chantier')}</p>
              <h2>
                {title1}
                <span className="accent-dark">{title2}</span>
              </h2>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="section-head-side">
              <p>
                {useText(
                  'access.sideText',
                  'Entrez la largeur de votre portail, la hauteur libre (câbles, portique) et la charge admise par le sol ou l’ouvrage. Nous affichons les engins compatibles. Les chiffres restent indicatifs : notre équipe confirme à la visite.',
                )}
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="access-panel">
            <div className="access-controls">
              <label className="estimate-field">
                <span>{useText('access.widthLabel', 'Largeur de passage')}</span>
                <div className="estimate-input">
                  <input
                    type="number"
                    min={1}
                    max={12}
                    step={0.1}
                    value={width}
                    onChange={(e) => setWidth(Math.min(Math.max(Number(e.target.value) || 0, 1), 12))}
                  />
                  <em>m</em>
                </div>
              </label>
              <label className="estimate-field">
                <span>{useText('access.heightLabel', 'Hauteur libre')}</span>
                <div className="estimate-input">
                  <input
                    type="number"
                    min={1.5}
                    max={10}
                    step={0.1}
                    value={height}
                    onChange={(e) => setHeight(Math.min(Math.max(Number(e.target.value) || 0, 1.5), 10))}
                  />
                  <em>m</em>
                </div>
              </label>
              <label className="estimate-field">
                <span>{useText('access.weightLabel', 'Charge admise')}</span>
                <div className="estimate-input">
                  <input
                    type="number"
                    min={3}
                    max={60}
                    step={1}
                    value={weight}
                    onChange={(e) => setWeight(Math.min(Math.max(Number(e.target.value) || 0, 3), 60))}
                  />
                  <em>t</em>
                </div>
              </label>
            </div>

            <div className="access-result" aria-live="polite">
              <p className="access-summary">
                {passing.length === results.length
                  ? 'Tout le parc peut accéder au chantier.'
                  : passing.length === 0
                    ? 'Aucun engin standard ne passe. Décrivez-nous l’accès : nous cherchons une autre solution.'
                    : `${passing.length} engin${passing.length > 1 ? 's' : ''} sur ${results.length} compatible${passing.length > 1 ? 's' : ''}.`}
              </p>
              <ul className="access-list">
                {results.map(({ machine, ok }) => (
                  <li key={machine.name} className={ok ? 'is-ok' : 'is-no'}>
                    <span className="access-status">
                      {ok ? <Check size={15} strokeWidth={3} /> : <X size={15} strokeWidth={3} />}
                    </span>
                    <div className="access-main">
                      <strong>{machine.name}</strong>
                      <span>{machine.use}</span>
                    </div>
                    <div className="access-specs">
                      <span>L {format(machine.width)} m</span>
                      <span>H {format(machine.height)} m</span>
                      <span>{machine.weight} t</span>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="access-foot">
                <p>
                  Accès étroit ou ouvrage existant ? Envoyez-nous une photo de l’entrée du chantier avec votre
                  demande de devis.
                </p>
                <Link to="/contact" className="text-link">
                  Parler de mon accès
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
