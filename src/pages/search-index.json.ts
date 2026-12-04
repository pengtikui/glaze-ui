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
    subtitle: '四层架构与核心约束',
    to: '/docs',
    keywords: ['intro', '简介', '概述'],
  },
  {
    id: 'doc-install',
    group: '文档',
    title: '安装与 Registry',
    subtitle: 'shadcn CLI 与 @glaze 配置',
    to: '/docs/installation',
    keywords: ['install', 'shadcn', 'cli', 'registry', 'components.json'],
  },
  {
    id: 'doc-foundations',
    group: '文档',
    title: '设计规范',
    subtitle: '色板、排版、圆角、栅格与动效',
    to: '/docs/foundations',
    keywords: ['tokens', 'colors', 'typography', 'motion', 'grid', '色彩', '动效'],
  },
  {
    id: 'doc-typeset',
    group: '文档',
    title: 'Typeset 排版',
    subtitle: 'Markdown、CMS 与 AI 输出的排版样式表',
    to: '/docs/typeset',
    keywords: ['typeset', 'prose', 'markdown', 'typography', 'not-typeset', '排版', '富文本', '流式'],
  },
  {
    id: 'doc-icons',
    group: '文档',
    title: '图标系统（使用指南）',
    subtitle: 'Phosphor 与 Kubai 双图标体系分工与用法',
    to: '/docs/icons',
    keywords: ['icons', 'kubai', 'phosphor', 'duotone', 'glaze-icon', '图标', '规范'],
  },
  {
    id: 'page-icons-gallery',
    group: '文档',
    title: '图标库（全部 5,345 个 Kubai Icons）',
    subtitle: '双色面性 / 层叠动态 / 线性 全量检索与代码复制',
    to: '/icons',
    keywords: ['icons', 'kubai', 'gallery', 'duotone', 'svg', '图标库', '双色'],
  },
  {
    id: 'doc-ai',
    group: '文档',
    title: 'AI Agent',
    subtitle: 'llms.txt、规则片段与 MCP',
    to: '/docs/ai-agent',
    keywords: ['ai', 'agent', 'llms.txt', 'claude', 'cursor', 'mcp'],
  },
  {
    id: 'doc-publish',
    group: '文档',
    title: 'Registry 发布',
    subtitle: 'GitHub Raw 与自托管部署',
    to: '/docs/registry-publishing',
    keywords: ['publish', 'deploy', 'github', 'raw', 'self', 'host', '发布', '托管'],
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
  group: 'Block',
  title: `${b.title} (${b.exportName})`,
  subtitle: b.description,
  to: `/blocks#${b.slug}`,
  keywords: [b.slug, b.title, b.enTitle, b.exportName, b.category],
}))

const PAGE_ITEMS: SearchIndexItem[] = PAGES_LIST.map((p) => ({
  id: `page-${p.slug}`,
  group: '页面',
  title: `Page ${p.index} · ${p.title}`,
  subtitle: `${p.enTitle} · 独立预览 /view/pages/${p.slug}`,
  to: `/view/pages/${p.slug}`,
  keywords: [p.slug, p.title, p.enTitle, p.badge, p.category],
  external: true,
}))

const index: SearchIndex = {
  counts: CATALOG_COUNTS,
  items: [...DOC_ITEMS, ...COMPONENT_ITEMS, ...BLOCK_ITEMS, ...PAGE_ITEMS, ...CARD_ITEMS],
}

export const GET: APIRoute = () => Response.json(index)
