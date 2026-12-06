// Verbindung zu Sanity (Headless CMS, Test im Branch cms-test).
// Die Projekt-ID ist nicht geheim. Der Datenbestand ist öffentlich lesbar, daher kein Schlüssel nötig.
// Abgefragt wird nur beim Bauen der Seite; Besucher:innen laden nichts von Sanity.
import {createClient} from '@sanity/client'

export const sanity = createClient({
  projectId: 'y5nvyrni',
  dataset: 'production',
  apiVersion: '2025-02-19',
  // false = immer den neuesten veröffentlichten Stand holen, nicht den Zwischenspeicher
  useCdn: false,
})

export interface Angebot {
  titel: string
  adresse: string
  kurzbeschreibung: string
  bild?: {url: string; alt: string; breite: number; hoehe: number}
  leistungen?: string[]
  ablauf?: string
  nutzungsrechte?: string
  oeffentlich?: boolean
}

// Alle veröffentlichten Angebote mit den Feldern, die die Seite braucht.
export function holeAngebote(): Promise<Angebot[]> {
  return sanity.fetch(`*[_type == "angebot" && defined(adresse.current)]{
    titel,
    "adresse": adresse.current,
    kurzbeschreibung,
    "bild": select(defined(bild.asset) => {
      "url": bild.asset->url,
      "alt": bild.alt,
      "breite": bild.asset->metadata.dimensions.width,
      "hoehe": bild.asset->metadata.dimensions.height
    }),
    leistungen,
    ablauf,
    nutzungsrechte,
    oeffentlich
  }`)
}
