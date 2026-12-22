import { createContext, useContext } from 'react'

export const SiteContentContext = createContext<Record<string, any> | null>(null)

/** Contenu du site édité depuis le back-office (null si non chargé). */
export function useSite(): Record<string, any> | null {
  return useContext(SiteContentContext)
}
