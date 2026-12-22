import { useEffect, useState, type ReactNode } from 'react'
import { SiteContentContext } from './components/SiteContent'

type Payload = { content?: Record<string, any> | null }

/**
 * Charge le contenu publié depuis l'API (/api/content) et le fournit à tout le site.
 * En cas d'absence (aucun contenu enregistré), le site affiche les données par défaut.
 */
export function SiteProvider({ children }: { children: ReactNode }) {
  const [site, setSite] = useState<Record<string, any> | null>(null)

  useEffect(() => {
    let alive = true
    const load = async () => {
      try {
        const res = await fetch('/api/content', { headers: { accept: 'application/json' }, cache: 'no-store' })
        if (!res.ok) return
        const data = (await res.json()) as Payload
        if (alive && data?.content) setSite(data.content)
      } catch {
        /* site par défaut */
      }
    }
    void load()
    const onFocus = () => void load()
    window.addEventListener('focus', onFocus)
    return () => {
      alive = false
      window.removeEventListener('focus', onFocus)
    }
  }, [])

  return <SiteContentContext.Provider value={site}>{children}</SiteContentContext.Provider>
}
