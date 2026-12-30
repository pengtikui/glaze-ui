import * as React from 'react'
import { motion } from 'motion/react'
import {
  BellIcon,
  ChartBarIcon,
  CheckIcon,
  ClockIcon,
  CopyIcon,
  FolderIcon,
  HeartIcon,
  HouseIcon,
  ListIcon,
  StarIcon,
  SunIcon,
} from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Grid } from '@/components/ui/grid'
import { HueTag } from '@/components/ui/hue-tag'
import { Input } from '@/components/ui/input'
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { Switch } from '@/components/ui/switch'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import {
  DURATION,
  EASE_STANDARD,
  MOTION_TOKENS,
} from '@/lib/motion'
import {
  BENTO_PALETTE_LIST,
  DATAVIZ_PALETTES,
  HUE_HEX,
  HUE_LIST,
  HUE_PALETTES,
  NEUTRALS,
  RADII_TOKENS,
  SEMANTIC_TOKENS,
  SPACING_TOKENS,
  FONT_STACK_ROLES,
  TILE_THEMES,
  TYPOGRAPHY_SCALE,
  type BentoPalette,
  type BentoPaletteId,
  type ColorMode,
  type Status,
  type TileTone,
} from '@/lib/tokens'
import { cn } from 'cn'
import { useTheme } from '@/lib/theme'
import { SiteCopyButton } from '@/docs/components/SiteCopyButton'
import { SiteThemeToggle } from '@/docs/components/SiteThemeToggle'
import type { Locale } from '@/docs/i18n'
import { useCopyWithToast } from '@/docs/lib/copy'
import { useLocale } from '@/docs/router'

export type FoundationsSection =
  | 'colors'
  | 'dark-mode'
  | 'typography'
  | 'radii'
  | 'spacing'
  | 'grid'
  | 'motion'

const TILE_PREVIEW_ORDER: TileTone[] = [
  'white',
  'accent',
  'ink',
  'sky-dark',
  'lilac-dark',
  'aqua-dark',
  'sky',
  'mint',
  'peach',
  'lilac',
  'rose',
  'lemon',
  'aqua',
  'periwinkle',
  'coral',
]

const SHADE_KEYS = [50, 100, 300, 500, 700, 900] as const

const GRID_SPEC_VALUES = ['1200', '4', '288', '200', '16', '24']

const FOUNDATIONS_COPY_ZH = {
  copied: (hex: string) => `已复制 ${hex}`,
  palette: '色板',
  shadeUses: ['50 · 浅底', '100 · 卡片底', '300 · 描边', '500 · 图表', '700 · 标签', '900 · 标题'],
  tilePairings: '卡片配色',
  bentoPalettes: '多色卡片配方 · BENTO_PALETTES',
  bentoPalettesSubtitle: '按产品气质选一套配方，大卡留白、小卡上色、不相邻同色',
  bentoModeLabels: {
    restrained: '克制单色',
    harmonious: '邻近多色',
    expressive: '多彩 Bento',
  } as Record<ColorMode, string>,
  bentoUseCases: {
    'monochrome-pro': '金融交易、企业后台、运维监控、系统设置',
    'mineral-cool': 'DevOps 控制台、家庭服务器、数据分析、效率工具',
    'glaze-studio': 'AI 工作台、研发协作、创意 SaaS、产品展示',
    botanical: '智能家居、光伏能源监控、健康生活看板',
    'warm-editorial': '创作者主页、社交名片、生活方式、活动落地页',
    'pastel-bento': '个人 Life OS、多主题日常看板、多彩 Bento 作品集',
  } as Record<BentoPaletteId, string>,
  bentoShareLabel: (whiteShare: number) => `白卡 ${whiteShare}% · 彩卡 ${Math.max(0, 90 - whiteShare)}% · 深色 10%`,
  bentoCopyHint: '复制配方',
  bentoCopied: (id: string) => `已复制 BENTO_PALETTES['${id}']`,
  white: '白色 70%',
  accent: '强调色 20%',
  dark: '深色 10%',
  neutrals: '中性色',
  semantic: '语义色',
  dataviz: '图表配色',
  series: '默认',
  seriesColor: (i: number) => `系列色 ${i}`,
  categorical: '分类',
  categoricalColor: (i: number) => `分类色 ${i}`,
  sequential: '连续',
  diverging: '发散',
  darkCurrentMode: '当前主题',
  darkLightPanel: '浅色 · .light',
  darkDarkPanel: '暗色 · .dark',
  darkCardTitle: '接口响应',
  darkCardMeta: 'P95 · 42 ms',
  darkPrimaryAction: '保存',
  darkAccentAction: '已启用',
  darkAccentTitle: '强调色卡',
  darkGlassNote: '半透明白层 · glaze-glass-60',
  darkDeepTitle: '深色卡 · glaze-on-dark',
  darkDeepMeta: '浅色与暗色下保持白字',
  typography: '字体',
  specimen: '中英混排 Specimen · 1,284.90',
  specimenCode: 'const latency = 42 // 平均响应 ms',
  radii: '圆角',
  controlShapes: '控件形状',
  controlPill: '单行控件 · rounded-full',
  controlSearchPlaceholder: '搜索项目',
  controlSave: '保存',
  controlTabs: ['日', '周', '月'],
  elevation: '卡片边框与浮层阴影',
  cardNoShadow: '卡片 · 细边框无阴影',
  cardNoShadowCode: '<Tile> · rounded-tile',
  shadowSubtle: 'shadow-glaze-subtle',
  shadowSubtleUse: '小控件、浮起胶囊',
  shadowKnob: 'shadow-glaze-knob',
  shadowKnobUse: '开关与滑块圆点',
  shadowOverlay: 'shadow-glaze-overlay',
  shadowOverlayUse: '菜单、下拉、气泡',
  shadowModal: 'shadow-glaze-modal',
  shadowModalUse: '对话框、抽屉',
  iconColors: '图标配色 · 100 底 + 700 图标',
  spacing: '间距',
  spacingSubtitle: '4 的倍数',
  spacingAnatomy: '常见间距组合',
  spacingCardPad: '卡片内边距 p-6 (24)',
  spacingHeaderGap: '标题与内容 gap-4 (16)',
  spacingRowGap: '列表行距 gap-3 (12)',
  spacingActionGap: '按钮之间 gap-2 (8)',
  spacingSampleTitle: '本月账单',
  spacingSampleRow1: '计算资源',
  spacingSampleRow2: '对象存储',
  spacingCancel: '导出',
  spacingConfirm: '支付',
  cardSizes: '卡片尺寸',
  previewColumnsAria: '预览列数',
  desktop: '桌面',
  tablet: '平板',
  mobile: '手机',
  gridSpecs: [
    { k: '容器', n: '最大宽度，两侧边距 24' },
    { k: '列数', n: '平板 2 列 · 手机 1 列' },
    { k: '列宽', n: '容器 1200 时' },
    { k: '行高', n: '手机端改为最小 160' },
    { k: '间隙', n: '行列一致' },
    { k: '圆角', n: '所有卡片统一' },
  ],
  sizeLarge: '大 · 2 × 2',
  sizeLargeUse: '592 × 416 · 大图表、日历、地图',
  sizeTall: '竖 · 1 × 2',
  sizeTallUse: '288 × 416 · 列表、排行、时间线',
  sizeSmall: '小 · 1 × 1',
  sizeSmallUse: '288 × 200 · 单个指标、状态',
  sizeWide: '宽 · 2 × 1',
  sizeWideUse: '592 × 200 · 趋势图、多指标',
  sizeFull: '通栏 · 4 列',
  sizeFullUse: '1200 × 内容高度 · 表格、拓扑图',
  motion: '动效',
  press: '按压 · 150ms',
  pressHold: '按住试试',
  pressAgain: '再试一个',
  switchLabel: '开关 · 200ms',
  switchOn: '已开启',
  switchOff: '已关闭',
  overlayLabel: '浮层 · 150 / 120ms',
  openOverlay: '打开浮层',
  overlayTitle: '浮层',
  overlayDescription: '进场 150ms，退场 120ms。',
  toastLabel: '通知 · 360ms',
  toastTitle: '已保存',
  toastDescription: '多点几次看看堆叠效果',
  showToast: '弹出通知',
}

type FoundationsCopy = typeof FOUNDATIONS_COPY_ZH

const FOUNDATIONS_COPY: Record<Locale, FoundationsCopy> = {
  'zh-CN': FOUNDATIONS_COPY_ZH,
  en: {
    copied: (hex) => `Copied ${hex}`,
    palette: 'Palette',
    shadeUses: ['50 · Tint', '100 · Card', '300 · Border', '500 · Chart', '700 · Label', '900 · Heading'],
    tilePairings: 'Card tones',
    bentoPalettes: 'Multi-tone recipes · BENTO_PALETTES',
    bentoPalettesSubtitle: 'Pick one recipe per page: white dense tiles, pastel highlights, no adjacent same tones',
    bentoModeLabels: {
      restrained: 'Restrained',
      harmonious: 'Harmonious',
      expressive: 'Expressive',
    },
    bentoUseCases: {
      'monochrome-pro': 'Finance terminals, enterprise admin, cloud ops, settings',
      'mineral-cool': 'DevOps consoles, homelab dashboards, analytics, technical tools',
      'glaze-studio': 'AI studios, engineering workspaces, creative SaaS, showcases',
      botanical: 'Smart home consoles, solar & energy monitoring, health dashboards',
      'warm-editorial': 'Creator hubs, social profiles, lifestyle apps, editorial landings',
      'pastel-bento': 'Personal life OS, multi-topic daily dashboards, Bento portfolios',
    },
    bentoShareLabel: (whiteShare: number) => `${whiteShare}% white · ${Math.max(0, 90 - whiteShare)}% pastel · 10% deep`,
    bentoCopyHint: 'Copy',
    bentoCopied: (id: string) => `Copied BENTO_PALETTES['${id}']`,
    white: 'White 70%',
    accent: 'Accent 20%',
    dark: 'Dark 10%',
    neutrals: 'Neutrals',
    semantic: 'Status colors',
    dataviz: 'Chart colors',
    series: 'Default',
    seriesColor: (i) => `Series ${i}`,
    categorical: 'Categorical',
    categoricalColor: (i) => `Categorical ${i}`,
    sequential: 'Sequential',
    diverging: 'Diverging',
    darkCurrentMode: 'Active theme',
    darkLightPanel: 'Light · .light',
    darkDarkPanel: 'Dark · .dark',
    darkCardTitle: 'API latency',
    darkCardMeta: 'P95 · 42 ms',
    darkPrimaryAction: 'Save',
    darkAccentAction: 'Active',
    darkAccentTitle: 'Accent card',
    darkGlassNote: 'Translucent layer · glaze-glass-60',
    darkDeepTitle: 'Dark card · glaze-on-dark',
    darkDeepMeta: 'White text in both light and dark',
    typography: 'Typography',
    specimen: 'Mixed script 中英 · 1,284.90',
    specimenCode: 'const latency = 42 // avg response ms',
    radii: 'Radii',
    controlShapes: 'Control shapes',
    controlPill: 'Single-line controls · rounded-full',
    controlSearchPlaceholder: 'Search projects',
    controlSave: 'Save',
    controlTabs: ['Day', 'Week', 'Month'],
    elevation: 'Card borders & overlay shadows',
    cardNoShadow: 'Card · hairline border, no shadow',
    cardNoShadowCode: '<Tile> · rounded-tile',
    shadowSubtle: 'shadow-glaze-subtle',
    shadowSubtleUse: 'Small controls, raised pills',
    shadowKnob: 'shadow-glaze-knob',
    shadowKnobUse: 'Switch & slider thumbs',
    shadowOverlay: 'shadow-glaze-overlay',
    shadowOverlayUse: 'Menus, selects, popovers',
    shadowModal: 'shadow-glaze-modal',
    shadowModalUse: 'Dialogs, drawers',
    iconColors: 'Icon colors · 100 fill + 700 icon',
    spacing: 'Spacing',
    spacingSubtitle: 'Multiples of 4',
    spacingAnatomy: 'Common spacing pairs',
    spacingCardPad: 'Card padding p-6 (24)',
    spacingHeaderGap: 'Header to body gap-4 (16)',
    spacingRowGap: 'List rows gap-3 (12)',
    spacingActionGap: 'Buttons gap-2 (8)',
    spacingSampleTitle: 'Monthly bill',
    spacingSampleRow1: 'Compute',
    spacingSampleRow2: 'Storage',
    spacingCancel: 'Export',
    spacingConfirm: 'Pay',
    cardSizes: 'Card sizes',
    previewColumnsAria: 'Preview columns',
    desktop: 'Desktop',
    tablet: 'Tablet',
    mobile: 'Mobile',
    gridSpecs: [
      { k: 'Container', n: 'Max width, 24 side padding' },
      { k: 'Columns', n: '2 on tablet · 1 on mobile' },
      { k: 'Column', n: 'At 1200 container' },
      { k: 'Row', n: 'Min 160 on mobile' },
      { k: 'Gap', n: 'Rows and columns' },
      { k: 'Radius', n: 'All cards' },
    ],
    sizeLarge: 'Large · 2 × 2',
    sizeLargeUse: '592 × 416 · Large charts, calendars, maps',
    sizeTall: 'Tall · 1 × 2',
    sizeTallUse: '288 × 416 · Lists, rankings, timelines',
    sizeSmall: 'Small · 1 × 1',
    sizeSmallUse: '288 × 200 · Single metric, status',
    sizeWide: 'Wide · 2 × 1',
    sizeWideUse: '592 × 200 · Trends, multiple metrics',
    sizeFull: 'Full · 4 columns',
    sizeFullUse: '1200 × content height · Tables, topology',
    motion: 'Motion',
    press: 'Press · 150ms',
    pressHold: 'Press and hold',
    pressAgain: 'Try another',
    switchLabel: 'Switch · 200ms',
    switchOn: 'On',
    switchOff: 'Off',
    overlayLabel: 'Overlay · 150 / 120ms',
    openOverlay: 'Open overlay',
    overlayTitle: 'Overlay',
    overlayDescription: 'Enters in 150ms, exits in 120ms.',
    toastLabel: 'Toast · 360ms',
    toastTitle: 'Saved',
    toastDescription: 'Click a few times to see them stack',
    showToast: 'Show toast',
  },
}

/** English labels for token data defined (in Chinese) in registry/glaze/lib. */
const TOKENS_EN = {
  neutralUse: {
    n0: 'Cards, overlays',
    canvas: 'Page background',
    n25: 'Inner sections, form controls',
    n50: 'Pill tracks, secondary buttons',
    n100: 'Dividers, overlay borders',
    n150: 'List dividers',
    n300: 'Connectors, disabled state',
    n400: 'Control borders, decorative icons',
    n500: 'Placeholders',
    n600: 'Captions',
    n700: 'Labels',
    n800: 'Secondary body text',
    n900: 'Body text, numbers, primary buttons',
  } as Record<string, string>,
  semanticName: {
    normal: 'Normal',
    warning: 'Warning',
    error: 'Error',
    info: 'Info',
    disabled: 'Disabled',
  } as Record<Status, string>,
  statusLabel: {
    normal: 'Normal',
    warning: 'Warning',
    error: 'Error',
    info: 'In progress',
    disabled: 'Disabled',
  } as Record<Status, string>,
  radii: {
    24: 'Cards / Dialog / Drawer',
    16: 'Overlays (Menu / Select / Popover)',
    14: 'Inner blocks (Textarea / Fieldset / Accordion)',
    10: 'List rows, slider tracks',
    8: 'Menu items, icon backgrounds',
    999: 'Single-line controls (Button / Input / Select / Tabs)',
  } as Record<number, string>,
  spacing: {
    4: 'Icon to text',
    8: 'Between tags',
    12: 'List rows',
    16: 'Grid gap',
    20: 'Inner section padding',
    24: 'Card padding',
    32: 'Between sections',
    48: 'Page regions',
  } as Record<number, string>,
  fontRoles: {
    '--font-display': { role: 'Headings & numbers', weights: '600 (headings) · 700 (large numbers)' },
    '--font-sans': { role: 'Body & controls', weights: '400 (body) · 500 (labels & controls) · 600 (headings)' },
    '--font-mono': { role: 'Code & monospace', weights: '400 / 500 / 600 · italic comments' },
  } as Record<string, { role: string; weights: string }>,
  typeScale: {
    '数字 XL': { name: 'Number XL' },
    '数字 L': { name: 'Number L' },
    '数字 M': { name: 'Number M' },
    页面标题: { name: 'Page title', sample: 'Page title Overview' },
    卡片标题: { name: 'Card title', sample: 'Card title API status' },
    小标题: { name: 'Subtitle', sample: 'Subtitle SLA overview' },
    正文与控件: { name: 'Body & controls', sample: 'Handled 128 requests this week, 42 ms average response.' },
    标签: { name: 'Label', sample: 'Requests today · P95' },
    说明: { name: 'Caption', sample: 'Updated 12:30 · 3 nodes online' },
    角标: { name: 'Badge' },
  } as Record<string, { name: string; sample?: string; spec?: string }>,
  tileName: {
    white: 'White',
    accent: 'Accent',
    sky: 'Sky',
    mint: 'Mint',
    peach: 'Peach',
    lilac: 'Lilac',
    rose: 'Rose',
    lemon: 'Lemon',
    aqua: 'Aqua',
    periwinkle: 'Periwinkle',
    coral: 'Coral',
    'sky-dark': 'Sky · Dark',
    'lilac-dark': 'Lilac · Dark',
    'aqua-dark': 'Aqua · Dark',
    ink: 'Ink',
  } as Record<TileTone, string>,
  motion: {
    '150ms / 120ms': {
      name: 'Fast · Overlays & press',
      use: 'Menu, Popover, Tooltip, Select, Combobox, list highlight, button press',
    },
    '200ms / 150ms': {
      name: 'Medium · Controls & dialogs',
      use: 'Tabs, SegmentedControl, Switch, Accordion, Collapsible, Dialog, AlertDialog',
    },
    '300ms / 360ms': {
      name: 'Slow · Drawers & toasts',
      use: 'Drawer (in 300ms / out 220ms), Toast (360ms)',
    },
    PRESS_SCALE: {
      name: 'Press scale',
      use: 'Only Button, Toggle, Checkbox, Radio, ToolbarButton; Select, Tabs, Switch, Tile, and overlay triggers do not scale',
    },
  } as Record<string, { name: string; use: string }>,
}

function useFoundationsLocale() {
  const locale = useLocale()
  const isEn = locale === 'en'
  return { locale, isEn, copy: FOUNDATIONS_COPY[locale] }
}

const ICON_SAMPLES = [HouseIcon, StarIcon, BellIcon, ChartBarIcon, FolderIcon, HeartIcon, ClockIcon, ListIcon, SunIcon, CheckIcon]

/** The accent first, then the nine families. The docs site keeps the default accent (periwinkle). */
const PALETTE_ROWS = [HUE_PALETTES.accent, ...HUE_LIST]

function SectionHeader({
  title,
  subtitle,
}: {
  title: string
  subtitle?: string
}) {
  return (
    <div className="flex flex-wrap items-baseline gap-4 pb-3 border-b border-glaze-n150">
      <h2 className="m-0 font-glaze-display text-2xl font-semibold text-glaze-n900">
        {title}
      </h2>
      {subtitle && <span className="text-sm text-glaze-n600">{subtitle}</span>}
    </div>
  )
}

function useCopyHex() {
  const copyWithToast = useCopyWithToast()
  const { copy } = useFoundationsLocale()

  return React.useCallback(
    (value: string, name: string) => {
      const token = /^var\((--[\w-]+)\)$/.exec(value)?.[1]
      const hex = token
        ? getComputedStyle(document.documentElement).getPropertyValue(token).trim() || value
        : value
      void copyWithToast(hex, copy.copied(hex), name)
    },
    [copy, copyWithToast],
  )
}

function BentoPaletteCard({ palette }: { palette: BentoPalette }) {
  const { isEn, copy } = useFoundationsLocale()

  const miniTiles: { tone: TileTone; span: string; label?: string }[] = [
    { tone: palette.hero, span: 'col-span-2', label: palette.hero },
    { tone: palette.tones[0] ?? 'accent', span: 'col-span-1' },
    { tone: palette.mode === 'restrained' ? 'white' : (palette.tones[1] ?? 'white'), span: 'col-span-1' },
    { tone: 'white', span: 'col-span-2', label: 'white' },
    { tone: palette.mode === 'expressive' ? (palette.tones[2] ?? 'white') : 'white', span: 'col-span-1' },
    {
      tone:
        palette.mode === 'expressive'
          ? (palette.tones[3] ?? palette.tones[0] ?? 'accent')
          : palette.mode === 'harmonious'
            ? (palette.tones[2] ?? palette.tones[0] ?? 'accent')
            : 'white',
      span: 'col-span-1',
    },
  ]

  const pastelShare = Math.max(0, 90 - palette.whiteShare)
  const pastelSliceWidth = palette.tones.length ? pastelShare / palette.tones.length : 0

  return (
    <div
      className={cn(
        palette.accentClass,
        'flex flex-col gap-4 rounded-tile border border-glaze-hairline bg-glaze-n0 p-5',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex flex-col gap-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-base font-semibold text-glaze-n900">
              {isEn ? palette.en : palette.cn}
            </span>
            <HueTag size="sm" className="text-2xs">
              {copy.bentoModeLabels[palette.mode]}
            </HueTag>
          </div>
          <span className="font-glaze-mono text-xs text-glaze-n600">{palette.id}</span>
        </div>

        <SiteCopyButton
          value={`BENTO_PALETTES['${palette.id}']`}
          toastTitle={copy.bentoCopied(palette.id)}
          toastDescription={`${palette.accentClass} · ${palette.tones.join(' / ')} · ${palette.hero}`}
          className="bg-glaze-n25 text-glaze-n700 hover:bg-glaze-n50"
        >
          <CopyIcon size={14} weight="bold" />
          {copy.bentoCopyHint}
        </SiteCopyButton>
      </div>

      {/* Live 4-col mini Bento preview */}
      <div className="grid grid-cols-4 gap-1.5 rounded-inner bg-glaze-canvas p-2.5">
        {miniTiles.map((item, idx) => {
          const t = TILE_THEMES[item.tone]
          return (
            <div
              key={`${palette.id}-${idx}`}
              className={cn(
                item.span,
                'h-12 rounded-control p-2 flex flex-col justify-between border',
                t.dark && 'glaze-on-dark',
              )}
              style={{
                backgroundColor: t.bg,
                color: t.ink,
                borderColor:
                  item.tone === 'white'
                    ? 'var(--glaze-n50)'
                    : 'color-mix(in oklab, ' + t.bg + ' 94%, var(--glaze-n900))',
              }}
            >
              <span
                className="h-1.5 w-8 rounded-full opacity-70"
                style={{ backgroundColor: t.soft }}
              />
              <span
                className="h-1.5 w-12 rounded-full"
                style={{ backgroundColor: item.tone === 'white' ? 'var(--glaze-n150)' : t.accent }}
              />
            </div>
          )
        })}
      </div>

      {/* White / pastel / deep proportion bar */}
      <div className="flex flex-col gap-1.5">
        <div className="flex h-2.5 w-full gap-1">
          <span
            className="rounded-full bg-glaze-n0 border border-glaze-n100"
            style={{ width: `${palette.whiteShare}%` }}
          />
          {palette.tones.map((tone) => (
            <span
              key={tone}
              className="rounded-full"
              style={{
                width: `${pastelSliceWidth}%`,
                backgroundColor: TILE_THEMES[tone].bg,
              }}
            />
          ))}
          <span
            className="rounded-full"
            style={{ width: '10%', backgroundColor: TILE_THEMES[palette.hero].bg }}
          />
        </div>
        <span className="text-xs text-glaze-n600">{copy.bentoShareLabel(palette.whiteShare)}</span>
      </div>

      {/* Tone chips & domain fit */}
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {[...palette.tones, palette.hero].map((tone) => {
            const t = TILE_THEMES[tone]
            return (
              <span
                key={tone}
                className={cn(
                  'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-glaze-mono text-2xs font-medium',
                  t.dark && 'glaze-on-dark',
                )}
                style={{ backgroundColor: t.bg, color: t.ink }}
              >
                {tone}
              </span>
            )
          })}
          <span className="font-glaze-mono text-2xs text-glaze-n600">· {palette.accentClass}</span>
        </div>
        <p className="m-0 text-xs text-glaze-n600">{copy.bentoUseCases[palette.id]}</p>
      </div>
    </div>
  )
}

export function FoundationsColorsSection() {
  const { isEn, copy } = useFoundationsLocale()
  const { resolvedTheme } = useTheme()
  const isDarkTheme = resolvedTheme === 'dark'
  const copyHex = useCopyHex()

  return (
    <div className="flex flex-col gap-12">
      {/* Color Palette 9 × 6 */}
      <section className="flex flex-col gap-6">
        <SectionHeader title={copy.palette} />
        <div className="overflow-x-auto">
          <div className="min-w-180 flex flex-col gap-3.5">
            <div className="grid grid-cols-[136px_repeat(6,minmax(0,1fr))] gap-x-2.5 text-xs text-glaze-n600">
              <span />
              {copy.shadeUses.map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>
            {PALETTE_ROWS.map((h) => (
              <div
                key={h.id}
                className="grid grid-cols-[136px_repeat(6,minmax(0,1fr))] gap-2.5 items-start"
              >
                <span className="flex flex-col gap-0.5 pt-2">
                  <span className="text-base font-semibold">{isEn ? h.en : h.cn}</span>
                  {!isEn && <span className="text-xs text-glaze-n600">{h.en}</span>}
                </span>
                {SHADE_KEYS.map((step) => {
                  const fill = h[step]
                  const hex = HUE_HEX[resolvedTheme][h.id === 'accent' ? 'periwinkle' : h.id][step]
                  return (
                    <button
                      key={step}
                      type="button"
                      onClick={() => copyHex(hex, `${isEn ? h.en : h.cn} ${step}`)}
                      className="group flex flex-col gap-1.5 border-0 bg-transparent p-0 text-left cursor-pointer glaze-focus rounded-control"
                    >
                      <span
                        className="h-13 w-full rounded-control transition-transform duration-150 group-hover:scale-[1.03] group-active:scale-[0.98]"
                        style={{
                          backgroundColor: fill,
                          boxShadow:
                            step === 50
                              ? 'inset 0 0 0 1px color-mix(in srgb, var(--glaze-n900) 7%, transparent)'
                              : 'none',
                        }}
                      />
                      <span className="flex items-center gap-1 font-glaze-mono text-2xs text-glaze-n700 group-hover:text-glaze-n900">
                        {hex}
                        <CopyIcon size={11} className="opacity-0 transition-opacity group-hover:opacity-100" />
                      </span>
                    </button>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tile Pairings */}
      <section className="flex flex-col gap-5">
        <SectionHeader title={copy.tilePairings} />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(196px,100%),1fr))] gap-4">
          {TILE_PREVIEW_ORDER.map((toneKey) => {
            const t = TILE_THEMES[toneKey]
            return (
              <div
                key={toneKey}
                data-tone={toneKey}
                className={cn('h-42 rounded-tile p-5.5 flex flex-col justify-between', t.dark && 'glaze-on-dark')}
                style={{ backgroundColor: t.bg, color: t.ink }}
              >
                <span
                  className="flex justify-between text-sm font-medium"
                  style={{ color: t.soft }}
                >
                  <span>{isEn ? TOKENS_EN.tileName[toneKey] : t.cn}</span>
                  {(!isEn || t.code !== TOKENS_EN.tileName[toneKey]) && <span>{t.code}</span>}
                </span>
                <span className="flex flex-col gap-2.5">
                  <span className="font-glaze-display text-4xl leading-10.5 font-bold tracking-tight">
                    128
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 rounded-full overflow-hidden"
                    style={{ backgroundColor: t.track }}
                  >
                    <span
                      className="block w-[64%] h-full rounded-full"
                      style={{ backgroundColor: t.accent }}
                    />
                  </span>
                </span>
              </div>
            )
          })}
        </div>
      </section>

      {/* Curated Multi-Tone Bento Palettes */}
      <section className="flex flex-col gap-5">
        <SectionHeader title={copy.bentoPalettes} subtitle={copy.bentoPalettesSubtitle} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BENTO_PALETTE_LIST.map((p) => (
            <BentoPaletteCard key={p.id} palette={p} />
          ))}
        </div>
      </section>

      {/* Neutrals & Semantic */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="flex flex-col gap-5">
          <SectionHeader title={copy.neutrals} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {NEUTRALS.map((n) => (
              <button
                key={n.name}
                type="button"
                onClick={() => copyHex(isDarkTheme ? n.darkHex : n.hex, n.name)}
                className="flex items-center gap-3 border-0 bg-transparent p-1.5 -m-1.5 glaze-focus rounded-control text-left hover:bg-glaze-n25 cursor-pointer transition-colors"
              >
                <span
                  className="w-10 h-10 shrink-0 rounded-control"
                  style={{
                    backgroundColor: n.color,
                    boxShadow: 'inset 0 0 0 1px color-mix(in srgb, var(--glaze-n900) 10%, transparent)',
                  }}
                />
                <span className="flex flex-col">
                  <span className="text-sm font-medium">
                    {n.name}{' '}
                    <span className="font-glaze-mono font-normal text-glaze-n600">
                      {isDarkTheme ? n.darkHex : n.hex}
                    </span>
                  </span>
                  <span className="text-xs text-glaze-n600">{isEn ? TOKENS_EN.neutralUse[n.key] ?? n.use : n.use}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <SectionHeader title={copy.semantic} />
          <div className="flex flex-col gap-3">
            {(Object.keys(SEMANTIC_TOKENS) as Status[]).map((key) => {
              const m = SEMANTIC_TOKENS[key]
              return (
                <div
                  key={key}
                  className="grid grid-cols-[84px_1fr_auto] items-center gap-4 px-4 py-3 rounded-control"
                  style={{ backgroundColor: m.bg50 }}
                >
                  <span
                    className="text-sm font-semibold"
                    style={{ color: m.ink }}
                  >
                    {isEn ? TOKENS_EN.semanticName[key] : m.name}
                  </span>
                  <span className="flex items-center gap-2.5 text-xs text-glaze-n700">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: m.dot }}
                    />
                    <span className="font-glaze-mono">{m.dot.replace(/^var\((.*)\)$/, '$1')}</span>
                    {!isEn && <span>{m.base}</span>}
                  </span>
                  <StatusPill status={key}>{isEn ? TOKENS_EN.statusLabel[key] : undefined}</StatusPill>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Data Visualization Palettes */}
      <section className="flex flex-col gap-5">
        <SectionHeader title={copy.dataviz} />
        <div className="flex flex-wrap gap-10 items-end">
          <div className="flex flex-col gap-2.5">
            <span className="text-sm font-semibold">{copy.series}</span>
            <div className="flex flex-wrap gap-1.5">
              {DATAVIZ_PALETTES.series.map((hex, i) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => copyHex(hex, copy.seriesColor(i + 1))}
                  className="glaze-focus flex cursor-pointer flex-col items-center gap-1.5 rounded-control border-0 bg-transparent p-0"
                >
                  <span
                    className="w-12.5 h-12.5 rounded-control hover:scale-105 transition-transform"
                    style={{ backgroundColor: hex }}
                  />
                  <span className="text-2xs text-glaze-n600">{i + 1}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2.5">
            <span className="text-sm font-semibold">{copy.categorical}</span>
            <div className="flex flex-wrap gap-1.5">
              {DATAVIZ_PALETTES.categorical.map((hex, i) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => copyHex(hex, copy.categoricalColor(i + 1))}
                  className="glaze-focus flex cursor-pointer flex-col items-center gap-1.5 rounded-control border-0 bg-transparent p-0"
                >
                  <span
                    className="w-12.5 h-12.5 rounded-control hover:scale-105 transition-transform"
                    style={{ backgroundColor: hex }}
                  />
                  <span className="text-2xs text-glaze-n600">{i + 1}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2.5">
            <span className="text-sm font-semibold">{copy.sequential}</span>
            <div className="flex">
              {DATAVIZ_PALETTES.sequential.map((hex, i, arr) => (
                <span
                  key={hex}
                  className={cn(
                    'w-12.5 h-12.5',
                    i === 0 && 'rounded-l-control',
                    i === arr.length - 1 && 'rounded-r-control',
                  )}
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2.5">
            <span className="text-sm font-semibold">{copy.diverging}</span>
            <div className="flex">
              {DATAVIZ_PALETTES.diverging.map((hex, i, arr) => (
                <span
                  key={hex}
                  className={cn(
                    'w-10.5 h-12.5',
                    i === 0 && 'rounded-l-control',
                    i === arr.length - 1 && 'rounded-r-control',
                  )}
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function DarkModePreviewCard({
  mode,
  label,
}: {
  mode: 'light' | 'dark'
  label: string
}) {
  const { copy } = useFoundationsLocale()

  return (
    <div
      className={cn(
        mode,
        'flex flex-col gap-3 rounded-tile border border-glaze-n100 bg-glaze-canvas p-5 text-glaze-n900',
      )}
    >
      <span className="font-glaze-mono text-xs font-medium text-glaze-n600">{label}</span>

      {/* White card surface */}
      <div className="flex flex-col gap-3 rounded-tile border border-glaze-hairline bg-glaze-n0 p-4">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-sm font-semibold text-glaze-n900">{copy.darkCardTitle}</span>
          <span className="text-xs text-glaze-n600">{copy.darkCardMeta}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex h-8 items-center rounded-full bg-glaze-inverse px-3.5 text-xs font-medium text-glaze-on-inverse">
            {copy.darkPrimaryAction}
          </span>
          <span className="inline-flex h-8 items-center rounded-full bg-glaze-accent-700 px-3.5 text-xs font-medium text-glaze-on-inverse">
            {copy.darkAccentAction}
          </span>
          <span className="inline-flex h-8 items-center rounded-full bg-glaze-n50 px-3 text-xs font-medium text-glaze-n700">
            bg-glaze-n50
          </span>
        </div>
      </div>

      {/* Accent card + glass layer */}
      <div className="flex flex-col gap-2.5 rounded-tile bg-glaze-accent-100 p-4 text-glaze-accent-900">
        <span className="text-sm font-semibold">{copy.darkAccentTitle}</span>
        <div className="rounded-inner px-3 py-2 text-xs text-glaze-accent-700 glaze-glass-60">
          {copy.darkGlassNote}
        </div>
      </div>

      {/* Always-dark surface */}
      <div className="glaze-on-dark flex items-center justify-between gap-2 rounded-tile bg-glaze-ink px-4 py-3 text-glaze-n0">
        <span className="text-xs font-medium">{copy.darkDeepTitle}</span>
        <span className="text-xs text-glaze-n0/70">{copy.darkDeepMeta}</span>
      </div>
    </div>
  )
}

export function FoundationsDarkModeSection() {
  const { copy } = useFoundationsLocale()

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-tile bg-glaze-n0 px-5 py-4 border border-glaze-hairline">
        <span className="text-sm font-medium text-glaze-n700">{copy.darkCurrentMode}</span>
        <SiteThemeToggle variant="segmented" showLabels />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <DarkModePreviewCard mode="light" label={copy.darkLightPanel} />
        <DarkModePreviewCard mode="dark" label={copy.darkDarkPanel} />
      </div>
    </div>
  )
}

export const FoundationsTypographySection = React.memo(function FoundationsTypographySection() {
  const { isEn, copy } = useFoundationsLocale()
  return (
    <section className="flex flex-col gap-5">
      <Tile tone="white" className="gap-4">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <span className="font-glaze-display text-3xl leading-snug font-semibold tracking-tight text-glaze-n900">
            {copy.specimen}
          </span>
          <span className="font-glaze-mono text-sm font-medium text-glaze-n600">
            {copy.specimenCode}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 border-t border-glaze-n50 pt-4 sm:grid-cols-3">
          {FONT_STACK_ROLES.map((item) => (
            <div key={item.token} className="flex flex-col gap-1 rounded-item bg-glaze-n25 px-3.5 py-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-glaze-n900">{isEn ? TOKENS_EN.fontRoles[item.token]?.role ?? item.role : item.role}</span>
                <span className="font-glaze-mono text-2xs text-glaze-n600">{item.token}</span>
              </div>
              <span className="text-xs leading-relaxed text-glaze-n700">{item.family}</span>
              <span className="text-2xs text-glaze-n600">{isEn ? TOKENS_EN.fontRoles[item.token]?.weights ?? item.weights : item.weights}</span>
            </div>
          ))}
        </div>
      </Tile>

      <div className="flex flex-col">
        {TYPOGRAPHY_SCALE.map((t) => {
          const isDisplay = t.family === 'var(--font-display)'
          const en = isEn ? TOKENS_EN.typeScale[t.name] : undefined
          return (
            <div
              key={t.name}
              className="grid grid-cols-1 md:grid-cols-[120px_1fr_240px] gap-3 md:gap-6 items-center py-3.5 border-b border-glaze-n50"
            >
              <span className="text-sm font-medium text-glaze-n700">
                {en?.name ?? t.name}
              </span>
              <span
                className={isDisplay ? 'font-glaze-display' : undefined}
                style={{
                  fontFamily: t.family,
                  fontSize: t.size,
                  lineHeight: t.lh,
                  fontWeight: t.weight,
                  letterSpacing: t.ls,
                  color: t.color,
                }}
              >
                {en?.sample ?? t.sample}
              </span>
              <span className="text-xs text-glaze-n600">{en?.spec ?? t.spec}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
})

export function FoundationsRadiiSection() {
  const { isEn, copy } = useFoundationsLocale()
  const [period, setPeriod] = React.useState<'0' | '1' | '2'>('1')

  const shadows = [
    { token: copy.shadowSubtle, use: copy.shadowSubtleUse, cls: 'shadow-glaze-subtle rounded-full' },
    { token: copy.shadowKnob, use: copy.shadowKnobUse, cls: 'shadow-glaze-knob rounded-full' },
    { token: copy.shadowOverlay, use: copy.shadowOverlayUse, cls: 'shadow-glaze-overlay rounded-overlay border border-glaze-n100' },
    { token: copy.shadowModal, use: copy.shadowModalUse, cls: 'shadow-glaze-modal rounded-tile border border-glaze-n100' },
  ]

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-5">
        <SectionHeader title={copy.radii} />
        <div className="flex flex-wrap gap-5 items-end">
          {RADII_TOKENS.map((r) => (
            <div key={r.label} className="flex flex-col gap-2">
              <span
                style={{
                  width: r.size,
                  height: 'height' in r ? r.height : r.size,
                  borderRadius: r.px,
                  backgroundColor: r.bg,
                }}
              />
              <span className="text-xs text-glaze-n700">
                <span className="font-medium text-glaze-n900">
                  {'displayLabel' in r ? (isEn ? 'Pill' : r.displayLabel) : r.px}
                </span>{' '}
                {isEn ? TOKENS_EN.radii[r.px] ?? r.label : r.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <SectionHeader title={copy.controlShapes} subtitle={copy.controlPill} />
        <div className="flex flex-wrap items-center gap-3 rounded-tile border border-glaze-hairline bg-glaze-n0 p-5">
          <Input placeholder={copy.controlSearchPlaceholder} className="w-52" />
          <SegmentedControl
            value={period}
            onValueChange={setPeriod}
            options={copy.controlTabs.map((label, idx) => ({ value: String(idx) as '0' | '1' | '2', label }))}
          />
          <Button variant="primary">{copy.controlSave}</Button>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <SectionHeader title={copy.elevation} />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col justify-between gap-3 rounded-tile border border-glaze-hairline bg-glaze-n0 p-5">
            <span className="text-sm font-medium text-glaze-n900">{copy.cardNoShadow}</span>
            <span className="font-glaze-mono text-xs text-glaze-n600">{copy.cardNoShadowCode}</span>
          </div>
          {shadows.map((item) => (
            <div
              key={item.token}
              className={cn('flex flex-col justify-between gap-3 bg-glaze-n0 p-5', item.cls)}
            >
              <span className="font-glaze-mono text-xs font-medium text-glaze-n900">{item.token}</span>
              <span className="text-xs text-glaze-n600">{item.use}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <SectionHeader title={copy.iconColors} />
        <div className="flex flex-wrap gap-2.5">
          {PALETTE_ROWS.map((h, i) => {
            const Icon = ICON_SAMPLES[i]
            return (
              <span
                key={h.id}
                className="w-9 h-9 rounded-icon flex items-center justify-center"
                style={{ backgroundColor: h[100], color: h[700] }}
              >
                <Icon size={18} />
              </span>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export function FoundationsSpacingSection() {
  const { isEn, copy } = useFoundationsLocale()

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-5">
        <SectionHeader title={copy.spacing} subtitle={copy.spacingSubtitle} />
        <div className="flex flex-col gap-2.5">
          {SPACING_TOKENS.map((p) => (
            <div
              key={p.v}
              className="flex items-center gap-3.5 text-sm"
            >
              <span className="w-7 font-medium text-right text-glaze-n900">{p.v}</span>
              <span
                className="h-3 rounded-full bg-glaze-accent-500"
                style={{ width: `${p.v * 4.5}px` }}
              />
              <span className="text-glaze-n600">{isEn ? TOKENS_EN.spacing[p.v] ?? p.use : p.use}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <SectionHeader title={copy.spacingAnatomy} />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Tile tone="white" className="gap-4 justify-start">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-glaze-display text-xl font-semibold text-glaze-n900">
                {copy.spacingSampleTitle}
              </span>
              <span className="text-xs text-glaze-n600">{isEn ? '$4,820' : '¥ 4,820'}</span>
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between rounded-control bg-glaze-n25 px-3.5 py-2.5 text-sm">
                <span className="text-glaze-n700">{copy.spacingSampleRow1}</span>
                <span className="font-medium text-glaze-n900">{isEn ? '$3,640' : '¥ 3,640'}</span>
              </div>
              <div className="flex items-center justify-between rounded-control bg-glaze-n25 px-3.5 py-2.5 text-sm">
                <span className="text-glaze-n700">{copy.spacingSampleRow2}</span>
                <span className="font-medium text-glaze-n900">{isEn ? '$1,180' : '¥ 1,180'}</span>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2">
              <Button variant="secondary" size="sm">{copy.spacingCancel}</Button>
              <Button variant="primary" size="sm">{copy.spacingConfirm}</Button>
            </div>
          </Tile>

          <div className="flex flex-col justify-center gap-3 rounded-tile border border-glaze-hairline bg-glaze-n0 p-6 text-sm text-glaze-n700">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-glaze-accent-500" />
              <span>{copy.spacingCardPad}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-glaze-accent-300" />
              <span>{copy.spacingHeaderGap}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-glaze-n400" />
              <span>{copy.spacingRowGap}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-glaze-n300" />
              <span>{copy.spacingActionGap}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export function FoundationsGridSection() {
  const { copy } = useFoundationsLocale()
  const [gridCols, setGridCols] = React.useState<'4' | '2' | '1'>('4')

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-glaze-n150">
        <h2 className="m-0 font-glaze-display text-2xl font-semibold text-glaze-n900">
          {copy.cardSizes}
        </h2>
        <SegmentedControl
          value={gridCols}
          onValueChange={setGridCols}
          aria-label={copy.previewColumnsAria}
          className="bg-glaze-n100"
          options={[
            { value: '4', label: copy.desktop },
            { value: '2', label: copy.tablet },
            { value: '1', label: copy.mobile },
          ]}
        />
      </div>

      {/* Spec Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-y border-glaze-n150">
        {copy.gridSpecs.map((s, i) => (
          <div key={s.k} className="py-5 pr-5 flex flex-col gap-1">
            <span className="text-sm text-glaze-n600">{s.k}</span>
            <span className="font-glaze-display text-3xl leading-8.5 font-bold">
              {GRID_SPEC_VALUES[i]}
            </span>
            <span className="text-xs text-glaze-n600">{s.n}</span>
          </div>
        ))}
      </div>

      {/* Live Responsive Preview */}
      <motion.div
        layout
        transition={{ duration: DURATION.base, ease: EASE_STANDARD }}
        className="mx-auto w-full"
        style={{
          maxWidth:
            gridCols === '1' ? '390px' : gridCols === '2' ? '680px' : '100%',
        }}
      >
        <Grid className={gridCols === '2' ? 'glaze-grid-cols-2' : gridCols === '1' ? 'glaze-grid-cols-1' : undefined}>
          <Tile size="l" tone="accent">
            <span className="font-glaze-display text-6xl leading-14 font-bold">
              L
            </span>
            <span className="flex flex-col gap-1">
              <span className="text-lg font-semibold">{copy.sizeLarge}</span>
              <span className="text-sm text-glaze-accent-700">
                {copy.sizeLargeUse}
              </span>
            </span>
          </Tile>
          <Tile size="t" tone="white">
            <span className="font-glaze-display text-5xl leading-12 font-bold">
              T
            </span>
            <span className="flex flex-col gap-1">
              <span className="text-base font-semibold">{copy.sizeTall}</span>
              <span className="text-sm text-glaze-n600">
                {copy.sizeTallUse}
              </span>
            </span>
          </Tile>
          <Tile size="s" tone="ink">
            <span className="font-glaze-display text-4xl font-bold">
              S
            </span>
            <span className="flex flex-col gap-1">
              <span className="text-base font-semibold">{copy.sizeSmall}</span>
              <span className="text-sm" style={{ color: TILE_THEMES.ink.soft }}>
                {copy.sizeSmallUse}
              </span>
            </span>
          </Tile>
          <Tile size="s" tone="white">
            <span className="font-glaze-display text-4xl font-bold">
              S
            </span>
            <span className="flex flex-col gap-1">
              <span className="text-base font-semibold">{copy.sizeSmall}</span>
              <span className="text-sm text-glaze-n600">288 × 200</span>
            </span>
          </Tile>
          <Tile size="w" tone="white">
            <span className="font-glaze-display text-5xl leading-12 font-bold">
              W
            </span>
            <span className="flex flex-col gap-1">
              <span className="text-base font-semibold">{copy.sizeWide}</span>
              <span className="text-sm text-glaze-n600">
                {copy.sizeWideUse}
              </span>
            </span>
          </Tile>
          <Tile size="w" tone="white">
            <span className="font-glaze-display text-5xl leading-12 font-bold">
              W
            </span>
            <span className="flex flex-col gap-1">
              <span className="text-base font-semibold">{copy.sizeWide}</span>
              <span className="text-sm text-glaze-n600">592 × 200</span>
            </span>
          </Tile>
          <Tile
            size="f"
            tone="white"
            className="flex-row flex-wrap items-center justify-between gap-4 min-h-30"
          >
            <span className="flex items-baseline gap-5">
              <span className="font-glaze-display text-5xl leading-12 font-bold">
                F
              </span>
              <span className="flex flex-col gap-1">
                <span className="text-base font-semibold">{copy.sizeFull}</span>
                <span className="text-sm text-glaze-n600">
                  {copy.sizeFullUse}
                </span>
              </span>
            </span>
          </Tile>
        </Grid>
      </motion.div>
    </section>
  )
}

export function FoundationsMotionSection() {
  const toast = useToast()
  const { isEn, copy } = useFoundationsLocale()
  const [motionSwitch, setMotionSwitch] = React.useState(true)

  return (
    <section className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {MOTION_TOKENS.map((m) => (
          <div
            key={m.token}
            className="flex flex-col gap-2 rounded-tile border border-glaze-hairline bg-glaze-n0 p-6"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-glaze-display text-base font-semibold text-glaze-n900">
                {isEn ? TOKENS_EN.motion[m.token]?.name ?? m.name : m.name}
              </span>
              <span className="font-glaze-mono text-xs font-medium text-glaze-accent-700">
                {m.token}
              </span>
            </div>
            <span className="font-glaze-mono text-xs text-glaze-n600">
              {m.spec}
            </span>
            <p className="m-0 text-sm leading-relaxed text-glaze-n700">
              {isEn ? TOKENS_EN.motion[m.token]?.use ?? m.use : m.use}
            </p>
          </div>
        ))}
      </div>

      {/* Interactive Motion Playground */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col justify-between gap-3 rounded-tile border border-glaze-hairline bg-glaze-n0 p-5">
          <span className="text-xs font-medium text-glaze-n600">{copy.press}</span>
          <div className="flex flex-wrap gap-2">
            <Button variant="primary">{copy.pressHold}</Button>
            <Button variant="soft">{copy.pressAgain}</Button>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-tile border border-glaze-hairline bg-glaze-n0 p-5">
          <span className="text-xs font-medium text-glaze-n600">{copy.switchLabel}</span>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">{motionSwitch ? copy.switchOn : copy.switchOff}</span>
            <Switch
              hue="accent"
              checked={motionSwitch}
              onCheckedChange={setMotionSwitch}
              aria-label={copy.switchLabel}
            />
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-tile border border-glaze-hairline bg-glaze-n0 p-5">
          <span className="text-xs font-medium text-glaze-n600">{copy.overlayLabel}</span>
          <Popover>
            <PopoverTrigger render={<Button variant="secondary">{copy.openOverlay}</Button>} />
            <PopoverContent>
              <PopoverHeader>
                <PopoverTitle>{copy.overlayTitle}</PopoverTitle>
                <PopoverDescription>{copy.overlayDescription}</PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-tile border border-glaze-hairline bg-glaze-n0 p-5">
          <span className="text-xs font-medium text-glaze-n600">{copy.toastLabel}</span>
          <Button
            variant="soft"
            onClick={() => toast({ title: copy.toastTitle, description: copy.toastDescription, status: 'info' })}
          >
            {copy.showToast}
          </Button>
        </div>
      </div>
    </section>
  )
}

export function FoundationsSectionView({ section }: { section: FoundationsSection }) {
  switch (section) {
    case 'colors':
      return <FoundationsColorsSection />
    case 'dark-mode':
      return <FoundationsDarkModeSection />
    case 'typography':
      return <FoundationsTypographySection />
    case 'radii':
      return <FoundationsRadiiSection />
    case 'spacing':
      return <FoundationsSpacingSection />
    case 'grid':
      return <FoundationsGridSection />
    case 'motion':
      return <FoundationsMotionSection />
  }
}
