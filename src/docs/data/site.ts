/**
 * Client-safe site constants and catalog types.
 *
 * This module must stay free of the generated `*-api.json` imports: islands import it,
 * and anything it pulls in ships to the browser. The full catalog (with source code and
 * API docs) lives in `./catalog` and is only read at build time by `.astro` pages/endpoints.
 */
export interface PropDoc {
  name: string
  type: string
  required: boolean
  defaultValue: string | null
  /** English, from the source JSDoc */
  description: string
  /** Chinese for the zh docs pages, from scripts/i18n/api-zh.json */
  descriptionZh?: string
}

/** Where the props a part inherits are documented (scripts/build/upstream.mjs). */
export interface InheritLinkDoc {
  kind: 'html' | 'base-ui' | 'glaze' | 'package' | 'local'
  label: string
  /** Upstream page; absent for `glaze` and `local` */
  url?: string
  /** For `glaze`: which folder the file is in, and its slug */
  layer?: 'ui' | 'cards' | 'blocks' | 'lib'
  slug?: string
  package?: string
}

export interface ApiSectionDoc {
  name: string
  extends: string
  inherits?: InheritLinkDoc[]
  props: PropDoc[]
}

export interface HelperInterfaceDoc {
  name: string
  extends: string
  props: PropDoc[]
}

export interface TypeAliasDoc {
  name: string
  definition: string
  description: string
}

export interface ComponentAlternativeDoc {
  slug: string
  title: string
  cnTitle: string
  when: string
  whenEn?: string
}

export interface ComponentKeyBindingDoc {
  key: string
  desc: string
  descEn?: string
}

export interface ComponentGuidanceDoc {
  whenToUse?: string[]
  whenToUseEn?: string[]
  alternatives?: ComponentAlternativeDoc[]
  accessibility?: {
    keys?: ComponentKeyBindingDoc[]
    reducedMotion?: string
    reducedMotionEn?: string
  }
}

export interface SelectionGuideItemDoc {
  slug: string
  title: string
  cnTitle: string
  bestFor: string
  bestForEn?: string
  avoidWhen: string
  avoidWhenEn?: string
}

export interface SelectionGuideGroupDoc {
  id: string
  title: string
  enTitle: string
  items: SelectionGuideItemDoc[]
}

export interface RuntimeContractDoc {
  id: string
  surface: string
  surfaceEn?: string
  components: { slug: string; title: string }[]
  blockSlugs: string[]
  keys: string[]
  keyboard: string
  keyboardEn?: string
  reducedMotion: string
  reducedMotionEn?: string
}

export interface SelectionGuideDoc {
  groups: SelectionGuideGroupDoc[]
  contracts: RuntimeContractDoc[]
}

export interface ComponentDocMeta {
  slug: string
  title: string
  cnTitle: string
  category: string
  kind: 'primitive' | 'base-ui' | 'chart' | 'ai' | 'topology'
  baseUiSlug?: string
  baseUiPackage?: string
  baseUiUrl: string | null
  description: string
  descriptionEn?: string
  parts: string[]
  dataAttributes: { attr: string; desc: string; descEn?: string }[]
  cssVars: string[]
  dependencies: string[]
  registryDependencies: string[]
  sourceCode: string
  guidance?: ComponentGuidanceDoc | null
  api: {
    exportedComponents: string[]
    sections: ApiSectionDoc[]
    helperInterfaces: HelperInterfaceDoc[]
    typeAliases: TypeAliasDoc[]
  }
}

type CardSize = 's' | 'w' | 't' | 'l' | 'f'

export interface CardDocMeta {
  code: string
  slug: string
  componentName: string
  cnName: string
  enName?: string
  slots: string
  slotsEn?: string
  /** Default size, the letter of `code` */
  size: CardSize
  /** Every size the card's layout works at, the default included */
  sizes: CardSize[]
  domain: string
  dependencies: string[]
  registryDependencies: string[]
  props: PropDoc[]
  sourceCode: string
}

export interface BlockDocMeta {
  slug: string
  exportName: string
  title: string
  enTitle: string
  category: string
  tone: string
  description: string
  descriptionEn?: string
  highlights: string[]
  highlightsEn?: string[]
  dependencies: string[]
  registryDependencies: string[]
  props: PropDoc[]
  sourceCode: string
}

export interface PageDocMeta {
  slug: string
  registryName: string
  file: string
  exportName: string
  index: string
  title: string
  enTitle: string
  badge: string
  badgeEn?: string
  tone: string
  category: string
  fullBleed: boolean
  description: string
  descriptionEn?: string
  highlights: string[]
  highlightsEn?: string[]
  dependencies: string[]
  registryDependencies: string[]
}

export const SITE_CONFIG = {
  name: 'Glaze',
  cnName: 'Glaze（釉）',
  githubUrl: 'https://github.com/pengtikui/glaze-ui',
  registryNamespace: '@glaze',
  registryBaseUrl: 'https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public',
  registryUrl: 'https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/{name}.json',
  baseUiDocs: 'https://base-ui.com/react/components',
}

// Written by `pnpm run build:registry` from scripts/catalog/site.json. Add or rename a category there.
// <generated:categories>
export const COMPONENT_CATEGORIES = [
  { id: 'layout', title: '布局', en: 'Layout' },
  { id: 'actions', title: '按钮与操作', en: 'Buttons & Actions' },
  { id: 'labels', title: '标签与图标', en: 'Labels & Icons' },
  { id: 'inputs', title: '输入与表单', en: 'Inputs & Forms' },
  { id: 'selection', title: '选择', en: 'Selection' },
  { id: 'datetime', title: '日期与时间', en: 'Date & Time' },
  { id: 'navigation', title: '导航与菜单', en: 'Navigation & Menus' },
  { id: 'overlays', title: '浮层', en: 'Overlays' },
  { id: 'feedback', title: '反馈', en: 'Feedback' },
  { id: 'data', title: '数据展示', en: 'Data Display' },
  { id: 'charts', title: '图表', en: 'Charts & DataViz' },
  { id: 'ai', title: 'AI 对话', en: 'AI Elements' },
  { id: 'topology', title: '拓扑图', en: 'Topology & Architecture' },
] as const

export const CARD_DOMAIN_CATEGORIES = [
  { id: 'all', title: '全部', en: 'All' },
  { id: 'metrics', title: '指标', en: 'Metrics & KPI' },
  { id: 'charts', title: '图表', en: 'Charts & Analytics' },
  { id: 'workspace', title: '协作与项目', en: 'Workspace & Projects' },
  { id: 'sales', title: '销售与客服', en: 'Sales & Support' },
  { id: 'controls', title: '控制与表单', en: 'Controls & Forms' },
  { id: 'ai', title: 'AI', en: 'AI & Agents' },
  { id: 'ops', title: '运维与拓扑', en: 'Ops & Topology' },
  { id: 'finance', title: '金融', en: 'Finance & Markets' },
  { id: 'social', title: '社交与主页', en: 'Social & Creator' },
  { id: 'life', title: '生活与家居', en: 'Life & Smart Home' },
  { id: 'health', title: '健康与运动', en: 'Health & Fitness' },
  { id: 'learning', title: '学习', en: 'Learning' },
  { id: 'travel', title: '出行', en: 'Travel & Transport' },
  { id: 'commerce', title: '商业与账单', en: 'Commerce & Billing' },
  { id: 'media', title: '影音与阅读', en: 'Media & Reading' },
  { id: 'industry', title: '仓储与制造', en: 'Warehousing & Manufacturing' },
] as const

export const BLOCK_CATEGORIES = [
  { id: 'all', title: '全部', en: 'All' },
  { id: 'auth', title: '登录与引导', en: 'Auth & Onboarding' },
  { id: 'dashboard', title: '数据与分析', en: 'Analytics & Data' },
  { id: 'workspace', title: '协作与项目', en: 'Workspace & Projects' },
  { id: 'ai', title: 'AI 工作台', en: 'AI & Agents' },
  { id: 'ops', title: '运维与工程', en: 'Ops & Engineering' },
  { id: 'settings', title: '设置与安全', en: 'Settings & Admin' },
  { id: 'commerce', title: '商业与交易', en: 'Commerce & Billing' },
  { id: 'finance', title: '金融与资产', en: 'Finance & Markets' },
  { id: 'social', title: '社交与内容', en: 'Social & Marketing' },
  { id: 'life', title: '生活与出行', en: 'Life & Travel' },
  { id: 'media', title: '影音与阅读', en: 'Media & Reading' },
  { id: 'site', title: '官网与营销', en: 'Websites & Marketing' },
] as const

export const PAGE_CATEGORIES = [
  { id: 'all', title: '全部', en: 'All' },
  { id: 'app', title: '业务应用', en: 'Applications & Flows' },
  { id: 'workspace', title: '协作', en: 'Workspace & Productivity' },
  { id: 'dashboard', title: '看板', en: 'Dashboards & Consoles' },
  { id: 'ops', title: '运维', en: 'Ops & Topology' },
  { id: 'finance', title: '金融', en: 'Finance & Trading' },
  { id: 'commerce', title: '零售与电商', en: 'Retail & Commerce' },
  { id: 'life', title: '生活与学习', en: 'Life & Learning' },
  { id: 'site', title: '官网与内容', en: 'Websites & Content' },
] as const
// </generated:categories>

/** Catalog rows as shipped to the browser (source code and prop tables are fetched on demand). */
export type ComponentSummary = Pick<ComponentDocMeta, 'slug' | 'title' | 'cnTitle' | 'category'>
export type CardSummary = Omit<CardDocMeta, 'sourceCode' | 'props'>
export type BlockSummary = Omit<BlockDocMeta, 'sourceCode' | 'props'>

/** Payload of `/source/{cards,blocks}/<slug>.json` (prerendered, Shiki-highlighted at build). */
export interface SourcePayload {
  html: string
  props: PropDoc[]
}

export interface CatalogCounts {
  components: number
  /** Components in the AI category */
  aiComponents: number
  cards: number
  blocks: number
  pages: number
}

/** One row of `/<locale>/search-index.json`, consumed lazily by the ⌘K dialog. */
export type SearchGroupKey = 'docs' | 'components' | 'cards' | 'blocks' | 'pages'

export interface SearchIndexItem {
  id: string
  group: SearchGroupKey
  title: string
  subtitle: string
  to: string
  keywords: string[]
  external?: boolean
}

export interface SearchIndex {
  counts: CatalogCounts
  items: SearchIndexItem[]
}
