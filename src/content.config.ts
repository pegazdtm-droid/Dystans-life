import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Każdy wpis to plik .md w src/content/wpisy/.
// Pliki zaczynające się od „_” (np. _szablon.md) są pomijane.
const wpisy = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/wpisy' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      lead: z.string(),
      category: z.enum(['dokad', 'dlaczego', 'jak', 'tutaj']),
      type: z.enum(['esej', 'poradnik', 'fotoreportaz']).default('esej'),
      date: z.coerce.date(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
      // „Wersja na 60 sekund” — 2–4 krótkie zdania na start wpisu.
      short: z.array(z.string()).optional(),
      // Blok „Złap dystans” na końcu wpisu — jedna rzecz do zrobienia.
      nr: z.number().optional(),
    gdzie: z.string().optional(),
    zapis: z.string().optional(),
    zlapDystans: z.string().optional(),
    }),
});

export const collections = { wpisy };
