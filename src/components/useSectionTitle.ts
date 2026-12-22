import { useText } from './useSiteData'

/** Titre à deux tonalités : partie 1 (claire), partie 2 (accent). */
export function useSectionTitle(key: string, def1: string, def2: string): [string, string] {
  const default1 = `${def1} `
  const default2 = def2.replace(/^ /, '')
  return [useText(`${key}.title1`, default1), useText(`${key}.title2`, default2)]
}
