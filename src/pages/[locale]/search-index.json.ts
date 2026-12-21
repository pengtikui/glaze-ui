import type { APIRoute, GetStaticPaths } from 'astro'
import {
  BLOCKS_LIST,
  CARDS_LIST,
  CATALOG_COUNTS,
  COMPONENTS_LIST,
  PAGES_LIST,
  type SearchIndex,
  type SearchIndexItem,
} from '@/docs/data/catalog'
import { LOCALES, localizePath, pickLocale, type Locale } from '@/docs/i18n'

export const getStaticPaths: GetStaticPaths = () =>
  LOCALES.map((locale) => ({ params: { locale } }))

function buildSearchIndex(locale: Locale): SearchIndex {
  const isEn = locale === 'en'

  const docItems: SearchIndexItem[] = [
    {
      id: 'doc-intro',
      group: 'docs',
      title: isEn ? 'Introduction' : '简介',
      subtitle: isEn ? 'What is included and key conventions' : '有什么、怎么用',
      to: localizePath('/docs', locale),
      keywords: ['intro', 'introduction', 'overview', '简介', '概述'],
    },
    {
      id: 'doc-install',
      group: 'docs',
      title: isEn ? 'Installation' : '安装',
      subtitle: isEn ? 'shadcn CLI setup and install commands' : 'shadcn CLI 配置与安装命令',
      to: localizePath('/docs/installation', locale),
      keywords: ['install', 'installation', 'shadcn', 'cli', 'registry', 'components.json', '安装'],
    },
    {
      id: 'doc-foundations',
      group: 'docs',
      title: isEn ? 'Foundations' : '设计规范',
      subtitle: isEn ? 'Color, typography, radii, spacing, grid, and motion' : '颜色、字体、圆角、间距、栅格与动效',
      to: localizePath('/docs/foundations', locale),
      keywords: ['tokens', 'colors', 'typography', 'motion', 'grid', 'foundations', '色彩', '动效', '设计规范'],
    },
    {
      id: 'doc-typeset',
      group: 'docs',
      title: isEn ? 'Typeset' : 'Typeset 排版',
      subtitle: isEn ? 'Prose typography for Markdown, rich text, and AI answers' : 'Markdown、富文本和 AI 回答的排版样式',
      to: localizePath('/docs/typeset', locale),
      keywords: ['typeset', 'prose', 'markdown', 'typography', 'not-typeset', '排版', '富文本', '流式'],
    },
    {
      id: 'doc-icons',
      group: 'docs',
      title: isEn ? 'Icons Guide' : '图标用法',
      subtitle: isEn ? 'Phosphor for small UI icons, Glaze Icons for feature visuals' : '小图标用 Phosphor，大图标用釉面图标',
      to: localizePath('/docs/icons', locale),
      keywords: ['icons', 'glaze-icons', 'phosphor', 'feature-icon', 'item-icon', '图标', '釉面', '规范'],
    },
    {
      id: 'page-icons-gallery',
      group: 'docs',
      title: isEn ? 'Icons Gallery' : '图标库',
      subtitle: isEn ? '1,430 Glaze tinted icons' : '1430 个釉面图标',
      to: localizePath('/icons', locale),
      keywords: ['icons', 'glaze-icons', 'gallery', 'svg', '图标库', '釉面'],
    },
    {
      id: 'doc-selection-guide',
      group: 'docs',
      title: isEn ? 'Selection Guide' : '选型对照',
      subtitle: isEn ? 'Compare similar components, keyboard, and reduced-motion contracts' : '相近组件选型、键盘操作与减动效约定',
      to: localizePath('/docs/selection-guide', locale),
      keywords: ['selection', 'guide', 'compare', 'a11y', 'keyboard', '选型', '对照', '区别', '对比', '何时选用', '键盘', '减动效'],
    },
    {
      id: 'doc-ai',
      group: 'docs',
      title: 'AI Agent',
      subtitle: isEn ? 'llms.txt, agent rules, and MCP config' : 'llms.txt、规则与 MCP 配置',
      to: localizePath('/docs/ai-agent', locale),
      keywords: ['ai', 'agent', 'llms.txt', 'claude', 'cursor', 'mcp'],
    },
  ]

  const componentItems: SearchIndexItem[] = COMPONENTS_LIST.map((c) => ({
    id: `comp-${c.slug}`,
    group: 'components',
    title: isEn ? c.title : `${c.title} · ${c.cnTitle}`,
    subtitle: pickLocale(locale, c.description, c.descriptionEn),
    to: localizePath(`/docs/components/${c.slug}`, locale),
    keywords: [c.slug, c.title, c.cnTitle, c.category, ...c.parts],
  }))

  const cardItems: SearchIndexItem[] = CARDS_LIST.map((c) => ({
    id: `card-${c.slug}`,
    group: 'cards',
    title: isEn
      ? `${c.code} ${c.enName || c.componentName} (${c.componentName})`
      : `${c.code} ${c.cnName} (${c.componentName})`,
    subtitle: pickLocale(locale, c.slots, c.slotsEn),
    to: localizePath(`/cards#${c.slug}`, locale),
    keywords: [
      c.code,
      c.slug,
      c.componentName,
      c.cnName,
      ...(c.enName ? [c.enName] : []),
      c.domain,
      c.slots,
      ...(c.slotsEn ? [c.slotsEn] : []),
    ],
  }))

  const blockItems: SearchIndexItem[] = BLOCKS_LIST.map((b) => ({
    id: `blk-${b.slug}`,
    group: 'blocks',
    title: isEn ? `${b.enTitle} (${b.exportName})` : `${b.title} (${b.exportName})`,
    subtitle: pickLocale(locale, b.description, b.descriptionEn),
    to: localizePath(`/blocks#${b.slug}`, locale),
    keywords: [b.slug, b.title, b.enTitle, b.exportName, b.category],
  }))

  const pageItems: SearchIndexItem[] = PAGES_LIST.map((p) => ({
    id: `page-${p.slug}`,
    group: 'pages',
    title: isEn ? p.enTitle : p.title,
    subtitle: isEn ? pickLocale(locale, p.description, p.descriptionEn) : p.enTitle,
    to: `/view/pages/${p.slug}`,
    keywords: [p.slug, p.title, p.enTitle, p.badge, ...(p.badgeEn ? [p.badgeEn] : []), p.category],
    external: true,
  }))

  return {
    counts: CATALOG_COUNTS,
    items: [...docItems, ...componentItems, ...blockItems, ...pageItems, ...cardItems],
  }
}

export const GET: APIRoute = ({ params }) => {
  const locale = (params.locale === 'en' ? 'en' : 'zh-CN') as Locale
  return Response.json(buildSearchIndex(locale))
}
