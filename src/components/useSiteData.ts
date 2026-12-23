import { useMemo } from 'react'
import { ICONS, DEFAULT_CONTENT, DEFAULT_TABLES } from '../../worker/defaults.js'
import {
  company as defaultCompany,
  iconRegistry,
  type FleetItem,
  type Project,
  type Service,
} from '../data'
import { useSite } from './SiteContent'

type IconMap = typeof iconRegistry
const defaultStyles = (DEFAULT_TABLES as Record<string, unknown[]>).services ?? []

/** Valeur par défaut d'un texte (partagée avec le back-office). */
export const DEF = DEFAULT_CONTENT as Record<string, any>

const ds = (table: string): any[] => ((DEFAULT_TABLES as Record<string, unknown[]>)[table] ?? []) as any[]
const kebab = (s: string) => s.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase()

function iconFromSlug(slug: string, fallbackName = 'Mountain') {
  const hit = ICONS.find((n) => kebab(n) === slug)
  const name = hit ?? fallbackName
  return (iconRegistry as IconMap)[name] ?? iconRegistry.Mountain
}

function fallbackService(index: number): Service {
  const row: any = defaultStyles[index] ?? {}
  const slug = row.slug ?? `service-${index + 1}`
  return {
    id: slug,
    number: row.number ?? String(index + 1).padStart(2, '0'),
    title: row.title ?? '',
    icon: iconFromSlug(slug, row.icon ?? 'Mountain'),
    summary: row.summary ?? '',
    description: row.description ?? '',
    bullets: Array.isArray(row.bullets) ? row.bullets : [],
    image: row.image || '/images/about.webp',
  }
}

// Repli sans back-office : services et engins tels que définis dans worker/defaults.js.
const defaultServices: Service[] = (ds('services').length ? ds('services') : [{ slug: 'terrassement', number: '01', title: 'Terrassements généraux', icon: 'Mountain', summary: '', description: '', bullets: [], image: '/images/project-zoya.webp' }]).map(
  (_row: any, index: number) => fallbackService(index),
)

const defaultFleet: FleetItem[] = ds('fleet').map((row, index) => ({
  number: row.number ?? String(index + 1).padStart(2, '0'),
  name: row.name ?? '',
  brands: row.brands ?? '',
  description: row.description ?? '',
  capacity: row.capacity ?? '',
  image: row.image || undefined,
}))

const defaultProjects: Project[] = ds('projects').map((row, index) => ({
  id: row.slug ?? `project-${index + 1}`,
  title: row.title ?? '',
  location: row.location ?? '',
  category: row.category ?? 'Terrassement',
  client: row.client ?? '',
  description: row.description ?? '',
  longDescription: row.longDescription ?? '',
  image: row.image || '/images/about.webp',
  stats: Array.isArray(row.stats) ? row.stats : [],
  scope: Array.isArray(row.scope) ? row.scope : [],
  year: row.year ?? '',
}))

const defaultSlides = ds('slides').map((row) => ({
  image: row.image ?? '',
  alt: row.alt ?? '',
  title: row.title ?? '',
  caption: row.caption ?? '',
}))
const defaultGallery = ds('gallery').map((row) => ({
  image: row.image ?? '',
  alt: row.alt ?? '',
  title: row.title ?? '',
  caption: row.caption ?? '',
  category: row.category ?? '',
  layout: row.layout === 'tall' ? 'tall' : 'wide',
}))
const defaultValues = ds('values').map((row) => ({ title: row.title ?? '', text: row.text ?? '' }))
const defaultSteps = ds('steps').map((row, index) => ({
  number: row.number ?? String(index + 1).padStart(2, '0'),
  title: row.title ?? '',
  text: row.text ?? '',
}))
const defaultStats = ds('stats').map((row) => ({ value: row.value ?? '', label: row.label ?? '' }))
const defaultRoles = ds('roles').map((row) => ({ role: row.role ?? '', detail: row.detail ?? '' }))
const defaultRituals = ds('rituals').map((row) => ({ value: row.value ?? '', label: row.label ?? '', text: row.text ?? '' }))

export const sv = (site: Record<string, any> | null | undefined, key: string): any => {
  const value = site ? site[key] : undefined
  if (value === undefined || value === null) return undefined
  return value
}

/** Texte simple : valeur du back-office ou valeur par défaut. */
export function useText(key: string, fallback: string): string {
  const site = useSite()
  const value = sv(site, key)
  return typeof value === 'string' && value.trim() !== '' ? value : fallback
}

/** Texte pouvant être vide (aucun repli). */
export function useRaw(key: string, fallback = ''): string {
  const site = useSite()
  const value = sv(site, key)
  return typeof value === 'string' ? value : fallback
}

export function useValue(key: string, fallback: unknown): unknown {
  const site = useSite()
  const value = sv(site, key)
  return value === undefined ? fallback : value
}

/** Liste de textes (tableau de chaînes). */
export function useArray(key: string, fallback: string[]): string[] {
  const site = useSite()
  const value = sv(site, key)
  if (Array.isArray(value) && value.length > 0 && value.every((v) => typeof v === 'string')) return value
  return fallback
}

/** Interpole {nom} avec des valeurs (ex. {name}, {role}). */
export function fill(template: string, vars: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '')
}

export function useCompany() {
  const site = useSite()
  const c = site
  return useMemo(
    () => ({
      ...defaultCompany,
      ...(typeof c?.['company.name'] === 'string' ? { name: c['company.name'] } : {}),
      ...(typeof c?.['company.legalName'] === 'string' ? { legalName: c['company.legalName'] } : {}),
      ...(typeof c?.['company.baseline'] === 'string' ? { baseline: c['company.baseline'] } : {}),
      ...(typeof c?.['company.address'] === 'string' ? { address: c['company.address'] } : {}),
      ...(typeof c?.['company.city'] === 'string' ? { city: c['company.city'] } : {}),
      ...(typeof c?.['company.directorName'] === 'string' ? { director: { name: c['company.directorName'], role: typeof c?.['company.directorRole'] === 'string' ? c['company.directorRole'] : defaultCompany.director.role } } : {}),
      ...(typeof c?.['company.phonePrimary'] === 'string' ? { phonePrimary: c['company.phonePrimary'] } : {}),
      ...(typeof c?.['company.phonePrimaryHref'] === 'string' ? { phonePrimaryHref: c['company.phonePrimaryHref'] } : {}),
      ...(typeof c?.['company.phoneSecondary'] === 'string' ? { phoneSecondary: c['company.phoneSecondary'] } : {}),
      ...(typeof c?.['company.phoneSecondaryHref'] === 'string' ? { phoneSecondaryHref: c['company.phoneSecondaryHref'] } : {}),
      ...(typeof c?.['company.whatsapp'] === 'string' ? { whatsapp: c['company.whatsapp'] } : {}),
      ...(typeof c?.['company.email'] === 'string' ? { email: c['company.email'] } : {}),
      ...(typeof c?.['company.website'] === 'string' ? { website: c['company.website'] } : {}),
      ...(typeof c?.['company.rc'] === 'string' ? { rc: c['company.rc'] } : {}),
      ...(typeof c?.['company.if'] === 'string' ? { if: c['company.if'] } : {}),
      ...(typeof c?.['company.ice'] === 'string' ? { ice: c['company.ice'] } : {}),
      ...(typeof c?.['company.cnss'] === 'string' ? { cnss: c['company.cnss'] } : {}),
      ...(typeof c?.['company.patente'] === 'string' ? { patente: c['company.patente'] } : {}),
      ...(typeof c?.['company.hours'] === 'string' ? { hours: c['company.hours'] } : {}),
      ...(typeof c?.['company.coverage2'] === 'string' ? { coverage: c['company.coverage2'] } : {}),
      ...(typeof c?.['company.footerText'] === 'string' ? { footerText: c['company.footerText'] } : {}),
    }) as typeof defaultCompany & { footerText: string },
    [c],
  )
}

export function useServices(): Service[] {
  const site = useSite()
  return useMemo(() => {
    const rows = sv(site, 'services')
    if (!Array.isArray(rows) || rows.length === 0) return defaultServices
    return rows.map((row: any, index: number) => ({
      id: row.slug || `service-${index + 1}`,
      number: row.number || String(index + 1).padStart(2, '0'),
      title: row.title ?? '',
      icon: (iconRegistry as IconMap)[row.icon] ?? defaultServices[0].icon,
      summary: row.summary ?? '',
      description: row.description ?? '',
      bullets: Array.isArray(row.bullets) ? row.bullets : [],
      image: row.image || '/images/about.webp',
    }))
  }, [site])
}

export function useFleet(): FleetItem[] {
  const site = useSite()
  return useMemo(() => {
    const rows = sv(site, 'fleet')
    if (!Array.isArray(rows) || rows.length === 0) return defaultFleet
    return rows.map((row: any, index: number) => ({
      number: row.number || String(index + 1).padStart(2, '0'),
      name: row.name ?? '',
      brands: row.brands ?? '',
      description: row.description ?? '',
      capacity: row.capacity ?? '',
      image: row.image || undefined,
    }))
  }, [site])
}

export function useProjects(): Project[] {
  const site = useSite()
  return useMemo(() => {
    const rows = sv(site, 'projects')
    if (!Array.isArray(rows) || rows.length === 0) return defaultProjects
    return rows.map((row: any, index: number) => ({
      id: row.slug || `project-${index + 1}`,
      title: row.title ?? '',
      location: row.location ?? '',
      category: row.category ?? defaultProjects[0].category,
      client: row.client ?? '',
      description: row.description ?? '',
      longDescription: row.longDescription ?? '',
      image: row.image || '/images/about.webp',
      stats: Array.isArray(row.stats) ? row.stats : [],
      scope: Array.isArray(row.scope) ? row.scope : [],
      year: row.year ?? '',
    }))
  }, [site])
}

export function useSlides() {
  const site = useSite()
  return useMemo(() => {
    const rows = sv(site, 'slides')
    if (!Array.isArray(rows) || rows.length === 0) return defaultSlides
    return rows
      .map((row: any) => ({
        image: row.image ?? '',
        alt: row.alt ?? '',
        title: row.title ?? '',
        caption: row.caption ?? '',
      }))
      .filter((row: { image: string }) => row.image !== '')
  }, [site])
}

export function useGallery() {
  const site = useSite()
  return useMemo(() => {
    const rows = sv(site, 'gallery')
    if (!Array.isArray(rows) || rows.length === 0) return defaultGallery
    return rows.map((row: any) => ({
      image: row.image ?? '',
      alt: row.alt ?? '',
      title: row.title ?? '',
      caption: row.caption ?? '',
      category: row.category ?? '',
      layout: row.layout === 'tall' ? 'tall' : 'wide',
    }))
  }, [site])
}

export function useValues() {
  const site = useSite()
  return useMemo(() => {
    const rows = sv(site, 'values')
    if (!Array.isArray(rows) || rows.length === 0) return defaultValues
    return rows.map((row: any) => ({ title: row.title ?? '', text: row.text ?? '' }))
  }, [site])
}

export function useSteps() {
  const site = useSite()
  return useMemo(() => {
    const rows = sv(site, 'steps')
    if (!Array.isArray(rows) || rows.length === 0) return defaultSteps
    return rows.map((row: any, index: number) => ({
      number: row.number || String(index + 1).padStart(2, '0'),
      title: row.title ?? '',
      text: row.text ?? '',
    }))
  }, [site])
}

export function useStats() {
  const site = useSite()
  return useMemo(() => {
    const rows = sv(site, 'stats')
    if (!Array.isArray(rows) || rows.length === 0) return defaultStats
    return rows.map((row: any) => ({ value: row.value ?? '', label: row.label ?? '' }))
  }, [site])
}

export function useFaq() {
  const site = useSite()
  return useMemo(() => {
    const rows = sv(site, 'faq')
    if (!Array.isArray(rows) || rows.length === 0) return null
    return rows.map((row: any) => ({ question: row.question ?? '', answer: row.answer ?? '' }))
  }, [site])
}

export function useReasons() {
  const site = useSite()
  return useMemo(() => {
    const rows = sv(site, 'reasons')
    if (!Array.isArray(rows) || rows.length === 0) return null
    return rows.map((row: any, index: number) => ({
      num: row.num || String(index + 1).padStart(2, '0'),
      title: row.title ?? '',
      text: row.text ?? '',
    }))
  }, [site])
}

export function useRoles() {
  const site = useSite()
  return useMemo(() => {
    const rows = sv(site, 'roles')
    if (!Array.isArray(rows) || rows.length === 0) return defaultRoles
    return rows.map((row: any) => ({ role: row.role ?? '', detail: row.detail ?? '' }))
  }, [site])
}

export function useRituals() {
  const site = useSite()
  return useMemo(() => {
    const rows = sv(site, 'rituals')
    if (!Array.isArray(rows) || rows.length === 0) return defaultRituals
    return rows.map((row: any) => ({ value: row.value ?? '', label: row.label ?? '', text: row.text ?? '' }))
  }, [site])
}

export function useCommitments() {
  const site = useSite()
  return useMemo(() => {
    const rows = sv(site, 'commitments')
    if (!Array.isArray(rows) || rows.length === 0) return null
    return rows.map((row: any) => row.text ?? '')
  }, [site])
}

export function useRentalSteps() {
  const site = useSite()
  return useMemo(() => {
    const rows = sv(site, 'rentalSteps')
    if (!Array.isArray(rows) || rows.length === 0) return null
    return rows.map((row: any, index: number) => ({
      number: row.number || String(index + 1).padStart(2, '0'),
      title: row.title ?? '',
      text: row.text ?? '',
    }))
  }, [site])
}
