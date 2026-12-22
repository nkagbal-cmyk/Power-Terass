import { createFreebuffAuth, isSameOriginRequest } from '@freebuff/auth'
import { DEFAULT_CONTENT, DEFAULT_TABLES, ICONS, PROJECT_CATEGORIES } from './defaults.js'
import { getStore } from './store.js'

// ---------------------------------------------------------------------------
// Modèles de données (aussi utilisés par l'administration pour éditer)
// ---------------------------------------------------------------------------
export const TABLES = [
  { table: 'values', label: 'Valeurs (engagements)', fields: [{ key: 'title', type: 'text', required: true }, { key: 'text', type: 'textarea', required: true }] },
  { table: 'steps', label: "Étapes de la méthode", fields: [{ key: 'number', type: 'text' }, { key: 'title', type: 'text', required: true }, { key: 'text', type: 'textarea', required: true }] },
  {
    table: 'services',
    label: 'Services',
    fields: [
      { key: 'number', type: 'text' },
      { key: 'title', type: 'text', required: true },
      { key: 'icon', type: 'select', options: ICONS },
      { key: 'summary', type: 'textarea', required: true },
      { key: 'description', type: 'textarea', required: true },
      { key: 'bullets', type: 'list' },
      { key: 'image', type: 'image' },
    ],
  },
  {
    table: 'fleet',
    label: 'Engins / moyens',
    fields: [
      { key: 'number', type: 'text' },
      { key: 'name', type: 'text', required: true },
      { key: 'brands', type: 'text' },
      { key: 'description', type: 'textarea' },
      { key: 'capacity', type: 'text' },
      { key: 'image', type: 'image' },
    ],
  },
  {
    table: 'projects',
    label: 'Réalisations',
    fields: [
      { key: 'title', type: 'text', required: true },
      { key: 'location', type: 'text' },
      { key: 'category', type: 'select', options: PROJECT_CATEGORIES },
      { key: 'client', type: 'text' },
      { key: 'year', type: 'text' },
      { key: 'description', type: 'textarea' },
      { key: 'longDescription', type: 'textarea' },
      { key: 'image', type: 'image' },
      { key: 'stats', type: 'pairs', label1: 'Valeur', label2: 'Libellé' },
      { key: 'scope', type: 'list' },
    ],
  },
  {
    table: 'slides',
    label: 'Slider (accueil)',
    fields: [
      { key: 'image', type: 'image', required: true },
      { key: 'alt', type: 'text', required: true },
      { key: 'title', type: 'text' },
      { key: 'caption', type: 'text' },
    ],
  },
  {
    table: 'gallery',
    label: 'Galerie',
    fields: [
      { key: 'image', type: 'image', required: true },
      { key: 'alt', type: 'text', required: true },
      { key: 'title', type: 'text' },
      { key: 'caption', type: 'text' },
      { key: 'category', type: 'select', options: ['Terrassement', 'Réseaux', 'Voirie'] },
      { key: 'layout', type: 'select', options: ['wide', 'tall'] },
    ],
  },
  { table: 'faq', label: 'Questions fréquentes', fields: [{ key: 'question', type: 'text', required: true }, { key: 'answer', type: 'textarea', required: true }] },
  { table: 'stats', label: 'Chiffres clés (accueil)', fields: [{ key: 'value', type: 'text', required: true }, { key: 'label', type: 'text', required: true }] },
  { table: 'reasons', label: 'Raisons de nous choisir', fields: [{ key: 'num', type: 'text' }, { key: 'title', type: 'text', required: true }, { key: 'text', type: 'textarea', required: true }] },
  { table: 'roles', label: 'Organisation (équipe)', fields: [{ key: 'role', type: 'text', required: true }, { key: 'detail', type: 'text', required: true }] },
  { table: 'rituals', label: 'Rythme de chantier', fields: [{ key: 'value', type: 'text' }, { key: 'label', type: 'text', required: true }, { key: 'text', type: 'textarea' }] },
  { table: 'commitments', label: 'Engagements (à propos)', fields: [{ key: 'text', type: 'textarea', required: true }] },
  { table: 'rentalSteps', label: 'Location : étapes', fields: [{ key: 'number', type: 'text' }, { key: 'title', type: 'text', required: true }, { key: 'text', type: 'textarea', required: true }] },
]

const FIELD_TYPES = {
  text: (v) => (typeof v === 'string' ? v : ''),
  textarea: (v) => (typeof v === 'string' ? v : ''),
  list: (v) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []),
  pairs: (v) =>
    Array.isArray(v)
      ? v
          .filter((x) => x && typeof x === 'object')
          .map((x) => ({ value: String(x.value ?? ''), label: String(x.label ?? '') }))
      : [],
  image: (v) => (typeof v === 'string' ? v : ''),
  select: (v, field) => (field.options.includes(v) ? v : (field.options[0] ?? '')),
}
const MAX_TEXT = 20000
const MAX_IMAGE = 3 * 1024 * 1024

function cleanRow(def, body, existingSlug) {
  const row = { slug: existingSlug }
  const data = {}
  for (const field of def.fields) {
    const raw = body?.[field.key]
    if (field.type === 'list' || field.type === 'pairs') {
      let json = JSON.stringify(FIELD_TYPES[field.type](raw))
      if (json.length > MAX_TEXT) json = '[]'
      row[field.key] = json
    } else if (field.type === 'image') {
      let val = typeof raw === 'string' ? raw.trim() : ''
      if (val.length > MAX_IMAGE) val = ''
      row[field.key] = val
    } else {
      let val = FIELD_TYPES[field.type](raw, field)
      if (val.length > 5000) val = val.slice(0, 5000)
      row[field.key] = val
      if (field.required && !val.trim()) throw new Error(`Champ obligatoire manquant : ${field.key}`)
    }
    data[field.key] = row[field.key]
  }
  row.data = JSON.stringify(data)
  return row
}

// ---------------------------------------------------------------------------
// Base de données
// ---------------------------------------------------------------------------
let schemaReady
function ensureSchema(db) {
  schemaReady ??= (async () => {
    await db.batch([
      db.prepare('CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL, updated_at TEXT NOT NULL)'),
      db.prepare("CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT NOT NULL)"),
      db.prepare(
        "CREATE TABLE IF NOT EXISTS requests (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, company TEXT, phone TEXT, email TEXT, type TEXT, message TEXT, status TEXT NOT NULL DEFAULT 'nouveau', created_at TEXT NOT NULL)",
      ),
      ...TABLES.map((d) =>
        db.prepare(
          `CREATE TABLE IF NOT EXISTS c_${d.table} (id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT UNIQUE, data TEXT NOT NULL, sort INTEGER NOT NULL DEFAULT 0)`,
        ),
      ),
    ])
  })()
  return schemaReady
}

async function getMeta(db, key) {
  const row = await db.prepare('SELECT value FROM meta WHERE key = ?').bind(key).first()
  return row?.value ?? null
}

async function isAdmin(db, user) {
  if (!user) return false
  const adminSub = await getMeta(db, 'admin_sub')
  if (adminSub) return adminSub === user.sub
  const pending = await getMeta(db, 'admin_pending')
  if (!pending) return false
  // Le premier visiteur connecté devient administrateur.
  const res = await db
    .prepare("UPDATE meta SET value = ? WHERE key = 'admin_pending' AND value = '1'")
    .bind(user.sub)
    .run()
  if (res.meta?.changes === 1) {
    await db
      .prepare("INSERT INTO meta (key, value) VALUES ('admin_sub', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value")
      .bind(user.sub)
      .run()
    return true
  }
  return (await getMeta(db, 'admin_sub')) === user.sub
}

async function readContent(db) {
  const rows = await db.prepare('SELECT key, value FROM settings').all()
  const content = { ...DEFAULT_CONTENT }
  for (const row of rows.results ?? []) {
    try {
      content[row.key] = JSON.parse(row.value)
    } catch {
      /* ignore */
    }
  }
  return content
}

async function readTables(db, table) {
  const def = TABLES.find((d) => d.table === table)
  const rows = await db.prepare(`SELECT id, slug, data FROM c_${table} ORDER BY sort ASC, id ASC`).all()
  return (rows.results ?? []).map((row) => {
    const data = JSON.parse(row.data)
    for (const f of def.fields) {
      if (f.type === 'list' || f.type === 'pairs') {
        try {
          data[f.key] = JSON.parse(data[f.key] ?? '[]')
        } catch {
          data[f.key] = []
        }
      }
    }
    return { id: row.id, slug: row.slug, ...data }
  })
}

async function readAllTables(db) {
  const out = {}
  for (const def of TABLES) out[def.table] = await readTables(db, def.table)
  return out
}

async function publicContent(db) {
  await ensureSchema(db)
  const empty = await db.prepare('SELECT COUNT(*) AS n FROM settings').first()
  if (!empty || empty.n === 0) return null
  return readContent(db)
}

// ---------------------------------------------------------------------------
// Utilitaires HTTP
// ---------------------------------------------------------------------------
const JSON_HEADERS = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
const json = (data, status = 200, extra = {}) =>
  new Response(JSON.stringify(data), { status, headers: { ...JSON_HEADERS, ...extra } })
const err = (message, status = 400) => json({ error: message }, status)

async function readBody(request) {
  const text = await request.text()
  if (text.length > MAX_IMAGE + 100000) throw new Error('too-large')
  try {
    return JSON.parse(text)
  } catch {
    return {}
  }
}

const str = (v, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

// ---------------------------------------------------------------------------
// API
// ---------------------------------------------------------------------------
async function handleApi(request, env, auth) {
  const url = new URL(request.url)
  const path = url.pathname
  const method = request.method
  const db = getStore(env)
  if (!db) return err('Stockage non configuré', 503)

  // ---- Public ----
  if (path === '/api/content' && method === 'GET') {
    const content = await publicContent(db)
    return json({ content }, 200, { 'Cache-Control': 'public, max-age=30' })
  }
  if (path === '/api/requests' && method === 'POST') {
    if (!isSameOriginRequest(request, env.APP_ORIGIN)) return err('Origine refusée', 403)
    await ensureSchema(db)
    let body
    try {
      body = await readBody(request)
    } catch {
      return err('Message trop long', 413)
    }
    const name = str(body.name, 120)
    const phone = str(body.phone, 40)
    const email = str(body.email, 160)
    const message = str(body.message, 4000)
    if (!name || (!phone && !email) || !message) return err('Nom, téléphone ou e-mail et message sont obligatoires')
    if (email && !isEmail(email)) return err('E-mail invalide')
    if (phone.replace(/\D/g, '').length < 6 && !isEmail(email)) return err('Numéro de téléphone ou e-mail invalide')
    const now = new Date().toISOString()
    const res = await db
      .prepare('INSERT INTO requests (name, company, phone, email, type, message, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .bind(name, str(body.company, 120), phone, email, str(body.type, 80), message, now)
      .run()
    return json({ ok: true, id: res.meta?.last_row_id ?? null }, 201)
  }

  // ---- Session (lecture seule, ne bloque pas les invités) ----
  if (path === '/api/admin/session' && method === 'GET') {
    const user = await auth.getUser(request)
    await ensureSchema(db)
    if (!user) return json({ signedIn: false, admin: false })
    // Initialise le "premier administrateur" au besoin.
    await db.prepare("INSERT INTO meta (key, value) VALUES ('admin_pending', '1') ON CONFLICT(key) DO NOTHING").run()
    const admin = await isAdmin(db, user)
    return json({ signedIn: true, admin, user: { name: user.name ?? null, email: user.email ?? null } })
  }

  // ---- Protégé ----
  const user = await auth.getUser(request)
  if (!user) return err('Connexion requise', 401)
  await ensureSchema(db)
  const admin = await isAdmin(db, user)
  if (!admin) return err('Accès réservé à l’administrateur', 403)
  if (!['GET', 'HEAD'].includes(method) && !isSameOriginRequest(request, env.APP_ORIGIN)) return err('Origine refusée', 403)

  if (path === '/api/admin/content' && method === 'GET') {
    return json({ content: await readContent(db), tables: await readAllTables(db), meta: TABLES })
  }

  if (path === '/api/admin/content' && method === 'PUT') {
    let body
    try {
      body = await readBody(request)
    } catch {
      return err('Contenu trop long', 413)
    }
    const entries = Object.entries(body?.values ?? {})
    const now = new Date().toISOString()
    const stmts = []
    for (const [key, value] of entries) {
      if (!(key in DEFAULT_CONTENT)) continue
      const ref = DEFAULT_CONTENT[key]
      let valid = true
      if (typeof ref === 'string') valid = typeof value === 'string' && value.length <= MAX_TEXT
      else if (typeof ref === 'number') valid = typeof value === 'number' && Number.isFinite(value) && value > 0
      else if (Array.isArray(ref)) valid = Array.isArray(value)
      else if (ref && typeof ref === 'object') valid = value && typeof value === 'object' && !Array.isArray(value)
      if (!valid) continue
      stmts.push(
        db
          .prepare(
            'INSERT INTO settings (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at',
          )
          .bind(key, JSON.stringify(value), now),
      )
    }
    if (stmts.length) await db.batch(stmts)
    return json({ ok: true, saved: stmts.length })
  }

  if (path === '/api/admin/reset-content' && method === 'POST') {
    await db.prepare('DELETE FROM settings').run()
    return json({ ok: true })
  }

  // Ordre des éléments : /api/admin/table/:table/:id/move
  const moveMatch = path.match(/^\/api\/admin\/table\/([a-zA-Z]+)\/(\d+)\/move$/)
  if (moveMatch && method === 'POST') {
    const [, table, idStr] = moveMatch
    if (!TABLES.find((d) => d.table === table)) return err('Collection inconnue', 404)
    const body = await readBody(request)
    const dir = body.direction === 'up' ? -1 : 1
    const rows = (await db.prepare(`SELECT id, sort FROM c_${table} ORDER BY sort ASC, id ASC`).all()).results ?? []
    const idx = rows.findIndex((r) => r.id === Number(idStr))
    const swapIdx = idx + dir
    if (idx < 0 || swapIdx < 0 || swapIdx >= rows.length) return json({ ok: true })
    const a = rows[idx]
    const b = rows[swapIdx]
    await db.batch([
      db.prepare(`UPDATE c_${table} SET sort = ? WHERE id = ?`).bind(b.sort, a.id),
      db.prepare(`UPDATE c_${table} SET sort = ? WHERE id = ?`).bind(a.sort, b.id),
    ])
    return json({ ok: true })
  }

  // Collections génériques : /api/admin/table/:table[/:id]
  const tableMatch = path.match(/^\/api\/admin\/table\/([a-zA-Z]+)(?:\/(\d+))?$/)
  if (tableMatch) {
    const table = tableMatch[1]
    const id = tableMatch[2] ? Number(tableMatch[2]) : null
    const def = TABLES.find((d) => d.table === table)
    if (!def) return err('Collection inconnue', 404)
    if (method === 'GET') return json({ items: await readTables(db, table), meta: def })

    if (method === 'POST' && !id) {
      let body
      try {
        body = await readBody(request)
      } catch {
        return err('Élément trop long', 413)
      }
      let row
      try {
        row = cleanRow(def, body)
      } catch (e) {
        return err(String(e.message || 'Champs obligatoires manquants'))
      }
      const slug = str(body.slug, 120) || `${table}-${Date.now().toString(36)}`
      const count = await db.prepare(`SELECT COALESCE(MAX(sort), -1) AS m FROM c_${table}`).first()
      try {
        const res = await db.prepare(`INSERT INTO c_${table} (slug, data, sort) VALUES (?, ?, ?)`).bind(slug, row.data, (count?.m ?? 0) + 1).run()
        return json({ ok: true, id: res.meta?.last_row_id }, 201)
      } catch (e) {
        if (String(e).includes('UNIQUE')) return err('Ce slug existe déjà')
        return err('Impossible d’enregistrer', 500)
      }
    }

    if (!id) return err('Identifiant manquant')
    if (method === 'PUT') {
      let body
      try {
        body = await readBody(request)
      } catch {
        return err('Élément trop long', 413)
      }
      const existing = await db.prepare(`SELECT id, slug FROM c_${table} WHERE id = ?`).bind(id).first()
      if (!existing) return err('Élément introuvable', 404)
      let row
      try {
        row = cleanRow(def, body)
      } catch (e) {
        return err(String(e.message || 'Champs obligatoires manquants'))
      }
      await db.prepare(`UPDATE c_${table} SET data = ? WHERE id = ?`).bind(row.data, id).run()
      return json({ ok: true })
    }
    if (method === 'DELETE') {
      await db.prepare(`DELETE FROM c_${table} WHERE id = ?`).bind(id).run()
      return json({ ok: true })
    }
  }

  // ---- Demandes de devis ----
  if (path === '/api/admin/requests' && method === 'GET') {
    const rows = await db.prepare('SELECT * FROM requests ORDER BY created_at DESC LIMIT 500').all()
    return json({ items: rows.results ?? [] })
  }
  const reqMatch = path.match(/^\/api\/admin\/requests\/(\d+)$/)
  if (reqMatch) {
    const id = Number(reqMatch[1])
    if (method === 'PATCH') {
      const body = await readBody(request)
      await db.prepare('UPDATE requests SET status = ? WHERE id = ?').bind(str(body.status, 20) || 'nouveau', id).run()
      return json({ ok: true })
    }
    if (method === 'DELETE') {
      await db.prepare('DELETE FROM requests WHERE id = ?').bind(id).run()
      return json({ ok: true })
    }
  }

  // ---- Initialisation : charge le contenu par défaut une seule fois ----
  if (path === '/api/admin/seed' && method === 'POST') {
    const now = new Date().toISOString()
    const rows = (await db.prepare('SELECT COUNT(*) AS n FROM settings').first())?.n ?? 0
    if (rows === 0) {
      const stmts = Object.entries(DEFAULT_CONTENT).map(([k, v]) =>
        db.prepare('INSERT INTO settings (key, value, updated_at) VALUES (?, ?, ?)').bind(k, JSON.stringify(v), now),
      )
      await db.batch(stmts)
    }
    for (const def of TABLES) {
      const n = (await db.prepare(`SELECT COUNT(*) AS n FROM c_${def.table}`).first())?.n ?? 0
      if (n > 0) continue
      const items = DEFAULT_TABLES[def.table] ?? []
      for (let i = 0; i < items.length; i++) {
        const item = { ...items[i] }
        const slug = item.slug || item.id || `${def.table}-${i + 1}`
        const data = {}
        for (const f of def.fields) {
          const v = item[f.key]
          data[f.key] = f.type === 'list' || f.type === 'pairs' ? JSON.stringify(v ?? []) : (v ?? '')
        }
        await db.prepare(`INSERT OR IGNORE INTO c_${def.table} (slug, data, sort) VALUES (?, ?, ?)`).bind(slug, JSON.stringify(data), i).run()
      }
    }
    return json({ ok: true })
  }

  return err('Route inconnue', 404)
}

// ---------------------------------------------------------------------------
// Worker
// ---------------------------------------------------------------------------
function isPageRequest(request, url) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return false
  if (url.pathname.startsWith('/assets/') || url.pathname.startsWith('/images/')) return false
  return !/\.[a-zA-Z0-9]+$/.test(url.pathname)
}

// L'authentification (Sign in with Freebuff) est branchée séparément pour
// laisser les pages publiques fonctionner même sans configuration.
// En production, `env.AUTH` est injecté par le déploiement ; l'objet Worker
// exporte aussi `createFreebuffAuth` (voir le manifeste) pour être recréé ici.
let authCache
function getAuth(env) {
  const clientId = env.FREEBUFF_CLIENT_ID
  const origin = env.APP_ORIGIN
  if (!clientId || !origin) return null
  if (env.AUTH && typeof env.AUTH.getUser === 'function') {
    authCache = { clientId, origin, source: env.AUTH, auth: env.AUTH }
    return env.AUTH
  }
  if (authCache && authCache.clientId === clientId && authCache.origin === origin) return authCache.auth
  let auth = null
  if (typeof env.createFreebuffAuth === 'function') {
    auth = env.createFreebuffAuth({ clientId, issuer: env.FREEBUFF_ISSUER, baseUrl: origin })
  }
  authCache = { clientId, origin, source: auth, auth }
  return auth
}

async function baseFetch(request, env, authArg) {
  const url = new URL(request.url)
  const path = url.pathname

  if (path === '/api' || path.startsWith('/api/')) {
    const auth = authArg ?? getAuth(env)
    if (!auth) return json({ error: 'Authentification non configurée' }, 503)
    return handleApi(request, env, auth)
  }

  const response = await env.ASSETS.fetch(request)

  // SPA fallback: /services, /contact... are served by the React router.
  if (response.status === 404 && isPageRequest(request, url)) {
    const indexUrl = new URL('/', url)
    return env.ASSETS.fetch(new Request(indexUrl.toString(), request))
  }

  return response
}

export default {
  async fetch(request, env) {
    try {
      // Pour les tests uniquement : permet d'injecter une instance d'auth.
      const testAuth = env && env.AUTH && typeof env.AUTH.getUser === 'function' ? env.AUTH : null
      const auth = testAuth ?? getAuth(env)
      if (auth) {
        // Sert /auth/freebuff/* et maintient la session à jour.
        const wrapped = auth.wrap((req) => baseFetch(req, env, auth))
        return await wrapped(request, env)
      }
      return await baseFetch(request, env)
    } catch (e) {
      if (new URL(request.url).pathname.startsWith('/api/')) return json({ error: 'Erreur serveur' }, 500)
      return new Response('Erreur serveur', { status: 500 })
    }
  },
}

export { createFreebuffAuth }
