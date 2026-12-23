import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import { Reveal } from './Reveal'
import { useSectionTitle } from './useSectionTitle'
import { useText, useValue } from './useSiteData'

type Preset = {
  id: string
  label: string
  fields: string[]
  result: string
  note: string
}

type FieldDef = {
  label: string
  unit: string
  min: number
  max: number
  step: number
  initial: number
}

const FIELDS: Record<string, FieldDef> = {
  area: { label: 'Surface', unit: 'm²', min: 100, max: 20000, step: 50, initial: 400 },
  length: { label: 'Longueur', unit: 'm', min: 10, max: 2000, step: 10, initial: 200 },
  width: { label: 'Largeur', unit: 'm', min: 0.6, max: 12, step: 0.1, initial: 1.2 },
  depth: { label: 'Profondeur', unit: 'm', min: 0.3, max: 8, step: 0.1, initial: 1.8 },
}

const DEFAULT_PRESETS: Preset[] = [
  {
    id: 'terrassement',
    label: 'Terrassement',
    fields: ['length', 'width', 'depth'],
    result: 'volume',
    note: 'Fouille en pleine masse ou en tranchée entre deux niveaux.',
  },
  {
    id: 'remblai',
    label: 'Remblai',
    fields: ['length', 'width', 'depth'],
    result: 'remblai',
    note: 'Apport de grave ou de sable et compactage par couches.',
  },
  {
    id: 'voirie',
    label: 'Voirie',
    fields: ['length', 'width', 'depth'],
    result: 'tonnage',
    note: 'Couche de forme ou d’enrobé sur chaussée existante.',
  },
  {
    id: 'beton',
    label: 'Ouvrage béton',
    fields: ['length', 'width', 'depth'],
    result: 'beton',
    note: 'Béton armé pour un ouvrage ou un mur de soutènement.',
  },
  {
    id: 'demolition',
    label: 'Démolition',
    fields: ['area', 'depth'],
    result: 'deblais',
    note: 'Démolition de chaussée ou de dalle, gravats évacués.',
  },
  {
    id: 'location',
    label: 'Location d’engin',
    fields: ['area', 'depth'],
    result: 'duree',
    note: 'Pelle, chargeuse ou camion, avec chauffeur.',
  },
]

const DEFAULT_HYPOTHESES = [
  'Volume foisonné = volume en place × {foisonnement}',
  'Camion-benne 8x4 de {camion} m³',
  'Engin de terrassement : {rendement} m³ par jour',
  'Densité de l’enrobé : 2,4 t/m³',
  'Nature du sol et pente à confirmer sur site',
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

/** Valide les types de travaux du back-office (anciens et nouveaux). */
function readPresets(raw: unknown): Preset[] {
  if (!Array.isArray(raw)) return DEFAULT_PRESETS
  const list = raw
    .map((item): Preset | null => {
      if (!item || typeof item !== 'object') return null
      const p = item as Record<string, unknown>
      const kind = Array.isArray(p.fields) && p.fields.length > 0
      // Ancien format (avant la refonte) : id + unitLabel + defaultLength/defaultWidth/defaultDepth.
      if (!kind && typeof p.id === 'string' && typeof p.defaultLength === 'number') {
        const id = p.id as string
        let fields = ['length', 'width', 'depth']
        if (id === 'plateforme') fields = ['area', 'depth']
        if (id === 'voirie') fields = ['length', 'width', 'depth']
        return {
          id,
          label: typeof p.label === 'string' ? p.label : id,
          fields,
          result: id === 'tranchee' ? 'volume' : id === 'voirie' ? 'tonnage' : 'volume',
          note: typeof p.note === 'string' ? p.note : '',
        }
      }
      if (!kind) return null
      return {
        id: typeof p.id === 'string' ? p.id : `preset-${Math.random().toString(36).slice(2, 8)}`,
        label: typeof p.label === 'string' ? p.label : 'Travaux',
        fields: (p.fields as unknown[]).filter((f): f is string => typeof f === 'string' && f in FIELDS),
        result: typeof p.result === 'string' ? p.result : 'volume',
        note: typeof p.note === 'string' ? p.note : '',
      }
    })
    .filter((p): p is Preset => p !== null && p.fields.length > 0)
  return list.length > 0 ? list : DEFAULT_PRESETS
}

export function Estimateur() {
  const presets = readPresets(useValue('estimate2.presets', null))
  const foisonnement = num(useValue('estimate2.foisonnement', 1.25), 1.25)
  const capaciteCamion = num(useValue('estimate2.camion', 16), 16)
  const rendement = num(useValue('estimate2.rendement', 900), 900)
  const rawHypotheses = useValue('estimate2.hypotheses', null)
  const hypotheses = Array.isArray(rawHypotheses) && rawHypotheses.length > 0
    ? (rawHypotheses as string[])
    : DEFAULT_HYPOTHESES

  const [presetId, setPresetId] = useState(presets[0].id)
  const [values, setValues] = useState<Record<string, number>>(() => initialValues(presets[0]))

  const preset = presets.find((item) => item.id === presetId) ?? presets[0]

  const selectPreset = (next: Preset) => {
    setPresetId(next.id)
    setValues(initialValues(next))
  }

  const v = (key: string) => values[key] ?? FIELDS[key]?.initial ?? 0
  const area = preset.fields.includes('area') ? v('area') : v('length') * (preset.fields.includes('width') ? v('width') : 1)
  const volume = area * v('depth')
  const volumeFoisonne = volume * foisonnement
  const rotations = Math.ceil(volumeFoisonne / capaciteCamion)
  const camions = Math.ceil(rotations / 6)
  const joursPelle = Math.max(0.5, Math.round((volume / rendement) * 2) / 2)

  const result = buildResult(
    preset.result,
    { area, volume, volumeFoisonne, rotations, camions, joursPelle },
    capaciteCamion,
    rendement,
  )

  const summary = `Estimation : ${preset.label.toLowerCase()}, ${result.value.toLowerCase()} (${result.sentence}).`

  const [title1, title2] = useSectionTitle('estimate2', 'Estimez votre chantier ', 'en quelques secondes.')

  return (
    <section className="section estimate-section" id="estimation">
      <div className="container">
        <div className="section-head section-head--dark">
          <Reveal>
            <div>
              <p className="eyebrow eyebrow--light">{useText('estimate2.eyebrow', 'Estimation express')}</p>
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
                  'estimate2.sideText',
                  'Choisissez le type de travaux et ajustez les dimensions. Vous obtenez le volume, le tonnage, la durée ou le béton nécessaire, pour préparer votre demande de devis.',
                )}
              </p>
              <Link to="/contact" className="text-link text-link--light">
                {useText('estimate2.link', 'Demander un devis')}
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
                {preset.fields.map((key) => {
                  const def = FIELDS[key]
                  return (
                    <label className="estimate-field" key={key}>
                      <span>{def.label}</span>
                      <div className="estimate-input">
                        <input
                          type="number"
                          min={def.min}
                          max={def.max}
                          step={def.step}
                          value={v(key)}
                          onChange={(e) =>
                            setValues((prev) => ({
                              ...prev,
                              [key]: clamp(Number(e.target.value) || 0, def.min, def.max),
                            }))
                          }
                        />
                        <em>{def.unit}</em>
                      </div>
                    </label>
                  )
                })}
              </div>
            </div>

            <div className="estimate-result" aria-live="polite">
              <div className="estimate-result-main">
                <span>{result.label}</span>
                <strong>
                  {result.value} <small>{result.unit}</small>
                </strong>
              </div>
              <div className="estimate-result-grid">
                {result.cells.map((cell) => (
                  <div key={cell.label}>
                    <strong>{cell.value}</strong>
                    <span>{cell.label}</span>
                  </div>
                ))}
              </div>
              <div className="estimate-result-actions">
                <Link to={`/contact?estimation=${encodeURIComponent(summary)}`} className="btn btn--primary">
                  {useText('estimate2.cta', 'Envoyer cette estimation')}
                  <ArrowUpRight size={18} />
                </Link>
              </div>
              <ul className="estimate-hypotheses">
                {hypotheses.map((line) => (
                  <li key={line}>
                    <Check size={13} strokeWidth={3} />{' '}
                    {line
                      .replace('{foisonnement}', String(foisonnement).replace('.', ','))
                      .replace('{camion}', String(capaciteCamion))
                      .replace('{rendement}', fmt(rendement))}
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

function initialValues(preset: Preset): Record<string, number> {
  const out: Record<string, number> = {}
  for (const key of preset.fields) out[key] = FIELDS[key].initial
  return out
}

type ResultInput = {
  area: number
  volume: number
  volumeFoisonne: number
  rotations: number
  camions: number
  joursPelle: number
}

/** Traduit le résultat choisi pour le type de travaux. */
function buildResult(
  kind: string,
  data: ResultInput,
  capacite: number,
  rendement: number,
): { label: string; value: string; unit: string; sentence: string; cells: { value: string; label: string }[] } {
  const { area, volume, volumeFoisonne, rotations, camions, joursPelle } = data

  switch (kind) {
    case 'remblai': {
      const grave = area * 1.9
      const rot = Math.ceil(volumeFoisonne / capacite)
      return {
        label: 'Volume à mettre en œuvre',
        value: fmt(volume),
        unit: 'm³',
        sentence: `${fmt(volume)} m³ à mettre en œuvre, environ ${fmt(grave)} t de grave (densité 1,9 t/m³)`,
        cells: [
          { value: `${fmt(grave)} t`, label: 'Grave ou sable (densité 1,9 t/m³)' },
          { value: `${rot}`, label: 'Rotations de camion' },
          { value: `≈ ${fmt(joursPelle, 1)} j`, label: 'De pelle (ordre de grandeur)' },
          { value: `${fmt(volume * 1.05)} m³`, label: 'Avec 5 % de perte au compactage' },
        ],
      }
    }
    case 'tonnage': {
      const enrobe = area * 2.4
      const forme = area * 2.1
      const rot = Math.ceil(volumeFoisonne / capacite)
      return {
        label: 'Tonnage estimé',
        value: fmt(enrobe),
        unit: 't',
        sentence: `${fmt(enrobe)} t d’enrobé (2,4 t/m³) et ${fmt(forme)} t de couche de forme (2,1 t/m³)`,
        cells: [
          { value: `${fmt(enrobe)} t`, label: 'Enrobé (densité 2,4 t/m³)' },
          { value: `${fmt(forme)} t`, label: 'Couche de forme (densité 2,1 t/m³)' },
          { value: `${fmt(volume)} m³`, label: 'Volume en place' },
          { value: `${rot}`, label: 'Rotations de camion' },
        ],
      }
    }
    case 'beton': {
      const beton = volume * 1.05
      const acier = beton * 80
      const rot = Math.ceil(beton / 6)
      return {
        label: 'Volume de béton',
        value: fmt(beton),
        unit: 'm³',
        sentence: `${fmt(beton)} m³ de béton (5 % de perte), environ ${fmt(acier)} kg d’acier`,
        cells: [
          { value: `${fmt(beton)} m³`, label: 'Béton (avec 5 % de perte)' },
          { value: `${fmt(acier)} kg`, label: 'Acier estimé (80 kg/m³)' },
          { value: `${rot}`, label: 'Rotations de toupie (6 m³)' },
          { value: `${fmt(area)} m²`, label: 'Surface de coffrage' },
        ],
      }
    }
    case 'demolition': {
      const gravats = volumeFoisonne
      const rot = Math.ceil(gravats / capacite)
      const camionsJours = Math.ceil(rot / 6)
      return {
        label: 'Gravats à évacuer',
        value: fmt(gravats),
        unit: 'm³',
        sentence: `${fmt(gravats)} m³ de gravats, ${rot} rotations de camion`,
        cells: [
          { value: `${fmt(gravats)} m³`, label: 'Gravats foisonnés' },
          { value: `${rot}`, label: 'Rotations de camion' },
          { value: `${camionsJours}`, label: `Camions 8x4 (${capacite} m³)` },
          { value: `${fmt(volume)} m³`, label: 'Béton en place' },
        ],
      }
    }
    case 'duree': {
      const jours = Math.max(0.5, Math.round((volume / rendement) * 2) / 2)
      return {
        label: 'Durée estimée',
        value: fmt(jours, 1),
        unit: 'jours',
        sentence: `environ ${fmt(jours, 1)} jours de pelle (${fmt(rendement)} m³/jour)`,
        cells: [
          { value: `${fmt(volume)} m³`, label: 'Volume à traiter' },
          { value: `${fmt(jours, 1)} j`, label: 'Pelle hydraulique (ordre de grandeur)' },
          { value: `${rotations}`, label: 'Rotations de camion' },
          { value: `${camions}`, label: `Camions 8x4 (${capacite} m³)` },
        ],
      }
    }
    default:
      return {
        label: 'Volume en place',
        value: fmt(volume),
        unit: 'm³',
        sentence: `${fmt(volume)} m³ en place (${fmt(volumeFoisonne)} m³ foisonnés, ${rotations} rotations de camion)`,
        cells: [
          { value: `${fmt(volumeFoisonne)} m³`, label: 'Volume foisonné' },
          { value: `${rotations}`, label: 'Rotations de camion' },
          { value: `${camions}`, label: `Camions 8x4 (${capacite} m³)` },
          { value: `≈ ${fmt(joursPelle, 1)} j`, label: 'De pelle (ordre de grandeur)' },
        ],
      }
  }
}
