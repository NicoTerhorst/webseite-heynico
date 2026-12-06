// Inhaltstyp "Angebot": legt fest, welche Felder im Studio zum Bearbeiten erscheinen.
// Entspricht den Markdown-Dateien in src/content/angebote/, plus ein Bild zum Testen.
import {defineField, defineType} from 'sanity'

export const angebot = defineType({
  name: 'angebot',
  title: 'Angebot',
  type: 'document',
  fields: [
    defineField({
      name: 'titel',
      title: 'Titel',
      type: 'string',
      validation: (regel) => regel.required(),
    }),
    defineField({
      name: 'adresse',
      title: 'Adresse der Seite',
      description: 'Wird aus dem Titel erzeugt, z. B. "logoentwicklung" → /angebote/logoentwicklung',
      type: 'slug',
      options: {source: 'titel'},
      validation: (regel) => regel.required(),
    }),
    defineField({
      name: 'kurzbeschreibung',
      title: 'Kurzbeschreibung',
      description: 'Ein Satz zum Angebot.',
      type: 'string',
      validation: (regel) => regel.required().max(160),
    }),
    defineField({
      name: 'bild',
      title: 'Bild',
      type: 'image',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Bildbeschreibung',
          description: 'Kurz beschreiben, was zu sehen ist (für Screenreader und falls das Bild nicht lädt).',
          type: 'string',
          validation: (regel) => regel.required(),
        }),
      ],
    }),
    defineField({
      name: 'leistungen',
      title: 'Leistungen',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({
      name: 'ablauf',
      title: 'Ablauf',
      type: 'text',
      rows: 5,
    }),
    defineField({
      name: 'nutzungsrechte',
      title: 'Nutzungsrechte und Buyout',
      type: 'text',
      rows: 5,
    }),
    defineField({
      name: 'oeffentlich',
      title: 'Öffentlich (bei Google auffindbar)',
      description: 'Aus = nur per Link erreichbar, nicht bei Google.',
      type: 'boolean',
      initialValue: false,
    }),
  ],
})
