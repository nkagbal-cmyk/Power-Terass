// Données partagées avec le back-office (worker/defaults.js).
// Les icônes sont des composants lucide-react ; les listes (services, engins,
// réalisations, galerie, FAQ…) viennent du back-office et remplacent les
// valeurs par défaut de worker/defaults.js dès qu'elles sont modifiées.
import {
  Mountain,
  Route,
  Droplets,
  Truck,
  Hammer,
  Layers,
  Pickaxe,
  Drill,
  Waves,
  Shovel,
  HardHat,
  Wrench,
  Compass,
  type LucideIcon,
} from 'lucide-react'
import { ICONS } from '../worker/defaults.js'

export const company = {
  name: 'Power Terass',
  legalName: 'POWER TERASS',
  baseline: 'Terrassement · VRD · Engins BTP',
  address: 'Appt. n°6, Immeuble n°22, Lot Bourass, Avenue Tarik Ibn Ziad, Témara, Maroc',
  city: 'Témara, Maroc',
  director: {
    name: 'Taoufik Ferhane',
    role: 'Directeur Général',
  },
  phonePrimary: '+212 661 41 28 11',
  phonePrimaryHref: 'tel:+212661412811',
  phoneSecondary: '+212 660 38 08 00',
  phoneSecondaryHref: 'tel:+212660380800',
  whatsapp: '212661412811',
  email: 'contact@powerterass.ma',
  website: 'www.powerterass.ma',
  rc: '136743',
  if: '52542146',
  ice: '003097804000064',
  cnss: '5249098',
  patente: '27907066',
  hours: 'Lun – Sam · 09h00 – 17h00',
  coverage: 'Témara · Rabat · Casablanca · Zenata · Skhirat-Témara',
}

export const navigation = [
  { label: 'Accueil', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Nos engins', to: '/engins' },
  { label: 'Réalisations', to: '/realisations' },
  { label: 'À propos', to: '/a-propos' },
  { label: 'Contact', to: '/contact' },
]

export type Service = {
  id: string
  number: string
  title: string
  icon: LucideIcon
  summary: string
  description: string
  bullets: string[]
  image: string
}

export type FleetItem = {
  number: string
  name: string
  brands: string
  description: string
  capacity: string
  image?: string
}

export type Project = {
  id: string
  title: string
  location: string
  category: 'Terrassement' | 'VRD & réseaux' | "Location d'engins"
  client: string
  description: string
  longDescription: string
  image: string
  stats: { value: string; label: string }[]
  scope: string[]
  year: string
}

// Table nom d'icône → icône, pour les icônes choisies depuis le back-office.
export const iconRegistry: Record<string, LucideIcon> = {
  Mountain,
  Route,
  Droplets,
  Truck,
  Hammer,
  Layers,
  Pickaxe,
  Drill,
  Waves,
  Shovel,
  HardHat,
  Wrench,
  Compass,
}

// Icônes utilisables pour les services (bornées à la liste partagée avec le back-office).
export const serviceIcons: LucideIcon[] = ICONS.map((name) => iconRegistry[name] ?? Mountain)
