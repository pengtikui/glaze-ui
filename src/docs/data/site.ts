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
  description: string
}

export interface ApiSectionDoc {
  name: string
  extends: string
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
}

export interface ComponentKeyBindingDoc {
  key: string
  desc: string
}

export interface ComponentGuidanceDoc {
  whenToUse?: string[]
  alternatives?: ComponentAlternativeDoc[]
  accessibility?: {
    keys?: ComponentKeyBindingDoc[]
    reducedMotion?: string
  }
}

export interface SelectionGuideItemDoc {
  slug: string
  title: string
  cnTitle: string
  bestFor: string
  avoidWhen: string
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
  components: { slug: string; title: string }[]
  blockSlugs: string[]
  keys: string[]
  keyboard: string
  reducedMotion: string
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
  parts: string[]
  dataAttributes: { attr: string; desc: string }[]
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

export interface CardDocMeta {
  code: string
  slug: string
  componentName: string
  cnName: string
  slots: string
  size: 's' | 'w' | 't' | 'l' | 'f'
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
  highlights: string[]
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
  tone: string
  category: string
  fullBleed: boolean
  description: string
  highlights: string[]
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

export const COMPONENT_CATEGORIES = [
  { id: 'primitives', title: '布局与基础', en: 'Primitives & Layout' },
  { id: 'inputs', title: '表单与输入', en: 'Forms & Inputs' },
  { id: 'selection', title: '选择与菜单', en: 'Selection & Menus' },
  { id: 'overlays', title: '浮层与反馈', en: 'Overlays & Feedback' },
  { id: 'navigation', title: '导航与结构', en: 'Navigation & Structure' },
  { id: 'charts', title: '图表', en: 'Charts & DataViz' },
  { id: 'ai', title: 'AI 对话', en: 'AI Elements' },
  { id: 'topology', title: '拓扑图', en: 'Topology & Architecture' },
] as const

export const CARD_DOMAIN_CATEGORIES = [
  { id: 'all', title: '全部', en: 'All' },
  { id: 'metrics', title: '指标', en: 'Metrics & KPI' },
  { id: 'charts', title: '图表', en: 'Charts & Analytics' },
  { id: 'workspace', title: '协作与项目', en: 'Workspace & Projects' },
  { id: 'controls', title: '控制与表单', en: 'Controls & Forms' },
  { id: 'ai', title: 'AI', en: 'AI & Agents' },
  { id: 'ops', title: '运维与拓扑', en: 'Ops & Topology' },
  { id: 'finance', title: '金融', en: 'Finance & Markets' },
  { id: 'social', title: '社交与主页', en: 'Social & Creator' },
  { id: 'life', title: '生活与家居', en: 'Life & Smart Home' },
  { id: 'commerce', title: '商业与账单', en: 'Commerce & Billing' },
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
] as const

export const PAGE_CATEGORIES = [
  { id: 'all', title: '全部', en: 'All' },
  { id: 'app', title: '业务应用', en: 'Applications & Flows' },
  { id: 'workspace', title: '协作', en: 'Workspace & Productivity' },
  { id: 'dashboard', title: '看板', en: 'Dashboards & Consoles' },
  { id: 'ops', title: '运维', en: 'Ops & Topology' },
  { id: 'finance', title: '金融', en: 'Finance & Trading' },
] as const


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
  cards: number
  blocks: number
  pages: number
}

/** One row of `/search-index.json`, consumed lazily by the ⌘K dialog. */
export interface SearchIndexItem {
  id: string
  group: '文档' | '组件' | '卡片' | '区块' | '页面'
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
