import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

// Back-office du site Power Terass : /admin
// Accès : Sign in with Freebuff. Le premier visiteur connecté devient administrateur.

type FieldDef = {
  key: string
  type: 'text' | 'textarea' | 'list' | 'pairs' | 'image' | 'select'
  label?: string
  options?: string[]
  required?: boolean
  label1?: string
  label2?: string
}

type TableDef = { table: string; label: string; fields: FieldDef[] }

type Row = Record<string, any> & { id: number; slug?: string }

type RequestItem = {
  id: number
  name: string
  company: string
  phone: string
  email: string
  type: string
  message: string
  status: string
  created_at: string
}

type Session = { signedIn: boolean; admin: boolean; user?: { name: string | null; email: string | null } }

const LABELS: Record<string, string> = {
  'company.name': 'Nom commercial',
  'company.legalName': 'Raison sociale',
  'company.baseline': 'Signature (sous le logo)',
  'company.address': 'Adresse du siège',
  'company.city': 'Ville',
  'company.directorName': 'Nom du directeur',
  'company.directorRole': 'Fonction du directeur',
  'company.phonePrimary': 'Téléphone principal',
  'company.phonePrimaryHref': 'Lien du téléphone (tel:…)',
  'company.phoneSecondary': 'Second téléphone',
  'company.phoneSecondaryHref': 'Lien du second téléphone (tel:…)',
  'company.whatsapp': 'Numéro WhatsApp (212…)',
  'company.email': 'E-mail de contact',
  'company.website': 'Site web',
  'company.rc': 'RC',
  'company.if': 'IF',
  'company.ice': 'ICE',
  'company.cnss': 'CNSS',
  'company.patente': 'Patente',
  'company.hours': 'Horaires',
  'company.coverage2': "Zone d'intervention",
  'home.hero.kickerPlace2': 'Héros — lieu',
  'apropos.about.locationTitle2': 'À propos — lieu (titre)',
  'apropos.about.locationText2': 'À propos — lieu (texte)',
  'company.footerText': 'Texte du pied de page',
  'home.hero.image': 'Image du héros',
  'home.hero.kicker': 'Héros — accroche',
  'home.intro.points': 'Points forts (liste)',
  'home.gallery.eyebrow': 'Galerie accueil — accroche',
  'home.gallery.title1': 'Galerie accueil — titre (début)',
  'home.gallery.title2': 'Galerie accueil — titre (accent)',
  'home.gallery.text': 'Galerie accueil — texte',
  'home.gallery.cta': 'Galerie accueil — bouton',
  'home.intro.image': 'Image « Qui sommes-nous »',
  'home.method.image': 'Image « Notre méthode »',
  'home.fleet.image': 'Image « Nos moyens »',
  'home.clients': 'Clients (liste)',
  'home.quickquote.types': 'Types de projet du devis express (liste)',
  'comparison.banner': 'Bandeau avant/après',
  'comparison.rows': 'Lignes du tableau ZOYA',
  'estimate2.presets': 'Types de travaux de l’estimateur',
  'estimate2.hypotheses': 'Hypothèses affichées',
}

function labelFor(key: string, fallback: string) {
  return LABELS[key] ?? fallback
}

async function api<T = any>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    credentials: 'same-origin',
    headers: { accept: 'application/json', 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    ...init,
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error((data as any)?.error || `Erreur ${res.status}`)
  return data as T
}

// ---------------------------------------------------------------------------
// Éditeurs génériques
// ---------------------------------------------------------------------------
function ListEditor({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const items = Array.isArray(value) ? value : []
  return (
    <div className="adm-list">
      {items.map((item, i) => (
        <div className="adm-list-row" key={i}>
          <input
            type="text"
            value={item}
            onChange={(e) => onChange(items.map((v, j) => (j === i ? e.target.value : v)))}
          />
          <button type="button" className="adm-mini" onClick={() => onChange(items.filter((_, j) => j !== i))}>
            ✕
          </button>
        </div>
      ))}
      <button type="button" className="adm-mini adm-mini--wide" onClick={() => onChange([...items, ''])}>
        + Ajouter une ligne
      </button>
    </div>
  )
}

function PairsEditor({
  value,
  onChange,
  label1,
  label2,
}: {
  value: { value: string; label: string }[]
  onChange: (v: { value: string; label: string }[]) => void
  label1?: string
  label2?: string
}) {
  const items = Array.isArray(value) ? value : []
  return (
    <div className="adm-list">
      {items.map((item, i) => (
        <div className="adm-list-row adm-list-row--pair" key={i}>
          <input
            type="text"
            placeholder={label1 ?? 'Valeur'}
            value={item.value}
            onChange={(e) => onChange(items.map((v, j) => (j === i ? { ...v, value: e.target.value } : v)))}
          />
          <input
            type="text"
            placeholder={label2 ?? 'Libellé'}
            value={item.label}
            onChange={(e) => onChange(items.map((v, j) => (j === i ? { ...v, label: e.target.value } : v)))}
          />
          <button type="button" className="adm-mini" onClick={() => onChange(items.filter((_, j) => j !== i))}>
            ✕
          </button>
        </div>
      ))}
      <button type="button" className="adm-mini adm-mini--wide" onClick={() => onChange([...items, { value: '', label: '' }])}>
        + Ajouter une ligne
      </button>
    </div>
  )
}

async function fileToDataUrl(file: File): Promise<string> {
  if (file.size > 2.9 * 1024 * 1024) throw new Error('Image trop lourde (max 2,9 Mo).')
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error('Lecture du fichier impossible'))
    reader.readAsDataURL(file)
  })
}

function ImageField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const preview = value || ''
  return (
    <div className="adm-image">
      {preview && (
        <div className="adm-image-preview">
          <img src={preview} alt="" />
        </div>
      )}
      <div className="adm-image-actions">
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={async (e) => {
            const file = e.target.files?.[0]
            if (!file) return
            setBusy(true)
            setError('')
            try {
              onChange(await fileToDataUrl(file))
            } catch (err) {
              setError((err as Error).message)
            } finally {
              setBusy(false)
              if (inputRef.current) inputRef.current.value = ''
            }
          }}
        />
        <button type="button" className="adm-btn adm-btn--mini" onClick={() => inputRef.current?.click()} disabled={busy}>
          {busy ? 'Chargement…' : 'Téléverser une image'}
        </button>
        {preview && (
          <button type="button" className="adm-mini" onClick={() => onChange('')}>
            Retirer
          </button>
        )}
      </div>
      <input
        type="text"
        className="adm-image-url"
        placeholder="ou une adresse : /images/mon-image.webp ou https://…"
        value={preview.startsWith('data:') ? '' : preview}
        onChange={(e) => onChange(e.target.value)}
      />
      {preview.startsWith('data:') && <small className="adm-hint">Image téléversée (enregistrée avec l’élément).</small>}
      {error && <small className="adm-error">{error}</small>}
    </div>
  )
}

function Field({
  def,
  value,
  onChange,
}: {
  def: FieldDef
  value: any
  onChange: (v: any) => void
}) {
  const label = def.label ?? def.key
  if (def.type === 'text') {
    return (
      <label className="adm-field">
        <span>
          {label}
          {def.required && ' *'}
        </span>
        <input type="text" value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
      </label>
    )
  }
  if (def.type === 'textarea') {
    return (
      <label className="adm-field">
        <span>
          {label}
          {def.required && ' *'}
        </span>
        <textarea rows={3} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
      </label>
    )
  }
  if (def.type === 'select') {
    return (
      <label className="adm-field">
        <span>{label}</span>
        <select value={value ?? def.options?.[0] ?? ''} onChange={(e) => onChange(e.target.value)}>
          {(def.options ?? []).map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </label>
    )
  }
  if (def.type === 'list') {
    return (
      <div className="adm-field">
        <span>{label}</span>
        <ListEditor value={value} onChange={onChange} />
      </div>
    )
  }
  if (def.type === 'pairs') {
    return (
      <div className="adm-field">
        <span>{label}</span>
        <PairsEditor value={value} onChange={onChange} label1={def.label1} label2={def.label2} />
      </div>
    )
  }
  return (
    <div className="adm-field">
      <span>
        {label}
        {def.required && ' *'}
      </span>
      <ImageField value={value ?? ''} onChange={onChange} />
    </div>
  )
}

// ---------------------------------------------------------------------------
// Onglets
// ---------------------------------------------------------------------------
function CollectionTab({
  def,
  onCountChange,
}: {
  def: TableDef
  onCountChange?: (table: string, count: number) => void
}) {
  const [items, setItems] = useState<Row[]>([])
  const [editing, setEditing] = useState<Row | null>(null)
  const [creating, setCreating] = useState(false)
  const [draft, setDraft] = useState<Row>({ id: 0 })
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  const load = useCallback(async () => {
    try {
      const data = await api<{ items: Row[] }>(`/api/admin/table/${def.table}`)
      setItems(data.items)
      onCountChange?.(def.table, data.items.length)
    } catch (e) {
      setMsg((e as Error).message)
    }
  }, [def.table, onCountChange])

  useEffect(() => {
    void load()
  }, [load])

  const emptyRow = (): Row => {
    const row: Row = { id: 0 }
    for (const f of def.fields) {
      if (f.type === 'list') row[f.key] = []
      else if (f.type === 'pairs') row[f.key] = []
      else if (f.type === 'select') row[f.key] = f.options?.[0] ?? ''
      else row[f.key] = ''
    }
    return row
  }

  const startCreate = () => {
    setDraft(emptyRow())
    setCreating(true)
    setEditing(null)
    setMsg('')
  }

  const startEdit = (row: Row) => {
    setDraft(JSON.parse(JSON.stringify(row)))
    setEditing(row)
    setCreating(false)
    setMsg('')
  }

  const cancel = () => {
    setEditing(null)
    setCreating(false)
  }

  const save = async () => {
    setBusy(true)
    setMsg('')
    try {
      if (creating) {
        await api(`/api/admin/table/${def.table}`, { method: 'POST', body: JSON.stringify(draft) })
      } else if (editing) {
        await api(`/api/admin/table/${def.table}/${editing.id}`, { method: 'PUT', body: JSON.stringify(draft) })
      }
      await load()
      cancel()
      setMsg('Enregistré ✓')
    } catch (e) {
      setMsg((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  const remove = async (row: Row) => {
    if (!window.confirm('Supprimer cet élément ?')) return
    try {
      await api(`/api/admin/table/${def.table}/${row.id}`, { method: 'DELETE' })
      await load()
      setMsg('Supprimé ✓')
    } catch (e) {
      setMsg((e as Error).message)
    }
  }

  const move = async (row: Row, direction: 'up' | 'down') => {
    try {
      await api(`/api/admin/table/${def.table}/${row.id}/move`, {
        method: 'POST',
        body: JSON.stringify({ direction }),
      })
      await load()
    } catch (e) {
      setMsg((e as Error).message)
    }
  }

  const summary = (row: Row) => {
    const first = def.fields.find((f) => f.type === 'text')
    const second = def.fields.find((f) => f.type !== 'text' && f.type !== 'image' && f.type !== 'pairs')
    const title = first ? String(row[first.key] ?? '') : ''
    const sub = second ? String(row[second.key] ?? '').slice(0, 90) : ''
    return { title: title || `#${row.id}`, sub }
  }

  return (
    <div className="adm-tab">
      <div className="adm-tab-head">
        <h2>{def.label}</h2>
        <button type="button" className="adm-btn" onClick={startCreate}>
          + Nouvel élément
        </button>
      </div>
      {msg && <p className="adm-msg">{msg}</p>}

      {(creating || editing) && (
        <div className="adm-editor">
          <h3>{creating ? 'Nouvel élément' : `Modifier : ${summary(editing ?? draft).title}`}</h3>
          {creating && (
            <label className="adm-field">
              <span>Identifiant (slug, optionnel — sert à l’ancre de la page)</span>
              <input
                type="text"
                placeholder={`ex. ${def.table}-1`}
                value={draft.slug ?? ''}
                onChange={(e) => setDraft({ ...draft, slug: e.target.value.replace(/[^a-z0-9-]/gi, '-').toLowerCase() })}
              />
            </label>
          )}
          <div className="adm-fields">
            {def.fields.map((f) => (
              <Field key={f.key} def={f} value={draft[f.key]} onChange={(v) => setDraft({ ...draft, [f.key]: v })} />
            ))}
          </div>
          <div className="adm-editor-actions">
            <button type="button" className="adm-btn" onClick={save} disabled={busy}>
              {busy ? 'Enregistrement…' : 'Enregistrer'}
            </button>
            <button type="button" className="adm-btn adm-btn--ghost" onClick={cancel} disabled={busy}>
              Annuler
            </button>
          </div>
        </div>
      )}

      <div className="adm-rows">
        {items.map((row, index) => {
          const s = summary(row)
          return (
            <div className="adm-row" key={row.id}>
              <div className="adm-row-main">
                <strong>{s.title}</strong>
                {s.sub && <span>{s.sub}</span>}
              </div>
              <div className="adm-row-actions">
                <button type="button" className="adm-mini" disabled={index === 0} onClick={() => move(row, 'up')} title="Monter">
                  ↑
                </button>
                <button
                  type="button"
                  className="adm-mini"
                  disabled={index === items.length - 1}
                  onClick={() => move(row, 'down')}
                  title="Descendre"
                >
                  ↓
                </button>
                <button type="button" className="adm-btn adm-btn--mini" onClick={() => startEdit(row)}>
                  Modifier
                </button>
                <button type="button" className="adm-mini adm-mini--danger" onClick={() => remove(row)} title="Supprimer">
                  ✕
                </button>
              </div>
            </div>
          )
        })}
        {items.length === 0 && <p className="adm-empty">Aucun élément. Cliquez sur « Nouvel élément ».</p>}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Onglet : textes du site (settings clé/valeur)
// ---------------------------------------------------------------------------
const GROUPS: { id: string; label: string; prefixes: string[] }[] = [
  { id: 'company', label: 'Entreprise', prefixes: ['company.'] },
  { id: 'seo', label: 'Recherche Google (SEO)', prefixes: ['seo.'] },
  { id: 'home', label: 'Accueil', prefixes: ['home.'] },
  { id: 'sections', label: 'Sections outil (accueil)', prefixes: ['comparison.', 'estimate2.', 'formsuivi.', 'faq.'] },
  { id: 'pages', label: 'Pages internes', prefixes: ['services.', 'engins.', 'realisations.', 'apropos.', 'contact.', 'cta.'] },
  { id: 'footer', label: 'Pied de page', prefixes: ['footer.'] },
]

function ContentTab({ initial }: { initial: Record<string, any> }) {
  const [values, setValues] = useState<Record<string, any>>(initial)
  const [group, setGroup] = useState('company')
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const [advanced, setAdvanced] = useState<Record<string, string>>({})

  useEffect(() => {
    setValues(initial)
  }, [initial])

  const keys = useMemo(() => {
    const g = GROUPS.find((x) => x.id === group)
    const all = Object.keys(values)
    if (!g) return all
    return all.filter((k) => g.prefixes.some((p) => k.startsWith(p)))
  }, [group, values])

  const updateValue = (key: string, value: any) => setValues((prev) => ({ ...prev, [key]: value }))

  const save = async () => {
    setBusy(true)
    setMsg('')
    try {
      const res = await api<{ saved: number }>('/api/admin/content', {
        method: 'PUT',
        body: JSON.stringify({ values }),
      })
      setMsg(`Enregistré ✓ (${res.saved} champs). Le site public est à jour.`)
    } catch (e) {
      setMsg((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  const reset = async () => {
    if (!window.confirm('Remettre tous les textes par défaut ? Les éléments des listes ne changent pas.')) return
    try {
      await api('/api/admin/reset-content', { method: 'POST', body: '{}' })
      const data = await api<{ content: Record<string, any> }>('/api/admin/content')
      setValues(data.content)
      setMsg('Textes remis par défaut ✓')
    } catch (e) {
      setMsg((e as Error).message)
    }
  }

  const renderValue = (key: string, value: any) => {
    if (typeof value === 'string') {
      const isLong = value.length > 90 || key.endsWith('.description') || key.endsWith('.text') || value.includes('\n')
      return isLong ? (
        <label className="adm-field">
          <span>{labelFor(key, key)}</span>
          <textarea rows={3} value={value} onChange={(e) => updateValue(key, e.target.value)} />
        </label>
      ) : (
        <label className="adm-field">
          <span>{labelFor(key, key)}</span>
          <input type="text" value={value} onChange={(e) => updateValue(key, e.target.value)} />
        </label>
      )
    }
    if (typeof value === 'number') {
      return (
        <label className="adm-field">
          <span>{labelFor(key, key)}</span>
          <input
            type="number"
            step="any"
            min={0}
            value={value}
            onChange={(e) => updateValue(key, Number(e.target.value))}
          />
        </label>
      )
    }
    if (Array.isArray(value)) {
      const isStrings = value.length === 0 || value.every((v) => typeof v === 'string')
      if (isStrings) {
        return (
          <div className="adm-field" key={key}>
            <span>{labelFor(key, key)}</span>
            <ListEditor value={value} onChange={(v) => updateValue(key, v)} />
          </div>
        )
      }
      return <AdvancedJson key={key} k={key} value={value} onChange={updateValue} advanced={advanced} setAdvanced={setAdvanced} />
    }
    if (value && typeof value === 'object') {
      return <AdvancedJson key={key} k={key} value={value} onChange={updateValue} advanced={advanced} setAdvanced={setAdvanced} />
    }
    return null
  }

  return (
    <div className="adm-tab">
      <div className="adm-tab-head">
        <h2>Textes du site</h2>
        <div className="adm-head-actions">
          <button type="button" className="adm-btn" onClick={save} disabled={busy}>
            {busy ? 'Enregistrement…' : 'Enregistrer les textes'}
          </button>
          <button type="button" className="adm-btn adm-btn--ghost" onClick={reset} disabled={busy}>
            Réinitialiser
          </button>
        </div>
      </div>
      {msg && <p className="adm-msg">{msg}</p>}

      <div className="adm-subtabs">
        {GROUPS.map((g) => (
          <button
            key={g.id}
            type="button"
            className={`adm-subtab ${group === g.id ? 'is-active' : ''}`}
            onClick={() => setGroup(g.id)}
          >
            {g.label}
          </button>
        ))}
      </div>

      <div className="adm-fields">
        {keys.map((key) => (
          <div key={key}>{renderValue(key, values[key])}</div>
        ))}
      </div>
    </div>
  )
}

function AdvancedJson({
  k,
  value,
  onChange,
  advanced,
  setAdvanced,
}: {
  k: string
  value: any
  onChange: (key: string, value: any) => void
  advanced: Record<string, string>
  setAdvanced: (v: Record<string, string>) => void
}) {
  const text = advanced[k] ?? JSON.stringify(value, null, 2)
  const [error, setError] = useState('')
  return (
    <div className="adm-field">
      <span>{labelFor(k, k)} (avancé, JSON)</span>
      <textarea
        rows={Math.min(12, Math.max(4, text.split('\n').length + 1))}
        value={text}
        onChange={(e) => {
          const next = e.target.value
          setAdvanced({ ...advanced, [k]: next })
          try {
            onChange(k, JSON.parse(next))
            setError('')
          } catch {
            setError('JSON invalide')
          }
        }}
      />
      {error && <small className="adm-error">{error}</small>}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Onglet : demandes reçues
// ---------------------------------------------------------------------------
function RequestsTab() {
  const [items, setItems] = useState<RequestItem[]>([])
  const [msg, setMsg] = useState('')
  const load = useCallback(async () => {
    try {
      const data = await api<{ items: RequestItem[] }>('/api/admin/requests')
      setItems(data.items)
    } catch (e) {
      setMsg((e as Error).message)
    }
  }, [])
  useEffect(() => {
    void load()
  }, [load])
  const setStatus = async (id: number, status: string) => {
    await api(`/api/admin/requests/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) })
    await load()
  }
  const remove = async (id: number) => {
    if (!window.confirm('Supprimer cette demande ?')) return
    await api(`/api/admin/requests/${id}`, { method: 'DELETE' })
    await load()
  }
  return (
    <div className="adm-tab">
      <div className="adm-tab-head">
        <h2>Demandes de devis reçues</h2>
        <button type="button" className="adm-btn adm-btn--ghost" onClick={() => load()}>
          Actualiser
        </button>
      </div>
      {msg && <p className="adm-msg">{msg}</p>}
      {items.length === 0 && <p className="adm-empty">Aucune demande pour le moment.</p>}
      <div className="adm-requests">
        {items.map((r) => (
          <article key={r.id} className={`adm-request ${r.status === 'traite' ? 'is-done' : ''}`}>
            <header>
              <strong>{r.name}</strong>
              {r.company && <span> · {r.company}</span>}
              <time>{new Date(r.created_at).toLocaleString('fr-FR')}</time>
            </header>
            <p className="adm-request-meta">
              {[r.phone, r.email, r.type].filter(Boolean).join(' · ')}
            </p>
            <pre>{r.message}</pre>
            <footer>
              <button type="button" className="adm-mini" onClick={() => setStatus(r.id, r.status === 'traite' ? 'nouveau' : 'traite')}>
                {r.status === 'traite' ? 'Marquer « nouveau »' : 'Marquer « traité »'}
              </button>
              <button type="button" className="adm-mini adm-mini--danger" onClick={() => remove(r.id)}>
                Supprimer
              </button>
            </footer>
          </article>
        ))}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Page d'administration
// ---------------------------------------------------------------------------
export default function Admin() {
  const [session, setSession] = useState<Session | null>(null)
  const [error, setError] = useState('')
  const [content, setContent] = useState<Record<string, any> | null>(null)
  const [meta, setMeta] = useState<TableDef[]>([])
  const [tab, setTab] = useState('content')
  const [counts, setCounts] = useState<Record<string, number>>({})
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  const loadAll = useCallback(async () => {
    try {
      const data = await api<{ content: Record<string, any>; meta: TableDef[] }>('/api/admin/content')
      setContent(data.content)
      setMeta(data.meta)
    } catch (e) {
      setError((e as Error).message)
    }
  }, [])

  useEffect(() => {
    void (async () => {
      try {
        const s = await api<Session>('/api/admin/session')
        setSession(s)
        if (s.admin) await loadAll()
      } catch (e) {
        setError((e as Error).message)
      }
    })()
  }, [loadAll])

  const seed = async () => {
    setBusy(true)
    setMsg('')
    try {
      await api('/api/admin/seed', { method: 'POST', body: '{}' })
      await loadAll()
      setMsg('Contenu initial chargé ✓')
    } catch (e) {
      setMsg((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  const signOut = () => {
    const form = document.createElement('form')
    form.method = 'post'
    form.action = '/auth/freebuff/signout'
    const input = document.createElement('input')
    input.type = 'hidden'
    input.name = 'returnTo'
    input.value = '/'
    form.appendChild(input)
    document.body.appendChild(form)
    form.submit()
  }

  if (error) {
    return (
      <div className="adm-shell">
        <div className="adm-card">
          <h1>Back-office</h1>
          <p className="adm-error">{error}</p>
        </div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="adm-shell">
        <div className="adm-card">
          <p>Chargement…</p>
        </div>
      </div>
    )
  }

  if (!session.signedIn) {
    return (
      <div className="adm-shell">
        <div className="adm-card adm-card--narrow">
          <h1>Back-office Power Terass</h1>
          <p>Connectez-vous avec votre compte Freebuff pour gérer le contenu du site.</p>
          <a className="adm-btn adm-btn--big" href="/auth/freebuff/signin?returnTo=%2Fadmin">
            Se connecter avec Freebuff
          </a>
          <Link to="/" className="adm-link">
            ← Retour au site
          </Link>
        </div>
      </div>
    )
  }

  if (!session.admin) {
    return (
      <div className="adm-shell">
        <div className="adm-card adm-card--narrow">
          <h1>Accès réservé</h1>
          <p>
            Vous êtes connecté ({session.user?.name || session.user?.email || 'compte Freebuff'}), mais cet
            espace est réservé à l’administrateur du site.
          </p>
          <button type="button" className="adm-btn" onClick={signOut}>
            Se déconnecter
          </button>
          <Link to="/" className="adm-link">
            ← Retour au site
          </Link>
        </div>
      </div>
    )
  }

  const onCount = (table: string, count: number) => setCounts((prev) => (prev[table] === count ? prev : { ...prev, [table]: count }))

  return (
    <div className="adm-shell">
      <header className="adm-top">
        <div>
          <h1>Back-office — Power Terass</h1>
          <span>{session.user?.name || session.user?.email || 'Administrateur'}</span>
        </div>
        <div className="adm-top-actions">
          <Link to="/" className="adm-btn adm-btn--ghost">
            Voir le site
          </Link>
          <button type="button" className="adm-btn adm-btn--ghost" onClick={signOut}>
            Se déconnecter
          </button>
        </div>
      </header>

      <nav className="adm-tabs">
        {[
          { id: 'content', label: 'Textes' },
          { id: 'requests', label: 'Demandes' },
          ...meta.map((m) => ({ id: m.table, label: m.label, count: counts[m.table] })),
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            className={`adm-tabbtn ${tab === t.id ? 'is-active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <main className="adm-main">
        {msg && <p className="adm-msg">{msg}</p>}
        <div className="adm-toolbar">
          <button type="button" className="adm-btn adm-btn--ghost" onClick={seed} disabled={busy}>
            {busy ? 'Chargement…' : 'Charger le contenu initial (première fois)'}
          </button>
          <small>
            Si le site affiche encore les textes d’origine, cliquez ici une fois : le back-office est alors
            rempli avec le contenu actuel, à modifier librement.
          </small>
        </div>

        {tab === 'content' && content && <ContentTab initial={content} />}
        {tab === 'requests' && <RequestsTab />}
        {meta
          .filter((m) => m.table === tab)
          .map((m) => (
            <CollectionTab key={m.table} def={m} onCountChange={onCount} />
          ))}
      </main>
    </div>
  )
}
