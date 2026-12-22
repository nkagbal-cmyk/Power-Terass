import { Link } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import { Reveal } from './Reveal'
import { useSectionTitle } from './useSectionTitle'
import { useReasons, useText } from './useSiteData'

const defaultReasons = [
  {
    num: '01',
    title: 'Devis détaillé',
    text: 'Une proposition ligne par ligne : volumes, moyens, délais. Pas de forfait à l’aveugle.',
  },
  {
    num: '02',
    title: 'Un interlocuteur unique',
    text: 'Un conducteur de travaux dédié suit votre chantier du relevé à la réception.',
  },
  {
    num: '03',
    title: 'Planning partagé',
    text: 'Réunion hebdomadaire, avancement et points bloquants transmis à la MOE et au MOD.',
  },
  {
    num: '04',
    title: 'PV par phase',
    text: 'Chaque phase est réceptionnée par écrit. Le chantier ne continue qu’après validation.',
  },
]

export function FormSuivi() {
  const reasons = useReasons() ?? defaultReasons
  const [title1, title2] = useSectionTitle('formsuivi', 'Ce qui vous attend ', 'après votre demande.')
  return (
    <section className="section form-suivi-section">
      <div className="container">
        <div className="form-suivi-grid">
          <Reveal>
            <div>
              <p className="eyebrow">{useText('formsuivi.eyebrow', 'Demander un devis')}</p>
              <h2>
                {title1}
                <span className="accent-dark">{title2}</span>
              </h2>
              <p className="form-suivi-lead">
                {useText(
                  'formsuivi.lead',
                  'Pas de jargon, pas de surprise : nous répondons vite, avec une proposition claire et un calendrier réaliste.',
                )}
              </p>
              <Link to="/contact" className="btn btn--primary btn--lg">
                {useText('formsuivi.cta', 'Demander un devis gratuit')}
                <ArrowUpRight size={18} />
              </Link>
              <p className="form-suivi-note">
                <Check size={15} strokeWidth={3} />
                {useText('formsuivi.note', 'Réponse sous 24 h ouvrées · Devis gratuit et sans engagement')}
              </p>
            </div>
          </Reveal>

          <div className="form-suivi-list">
            {reasons.map((reason, index) => (
              <Reveal key={reason.num} delay={index * 60}>
                <div className="form-suivi-item">
                  <span className="form-suivi-num">{reason.num}</span>
                  <div>
                    <h3>{reason.title}</h3>
                    <p>{reason.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
