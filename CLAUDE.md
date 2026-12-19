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
- **Personenbezogene Angaben nur als Platzhalter** (`[Vorname Nachname]`, `[E-Mail-Adresse]`, Anschrift), bis die geschäftliche E-Mail eingerichtet ist und alles endgültig feststeht. Dann alles auf einmal eintragen. Keine Hinweise auf private Mail, private Domains o. Ä. ins Repo.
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
- Browser-Modul und Sperrliste eingerichtet; Browser-Test erfolgreich (lokale Vorschau, Desktop und Mobilbreite).
- Impressum und Datenschutzerklärung: Aufbau und Text stehen, persönliche Angaben als Platzhalter.
- **Kein CMS für diese Seite.** Inhalte bleiben Markdown im Repo. Der Sanity-Test ist beendet, das Sanity-Konto gelöscht, der Branch `cms-test` gelöscht. Für spätere Projekte mit CMS setzt Nico auf **Pages CMS**.
- Konzeption gestartet (Dez. 2026): Startseite soll Vertrauen schaffen und zur Terminvereinbarung führen, E-Mail nur zweitrangig. Wirkung: persönlich und warm, klar und verbindlich. Das vorhandene Logo ist vorläufig.
- Gestaltungsrichtung (19.12.2026): ruhig und hochwertig wie ein Fotolabor oder eine Galerie (viel Weiß, die gezeigten Arbeiten stehen im Mittelpunkt), Rot nur als Akzent. Mid-Century nur als Würze. Grafiken aus Grundformen im Bauhaus-Stil, testweise leicht animiert (abschaltbar, `prefers-reduced-motion` beachten). Entwürfe liegen bewusst nicht im Repo.
- Noch kein fertiges Design, noch nichts veröffentlicht.

## Offene Punkte

- [ ] Domain `heynico.de` verbinden (DNS-Einträge bei IONOS, Custom Domain in GitHub Pages). **Vorher nicht veröffentlichen**: die Seite ist auf die Domain eingestellt und funktioniert unter der github.io-Adresse nicht richtig.
- [ ] Markenauftritt und Domain endgültig festlegen, **bevor** die Domain verbunden wird
- [ ] Zwei, drei echte Arbeiten auswählen (mit Freigabe) und ein Porträt machen
- [ ] Figma-Entwurf von Nico → Design umsetzen (Desktop + Mobil)
- [ ] Schriften (.woff2) von Nico einbinden
- [ ] CookieFirst: klären, ob überhaupt nötig. Die Seite setzt keine Cookies; die Datenschutzerklärung sagt das so. Kommt CookieFirst doch, muss die Datenschutzerklärung ergänzt werden.
- [ ] Texte: Startseite, Angebote, AGB, Buyout-Regelungen
- [ ] Datenschutzerklärung fertigstellen: Text steht (Stand Dez. 2026, Ansprache „du“). Offen: Anschrift (wie Impressum), Name und E-Mail (Platzhalter), E-Mail-Anbieter, Angaben zu GitHub prüfen, rechtliche Prüfung.
- [ ] Impressum fertigstellen: Aufbau steht. Offen sind Name, Anschrift und E-Mail (alles Platzhalter; erst die endgültigen Angaben committen) und ggf. ein zweiter Kontaktweg. Steuernummer bewusst nicht ins Impressum.
- [ ] Terminbuchung: Anbieter wählen (Calendly, Cal.com o. Ä.). Nur **verlinken**, nicht einbetten (Regel „keine externen Ressourcen“), und in der Datenschutzerklärung ergänzen.
- [ ] **Vorlagen-Repo für Webprojekte** (betrifft `~/Developer`, nicht nur dieses Projekt). Entschieden: statt der Markdown-Vorlage ein privates GitHub-Template-Repo (Vorschlag `vorlage-webseite`), neue Projekte dann per `gh repo create <name> --template NicoTerhorst/vorlage-webseite --private --clone`. Anlegen erst, wenn Nico „Leg das Vorlagen-Repo an“ sagt. Geplant:
  - Inhalt: neutrales Grundgerüst aus diesem Projekt (ohne heynico-Angaben), `.claude/settings.json`, `.mcp.json`, Workflow, Gerüste für Impressum/Datenschutz mit Platzhaltern, CLAUDE.md mit Steckbrief und Einrichtungs-Checkliste.
  - CMS nicht fest einbauen, sondern Anleitung zum Nachrüsten mit Pages CMS beilegen (Sanity wird nicht weiterverfolgt).
  - Korrektur gegenüber `~/Developer/VORLAGE-WEBPROJEKT.md`: Keystatic braucht einen Server und läuft nicht auf GitHub Pages.
  - Steckbrief um Fragen für Kundenprojekte ergänzen: Wem gehören Domain, Repo, CMS-Projekt? Wer hat Zugang? Wer steht im Impressum? Privates Repo → GitHub Pages nur im Bezahltarif, sonst Cloudflare Pages.
  - `~/Developer/CLAUDE.md`: Regel „Kundenprojekte gehören nicht hierher“ klären (Vorschlag: Kunden-Webseiten als Code mit privatem Repo in `~/Developer`, Kundenunterlagen bleiben in der Nextcloud) und `VORLAGE-WEBPROJEKT.md` durch Verweis auf das Repo ersetzen (Löschen nur mit Nicos Okay).
