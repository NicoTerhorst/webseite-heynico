# webseite-heynico

Webseite für mein Nebengewerbe unter [heynico.de](https://heynico.de), gebaut mit [Astro](https://astro.build) und veröffentlicht über GitHub Pages.

## Befehle

| Befehl | Was er tut |
|---|---|
| `npm install` | Bausteine installieren (einmalig nach dem Klonen) |
| `npm run dev` | Lokale Vorschau unter `localhost:4321` |
| `npm run build` | Seite testweise bauen (Ergebnis in `dist/`) |
| `gh workflow run veroeffentlichen.yml` | Seite live stellen |

## Aufbau

- `src/pages/` – jede Datei ist eine Seite
- `src/content/angebote/` – je Angebot eine Markdown-Datei → `/angebote/<dateiname>`
- `src/layouts/`, `src/components/` – Grundschablone und Bausteine
- `src/styles/` – Farben, Schriften, Abstände
- `public/` – Bilder, Favicon, Schriften (`public/fonts/`)
