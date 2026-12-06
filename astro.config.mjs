// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Endgültige Adresse der Seite. Wird u. a. für Links in Meta-Angaben genutzt.
  site: 'https://heynico.de',

  // Bilder aus Sanity: Astro lädt sie beim Bauen herunter und liefert sie selbst aus.
  // Besucher:innen laden dadurch nichts von cdn.sanity.io (keine externe Ressource).
  image: {
    domains: ['cdn.sanity.io'],
  },
});
