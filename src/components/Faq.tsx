import { ChevronDown } from 'lucide-react'
import { Reveal } from './Reveal'
import { useSectionTitle } from './useSectionTitle'
import { useFaq, useText } from './useSiteData'

const defaultFaq = [
  {
    question: 'Sur quelles zones intervenez-vous ?',
    answer:
      'Nous sommes basés à Témara et intervenons sur Témara, Rabat, Casablanca, Zenata et Skhirat-Témara. Pour les grands marchés, nous allons partout au Maroc.',
  },
  {
    question: 'Que comprend une demande de devis ?',
    answer:
      'La localisation du chantier, la surface ou le volume approximatif, la profondeur, la nature du sol, la largeur de l’accès et le délai souhaité. Un plan de masse ou quelques photos nous aident à répondre plus vite.',
  },
  {
    question: 'Comment est calculé le prix ?',
    answer:
      'Le prix dépend du volume, de la nature du sol (terrain meuble, grès, roche), de l’accès, de l’évacuation des déblais et du délai. Nous remettons une proposition détaillée, ligne par ligne.',
  },
  {
    question: 'Prenez-vous en charge l’évacuation des terres ?',
    answer:
      'Oui. Nos camions-bennes 8x4 évacuent les déblais vers une décharge autorisée. Les matériaux réutilisables peuvent aussi être stockés sur place à l’emplacement validé par le maître d’œuvre.',
  },
  {
    question: 'Comment gérez-vous la roche et les cavités ?',
    answer:
      'Le grès tendre est rippé directement. Les bancs cimentés sont traités au brise-roche hydraulique. Toute cavité est signalée, balisée, levée et purgée avant la réception du fond de fouille.',
  },
  {
    question: 'Peut-on louer un engin avec chauffeur ?',
    answer:
      'Oui, à la journée, à la semaine ou pour la durée du chantier. Pelles hydrauliques, pelles équipées BRH, camions-bennes et chargeuses sont mis à disposition avec leurs conducteurs et leur entretien.',
  },
]

export function Faq() {
  const faq = useFaq() ?? defaultFaq
  const [title1, title2] = useSectionTitle('faq', 'Les réponses ', 'aux questions les plus posées.')
  return (
    <section className="section faq-section" id="faq">
      <div className="container faq-grid">
        <Reveal>
          <div className="faq-intro">
            <p className="eyebrow">{useText('faq.eyebrow', 'Questions fréquentes')}</p>
            <h2>
              {title1}
              <span className="accent-dark">{title2}</span>
            </h2>
            <p>
              {useText(
                'faq.text',
                'Une question technique n’est pas dans la liste ? Écrivez-nous ou appelez directement : nous répondons avant tout engagement.',
              )}
            </p>
          </div>
        </Reveal>

        <div className="faq-list">
          {faq.map((item, index) => (
            <Reveal key={item.question} delay={index * 50}>
              <details className="faq-item">
                <summary>
                  <span className="faq-num">0{index + 1}</span>
                  <span className="faq-question">{item.question}</span>
                  <ChevronDown size={20} className="faq-icon" />
                </summary>
                <p>{item.answer}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
