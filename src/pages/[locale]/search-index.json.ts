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
      id: 'doc-foundations-colors',
      group: 'docs',
      title: isEn ? 'Colors' : '颜色',
      subtitle: isEn
        ? 'Accent color, 9 pastel families, neutrals, status colors, and chart palettes'
        : '强调色、9 组柔彩色、中性色、语义色与图表配色',
      to: localizePath('/docs/foundations/colors', locale),
      keywords: ['foundations', 'tokens', 'colors', 'palette', 'accent', 'semantic', 'dataviz', '设计规范', '颜色', '色板', '强调色', '中性色', '语义色', '图表配色'],
    },
    {
      id: 'doc-foundations-dark-mode',
      group: 'docs',
      title: isEn ? 'Dark Mode' : '暗色模式',
      subtitle: isEn
        ? 'Class-driven theme switching, shade inversion, and always-dark regions'
        : '类名驱动的明暗切换、深浅对调与始终深色的区域',
      to: localizePath('/docs/foundations/dark-mode', locale),
      keywords: ['foundations', 'dark', 'theme', 'glaze-on-dark', 'glass', 'scrim', '暗色模式', '深色模式', '主题', '设计规范'],
    },
    {
      id: 'doc-foundations-typography',
      group: 'docs',
      title: isEn ? 'Typography' : '字体',
      subtitle: isEn
        ? 'Font stacks, type scale, weight and color boundaries, and font overrides'
        : '字体栈、字号刻度、字重与颜色边界及替换方式',
      to: localizePath('/docs/foundations/typography', locale),
      keywords: ['foundations', 'typography', 'font', 'scale', 'weight', 'ibm plex', '字体', '字号', '字重', '排版', '设计规范'],
    },
    {
      id: 'doc-foundations-radii',
      group: 'docs',
      title: isEn ? 'Radii & Shadows' : '圆角与阴影',
      subtitle: isEn
        ? 'Corner radius tiers, pill controls, card hairline borders, and overlay shadows'
        : '圆角分层、单行胶囊控件、卡片细边框与浮层阴影',
      to: localizePath('/docs/foundations/radii', locale),
      keywords: ['foundations', 'radii', 'radius', 'shadow', 'pill', 'squircle', '圆角', '阴影', '胶囊', '控件', '设计规范'],
    },
    {
      id: 'doc-foundations-spacing',
      group: 'docs',
      title: isEn ? 'Spacing' : '间距',
      subtitle: isEn
        ? '4px base scale, control and form spacing, card padding, and page layout gaps'
        : '4px 基准刻度、控件与表单间距、卡片内边距和页面分区',
      to: localizePath('/docs/foundations/spacing', locale),
      keywords: ['foundations', 'spacing', 'padding', 'gap', 'margin', '间距', '内边距', '留白', '设计规范'],
    },
    {
      id: 'doc-foundations-grid',
      group: 'docs',
      title: isEn ? 'Grid' : '栅格',
      subtitle: isEn
        ? '4-column dense grid, responsive breakpoints, and 5 card sizes'
        : '4 列紧凑栅格、响应式断点与 5 档卡片尺寸',
      to: localizePath('/docs/foundations/grid', locale),
      keywords: ['foundations', 'grid', 'bento', 'tile', 'sizes', 'breakpoint', '栅格', '卡片尺寸', '响应式', '设计规范'],
    },
    {
      id: 'doc-foundations-motion',
      group: 'docs',
      title: isEn ? 'Motion' : '动效',
      subtitle: isEn
        ? 'Three duration tiers, two easing curves, press-scale boundaries, and reduced motion'
        : '三档时长、两条曲线、按压缩放边界与减动效约定',
      to: localizePath('/docs/foundations/motion', locale),
      keywords: ['foundations', 'motion', 'animation', 'duration', 'easing', 'press', 'reduced-motion', '动效', '动画', '时长', '按压', '设计规范'],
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
      subtitle: isEn ? 'UI icons and feature icons: which library, which size' : '界面图标与展示图标怎么选、怎么用',
      to: localizePath('/docs/icons', locale),
      keywords: ['icons', 'phosphor', 'feature-icon', 'item-icon', '图标', '规范'],
    },
    {
      id: 'page-icons-gallery',
      group: 'docs',
      title: isEn ? 'Icons Gallery' : '图标库',
      subtitle: 'Phosphor · Lucide · Remix Icon · Kubai',
      to: localizePath('/icons', locale),
      keywords: ['icons', 'gallery', 'svg', 'phosphor', 'lucide', 'remix', 'kubai', '图标库'],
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
    to: `/view/pages/${p.slug}${isEn ? '?lang=en' : ''}`,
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
