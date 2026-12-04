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
  { id: 'primitives', title: '布局与设计原语', en: 'Primitives & Layout' },
  { id: 'inputs', title: '表单与输入', en: 'Forms & Inputs' },
  { id: 'selection', title: '选择与命令', en: 'Selection & Menus' },
  { id: 'overlays', title: '浮层与反馈', en: 'Overlays & Feedback' },
  { id: 'navigation', title: '导航与结构', en: 'Navigation & Structure' },
  { id: 'charts', title: '数据可视化图表', en: 'Charts & DataViz' },
  { id: 'ai', title: 'AI 智能体元素', en: 'AI Elements' },
  { id: 'topology', title: '网络与架构拓扑', en: 'Topology & Architecture' },
] as const

export const CARD_DOMAIN_CATEGORIES = [
  { id: 'all', title: '全部卡片', en: 'All' },
  { id: 'metrics', title: '指标与 KPI', en: 'Metrics & KPI' },
  { id: 'charts', title: '图表与分析', en: 'Charts & Analytics' },
  { id: 'ops', title: '运维、拓扑与 IoT', en: 'Ops, Topology & IoT' },
  { id: 'ai', title: 'AI 与智能体', en: 'AI & Agents' },
  { id: 'social', title: '社交与个人主页', en: 'Social & Creator Bio' },
  { id: 'finance', title: '金融与行情', en: 'Finance & Markets' },
  { id: 'collaboration', title: '列表、日程与协作', en: 'Lists, Schedule & Tasks' },
  { id: 'controls', title: '交互、表单与控制', en: 'Forms, Controls & Actions' },
  { id: 'data-views', title: '表格与通栏视图', en: 'Tables & Full-Width' },
] as const

export const BLOCK_CATEGORIES = [
  { id: 'all', title: '全部 Block', en: 'All' },
  { id: 'auth', title: '认证与安全', en: 'Auth & Security' },
  { id: 'dashboard', title: '仪表盘与数据', en: 'Dashboard & Data' },
  { id: 'workspace', title: '协作与预约', en: 'Workspace & Booking' },
  { id: 'ai', title: 'AI 智能体', en: 'AI Workbench' },
  { id: 'settings', title: '设置与团队', en: 'Settings & Team' },
  { id: 'commerce', title: '定价与计费', en: 'Pricing & Billing' },
  { id: 'ops', title: '运维与拓扑', en: 'Ops & Topology' },
  { id: 'dnd', title: '拖拽与看板', en: 'Drag & Drop' },
  { id: 'finance', title: '金融与行情', en: 'Finance & Markets' },
] as const

export const PAGE_CATEGORIES = [
  { id: 'all', title: '全部页面', en: 'All' },
  { id: 'app', title: '业务应用与流程', en: 'Applications & Flows' },
  { id: 'workspace', title: '协作与效率工作台', en: 'Workspace & Productivity' },
  { id: 'dashboard', title: '数据看板与中控', en: 'Dashboards & Consoles' },
  { id: 'ops', title: '运维与拓扑观测', en: 'Ops & Topology' },
  { id: 'finance', title: '金融与交易', en: 'Finance & Trading' },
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
  group: '文档' | '组件' | '卡片' | 'Block' | '页面'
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
