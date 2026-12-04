# webseite-heynico

Es gelten zusätzlich die allgemeinen Regeln aus `~/Developer/CLAUDE.md`.

## Ziel

Webseite für Nicos Nebengewerbe unter **heynico.de**: eine Erklärseite für warme Kontakte, mit Angebotsseiten (Logoentwicklung, Webseiten, Fotografie), die Nico Interessent:innen per Link schickt. Dazu Impressum, Datenschutz und AGB.

## Technik

- **Astro** (statische Seite), Node/npm
- **GitHub Pages**, Repo ist **öffentlich** (bewusste Ausnahme von der Regel „privat“)
- Domain `heynico.de`, registriert bei **IONOS** (in `astro.config.mjs` als `site` eingetragen)

## Projektspezifische Regeln

- **Pushen ≠ Veröffentlichen.** Pushen (auch bei „Feierabend“/„Gerätewechsel“) stellt nichts online. Live geht die Seite nur, wenn Nico „Veröffentlichen“ sagt: dann `gh workflow run veroeffentlichen.yml` und den Lauf prüfen.
- **Repo ist öffentlich:** Nichts committen, was nicht auch auf der fertigen Seite stehen dürfte. Keine Kundendaten, keine Zugangsdaten, keine Angebote mit echten Namen. Gepushtes bleibt in der Git-Geschichte.
- **Design kommt aus Figma.** Nico liefert Figma-Links. Nichts eigenmächtig gestalten; Farben, Schriften und Abstände aus Figma-Variablen bzw. Styles übernehmen.
- **Angebotsseiten** sind nur per Link erreichbar: nicht im Menü, `noindex` (Feld `oeffentlich: false` in der Markdown-Datei). **Keine Preise** auf der Seite, nur Leistungsbeschreibungen und Nutzungsrechte/Buyout.
- **Kein Tracking, keine externen Ressourcen.** Schriften lokal aus `public/fonts/` (Nico lädt sie herunter). Cookie-Banner über **CookieFirst**, das Skript trägt Nico selbst ein (Platzhalter in `src/layouts/Basis.astro`).
- **Staging:** vorerst nur die lokale Vorschau (`npm run dev`; mit `npm run dev -- --host` auch auf dem Handy im WLAN). Bei Bedarf später Umzug auf Cloudflare Pages mit Vorschau-Adressen.
- Rechtstexte (Impressum, Datenschutz, AGB, Buyout): Claude hilft beim Formulieren, ersetzt aber keine rechtliche Prüfung.

## Arbeitsumgebung

- **Direkt auf dem Mac, kein Container** (bewusst so entschieden, schlanker Weg).
- **Sperrliste** in `.claude/settings.json`: Claude darf außerhalb des Projekts nicht in Nextcloud/CloudStorage, Dokumente, Downloads, Schreibtisch, `.ssh`, die anderen Projekte und keine `.env` lesen. Nicht aufweichen ohne Nicos Okay. Dateien aus Downloads legt Nico selbst ins Projekt.
- **Browser für Claude:** `.mcp.json` bindet `chrome-devtools-mcp` (von Google) mit `--isolated` ein, also eigenes, leeres Chrome-Profil. In diesem Fenster nirgends einloggen. Damit prüft Claude die lokale Vorschau (`localhost:4321`) und vergleicht sie mit Figma, auch in Mobilbreite.
- Auf dem Bazzite-PC muss evtl. der Chrome-Pfad angepasst werden (`--executablePath`), noch nicht getestet.

## Aktueller Stand

- Grundgerüst angelegt: Layout, Header, Footer, leere Seiten (Start, Impressum, Datenschutz, AGB), drei Angebote als Markdown mit Platzhaltern.
- Workflow `veroeffentlichen.yml` angelegt (nur manueller Start), GitHub Pages eingeschaltet.
- Browser-Modul und Sperrliste eingerichtet; Browser-Test nach Neuladen von VS Code steht noch aus.
- Noch kein Design, noch nichts veröffentlicht.

## Offene Punkte

- [ ] Domain `heynico.de` verbinden (DNS-Einträge bei IONOS, Custom Domain in GitHub Pages). **Vorher nicht veröffentlichen**: die Seite ist auf die Domain eingestellt und funktioniert unter der github.io-Adresse nicht richtig.
- [ ] Figma-Entwurf von Nico → Design umsetzen (Desktop + Mobil)
- [ ] Schriften (.woff2) von Nico einbinden
- [ ] CookieFirst-Skript einbinden (Nico)
- [ ] Texte: Startseite, Angebote, Impressum, Datenschutz, AGB, Buyout-Regelungen
