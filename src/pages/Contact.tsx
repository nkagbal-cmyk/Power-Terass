import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { usePageMeta } from '../components/usePageMeta'
import { Reveal } from '../components/Reveal'
import { ContentPageHero } from '../components/Sections'
import { useCompany, useText } from '../components/useSiteData'

const projectTypes = [
  'Terrassement général',
  'Terrassement rocheux & rippage',
  'Fouilles profondes & purges',
  'VRD & voiries',
  'Réseaux & assainissement',
  'Fossés de protection & eaux pluviales',
  "Location d'engins avec chauffeur",
  'Démolition & fouilles',
  'Autre demande',
]

type FormState = {
  name: string
  company: string
  phone: string
  email: string
  type: string
  message: string
}

const initialForm: FormState = {
  name: '',
  company: '',
  phone: '',
  email: '',
  type: projectTypes[0],
  message: '',
}

type SendResult = 'saved' | 'mail' | 'wa' | 'error' | null

export default function Contact() {
  usePageMeta(
    useText('seo.contact.title', 'Contact & devis — Power Terass, Témara | Terrassement & VRD'),
    useText(
      'seo.contact.description',
      'Contactez Power Terass à Témara pour un devis de terrassement, VRD, réseaux ou une location d’engins avec chauffeur. Téléphone, WhatsApp, e-mail et adresse.',
    ),
  )
  const company = useCompany()
  const [searchParams] = useSearchParams()
  const estimation = searchParams.get('estimation') ?? ''
  const initialMessage = estimation ? `${estimation}\n\nDétails de mon projet :\n` : ''
  const [form, setForm] = useState<FormState>({ ...initialForm, message: initialMessage })
  const [sent, setSent] = useState<SendResult>(null)
  const [sending, setSending] = useState(false)

  const update = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const buildMessage = () =>
    [
      `Nom : ${form.name}`,
      form.company ? `Société : ${form.company}` : null,
      `Téléphone : ${form.phone}`,
      form.email ? `E-mail : ${form.email}` : null,
      `Type de projet : ${form.type}`,
      '',
      form.message,
    ]
      .filter((line): line is string => line !== null)
      .join('\n')

  /** Enregistre la demande dans le back-office (sans bloquer l'envoi par e-mail). */
  const saveRequest = async () => {
    try {
      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({ ...form, message: buildMessage() }),
      })
      return res.ok
    } catch {
      return false
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSending(true)
    const saved = await saveRequest()
    const subject = encodeURIComponent(
      `${useText('contact.form.emailSubject', 'Demande de devis')} — ${form.type} — ${form.name}`,
    )
    const body = encodeURIComponent(buildMessage())
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`
    setSent(saved ? 'saved' : 'mail')
    setSending(false)
  }

  const handleWhatsApp = async () => {
    if (!form.name.trim() || !form.message.trim()) {
      setSent(null)
      const formEl = document.getElementById('devis-form') as HTMLFormElement | null
      formEl?.reportValidity()
      return
    }
    const saved = await saveRequest()
    const text = encodeURIComponent(buildMessage())
    window.open(`https://wa.me/${company.whatsapp}?text=${text}`, '_blank', 'noopener,noreferrer')
    setSent(saved ? 'saved' : 'wa')
  }

  const mapQuery = encodeURIComponent(useText('contact.mapQuery', 'Avenue Tarik Ibn Ziad, Témara, Maroc'))

  return (
    <>
      <ContentPageHero prefix="contact" current="Contact" />

      <section className="section contact-section">
        <div className="container contact-grid">
          <Reveal>
            <div className="contact-form-wrap">
              <div className="contact-form-head">
                <p className="eyebrow">{useText('contact.form.eyebrow', 'Demande de devis')}</p>
                <h2>{useText('contact.form.title', 'Décrivez votre besoin.')}</h2>
                <p>
                  {useText(
                    'contact.form.text',
                    'Plus votre message est précis (surface, type de terrain, délai, plan disponible), plus notre réponse sera rapide et juste.',
                  )}
                </p>
              </div>

              <form id="devis-form" className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <label className="form-field">
                    <span>Nom et prénom *</span>
                    <input
                      type="text"
                      name="name"
                      required
                      autoComplete="name"
                      placeholder="Ex. Youssef El Amrani"
                      value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                    />
                  </label>
                  <label className="form-field">
                    <span>Société</span>
                    <input
                      type="text"
                      name="company"
                      autoComplete="organization"
                      placeholder="Ex. Promoteur"
                      value={form.company}
                      onChange={(e) => update('company', e.target.value)}
                    />
                  </label>
                </div>

                <div className="form-row">
                  <label className="form-field">
                    <span>Téléphone *</span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      autoComplete="tel"
                      placeholder="+212 6 00 00 00 00"
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value)}
                    />
                  </label>
                  <label className="form-field">
                    <span>E-mail</span>
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder="vous@exemple.ma"
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                    />
                  </label>
                </div>

                <label className="form-field">
                  <span>Type de projet *</span>
                  <select
                    name="type"
                    required
                    value={form.type}
                    onChange={(e) => update('type', e.target.value)}
                  >
                    {projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="form-field">
                  <span>Votre message *</span>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Localisation du chantier, surface, nature du terrain, délai souhaité, engins recherchés..."
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                  />
                </label>

                {estimation && (
                  <p className="form-note">
                    Votre estimation a été ajoutée au message. Complétez avec la localisation et la nature du terrain
                    pour un devis précis.
                  </p>
                )}

                <label className="form-field">
                  <span>Pièces utiles (optionnel)</span>
                  <div className="form-file">
                    <input type="file" name="pieces" multiple />
                    <small>
                      Plan de masse, CCTP, photos du chantier : joignez-les directement à l’e-mail ou au message
                      WhatsApp.
                    </small>
                  </div>
                </label>

                <div className="form-actions">
                  <button type="submit" className="btn btn--primary btn--lg" disabled={sending}>
                    Envoyer par e-mail
                    <Send size={17} />
                  </button>
                  <button type="button" className="btn btn--outline btn--lg" onClick={handleWhatsApp}>
                    <MessageCircle size={18} />
                    Envoyer sur WhatsApp
                  </button>
                </div>

                {sent === 'saved' && (
                  <p className="form-note" role="status">
                    {useText(
                      'contact.form.successEmail',
                      'Merci, votre demande est bien enregistrée. Votre messagerie va aussi s’ouvrir avec le message pré-rempli.',
                    )}
                  </p>
                )}
                {sent === 'mail' && (
                  <p className="form-note" role="status">
                    Votre messagerie s'ouvre avec le message pré-rempli. Vous pouvez aussi nous écrire directement à{' '}
                    {company.email}.
                  </p>
                )}
                {sent === 'wa' && (
                  <p className="form-note" role="status">
                    WhatsApp s'ouvre dans un nouvel onglet avec votre demande pré-remplie.
                  </p>
                )}
                <p className="form-legal">
                  * Champs obligatoires. Les informations transmises servent uniquement à répondre à votre demande.
                </p>
              </form>
            </div>
          </Reveal>

          <Reveal delay={130}>
            <aside className="contact-aside">
              <div className="contact-card">
                <h3>{useText('contact.aside.title', 'Nous joindre directement')}</h3>
                <a href={company.phonePrimaryHref} className="contact-row">
                  <span className="contact-row-icon">
                    <Phone size={19} />
                  </span>
                  <div>
                    <small>Téléphone principal</small>
                    <strong>{company.phonePrimary}</strong>
                  </div>
                  <ArrowUpRight size={17} />
                </a>
                <a href={company.phoneSecondaryHref} className="contact-row">
                  <span className="contact-row-icon">
                    <Phone size={19} />
                  </span>
                  <div>
                    <small>Second numéro</small>
                    <strong>{company.phoneSecondary}</strong>
                  </div>
                  <ArrowUpRight size={17} />
                </a>
                <a href={`mailto:${company.email}`} className="contact-row">
                  <span className="contact-row-icon">
                    <Mail size={19} />
                  </span>
                  <div>
                    <small>E-mail</small>
                    <strong>{company.email}</strong>
                  </div>
                  <ArrowUpRight size={17} />
                </a>
                <div className="contact-row contact-row--static">
                  <span className="contact-row-icon">
                    <MapPin size={19} />
                  </span>
                  <div>
                    <small>Siège social</small>
                    <strong>{company.address}</strong>
                  </div>
                </div>
                <div className="contact-row contact-row--static">
                  <span className="contact-row-icon">
                    <Clock size={19} />
                  </span>
                  <div>
                    <small>Horaires</small>
                    <strong>{company.hours}</strong>
                  </div>
                </div>

                <a
                  href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(
                    useText('contact.waPreMessage', 'Bonjour Power Terass, je souhaite avoir des informations.'),
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--primary btn--full contact-wa"
                >
                  <MessageCircle size={18} />
                  Discuter sur WhatsApp
                </a>
              </div>

              <div className="contact-map">
                <iframe
                  title="Localisation de Power Terass à Témara"
                  src={`https://www.google.com/maps?q=${mapQuery}&z=14&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="contact-coverage">
                <span>Zone d'intervention</span>
                <strong>{company.coverage}</strong>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  )
}
