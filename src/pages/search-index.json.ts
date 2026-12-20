import type { APIRoute } from 'astro'
import {
  BLOCKS_LIST,
  CARDS_LIST,
  CATALOG_COUNTS,
  COMPONENTS_LIST,
  PAGES_LIST,
  type SearchIndex,
  type SearchIndexItem,
} from '@/docs/data/catalog'

/**
 * Prerendered search index for the ⌘K dialog. Built from the full catalog at build time and
 * fetched by the header only when search is first opened, so no page ships it up front.
 */
const DOC_ITEMS: SearchIndexItem[] = [
  {
    id: 'doc-intro',
    group: '文档',
    title: '简介',
    subtitle: '有什么、怎么用',
    to: '/docs',
    keywords: ['intro', '简介', '概述'],
  },
  {
    id: 'doc-install',
    group: '文档',
    title: '安装',
    subtitle: 'shadcn CLI 配置与安装命令',
    to: '/docs/installation',
    keywords: ['install', 'shadcn', 'cli', 'registry', 'components.json'],
  },
  {
    id: 'doc-foundations',
    group: '文档',
    title: '设计规范',
    subtitle: '颜色、字体、圆角、间距、栅格与动效',
    to: '/docs/foundations',
    keywords: ['tokens', 'colors', 'typography', 'motion', 'grid', '色彩', '动效'],
  },
  {
    id: 'doc-typeset',
    group: '文档',
    title: 'Typeset 排版',
    subtitle: 'Markdown、富文本和 AI 回答的排版样式',
    to: '/docs/typeset',
    keywords: ['typeset', 'prose', 'markdown', 'typography', 'not-typeset', '排版', '富文本', '流式'],
  },
  {
    id: 'doc-icons',
    group: '文档',
    title: '图标用法',
    subtitle: '小图标用 Phosphor，大图标用釉面图标',
    to: '/docs/icons',
    keywords: ['icons', 'glaze-icons', 'phosphor', 'feature-icon', 'item-icon', '图标', '釉面', '规范'],
  },
  {
    id: 'page-icons-gallery',
    group: '文档',
    title: '图标库',
    subtitle: '1430 个釉面图标',
    to: '/icons',
    keywords: ['icons', 'glaze-icons', 'gallery', 'svg', '图标库', '釉面'],
  },
  {
    id: 'doc-selection-guide',
    group: '文档',
    title: '选型对照',
    subtitle: '相近组件选型、键盘操作与减动效约定',
    to: '/docs/selection-guide',
    keywords: ['selection', 'guide', 'compare', 'a11y', 'keyboard', '选型', '对照', '区别', '对比', '何时选用', '键盘', '减动效'],
  },
  {
    id: 'doc-ai',
    group: '文档',
    title: 'AI Agent',
    subtitle: 'llms.txt、规则与 MCP 配置',
    to: '/docs/ai-agent',
    keywords: ['ai', 'agent', 'llms.txt', 'claude', 'cursor', 'mcp'],
  },
]

const COMPONENT_ITEMS: SearchIndexItem[] = COMPONENTS_LIST.map((c) => ({
  id: `comp-${c.slug}`,
  group: '组件',
  title: `${c.title} · ${c.cnTitle}`,
  subtitle: c.description,
  to: `/docs/components/${c.slug}`,
  keywords: [c.slug, c.title, c.cnTitle, c.category, ...c.parts],
}))

const CARD_ITEMS: SearchIndexItem[] = CARDS_LIST.map((c) => ({
  id: `card-${c.slug}`,
  group: '卡片',
  title: `${c.code} ${c.cnName} (${c.componentName})`,
  subtitle: c.slots,
  to: `/cards#${c.slug}`,
  keywords: [c.code, c.slug, c.componentName, c.cnName, c.domain, c.slots],
}))

const BLOCK_ITEMS: SearchIndexItem[] = BLOCKS_LIST.map((b) => ({
  id: `blk-${b.slug}`,
  group: '区块',
  title: `${b.title} (${b.exportName})`,
  subtitle: b.description,
  to: `/blocks#${b.slug}`,
  keywords: [b.slug, b.title, b.enTitle, b.exportName, b.category],
}))

const PAGE_ITEMS: SearchIndexItem[] = PAGES_LIST.map((p) => ({
  id: `page-${p.slug}`,
  group: '页面',
  title: p.title,
  subtitle: p.enTitle,
  to: `/view/pages/${p.slug}`,
  keywords: [p.slug, p.title, p.enTitle, p.badge, p.category],
  external: true,
}))

const index: SearchIndex = {
  counts: CATALOG_COUNTS,
  items: [...DOC_ITEMS, ...COMPONENT_ITEMS, ...BLOCK_ITEMS, ...PAGE_ITEMS, ...CARD_ITEMS],
}

export const GET: APIRoute = () => Response.json(index)
