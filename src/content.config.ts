import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const docs = defineCollection({
  // Like the default id generator (drop the extension and a trailing `/index`), but without
  // slugifying, so `zh-CN/foundations.md` keeps the locale code's case instead of becoming `zh-cn/…`.
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/docs',
    generateId: ({ entry }) => entry.replace(/\.md$/, '').replace(/\/index$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    navLabel: z.string().optional(),
    description: z.string(),
    section: z.enum(['guide', 'foundations']).default('guide'),
    order: z.number().default(99),
    interactiveWidget: z
      .enum([
        'foundations-colors',
        'foundations-dark-mode',
        'foundations-typography',
        'foundations-radii',
        'foundations-spacing',
        'foundations-grid',
        'foundations-motion',
        'ai-endpoints',
        'typeset',
      ])
      .optional(),
  }),
})

export const collections = { docs }
