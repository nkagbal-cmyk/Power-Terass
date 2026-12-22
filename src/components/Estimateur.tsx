import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import { Reveal } from './Reveal'
import { useSectionTitle } from './useSectionTitle'
import { useText, useValue } from './useSiteData'

type Preset = {
  id: string
  label: string
  unit: string
  unitLabel: string
  min: number
  max: number
  defaultLength: number
  defaultWidth?: number
  defaultDepth: number
  note: string
}

const DEFAULT_PRESETS: Preset[] = [
  {
    id: 'plateforme',
    label: 'Plateforme / fouille',
    unit: 'm²',
    unitLabel: 'Surface de la plateforme',
    min: 100,
    max: 5000,
    defaultLength: 400,
    defaultDepth: 2.5,
    note: 'Fouille en pleine masse entre deux niveaux.',
  },
  {
    id: 'tranchee',
    label: 'Tranchée réseaux',
    unit: 'ml',
    unitLabel: 'Longueur de la tranchée',
    min: 20,
    max: 2000,
    defaultLength: 200,
    defaultWidth: 1.2,
    defaultDepth: 1.8,
    note: 'Tranchée blindée avec remblai sélectionné.',
  },
  {
    id: 'voirie',
    label: 'Voirie à réfectionner',
    unit: 'm²',
    unitLabel: 'Surface de chaussée',
    min: 100,
    max: 10000,
    defaultLength: 600,
    defaultWidth: 6,
    defaultDepth: 0.6,
    note: 'Démolition et réfection de chaussée existante.',
  },
]

const DEFAULT_HYPOTHESES = [
  'Volume foisonné = volume en place × {foisonnement}',
  'Camion-benne 8x4 de {camion} m³',
  'Facilité d’accès, nature du sol et pente à confirmer sur site',
]

const fmt = (value: number, digits = 0) =>
  value.toLocaleString('fr-FR', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

const num = (value: unknown, fallback: number) =>
  typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : fallback

export function Estimateur() {
  const rawPresets = useValue('estimate.presets', null) as Preset[] | null
  const presets = Array.isArray(rawPresets) && rawPresets.length > 0 ? rawPresets : DEFAULT_PRESETS
  const foisonnement = num(useValue('estimate.foisonnement', 1.25), 1.25)
  const capaciteCamion = num(useValue('estimate.camion', 16), 16)
  const rendement = num(useValue('estimate.rendement', 900), 900)
  const hypotheses = useValue('estimate.hypotheses', DEFAULT_HYPOTHESES) as string[]

  const [presetId, setPresetId] = useState(presets[0].id)
  const [length, setLength] = useState(presets[0].defaultLength)
  const [width, setWidth] = useState(presets[0].defaultWidth ?? 0)
  const [depth, setDepth] = useState(presets[0].defaultDepth)

  const preset = presets.find((item) => item.id === presetId) ?? presets[0]

  const selectPreset = (next: Preset) => {
    setPresetId(next.id)
    setLength(next.defaultLength)
    setWidth(next.defaultWidth ?? 0)
    setDepth(next.defaultDepth)
  }

  const area = preset.id === 'tranchee' ? length * width : length
  const volume = area * depth
  const volumeFoisonne = volume * foisonnement
  const rotations = Math.ceil(volumeFoisonne / capaciteCamion)
  const camions = Math.ceil(rotations / 6)
  const jours = Math.max(0.5, Math.round((volume / rendement) * 2) / 2)

  const summary = `Estimation : ${preset.label.toLowerCase()}, ${fmt(volume)} m³ en place (${fmt(volumeFoisonne)} m³ foisonnés, ${rotations} rotations de camion).`

  const [title1, title2] = useSectionTitle('estimate', 'Estimez le volume de terre ', 'en quelques secondes.')

  return (
    <section className="section estimate-section" id="estimation">
      <div className="container">
        <div className="section-head section-head--dark">
          <Reveal>
            <div>
              <p className="eyebrow eyebrow--light">{useText('estimate.eyebrow', 'Estimation express')}</p>
              <h2>
                {title1}
                <span className="accent">{title2}</span>
              </h2>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="section-head-side">
              <p>
                {useText(
                  'estimate.sideText',
                  'Choisissez le type de travaux et ajustez les dimensions. Vous obtenez le volume en place, le volume foisonné et le nombre de camions, pour préparer votre demande de devis.',
                )}
              </p>
              <Link to="/contact" className="text-link text-link--light">
                {useText('estimate.link', 'Demander un devis')}
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="estimate-panel">
            <div className="estimate-controls">
              <div className="estimate-presets" role="group" aria-label="Type de travaux">
                {presets.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`estimate-preset ${preset.id === item.id ? 'is-active' : ''}`}
                    aria-pressed={preset.id === item.id}
                    onClick={() => selectPreset(item)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <p className="estimate-note">{preset.note}</p>

              <div className="estimate-fields">
                <label className="estimate-field">
                  <span>{preset.unitLabel}</span>
                  <div className="estimate-input">
                    <input
                      type="number"
                      min={preset.min}
                      max={preset.max}
                      step={preset.id === 'tranchee' ? 10 : 50}
                      value={length}
                      onChange={(e) =>
                        setLength(clamp(Number(e.target.value) || 0, preset.min, preset.max))
                      }
                    />
                    <em>{preset.unit}</em>
                  </div>
                </label>

                {preset.id === 'tranchee' && (
                  <label className="estimate-field">
                    <span>Largeur de la tranchée</span>
                    <div className="estimate-input">
                      <input
                        type="number"
                        min={0.6}
                        max={4}
                        step={0.1}
                        value={width}
                        onChange={(e) => setWidth(clamp(Number(e.target.value) || 0, 0.6, 4))}
                      />
                      <em>m</em>
                    </div>
                  </label>
                )}

                <label className="estimate-field">
                  <span>Profondeur</span>
                  <div className="estimate-input">
                    <input
                      type="number"
                      min={0.3}
                      max={8}
                      step={0.1}
                      value={depth}
                      onChange={(e) => setDepth(clamp(Number(e.target.value) || 0, 0.3, 8))}
                    />
                    <em>m</em>
                  </div>
                </label>
              </div>
            </div>

            <div className="estimate-result" aria-live="polite">
              <div className="estimate-result-main">
                <span>Volume en place</span>
                <strong>
                  {fmt(volume)} <small>m³</small>
                </strong>
              </div>
              <div className="estimate-result-grid">
                <div>
                  <strong>{fmt(volumeFoisonne)} m³</strong>
                  <span>Volume foisonné</span>
                </div>
                <div>
                  <strong>{rotations}</strong>
                  <span>Rotations de camion</span>
                </div>
                <div>
                  <strong>{camions}</strong>
                  <span>Camions 8x4 ({capaciteCamion} m³)</span>
                </div>
                <div>
                  <strong>≈ {fmt(jours, 1)} j</strong>
                  <span>De pelle (ordre de grandeur)</span>
                </div>
              </div>
              <div className="estimate-result-actions">
                <Link to={`/contact?estimation=${encodeURIComponent(summary)}`} className="btn btn--primary">
                  {useText('estimate.cta', 'Envoyer cette estimation')}
                  <ArrowUpRight size={18} />
                </Link>
              </div>
              <ul className="estimate-hypotheses">
                {hypotheses.map((line) => (
                  <li key={line}>
                    <Check size={13} strokeWidth={3} />{' '}
                    {line
                      .replace('{foisonnement}', String(foisonnement).replace('.', ','))
                      .replace('{camion}', String(capaciteCamion))}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
