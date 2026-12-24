/**
 * Full build-time catalog (API docs + source code, ~1.6 MB of JSON).
 *
 * Server-only: import it from `.astro` frontmatter and endpoints, never from a React island.
 * Islands get trimmed summaries as props and fetch `/search-index.json` / `/source/*` lazily;
 * client-safe constants and types live in `./site`.
 */
import blocksApiRaw from '@/docs/generated/blocks-api.json'
import cardsApiRaw from '@/docs/generated/cards-api.json'
import componentsApiRaw from '@/docs/generated/components-api.json'
import pagesApiRaw from '@/docs/generated/pages-api.json'
import selectionGuideRaw from '@/docs/generated/selection-guide.json'

import {
  COMPONENT_CATEGORIES,
  type BlockDocMeta,
  type BlockSummary,
  type CardDocMeta,
  type CardSummary,
  type CatalogCounts,
  type ComponentDocMeta,
  type ComponentSummary,
  type PageDocMeta,
  type SelectionGuideDoc,
} from './site'

export * from './site'

export const COMPONENTS_MAP = componentsApiRaw as unknown as Record<string, ComponentDocMeta>
export const COMPONENTS_LIST: ComponentDocMeta[] = Object.values(COMPONENTS_MAP)

/** 指定分组下的组件，顺序就是 `scripts/catalog-meta.mjs` 里 `COMPONENTS_CATALOG` 的顺序 */
export function getComponentsByCategory(categoryId: string): ComponentDocMeta[] {
  return COMPONENTS_LIST.filter((c) => c.category === categoryId)
}

/** 按侧边栏分组顺序排列的全量组件列表 */
export const COMPONENTS_SIDEBAR_ORDER: ComponentDocMeta[] = COMPONENT_CATEGORIES.flatMap((cat) =>
  getComponentsByCategory(cat.id),
)

export const CARDS_LIST = cardsApiRaw as unknown as CardDocMeta[]
export const CARDS_MAP: Record<string, CardDocMeta> = Object.fromEntries(
  CARDS_LIST.map((c) => [c.slug, c]),
)

export const BLOCKS_LIST = blocksApiRaw as unknown as BlockDocMeta[]
export const BLOCKS_MAP: Record<string, BlockDocMeta> = Object.fromEntries(
  BLOCKS_LIST.map((b) => [b.slug, b]),
)

export const PAGES_LIST = pagesApiRaw as unknown as PageDocMeta[]
export const PAGES_MAP: Record<string, PageDocMeta> = Object.fromEntries(
  PAGES_LIST.map((p) => [p.slug, p]),
)

export const CATALOG_COUNTS: CatalogCounts = {
  components: COMPONENTS_LIST.length,
  aiComponents: COMPONENTS_LIST.filter((c) => c.category === 'ai').length,
  cards: CARDS_LIST.length,
  blocks: BLOCKS_LIST.length,
  pages: PAGES_LIST.length,
}

/** 与侧边栏同序 */
export const COMPONENT_SUMMARIES: ComponentSummary[] = COMPONENTS_SIDEBAR_ORDER.map(
  ({ slug, title, cnTitle, category }) => ({ slug, title, cnTitle, category }),
)

export const CARD_SUMMARIES: CardSummary[] = CARDS_LIST.map(
  ({ sourceCode: _source, props: _props, ...summary }) => summary,
)

export const BLOCK_SUMMARIES: BlockSummary[] = BLOCKS_LIST.map(
  ({ sourceCode: _source, props: _props, ...summary }) => summary,
)

export const SELECTION_GUIDE = selectionGuideRaw as unknown as SelectionGuideDoc
