// Couche de stockage : D1 (SQL) si disponible, sinon un fichier JSON dans R2 (FILES).
// Les deux implémentations exposent la même interface minimale :
//   prepare(sql).bind(...).first() / .all() / .run()  et  batch(stmts)
// Le SQL est porté par la couche D1 ; la couche JSON reçoit les mêmes requêtes
// et les interprète (chargement/mise à jour du document).

const DOC_KEY = 'content/site.json'

function clone(v) {
  return JSON.parse(JSON.stringify(v))
}

function emptyDoc() {
  return { settings: {}, meta: {}, requests: [], tables: {} }
}

// ---------------------------------------------------------------------------
// D1 (SQL)
// ---------------------------------------------------------------------------
function d1Store(db) {
  return db
}

// ---------------------------------------------------------------------------
// Fichier JSON dans R2
// ---------------------------------------------------------------------------
function r2Store(bucket) {
  async function loadDoc() {
    const obj = await bucket.get(DOC_KEY)
    if (!obj) return emptyDoc()
    try {
      const doc = JSON.parse(await obj.text())
      return { ...emptyDoc(), ...doc }
    } catch {
      return emptyDoc()
    }
  }
  async function saveDoc(doc) {
    await bucket.put(DOC_KEY, JSON.stringify(doc), {
      httpMetadata: { contentType: 'application/json; charset=utf-8' },
    })
  }

  function makeStmt(sql) {
    const q = sql.trim()
    const stmt = {
      sql: q,
      args: [],
      bind(...args) {
        stmt.args = args
        return stmt
      },
      async run() {
        const doc = await loadDoc()
        const a = stmt.args
        let changes = 0
        let lastId = 0

        if (/^CREATE TABLE/i.test(q)) {
          return { meta: { changes: 0, last_row_id: 0 } }
        }
        if (/^INSERT OR IGNORE INTO settings/i.test(q)) {
          const [k, v, now] = a
          if (!(k in doc.settings)) {
            doc.settings[k] = { value: v, updated_at: now }
            changes = 1
          }
        } else if (/^INSERT INTO settings/i.test(q)) {
          const [k, v, now] = a
          const had = k in doc.settings
          doc.settings[k] = { value: v, updated_at: now }
          changes = 1
          lastId = had ? 0 : 1
        } else if (/^DELETE FROM settings/i.test(q)) {
          changes = Object.keys(doc.settings).length
          doc.settings = {}
        } else if (/^INSERT INTO meta/i.test(q)) {
          const [k, v] = a
          if (!(k in doc.meta)) {
            doc.meta[k] = v
            changes = 1
          }
        } else if (/^UPDATE meta SET value = \? WHERE key = 'admin_pending'/i.test(q)) {
          const [v] = a
          if (doc.meta.admin_pending === '1') {
            doc.meta.admin_pending = v
            changes = 1
          }
        } else if (/^INSERT INTO meta/i.test(q)) {
          const [k, v] = a
          if (!(k in doc.meta)) doc.meta[k] = v
          changes = 1
        } else if (/^INSERT INTO requests/i.test(q)) {
          const [name, company, phone, email, type, message, created_at] = a
          const id = doc.requests.reduce((m, r) => Math.max(m, r.id), 0) + 1
          doc.requests.push({ id, name, company, phone, email, type, message, status: 'nouveau', created_at })
          changes = 1
          lastId = id
        } else if (/^UPDATE requests SET status = \? WHERE id = \?/i.test(q)) {
          const [status, id] = a
          const r = doc.requests.find((x) => x.id === Number(id))
          if (r) {
            r.status = status
            changes = 1
          }
        } else if (/^DELETE FROM requests WHERE id = \?/i.test(q)) {
          const [id] = a
          const n = doc.requests.length
          doc.requests = doc.requests.filter((x) => x.id !== Number(id))
          changes = n - doc.requests.length
        } else if (/^INSERT OR IGNORE INTO c_(\w+)/i.test(q)) {
          const table = q.match(/^INSERT OR IGNORE INTO c_(\w+)/i)[1]
          const [slug, data, sort] = a
          doc.tables[table] ??= []
          if (!doc.tables[table].some((r) => r.slug === slug)) {
            const id = doc.tables[table].reduce((m, r) => Math.max(m, r.id), 0) + 1
            doc.tables[table].push({ id, slug, data, sort: Number(sort) || 0 })
            changes = 1
          }
        } else if (/^INSERT INTO c_(\w+)/i.test(q)) {
          const table = q.match(/^INSERT INTO c_(\w+)/i)[1]
          const [slug, data, sort] = a
          doc.tables[table] ??= []
          if (doc.tables[table].some((r) => r.slug === slug)) {
            const e = new Error('UNIQUE constraint failed: slug')
            throw e
          }
          const id = doc.tables[table].reduce((m, r) => Math.max(m, r.id), 0) + 1
          doc.tables[table].push({ id, slug, data, sort: Number(sort) || 0 })
          changes = 1
          lastId = id
        } else if (/^UPDATE c_(\w+) SET data = \? WHERE id = \?/i.test(q)) {
          const table = q.match(/^UPDATE c_(\w+) SET data/i)[1]
          const [data, id] = a
          const r = (doc.tables[table] ?? []).find((x) => x.id === Number(id))
          if (r) {
            r.data = data
            changes = 1
          }
        } else if (/^UPDATE c_(\w+) SET sort = \? WHERE id = \?/i.test(q)) {
          const table = q.match(/^UPDATE c_(\w+) SET sort/i)[1]
          const [sort, id] = a
          const r = (doc.tables[table] ?? []).find((x) => x.id === Number(id))
          if (r) {
            r.sort = Number(sort)
            changes = 1
          }
        } else if (/^DELETE FROM c_(\w+) WHERE id = \?/i.test(q)) {
          const table = q.match(/^DELETE FROM c_(\w+) WHERE id/i)[1]
          const [id] = a
          const arr = doc.tables[table] ?? []
          const n = arr.length
          doc.tables[table] = arr.filter((x) => x.id !== Number(id))
          changes = n - doc.tables[table].length
        } else {
          throw new Error('Requête non gérée (JSON store) : ' + q.slice(0, 80))
        }
        await saveDoc(doc)
        return { meta: { changes, last_row_id: lastId } }
      },
      async first() {
        const rows = await stmt.all()
        return rows.results?.[0] ?? null
      },
      async all() {
        const doc = await loadDoc()
        const a = stmt.args
        if (/^SELECT key, value FROM settings/i.test(q)) {
          return { results: Object.entries(doc.settings).map(([key, v]) => ({ key, value: v.value })) }
        }
        if (/^SELECT value FROM meta WHERE key = \?/i.test(q)) {
          const v = doc.meta[a[0]]
          return { results: v === undefined ? [] : [{ value: v }] }
        }
        if (/^SELECT key, value FROM meta/i.test(q)) {
          return { results: Object.entries(doc.meta).map(([key, value]) => ({ key, value })) }
        }
        if (/^SELECT COUNT\(\*\) AS n FROM settings/i.test(q)) {
          return { results: [{ n: Object.keys(doc.settings).length }] }
        }
        if (/^SELECT COUNT\(\*\) AS n FROM c_(\w+)/i.test(q)) {
          const table = q.match(/^SELECT COUNT\(\*\) AS n FROM c_(\w+)/i)[1]
          return { results: [{ n: (doc.tables[table] ?? []).length }] }
        }
        if (/^SELECT COALESCE\(MAX\(sort\), -1\) AS m FROM c_(\w+)/i.test(q)) {
          const table = q.match(/^SELECT COALESCE\(MAX\(sort\), -1\) AS m FROM c_(\w+)/i)[1]
          const arr = doc.tables[table] ?? []
          return { results: [{ m: arr.reduce((m, r) => Math.max(m, r.sort), -1) }] }
        }
        if (/^SELECT id, slug FROM c_(\w+) WHERE id = \?/i.test(q)) {
          const table = q.match(/^SELECT id, slug FROM c_(\w+) WHERE id/i)[1]
          const r = (doc.tables[table] ?? []).find((x) => x.id === Number(a[0]))
          return { results: r ? [{ id: r.id, slug: r.slug }] : [] }
        }
        if (/^SELECT id, slug, data FROM c_(\w+) ORDER BY sort ASC, id ASC/i.test(q)) {
          const table = q.match(/^SELECT id, slug, data FROM c_(\w+)/i)[1]
          const arr = [...(doc.tables[table] ?? [])].sort((x, y) => x.sort - y.sort || x.id - y.id)
          return { results: arr.map((r) => ({ id: r.id, slug: r.slug, data: r.data })) }
        }
        if (/^SELECT id, sort FROM c_(\w+) ORDER BY sort ASC, id ASC/i.test(q)) {
          const table = q.match(/^SELECT id, sort FROM c_(\w+)/i)[1]
          const arr = [...(doc.tables[table] ?? [])].sort((x, y) => x.sort - y.sort || x.id - y.id)
          return { results: arr.map((r) => ({ id: r.id, sort: r.sort })) }
        }
        if (/^SELECT \* FROM requests ORDER BY created_at DESC LIMIT \d+/i.test(q)) {
          const arr = [...doc.requests].sort((x, y) => String(y.created_at).localeCompare(String(x.created_at)))
          return { results: clone(arr) }
        }
        throw new Error('Requête non gérée (JSON store) : ' + q.slice(0, 80))
      },
    }
    return stmt
  }

  return {
    prepare: (sql) => makeStmt(sql),
    // Les écritures unitaires sont déjà persistées : le batch est un simple enchaînement.
    batch: async (stmts) => {
      const out = []
      for (const s of stmts) out.push(await s.run())
      return out
    },
  }
}

/** Retourne le stockage actif pour cet environnement, ou null si aucun n'est configuré. */
export function getStore(env) {
  if (env && env.DB && typeof env.DB.prepare === 'function') return d1Store(env.DB)
  if (env && env.FILES && typeof env.FILES.get === 'function') return r2Store(env.FILES)
  return null
}
