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

// Nur die Adressen aller Angebote (für die Liste der Seiten).
export function holeAngebotAdressen(): Promise<string[]> {
  return sanity.fetch(`*[_type == "angebot" && defined(adresse.current)].adresse.current`)
}

// Ein Angebot mit allen Feldern, die die Seite braucht.
// Wird pro Seite abgefragt, damit die lokale Vorschau Änderungen aus Sanity beim Neuladen zeigt.
export function holeAngebot(adresse: string): Promise<Angebot | null> {
  return sanity.fetch(
    `*[_type == "angebot" && adresse.current == $adresse][0]{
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
  }`,
    {adresse},
  )
}
