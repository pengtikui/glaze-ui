import { DEMO_LOADERS } from './demo-sources'
import type { ComponentDemoGroup } from '@/docs/examples/types'

export type { ComponentDemoGroup, ComponentDemoHero, ComponentDemoItem, PreviewSurface } from '@/docs/examples/types'

/**
 * Every demo, loaded up front. Build-time only (`.astro` frontmatter and server rendering):
 * the browser loads one component's demos at a time through `DEMO_LOADERS`.
 */
export const COMPONENT_DEMOS: Record<string, ComponentDemoGroup> = Object.fromEntries(
  await Promise.all(
    Object.entries(DEMO_LOADERS).map(async ([slug, load]) => [slug, await load()] as const),
  ),
)
