// Hier wird festgelegt, welche Angaben jede Angebots-Datei oben haben muss.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const angebote = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/angebote' }),
  schema: z.object({
    titel: z.string(),
    kurzbeschreibung: z.string(),
    // false = nur per Link erreichbar, Google soll die Seite nicht aufnehmen.
    // true = darf bei Google erscheinen.
    oeffentlich: z.boolean().default(false),
  }),
});

export const collections = { angebote };
