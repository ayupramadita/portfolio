import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    /** Tanggal publish / selesai project */
    date: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    /** Path cover, relatif ke /public, mis. images/my-project/cover.png */
    cover: z.string().optional(),
    /** Sembunyikan dari build */
    draft: z.boolean().default(false),
    /** Tampilkan di halaman depan */
    featured: z.boolean().default(false),
    role: z.string().optional(),
    client: z.string().optional(),
    /** Link demo / repo / case study */
    link: z.string().optional(),
    linkLabel: z.string().default('Lihat project'),
  }),
});

export const collections = { projects };
