import * as React from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BellRinging,
  Check,
  Copy,
  MagnifyingGlass,
  Sparkle,
  TerminalWindow,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { BlocksIcon } from '@/components/icons/blocks'
import { BotIcon } from '@/components/icons/bot'
import { CalendarIcon } from '@/components/icons/calendar'
import { ChartDonutIcon } from '@/components/icons/chart-donut'
import { ChartPieIcon } from '@/components/icons/chart-pie'
import { NetworkIcon } from '@/components/icons/network'
import { RocketIcon } from '@/components/icons/rocket'
import { SlidersIcon } from '@/components/icons/sliders'
import { SparklesIcon } from '@/components/icons/sparkles'
import { AiAgentStatusCard } from '@/components/cards/ai-agent-status-card'
import { AreaTrendCard } from '@/components/cards/area-trend-card'
import { DonutChartCard } from '@/components/cards/donut-chart-card'
import { GaugeCard } from '@/components/cards/gauge-card'
import { HeatmapCard } from '@/components/cards/heatmap-card'
import { NodeHealthChainCard } from '@/components/cards/node-health-chain-card'
import { SliderControlCard } from '@/components/cards/slider-control-card'
import { SocialFollowerCard } from '@/components/cards/social-follower-card'
import { SocialGithubContribCard } from '@/components/cards/social-github-contrib-card'
import { SocialStatusCard } from '@/components/cards/social-status-card'
import { SparkMetricCard } from '@/components/cards/spark-metric-card'
import {
  AiContextMeter,
  AiContextMeterBreakdown,
  AiContextMeterContent,
  AiContextMeterDetails,
  AiContextMeterHeader,
  AiContextMeterTrigger,
  AiModelSelector,
  AiModelSelectorContent,
  AiModelSelectorItem,
  AiModelSelectorLabel,
  AiModelSelectorTrigger,
} from '@/components/ui/ai-context-meter'
import { AreaChart } from '@/components/ui/area-chart'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Grid } from '@/components/ui/grid'
import { HueTag } from '@/components/ui/hue-tag'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'
import { SparkChart } from '@/components/ui/spark-chart'
import { StatusDot } from '@/components/ui/status-dot'
import { StatusPill } from '@/components/ui/status-pill'
import { Switch } from '@/components/ui/switch'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import {
  AiToolCall,
  AiToolCallContent,
  AiToolCallHeader,
  AiToolCallInput,
  AiToolCallOutput,
} from '@/components/ui/ai-tool-call'
import { CliCommand } from '@/docs/components/CliCommand'
import { GlazeLogo } from '@/docs/components/GlazeLogo'
import { MiniThumb } from '@/docs/components/MiniThumb'
import {
  SITE_CONFIG,
  type BlockSummary,
  type CatalogCounts,
  type PageDocMeta,
} from '@/docs/data/site'
import { localizePath, pickLocale, type Locale } from '@/docs/i18n'
import { getUi } from '@/docs/i18n/ui'
import { useLocale } from '@/docs/router'
import { PRESS_CLASS } from '@/lib/motion'
import {
  DATAVIZ_PALETTES,
  HUE_HEX,
  HUE_LIST,
  HUE_PALETTES,
  TILE_THEMES,
  type DarkTone,
  type Hue,
  type Status,
  type TileTone,
} from '@/lib/tokens'
import { useTheme } from '@/lib/theme'

type PeriodKey = 'day' | 'week' | 'month'
type CapabilityTab = 'controls' | 'charts' | 'ai' | 'ops' | 'social'
type GalleryTab = 'pages' | 'blocks'

const PERIOD_DATA: Record<
  PeriodKey,
  {
    metric: string
    delta: string
    bars: number[]
    /** Weekday index into `copy.weekdays`, or a literal label. */
    trend: { label: string | number; value: number }[]
  }
> = {
  day: {
    metric: '1,284',
    delta: '+18.4%',
    bars: [28, 42, 36, 58, 64, 52, 78, 94],
    trend: [
      { label: '00:00', value: 24 },
      { label: '04:00', value: 19 },
      { label: '08:00', value: 46 },
      { label: '12:00', value: 68 },
      { label: '16:00', value: 84 },
      { label: '20:00', value: 94 },
      { label: '23:00', value: 76 },
    ],
  },
  week: {
    metric: '8,940',
    delta: '+24.1%',
    bars: [44, 56, 48, 72, 81, 76, 89, 96],
    trend: [
      { label: 0, value: 44 },
      { label: 1, value: 58 },
      { label: 2, value: 52 },
      { label: 3, value: 74 },
      { label: 4, value: 86 },
      { label: 5, value: 79 },
      { label: 6, value: 96 },
    ],
  },
  month: {
    metric: '36.4K',
    delta: '+41.2%',
    bars: [34, 48, 52, 61, 69, 78, 86, 98],
    trend: [
      { label: 'W1', value: 38 },
      { label: 'W2', value: 54 },
      { label: 'W3', value: 68 },
      { label: 'W4', value: 82 },
      { label: 'W5', value: 98 },
    ],
  },
}

const COMPLEMENT_HUE: Record<Hue, Hue> = {
  sky: 'mint',
  mint: 'sky',
  peach: 'periwinkle',
  lilac: 'aqua',
  rose: 'periwinkle',
  lemon: 'aqua',
  aqua: 'peach',
  periwinkle: 'mint',
  coral: 'sky',
}

const DARK_TONE_FOR_HUE: Record<Hue, DarkTone> = {
  sky: 'sky-dark',
  mint: 'aqua-dark',
  peach: 'ink',
  lilac: 'lilac-dark',
  rose: 'lilac-dark',
  lemon: 'ink',
  aqua: 'aqua-dark',
  periwinkle: 'sky-dark',
  coral: 'ink',
}

const HERO_ICONS: { icon: typeof SparklesIcon; hue: Hue; label: keyof HomeCopy['heroIcons'] }[] = [
  { icon: SparklesIcon, hue: 'periwinkle' as Hue, label: 'ai' },
  { icon: ChartDonutIcon, hue: 'sky' as Hue, label: 'charts' },
  { icon: BotIcon, hue: 'mint' as Hue, label: 'agents' },
  { icon: NetworkIcon, hue: 'aqua' as Hue, label: 'topology' },
  { icon: CalendarIcon, hue: 'peach' as Hue, label: 'calendar' },
  { icon: RocketIcon, hue: 'coral' as Hue, label: 'pages' },
]

const AI_MODELS: { id: string; key: keyof HomeCopy['modelTags']; name: string; provider: string; contextWindow: string; hue: Hue }[] = [
  {
    id: 'glaze-pro',
    key: 'pro',
    name: 'Glaze Pro 2.5',
    provider: 'Deep Reasoning',
    contextWindow: '200K',
    hue: 'periwinkle' as Hue,
  },
  {
    id: 'glaze-flash',
    key: 'flash',
    name: 'Glaze Flash',
    provider: 'Low Latency',
    contextWindow: '128K',
    hue: 'mint' as Hue,
  },
  {
    id: 'glaze-coder',
    key: 'coder',
    name: 'Glaze Coder',
    provider: 'Code',
    contextWindow: '256K',
    hue: 'sky' as Hue,
  },
]

/* ============================================================================
   Copy (zh / en)
   ============================================================================ */

const HOME_COPY_ZH = {
  periodSummary: { day: '今日活跃 · 峰值 94', week: '近 7 天 · 持续增长', month: '本月累计 · 新高' },
  weekdays: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
  heroIcons: { ai: 'AI', charts: '图表', agents: '智能体', topology: '拓扑', calendar: '日程', pages: '页面' },
  modelTags: { pro: '推荐', flash: '极速', coder: '代码' },
  modelDescriptions: { pro: '速度与质量均衡', flash: '响应最快', coder: '擅长写代码' },
  hero: {
    title: '柔和、干净、即拿即用',
    subtitle: '组件、卡片、区块和整页模板，一行命令装进你的 React 项目。',
    getStarted: '开始使用',
    browseComponents: '浏览组件',
  },
  stage: {
    periodAria: '切换时间维度',
    day: '日',
    week: '周',
    month: '月',
    running: '运行正常',
    volume: '音量',
    pastelSurface: '柔彩底色',
    saved: '已保存',
    savedDescription: (hue: string, volume: number) => `${hue} · 音量 ${volume}%`,
    tryIt: '试一下',
    liveRequests: '实时请求',
    requests: '请求量',
    aiAssistant: 'AI 助手',
    aiComponents: '12 AI 组件',
    view: '查看',
    icons: '1430 图标',
    all: '全部',
    charts: '图表',
    activity: '活跃指数',
    principles: '设计原则',
    principleBorderless: '卡片无描边无阴影',
    principlePill: '胶囊形控件',
    principleKeyboard: '支持键盘操作',
  },
  layers: {
    heading: '从组件到整页',
    components: '组件',
    componentsTags: '表单 · 浮层 · 图表 · AI · 拓扑',
    cards: '卡片',
    cardsTags: '指标 · 图表 · 列表 · 社交 · 金融',
    blocks: '区块',
    blocksTags: '登录 · 数据表 · 看板 · 定价',
    pages: '页面',
    pagesTags: '后台 · 看板 · 邮件 · 交易',
    icons: '图标',
    iconsTag: '釉面双色',
    aiAgent: '让 AI 使用 Glaze',
  },
  capabilities: {
    heading: '试一试',
    tabsAria: '分类',
    tabs: { controls: '控件', charts: '图表', ai: 'AI', ops: '运维', social: '社交' },
    formControls: '表单控件',
    search: '搜索',
    submitted: '已提交',
    primary: '主按钮',
    soft: '柔彩按钮',
    secondary: '次级按钮',
    danger: '危险按钮',
    colorTemperature: '色温调节',
    statusAndSwitches: '状态与开关',
    trafficSources: '流量来源分布',
    total: '总计',
    sources: { direct: '直接访问', search: '搜索流量', community: '社区推荐', referral: '文档外链' },
    weeklyActive: '周活跃趋势',
    weeklyAxis: ['周一', '周三', '周五', '周日'],
    systemHealth: '系统健康度',
    systemHealthDescription: '所有节点响应正常',
    responseTime: '响应耗时',
    selectModel: '选择模型',
    aiAnswer: '找到 3 笔本周已付款订单，合计 ¥12,480。',
    searchOrders: '查询订单',
    agentRunning: '运行中',
    tokenThroughput: 'Token 吞吐',
    outputRate: '输出速率',
    callChain: '服务调用链路',
    endToEnd: '端到端 11ms',
    nodes: { gateway: '边缘网关', service: '核心服务', database: '主数据库' },
    heatmap: '7 × 24 请求热力',
    streak: '42 天连续',
    listening: '正在听歌',
    elapsed: '已播放 24m',
  },
  foundations: {
    heading: '设计规范',
    all: '全部规范',
    paletteTitle: '9 种颜色 · 6 级深浅',
    paletteName: (cn: string, en: string) => `${cn} · ${en}`,
    copiedShade: (hue: string, step: number) => `已复制 ${hue} ${step}`,
    white: '白色 60%',
    pastel: '柔彩 30%',
    dark: '深色 10%',
    radiiTitle: '圆角与卡片尺寸',
    card: '卡片',
    overlay: '浮层',
    inner: '内嵌块',
    control: '控件',
    pill: '胶囊',
    fullWidth: 'F · 通栏',
  },
  statusLabels: undefined as Partial<Record<Status, string>> | undefined,
  gallery: {
    heading: '页面与区块',
    viewAll: (count: number) => `全部 ${count} 个`,
    tabsAria: '页面或区块',
    pages: '页面',
    blocks: '区块',
    preview: '预览',
    previewAria: (title: string) => `预览 ${title}`,
  },
  banner: {
    title: '一行命令，装进项目',
    tags: ['MIT 开源', '源码归你'],
    installation: '安装文档',
    forAi: '给 AI 用',
    footerAria: '页脚导航',
  },
}

type HomeCopy = typeof HOME_COPY_ZH

const HOME_COPY: Record<Locale, HomeCopy> = {
  'zh-CN': HOME_COPY_ZH,
  en: {
    periodSummary: { day: 'Active today · peak 94', week: 'Last 7 days · growing', month: 'This month · new high' },
    weekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    heroIcons: { ai: 'AI', charts: 'Charts', agents: 'Agents', topology: 'Topology', calendar: 'Calendar', pages: 'Pages' },
    modelTags: { pro: 'Recommended', flash: 'Fastest', coder: 'Code' },
    modelDescriptions: { pro: 'Balanced speed and quality', flash: 'Fastest responses', coder: 'Best for code' },
    hero: {
      title: 'Soft, clean, ready to use',
      subtitle: 'Components, cards, blocks, and full pages, added to your React project with one command.',
      getStarted: 'Get Started',
      browseComponents: 'Browse Components',
    },
    stage: {
      periodAria: 'Time range',
      day: 'Day',
      week: 'Week',
      month: 'Month',
      running: 'Healthy',
      volume: 'Volume',
      pastelSurface: 'Pastel surface',
      saved: 'Saved',
      savedDescription: (hue, volume) => `${hue} · Volume ${volume}%`,
      tryIt: 'Try it',
      liveRequests: 'Live requests',
      requests: 'Requests',
      aiAssistant: 'AI Assistant',
      aiComponents: '12 AI components',
      view: 'View',
      icons: '1,430 icons',
      all: 'All',
      charts: 'Charts',
      activity: 'Activity',
      principles: 'Principles',
      principleBorderless: 'No card borders or shadows',
      principlePill: 'Pill-shaped controls',
      principleKeyboard: 'Keyboard accessible',
    },
    layers: {
      heading: 'From components to full pages',
      components: 'Components',
      componentsTags: 'Forms · Overlays · Charts · AI · Topology',
      cards: 'Cards',
      cardsTags: 'Metrics · Charts · Lists · Social · Finance',
      blocks: 'Blocks',
      blocksTags: 'Sign-in · Tables · Dashboards · Pricing',
      pages: 'Pages',
      pagesTags: 'Admin · Dashboards · Mail · Trading',
      icons: 'Icons',
      iconsTag: 'Two-tone glaze',
      aiAgent: 'Use Glaze with AI',
    },
    capabilities: {
      heading: 'Try it out',
      tabsAria: 'Category',
      tabs: { controls: 'Controls', charts: 'Charts', ai: 'AI', ops: 'Ops', social: 'Social' },
      formControls: 'Form controls',
      search: 'Search',
      submitted: 'Submitted',
      primary: 'Primary',
      soft: 'Soft',
      secondary: 'Secondary',
      danger: 'Danger',
      colorTemperature: 'Color temperature',
      statusAndSwitches: 'Status & switches',
      trafficSources: 'Traffic sources',
      total: 'Total',
      sources: { direct: 'Direct', search: 'Search', community: 'Community', referral: 'Referral' },
      weeklyActive: 'Weekly active trend',
      weeklyAxis: ['Mon', 'Wed', 'Fri', 'Sun'],
      systemHealth: 'System health',
      systemHealthDescription: 'All nodes responding',
      responseTime: 'Response time',
      selectModel: 'Select model',
      aiAnswer: 'Found 3 paid orders this week, $12,480 in total.',
      searchOrders: 'Search orders',
      agentRunning: 'Running',
      tokenThroughput: 'Token throughput',
      outputRate: 'Output rate',
      callChain: 'Service call chain',
      endToEnd: 'End-to-end 11ms',
      nodes: { gateway: 'Edge gateway', service: 'Core service', database: 'Primary DB' },
      heatmap: 'Requests · 7 × 24',
      streak: '42-day streak',
      listening: 'Listening',
      elapsed: '24m played',
    },
    foundations: {
      heading: 'Foundations',
      all: 'All foundations',
      paletteTitle: '9 colors · 6 shades',
      paletteName: (_cn, en) => en,
      copiedShade: (hue, step) => `Copied ${hue} ${step}`,
      white: 'White 60%',
      pastel: 'Pastel 30%',
      dark: 'Dark 10%',
      radiiTitle: 'Radii & card sizes',
      card: 'Card',
      overlay: 'Overlay',
      inner: 'Inner',
      control: 'Control',
      pill: 'Pill',
      fullWidth: 'F · Full width',
    },
    statusLabels: { normal: 'Normal', info: 'In progress', warning: 'Warning', error: 'Error', disabled: 'Disabled' },
    gallery: {
      heading: 'Pages & blocks',
      viewAll: (count) => `All ${count}`,
      tabsAria: 'Pages or blocks',
      pages: 'Pages',
      blocks: 'Blocks',
      preview: 'Preview',
      previewAria: (title) => `Preview ${title}`,
    },
    banner: {
      title: 'One command to install',
      tags: ['MIT licensed', 'You own the code'],
      installation: 'Installation',
      forAi: 'For AI agents',
      footerAria: 'Footer',
    },
  },
}

export const FEATURED_PAGE_SLUGS = [
  'ai-studio',
  'analytics',
  'mail-desk',
  'network-topology',
  'calendar-planner',
  'smart-home',
]

export const FEATURED_BLOCK_SLUGS = [
  'auth-login-block',
  'dashboard-kpi-overview-block',
  'data-management-block',
  'ai-chat-workbench-block',
  'calendar-booking-block',
  'pricing-comparison-block',
]

/* ============================================================================
   Main Homepage Content
   ============================================================================ */

export interface HomePageContentProps {
  counts: CatalogCounts
  /** `FEATURED_PAGE_SLUGS` / `FEATURED_BLOCK_SLUGS` resolved against the build-time catalog. */
  featuredPages: PageDocMeta[]
  featuredBlocks: BlockSummary[]
}

export function HomePageContent({ counts, featuredPages, featuredBlocks }: HomePageContentProps) {
  const toast = useToast()
  const locale = useLocale()
  const ui = getUi(locale)
  const copy = HOME_COPY[locale]
  const L = (path: string) => localizePath(path, locale)
  const hueName = (h: { cn: string; en: string }) => pickLocale(locale, h.cn, h.en)
  const aiModels = AI_MODELS.map(({ key, ...m }) => ({
    ...m,
    tag: copy.modelTags[key],
    description: copy.modelDescriptions[key],
  }))

  // Live Hero interactive state
  const [activeHue, setActiveHue] = React.useState<Hue>('sky')
  const [period, setPeriod] = React.useState<PeriodKey>('week')
  const [intensity, setIntensity] = React.useState<number>(72)
  const [autoTint, setAutoTint] = React.useState<boolean>(true)
  const [heroChecks, setHeroChecks] = React.useState<Record<string, boolean>>({
    borderless: true,
    pill: true,
    a11y: true,
  })
  const [copiedHeroCli, setCopiedHeroCli] = React.useState(false)

  // Capabilities tab state
  const [capTab, setCapTab] = React.useState<CapabilityTab>('controls')
  const [demoQuery, setDemoQuery] = React.useState('')
  const [demoModel, setDemoModel] = React.useState('glaze-pro')
  const currentDemoModel = aiModels.find((m) => m.id === demoModel)
  const [switchA, setSwitchA] = React.useState(true)
  const [switchB, setSwitchB] = React.useState(true)
  const [switchC, setSwitchC] = React.useState(false)

  // Color system explorer state
  const [paletteHue, setPaletteHue] = React.useState<Hue>('periwinkle')
  const { resolvedTheme } = useTheme()

  // Gallery tab state
  const [galleryTab, setGalleryTab] = React.useState<GalleryTab>('pages')

  const activePalette = HUE_PALETTES[activeHue]
  const activeTileTheme = TILE_THEMES[activeHue]
  const secondaryPastel = COMPLEMENT_HUE[activeHue]
  const darkFocusTone = DARK_TONE_FOR_HUE[activeHue]
  const periodData = PERIOD_DATA[period]
  const currentPeriod = {
    ...periodData,
    summary: copy.periodSummary[period],
    trend: periodData.trend.map((pt) => ({
      ...pt,
      label: typeof pt.label === 'number' ? copy.weekdays[pt.label] : pt.label,
    })),
  }

  const checkedCount = Object.values(heroChecks).filter(Boolean).length

  const copyText = (text: string, title: string) => {
    navigator.clipboard?.writeText(text).catch(() => {})
    toast({ title, description: text, status: 'normal' })
  }

  const handleCopyHeroCli = () => {
    const cmd = 'npx shadcn@latest add @glaze/style'
    navigator.clipboard?.writeText(cmd).catch(() => {})
    setCopiedHeroCli(true)
    toast({ title: ui.common.copiedCommandToast, description: cmd, status: 'normal' })
    window.setTimeout(() => setCopiedHeroCli(false), 1600)
  }

  return (
    <main className="mx-auto flex max-w-[1280px] flex-col gap-20 px-4 pt-12 pb-24 sm:gap-24 sm:px-6 sm:pt-16">
      {/* ====================================================================
          BAND 1: Minimalist Hero + Live Interactive Bento Stage
          ==================================================================== */}
      <section className="flex flex-col gap-10">
        {/* Clean Editorial Header */}
        <div className="mx-auto flex max-w-[780px] flex-col items-center gap-6 text-center">
          <a
            href={L('/docs')}
            className="inline-flex items-center gap-2 rounded-full bg-glaze-n0 px-3.5 py-1.5 text-[12px] font-semibold whitespace-nowrap text-glaze-n700 no-underline transition-colors hover:text-glaze-sky-900 sm:px-4 sm:text-[13px]"
          >
            <StatusDot status="normal" mode="ripple" size="sm" />
            <span>Glaze v2 · Base UI 1.9 · Tailwind v4</span>
          </a>

          <div className="flex flex-col gap-3">
            <h1 className="m-0 font-glaze-display text-[34px] leading-[1.1] font-semibold tracking-[-0.015em] text-glaze-sky-900 sm:text-[58px] sm:leading-[1.08]">
              {copy.hero.title}
            </h1>
            <p className="m-0 text-[16px] leading-relaxed text-glaze-n700 sm:text-[18px]">
              {copy.hero.subtitle}
            </p>
          </div>

          {/* Action Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <a
              href={L('/docs/installation')}
              className={cn(
                'inline-flex h-12 items-center gap-2 rounded-full bg-glaze-sky-900 px-6 text-[14px] font-semibold text-glaze-on-inverse no-underline hover:brightness-110',
                PRESS_CLASS,
              )}
            >
              <span>{copy.hero.getStarted}</span>
              <ArrowRight size={15} weight="bold" />
            </a>

            <a
              href={L('/docs/components')}
              className={cn(
                'inline-flex h-12 items-center gap-2 rounded-full bg-glaze-n0 px-6 text-[14px] font-semibold text-glaze-n900 no-underline hover:bg-glaze-n100',
                PRESS_CLASS,
              )}
            >
              <span>{copy.hero.browseComponents}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyHeroCli}
              className={cn(
                'inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-full glaze-on-dark bg-glaze-ink px-5 font-glaze-mono text-[13px] text-[#E6EAF2] hover:brightness-110',
                PRESS_CLASS,
              )}
              aria-label={ui.common.copyCommandAria}
            >
              <TerminalWindow size={15} className="text-glaze-aqua-300" />
              <span className="hidden sm:inline">npx shadcn@latest add @glaze/style</span>
              <span className="sm:hidden">add @glaze/style</span>
              {copiedHeroCli ? (
                <Check size={14} weight="bold" className="text-glaze-aqua-300" />
              ) : (
                <Copy size={14} className="text-glaze-n500" />
              )}
            </button>
          </div>
        </div>

        {/* Interactive 9-Hue Live Mood Strip */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5">
            {HUE_LIST.map((h) => {
              const selected = h.id === activeHue
              return (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => setActiveHue(h.id)}
                  aria-pressed={selected}
                  className={cn(
                    'inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-1.5 text-[12px] font-semibold transition-all duration-200 sm:px-2.5',
                    selected
                      ? 'bg-glaze-n0 px-2.5 pr-3 text-glaze-n900 sm:pr-3.5'
                      : 'bg-transparent text-glaze-n700 hover:bg-glaze-n0/70',
                  )}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full transition-transform"
                    style={{
                      backgroundColor: h[500],
                      transform: selected ? 'scale(1.1)' : 'scale(1)',
                    }}
                  />
                  {selected && <span>{hueName(h)}</span>}
                </button>
              )
            })}
          </div>

          {/* Live Interactive 4-Column Glaze Bento Stage (60% White · 30% Pastel · 10% Dark) */}
          <Grid>
            {/* 1. Pastel Interactive Controls Tile (2×1) */}
            <Tile size="w" tone={autoTint ? activeHue : 'white'} className="justify-between gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <SegmentedControl
                  value={period}
                  onValueChange={setPeriod}
                  size="sm"
                  aria-label={copy.stage.periodAria}
                  options={[
                    { value: 'day', label: copy.stage.day },
                    { value: 'week', label: copy.stage.week },
                    { value: 'month', label: copy.stage.month },
                  ]}
                />
                <StatusPill status="normal" size="sm">{copy.stage.running}</StatusPill>
              </div>

              <div className="flex flex-col gap-3">
                <Slider
                  value={intensity}
                  onValueChange={(v) => setIntensity(typeof v === 'number' ? v : v[0])}
                  hue={activeHue}
                >
                  <div className="flex items-center justify-between">
                    <SliderLabel>{copy.stage.volume}</SliderLabel>
                    <SliderValue>{(values) => `${values[0]}%`}</SliderValue>
                  </div>
                  <SliderControl />
                </Slider>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2.5 text-[13px] font-semibold select-none">
                  <Switch
                    checked={autoTint}
                    onCheckedChange={setAutoTint}
                    hue={activeHue}
                    size="sm"
                  />
                  <span style={{ color: autoTint ? activeTileTheme.ink : 'var(--glaze-n900)' }}>
                    {copy.stage.pastelSurface}
                  </span>
                </label>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() =>
                      toast({
                        title: copy.stage.saved,
                        description: copy.stage.savedDescription(hueName(activePalette), intensity),
                        status: 'normal',
                      })
                    }
                  >
                    <BellRinging size={14} weight="bold" />
                    <span>{copy.stage.tryIt}</span>
                  </Button>
                </div>
              </div>
            </Tile>

            {/* 2. Dark Focus Metric + Spark Bars Tile (1×1) */}
            <Tile size="s" tone={darkFocusTone} className="justify-between gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13px] font-medium text-white/70">{copy.stage.liveRequests}</span>
                <span className="rounded-full bg-white/14 px-2 py-0.5 font-glaze-mono text-[11px] font-semibold text-white">
                  {currentPeriod.delta}
                </span>
              </div>
              <div className="font-glaze-display text-[42px] leading-none font-bold tracking-[-0.03em] text-white">
                {currentPeriod.metric}
              </div>
              <SparkChart
                data={currentPeriod.bars}
                variant="bar"
                tone={darkFocusTone}
                color={activePalette[300]}
                mutedColor="rgba(255,255,255,0.2)"
                className="h-10.5"
                label={copy.stage.requests}
              />
            </Tile>

            {/* 3. White AI Agent + Live Context Meter Tile (1×1) */}
            <Tile size="s" tone="white" className="justify-between gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-[13px] font-bold text-glaze-n900">
                  <StatusDot status="info" mode="ripple" size="sm" />
                  <span>{copy.stage.aiAssistant}</span>
                </span>
                <AiContextMeter
                  usage={{
                    usedTokens: 64200,
                    maxTokens: 128000,
                    inputTokens: 28400,
                    cachedTokens: 24100,
                    reasoningTokens: 7800,
                    outputTokens: 3900,
                    estimatedCost: '$0.08',
                  }}
                >
                  <AiContextMeterTrigger />
                  <AiContextMeterContent>
                    <AiContextMeterHeader />
                    <AiContextMeterBreakdown />
                    <AiContextMeterDetails />
                  </AiContextMeterContent>
                </AiContextMeter>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="font-glaze-display text-[22px] leading-tight font-semibold text-glaze-n900">
                  Glaze Agent
                </div>
                <div className="flex items-center gap-1.5 font-glaze-mono text-[12px] text-glaze-n600">
                  <Sparkle size={13} weight="fill" style={{ color: activePalette[500] }} />
                  <span>tool_call · 0.32s</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <HueTag hue={activeHue} size="xs">
                  {copy.stage.aiComponents}
                </HueTag>
                <a
                  href={L('/docs/components/ai-conversation')}
                  className="inline-flex items-center gap-1 text-[12px] font-semibold text-glaze-n700 no-underline hover:text-glaze-sky-900"
                >
                  <span>{copy.stage.view}</span>
                  <ArrowRight size={12} weight="bold" />
                </a>
              </div>
            </Tile>

            {/* 4. White Live Animated Icons Tile (1×1) */}
            <Tile size="s" tone="white" className="justify-between gap-3">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-bold text-glaze-n900">{copy.stage.icons}</span>
                <a
                  href={L('/icons')}
                  className="inline-flex items-center gap-0.5 text-[12px] font-semibold text-glaze-periwinkle-700 no-underline hover:underline"
                >
                  <span>{copy.stage.all}</span>
                  <ArrowRight size={12} weight="bold" />
                </a>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {HERO_ICONS.map((item) => (
                  <a
                    key={item.label}
                    href={L('/icons')}
                    title={copy.heroIcons[item.label]}
                    className="flex items-center justify-center no-underline"
                  >
                    <FeatureIcon
                      icon={item.icon}
                      hue={item.hue}
                      surface="tinted"
                      size={24}
                      className="h-13 w-full rounded-[15px]"
                    />
                  </a>
                ))}
              </div>
            </Tile>

            {/* 5. White Live Recharts Area Trend Tile (2×1) */}
            <Tile size="w" tone="white" className="justify-between gap-2 pb-4.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-glaze-display text-[17px] font-semibold text-glaze-n900">
                  {copy.stage.charts}
                </span>
                <span className="text-[13px] font-medium text-glaze-n600">
                  {currentPeriod.summary}
                </span>
              </div>

              <div className="min-h-24 w-full flex-1">
                <AreaChart
                  data={currentPeriod.trend}
                  xKey="label"
                  series={[
                    {
                      dataKey: 'value',
                      label: copy.stage.activity,
                      color: activePalette[500],
                      strokeWidth: 2.5,
                      fillOpacity: 0.22,
                    },
                  ]}
                  tone="white"
                  showGrid
                  showXAxis={false}
                  showYAxis={false}
                  margin={{ top: 6, right: 4, bottom: 2, left: 4 }}
                  className="h-full"
                />
              </div>

              <div className="flex justify-between font-glaze-mono text-[11px] text-glaze-n600">
                {currentPeriod.trend.map((pt) => (
                  <span key={pt.label}>{pt.label}</span>
                ))}
              </div>
            </Tile>

            {/* 6. Complementary Pastel Interactive Checklist Tile (1×1) */}
            <Tile size="s" tone={secondaryPastel} className="justify-between gap-3">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-bold">{copy.stage.principles}</span>
                <span
                  className="font-glaze-mono text-[12px] font-semibold"
                  style={{ color: TILE_THEMES[secondaryPastel].soft }}
                >
                  {checkedCount}/3
                </span>
              </div>

              <div className="flex flex-col gap-2.5">
                {[
                  { id: 'borderless', label: copy.stage.principleBorderless },
                  { id: 'pill', label: copy.stage.principlePill },
                  { id: 'a11y', label: copy.stage.principleKeyboard },
                ].map((item) => (
                  <label
                    key={item.id}
                    className="inline-flex cursor-pointer items-center gap-2.5 text-glaze-n900 select-none"
                  >
                    <Checkbox
                      checked={Boolean(heroChecks[item.id])}
                      onCheckedChange={(v) =>
                        setHeroChecks((prev) => ({ ...prev, [item.id]: Boolean(v) }))
                      }
                    />
                    <span
                      className={cn(
                        'text-[13px] font-semibold transition-opacity',
                        !heroChecks[item.id] && 'opacity-50',
                      )}
                    >
                      {item.label}
                    </span>
                  </label>
                ))}
              </div>
            </Tile>
          </Grid>
        </div>
      </section>

      {/* ====================================================================
          BAND 2: Four-Layer Visual Architecture Map (一眼看清全部内容)
          ==================================================================== */}
      <section className="flex flex-col gap-5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="m-0 font-glaze-display text-[22px] font-semibold text-glaze-n900 sm:text-[26px]">
            {copy.layers.heading}
          </h2>
        </div>

        {/* 4 Visual Layer Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Layer 1: Components */}
          <a
            href={L('/docs/components')}
            className="group flex flex-col justify-between gap-5 rounded-tile bg-glaze-n0 p-5 no-underline transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="flex h-32 flex-col justify-between rounded-inner bg-glaze-n25 p-3.5">
              <div className="flex items-center gap-2">
                <span className="h-7 w-16 rounded-full bg-glaze-inverse" />
                <span className="flex h-6 w-11 items-center justify-end rounded-full bg-glaze-mint-500 p-1">
                  <span className="h-4 w-4 rounded-full bg-glaze-n0" />
                </span>
              </div>
              <div className="flex h-8 items-center gap-2 rounded-full bg-glaze-n0 px-3">
                <span className="h-2.5 w-2.5 rounded-full bg-glaze-n300" />
                <span className="h-2 w-16 rounded-full bg-glaze-n100" />
              </div>
              <div className="flex items-end gap-1.5">
                <span className="h-3 flex-1 rounded-full bg-glaze-sky-100" />
                <span className="h-3 flex-1 rounded-full bg-glaze-mint-100" />
                <span className="h-3 flex-1 rounded-full bg-glaze-periwinkle-100" />
                <span className="h-3 flex-1 rounded-full bg-glaze-peach-100" />
              </div>
            </div>
            <div className="flex items-end justify-between gap-2">
              <div className="flex flex-col gap-0.5">
                <div className="flex items-baseline gap-2">
                  <span className="font-glaze-display text-[32px] leading-none font-bold text-glaze-sky-900">
                    {counts.components}
                  </span>
                  <span className="font-glaze-display text-[16px] font-semibold text-glaze-n900">
                    {copy.layers.components}
                  </span>
                </div>
                <span className="text-[13px] text-glaze-n600">{copy.layers.componentsTags}</span>
              </div>
              <ArrowRight
                size={16}
                weight="bold"
                className="shrink-0 text-glaze-n500 transition-transform group-hover:translate-x-0.5 group-hover:text-glaze-sky-900"
              />
            </div>
          </a>

          {/* Layer 2: Cards */}
          <a
            href={L('/cards')}
            className="group flex flex-col justify-between gap-5 rounded-tile bg-glaze-n0 p-5 no-underline transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="grid h-32 grid-cols-4 grid-rows-2 gap-1.5 rounded-inner bg-glaze-n25 p-3">
              <span className="col-span-2 rounded-[10px] bg-glaze-sky-100" />
              <span className="rounded-[10px] bg-glaze-n0" />
              <span className="row-span-2 rounded-[10px] bg-glaze-sky-900" />
              <span className="rounded-[10px] bg-glaze-mint-100" />
              <span className="col-span-2 rounded-[10px] bg-glaze-n0" />
            </div>
            <div className="flex items-end justify-between gap-2">
              <div className="flex flex-col gap-0.5">
                <div className="flex items-baseline gap-2">
                  <span className="font-glaze-display text-[32px] leading-none font-bold text-glaze-sky-900">
                    {counts.cards}
                  </span>
                  <span className="font-glaze-display text-[16px] font-semibold text-glaze-n900">
                    {copy.layers.cards}
                  </span>
                </div>
                <span className="text-[13px] text-glaze-n600">{copy.layers.cardsTags}</span>
              </div>
              <ArrowRight
                size={16}
                weight="bold"
                className="shrink-0 text-glaze-n500 transition-transform group-hover:translate-x-0.5 group-hover:text-glaze-sky-900"
              />
            </div>
          </a>

          {/* Layer 3: Blocks */}
          <a
            href={L('/blocks')}
            className="group flex flex-col justify-between gap-5 rounded-tile bg-glaze-n0 p-5 no-underline transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="flex h-32 gap-2 rounded-inner bg-glaze-n25 p-3">
              <div className="flex w-1/3 flex-col gap-1.5 rounded-[10px] bg-glaze-n0 p-2">
                <span className="h-2.5 w-full rounded-full bg-glaze-periwinkle-100" />
                <span className="h-2 w-4/5 rounded-full bg-glaze-n150" />
                <span className="h-2 w-3/5 rounded-full bg-glaze-n150" />
                <span className="mt-auto h-4 w-full rounded-full bg-glaze-inverse" />
              </div>
              <div className="flex flex-1 flex-col gap-2 rounded-[10px] bg-glaze-n0 p-2.5">
                <div className="flex items-center justify-between">
                  <span className="h-2.5 w-14 rounded-full bg-glaze-inverse" />
                  <span className="h-4 w-10 rounded-full bg-glaze-mint-100" />
                </div>
                <span className="h-2 w-full rounded-full bg-glaze-n50" />
                <span className="h-2 w-4/5 rounded-full bg-glaze-n50" />
                <div className="mt-auto grid grid-cols-2 gap-1.5">
                  <span className="h-6 rounded-[7px] bg-glaze-n25" />
                  <span className="h-6 rounded-[7px] bg-glaze-periwinkle-50" />
                </div>
              </div>
            </div>
            <div className="flex items-end justify-between gap-2">
              <div className="flex flex-col gap-0.5">
                <div className="flex items-baseline gap-2">
                  <span className="font-glaze-display text-[32px] leading-none font-bold text-glaze-sky-900">
                    {counts.blocks}
                  </span>
                  <span className="font-glaze-display text-[16px] font-semibold text-glaze-n900">
                    {copy.layers.blocks}
                  </span>
                </div>
                <span className="text-[13px] text-glaze-n600">{copy.layers.blocksTags}</span>
              </div>
              <ArrowRight
                size={16}
                weight="bold"
                className="shrink-0 text-glaze-n500 transition-transform group-hover:translate-x-0.5 group-hover:text-glaze-sky-900"
              />
            </div>
          </a>

          {/* Layer 4: Pages */}
          <a
            href={L('/pages')}
            className="group flex flex-col justify-between gap-5 rounded-tile bg-glaze-n0 p-5 no-underline transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="flex h-32 gap-2 rounded-inner bg-glaze-n25 p-3">
              <div className="flex w-8 flex-col items-center gap-1.5 rounded-[10px] glaze-on-dark bg-glaze-sky-dark py-2">
                <span className="h-3 w-3 rounded-[4px] bg-glaze-n0" />
                <span className="h-1.5 w-3.5 rounded-full bg-white/35" />
                <span className="h-1.5 w-3.5 rounded-full bg-white/35" />
                <span className="mt-auto h-3 w-3 rounded-full bg-white/25" />
              </div>
              <div className="flex flex-1 flex-col gap-1.5">
                <div className="flex h-5 items-center justify-between rounded-full bg-glaze-n0 px-2">
                  <span className="h-2 w-10 rounded-full bg-glaze-n300" />
                  <span className="h-3 w-3 rounded-full bg-glaze-periwinkle-500" />
                </div>
                <div className="grid flex-1 grid-cols-2 gap-1.5">
                  <span className="rounded-[9px] bg-glaze-n0" />
                  <span className="rounded-[9px] bg-glaze-peach-100" />
                  <span className="col-span-2 rounded-[9px] bg-glaze-n0" />
                </div>
              </div>
            </div>
            <div className="flex items-end justify-between gap-2">
              <div className="flex flex-col gap-0.5">
                <div className="flex items-baseline gap-2">
                  <span className="font-glaze-display text-[32px] leading-none font-bold text-glaze-sky-900">
                    {counts.pages}
                  </span>
                  <span className="font-glaze-display text-[16px] font-semibold text-glaze-n900">
                    {copy.layers.pages}
                  </span>
                </div>
                <span className="text-[13px] text-glaze-n600">{copy.layers.pagesTags}</span>
              </div>
              <ArrowRight
                size={16}
                weight="bold"
                className="shrink-0 text-glaze-n500 transition-transform group-hover:translate-x-0.5 group-hover:text-glaze-sky-900"
              />
            </div>
          </a>
        </div>

        {/* Twin Ecosystem Strip: Icons + AI Agent */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <a
            href={L('/icons')}
            className="group flex flex-wrap items-center justify-between gap-4 rounded-tile bg-glaze-n0 px-6 py-5 no-underline transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="flex flex-col gap-0.5">
              <div className="flex items-baseline gap-2">
                <span className="font-glaze-display text-[22px] font-semibold text-glaze-sky-900">
                  1430
                </span>
                <span className="font-glaze-display text-[16px] font-semibold text-glaze-n900">
                  {copy.layers.icons}
                </span>
              </div>
              <span className="text-[13px] text-glaze-n600">{copy.layers.iconsTag}</span>
            </div>

            <div className="flex items-center gap-2">
              <FeatureIcon icon={BlocksIcon} hue="sky" surface="tinted" size={20} />
              <FeatureIcon icon={ChartPieIcon} hue="mint" surface="tinted" size={20} />
              <FeatureIcon icon={BotIcon} hue="periwinkle" surface="tinted" size={20} />
              <FeatureIcon icon={NetworkIcon} hue="aqua" surface="tinted" size={20} />
              <FeatureIcon icon={SlidersIcon} hue="peach" surface="tinted" size={20} />
              <ArrowRight
                size={16}
                weight="bold"
                className="ml-1 text-glaze-n500 transition-transform group-hover:translate-x-0.5 group-hover:text-glaze-sky-900"
              />
            </div>
          </a>

          <a
            href={L('/docs/ai-agent')}
            className="group flex flex-wrap items-center justify-between gap-4 rounded-tile bg-glaze-n0 px-6 py-5 no-underline transition-transform duration-200 hover:-translate-y-0.5"
          >
            <span className="font-glaze-display text-[17px] font-semibold text-glaze-n900">
              {copy.layers.aiAgent}
            </span>

            <div className="flex flex-wrap items-center gap-1.5">
              {['llms.txt', 'llms-full.txt', 'registry.json'].map((ep) => (
                <span
                  key={ep}
                  className="rounded-full bg-glaze-periwinkle-50 px-3 py-1 font-glaze-mono text-[12px] font-semibold text-glaze-periwinkle-700"
                >
                  {ep}
                </span>
              ))}
              <ArrowRight
                size={16}
                weight="bold"
                className="ml-1 text-glaze-n500 transition-transform group-hover:translate-x-0.5 group-hover:text-glaze-sky-900"
              />
            </div>
          </a>
        </div>
      </section>

      {/* ====================================================================
          BAND 3: Interactive Capabilities Showcase (5 Tabs, Real Live UI)
          ==================================================================== */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="m-0 font-glaze-display text-[22px] font-semibold text-glaze-n900 sm:text-[26px]">
            {copy.capabilities.heading}
          </h2>
          <SegmentedControl
            value={capTab}
            onValueChange={setCapTab}
            aria-label={copy.capabilities.tabsAria}
            className="bg-glaze-n0"
            options={[
              { value: 'controls', label: copy.capabilities.tabs.controls },
              { value: 'charts', label: copy.capabilities.tabs.charts },
              { value: 'ai', label: copy.capabilities.tabs.ai },
              { value: 'ops', label: copy.capabilities.tabs.ops },
              { value: 'social', label: copy.capabilities.tabs.social },
            ]}
          />
        </div>

        {/* Tab 1: Controls & Overlays */}
        {capTab === 'controls' && (
          <Grid>
            <Tile size="w" tone="white" className="justify-between gap-5">
              <span className="font-glaze-display text-[17px] font-semibold text-glaze-n900">
                {copy.capabilities.formControls}
              </span>

              <div className="flex flex-col gap-3">
                <InputGroup>
                  <InputGroupAddon>
                    <MagnifyingGlass size={16} />
                  </InputGroupAddon>
                  <InputGroupInput
                    value={demoQuery}
                    onChange={(e) => setDemoQuery(e.target.value)}
                    placeholder={copy.capabilities.search}
                  />
                </InputGroup>
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() =>
                      toast({
                        title: copy.capabilities.submitted,
                        description: demoQuery || undefined,
                        status: 'normal',
                      })
                    }
                  >
                    {copy.capabilities.primary}
                  </Button>
                  <Button size="sm" variant="soft" hue="periwinkle">
                    {copy.capabilities.soft}
                  </Button>
                  <Button size="sm" variant="secondary">
                    {copy.capabilities.secondary}
                  </Button>
                  <Button size="sm" variant="danger">
                    {copy.capabilities.danger}
                  </Button>
                </div>
              </div>
            </Tile>

            <SliderControlCard
              label={copy.capabilities.colorTemperature}
              defaultValue={64}
              unit="%"
              hue="peach"
              tone="peach"
            />

            <Tile size="s" tone="white" className="justify-between gap-4">
              <span className="text-[14px] font-bold text-glaze-n900">{copy.capabilities.statusAndSwitches}</span>
              <div className="flex flex-wrap gap-1.5">
                {(['normal', 'info', 'warning', 'error', 'disabled'] as Status[]).map((s) => (
                  <StatusPill key={s} status={s} size="sm">
                    {copy.statusLabels?.[s]}
                  </StatusPill>
                ))}
              </div>
              <div className="flex items-center justify-between pt-1">
                <Switch checked={switchA} onCheckedChange={setSwitchA} hue="mint" size="sm" />
                <Switch checked={switchB} onCheckedChange={setSwitchB} hue="periwinkle" size="sm" />
                <Switch checked={switchC} onCheckedChange={setSwitchC} hue="coral" size="sm" />
              </div>
            </Tile>
          </Grid>
        )}

        {/* Tab 2: Charts & DataViz */}
        {capTab === 'charts' && (
          <Grid>
            <DonutChartCard
              title={copy.capabilities.trafficSources}
              subtitle="Recharts v3"
              totalLabel={copy.capabilities.total}
              totalValue="24.8K"
              tone="white"
              segments={[
                { name: copy.capabilities.sources.direct, value: 9800, color: DATAVIZ_PALETTES.categorical[0], display: '9.8K' },
                { name: copy.capabilities.sources.search, value: 6400, color: DATAVIZ_PALETTES.categorical[1], display: '6.4K' },
                { name: copy.capabilities.sources.community, value: 5200, color: DATAVIZ_PALETTES.categorical[2], display: '5.2K' },
                { name: copy.capabilities.sources.referral, value: 3400, color: DATAVIZ_PALETTES.categorical[3], display: '3.4K' },
              ]}
            />
            <AreaTrendCard
              title={copy.capabilities.weeklyActive}
              summary="+28.4%"
              tone="sky"
              hue="sky"
              points={[28, 36, 32, 48, 54, 62, 58, 76, 84, 92]}
              axisLabels={copy.capabilities.weeklyAxis}
            />
            <GaugeCard
              label={copy.capabilities.systemHealth}
              subLabel="SLA"
              percent={94}
              description={copy.capabilities.systemHealthDescription}
              tone="white"
              hue="mint"
            />
            <SparkMetricCard
              label={copy.capabilities.responseTime}
              value="42"
              unit="ms"
              delta="-12%"
              tone="mint"
              points={[68, 62, 59, 54, 51, 48, 45, 42]}
            />
          </Grid>
        )}

        {/* Tab 3: AI Elements */}
        {capTab === 'ai' && (
          <Grid>
            <Tile size="w" tone="white" className="justify-between gap-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <AiModelSelector value={demoModel} onValueChange={setDemoModel}>
                  <AiModelSelectorTrigger hue={currentDemoModel?.hue}>
                    {currentDemoModel?.name}
                  </AiModelSelectorTrigger>
                  <AiModelSelectorContent side="bottom">
                    <AiModelSelectorLabel>{copy.capabilities.selectModel}</AiModelSelectorLabel>
                    {aiModels.map((m) => (
                      <AiModelSelectorItem key={m.id} model={m} />
                    ))}
                  </AiModelSelectorContent>
                </AiModelSelector>
                <AiContextMeter
                  usage={{
                    usedTokens: 48600,
                    maxTokens: 200000,
                    inputTokens: 21000,
                    cachedTokens: 18400,
                    reasoningTokens: 5200,
                    outputTokens: 4000,
                    estimatedCost: '$0.04',
                  }}
                >
                  <AiContextMeterTrigger />
                  <AiContextMeterContent>
                    <AiContextMeterHeader />
                    <AiContextMeterBreakdown />
                    <AiContextMeterDetails />
                  </AiContextMeterContent>
                </AiContextMeter>
              </div>

              <div className="flex items-center gap-2.5 rounded-inner bg-glaze-periwinkle-50 px-3.5 py-2.5 text-[13px] font-medium text-glaze-periwinkle-900">
                <Sparkle size={15} weight="fill" className="shrink-0 text-glaze-periwinkle-500" />
                <span className="truncate">{copy.capabilities.aiAnswer}</span>
              </div>

              <AiToolCall defaultOpen={false}>
                <AiToolCallHeader
                  name="search_orders"
                  title={copy.capabilities.searchOrders}
                  state="output-available"
                  duration="0.28s"
                />
                <AiToolCallContent>
                  <AiToolCallInput input={{ status: 'paid', days: 7 }} />
                  <AiToolCallOutput output={{ count: 3, total: 12480 }} />
                </AiToolCallContent>
              </AiToolCall>
            </Tile>

            <AiAgentStatusCard
              agentName="Code Agent"
              modelName="glaze-pro-2.5"
              status="normal"
              statusText={copy.capabilities.agentRunning}
              activeSubagents={4}
              ttft="0.34s"
              hue="mint"
              tone="mint"
            />

            <Tile size="s" tone="ink" className="justify-between gap-3">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-white/70">{copy.capabilities.tokenThroughput}</span>
                <span className="rounded-full bg-white/14 px-2 py-0.5 font-glaze-mono text-[11px] font-semibold text-glaze-periwinkle-300">
                  Live
                </span>
              </div>
              <div className="font-glaze-display text-[38px] leading-none font-bold text-white">
                148
                <span className="ml-1 text-[15px] font-semibold text-white/60">tok/s</span>
              </div>
              <SparkChart
                data={[92, 108, 118, 114, 132, 128, 142, 148]}
                variant="area"
                tone="ink"
                color="var(--glaze-periwinkle-300)"
                className="h-10.5"
                label={copy.capabilities.outputRate}
              />
            </Tile>
          </Grid>
        )}

        {/* Tab 4: Topology & Ops */}
        {capTab === 'ops' && (
          <Grid>
            <NodeHealthChainCard
              title={copy.capabilities.callChain}
              summaryStatus="normal"
              summaryLabel={copy.capabilities.endToEnd}
              tone="white"
              nodes={[
                { id: 'gw', label: copy.capabilities.nodes.gateway, kind: 'gateway', hue: 'sky', status: 'normal', latency: '2ms' },
                { id: 'api', label: copy.capabilities.nodes.service, kind: 'service', hue: 'periwinkle', status: 'normal', latency: '6ms' },
                { id: 'db', label: copy.capabilities.nodes.database, kind: 'database', hue: 'aqua', status: 'normal', latency: '3ms' },
              ]}
            />
            <HeatmapCard title={copy.capabilities.heatmap} tone="white" />
          </Grid>
        )}

        {/* Tab 5: Social & Creator */}
        {capTab === 'social' && (
          <Grid>
            <SocialGithubContribCard
              username="pengtikui"
              subtitle="glaze-ui · Design System"
              totalCommits="1,428"
              streak={copy.capabilities.streak}
              stars="2.4K"
              href={SITE_CONFIG.githubUrl}
              tone="white"
            />
            <SocialFollowerCard
              platform="x"
              handle="@glaze_ui"
              followers="42.8K"
              delta="+1.2K"
              verified
              trendBars={[36, 48, 44, 62, 74, 86, 100]}
              tone="sky"
            />
            <SocialStatusCard
              platform="spotify"
              status="info"
              statusLabel={copy.capabilities.listening}
              activity="Midnight Glaze"
              detail="Focus Playlist · Lo-Fi"
              elapsed={copy.capabilities.elapsed}
              tone="lilac-dark"
            />
          </Grid>
        )}
      </section>

      {/* ====================================================================
          BAND 4: Visual Design Language (9×6 色板 · 同心圆角 · 5 档网格)
          ==================================================================== */}
      <section className="flex flex-col gap-5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="m-0 font-glaze-display text-[22px] font-semibold text-glaze-n900 sm:text-[26px]">
            {copy.foundations.heading}
          </h2>
          <a
            href={L('/docs/foundations')}
            className="inline-flex items-center gap-1 text-[13px] font-semibold text-glaze-periwinkle-700 no-underline hover:underline"
          >
            <span>{copy.foundations.all}</span>
            <ArrowRight size={13} weight="bold" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Interactive 9 × 6 Pastel Palette Explorer */}
          <div className="flex flex-col justify-between gap-5 rounded-tile bg-glaze-n0 p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-glaze-display text-[17px] font-semibold text-glaze-n900">
                {copy.foundations.paletteTitle}
              </span>
              <span className="font-glaze-mono text-[12px] font-semibold text-glaze-n700">
                {copy.foundations.paletteName(HUE_PALETTES[paletteHue].cn, HUE_PALETTES[paletteHue].en)}
              </span>
            </div>

            {/* 9 Hue Selector Pills */}
            <div className="flex flex-wrap gap-1.5">
              {HUE_LIST.map((h) => {
                const selected = h.id === paletteHue
                return (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => setPaletteHue(h.id)}
                    className={cn(
                      'inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors',
                      selected ? 'text-glaze-n900' : 'bg-glaze-n25 text-glaze-n700 hover:bg-glaze-n150',
                    )}
                    style={selected ? { backgroundColor: h[100], color: h[900] } : undefined}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: h[500] }}
                    />
                    <span>{hueName(h)}</span>
                  </button>
                )
              })}
            </div>

            {/* 6-Shade Ramp */}
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {([50, 100, 300, 500, 700, 900] as const).map((step) => {
                const fill = HUE_PALETTES[paletteHue][step]
                const hex = HUE_HEX[resolvedTheme][paletteHue][step]
                return (
                  <button
                    key={step}
                    type="button"
                    onClick={() => copyText(hex, copy.foundations.copiedShade(hueName(HUE_PALETTES[paletteHue]), step))}
                    className={cn(
                      'group flex h-24 cursor-pointer flex-col justify-between rounded-inner p-3 text-left transition-transform hover:-translate-y-0.5',
                      PRESS_CLASS,
                    )}
                    style={{
                      backgroundColor: fill,
                      color:
                        step === 500
                          ? '#FFFFFF'
                          : HUE_PALETTES[paletteHue][step > 500 ? 50 : 900],
                    }}
                  >
                    <span className="font-glaze-mono text-[11px] font-semibold opacity-80">{step}</span>
                    <span className="flex items-center justify-between font-glaze-mono text-[11px] font-semibold">
                      {hex}
                      <Copy size={11} className="opacity-0 transition-opacity group-hover:opacity-70" />
                    </span>
                  </button>
                )
              })}
            </div>

            {/* 60 / 30 / 10 Color Balance Ratio Visual */}
            <div className="flex flex-col gap-2">
              <div className="flex h-3 w-full gap-1 overflow-hidden rounded-full">
                <span className="w-[60%] rounded-full bg-glaze-n150" />
                <span
                  className="w-[30%] rounded-full"
                  style={{ backgroundColor: HUE_PALETTES[paletteHue][100] }}
                />
                <span className="w-[10%] rounded-full bg-glaze-sky-900" />
              </div>
              <div className="flex justify-between text-[12px] font-medium text-glaze-n600">
                <span>{copy.foundations.white}</span>
                <span>{copy.foundations.pastel}</span>
                <span>{copy.foundations.dark}</span>
              </div>
            </div>
          </div>

          {/* Concentric Radii + 5-Size Bento Diagram */}
          <div className="flex flex-col justify-between gap-5 rounded-tile bg-glaze-n0 p-6 lg:col-span-5">
            <span className="font-glaze-display text-[17px] font-semibold text-glaze-n900">
              {copy.foundations.radiiTitle}
            </span>

            {/* Visual Concentric Radii Nesting */}
            <div className="rounded-tile bg-glaze-sky-50 p-3.5">
              <div className="mb-2 flex items-center justify-between px-1 text-[11px] font-semibold text-glaze-sky-700">
                <span>{copy.foundations.card}</span>
                <span className="font-glaze-mono">28px</span>
              </div>
              <div className="rounded-overlay bg-glaze-periwinkle-100 p-3">
                <div className="mb-2 flex items-center justify-between px-1 text-[11px] font-semibold text-glaze-periwinkle-700">
                  <span>{copy.foundations.overlay}</span>
                  <span className="font-glaze-mono">20px</span>
                </div>
                <div className="rounded-inner bg-glaze-n0 p-3">
                  <div className="mb-2 flex items-center justify-between text-[11px] font-semibold text-glaze-n700">
                    <span>{copy.foundations.inner}</span>
                    <span className="font-glaze-mono">18px</span>
                  </div>
                  <div className="flex h-9 items-center justify-between rounded-full bg-glaze-inverse px-4 text-[12px] font-semibold text-glaze-on-inverse">
                    <span>{copy.foundations.control}</span>
                    <span className="opacity-75">{copy.foundations.pill}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 5 Bento Sizes Visual Map (True Geometric Ratios) */}
            <div className="flex flex-col gap-1.5 font-glaze-mono text-[11px] font-semibold">
              <div className="grid grid-cols-4 gap-1.5">
                <div className="flex h-7 items-center justify-center rounded-[9px] bg-glaze-sky-100 text-glaze-sky-900">
                  S · 1×1
                </div>
                <div className="col-span-2 flex h-7 items-center justify-center rounded-[9px] bg-glaze-mint-100 text-glaze-mint-900">
                  W · 2×1
                </div>
                <div className="row-span-2 flex items-center justify-center rounded-[9px] bg-glaze-lilac-100 text-glaze-lilac-900">
                  T · 1×2
                </div>
                <div className="col-span-2 row-span-2 flex items-center justify-center rounded-[9px] bg-glaze-periwinkle-100 text-glaze-periwinkle-900">
                  L · 2×2
                </div>
                <div className="flex h-7 items-center justify-center rounded-[9px] bg-glaze-n25 text-glaze-n500">
                  S
                </div>
                <div className="col-span-2 flex h-7 items-center justify-center rounded-[9px] bg-glaze-n25 text-glaze-n500">
                  W
                </div>
              </div>
              <div className="flex h-7 w-full items-center justify-center rounded-[9px] bg-glaze-sky-900 text-glaze-on-inverse">
                {copy.foundations.fullWidth}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          BAND 5: Curated Visual Pages & Blocks Gallery
          ==================================================================== */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h2 className="m-0 font-glaze-display text-[22px] font-semibold text-glaze-n900 sm:text-[26px]">
              {copy.gallery.heading}
            </h2>
            <a
              href={L(galleryTab === 'pages' ? '/pages' : '/blocks')}
              className="inline-flex items-center gap-1 text-[13px] font-semibold text-glaze-periwinkle-700 no-underline hover:underline"
            >
              <span>{copy.gallery.viewAll(galleryTab === 'pages' ? counts.pages : counts.blocks)}</span>
              <ArrowRight size={13} weight="bold" />
            </a>
          </div>

          <SegmentedControl
            value={galleryTab}
            onValueChange={setGalleryTab}
            aria-label={copy.gallery.tabsAria}
            className="bg-glaze-n0"
            options={[
              { value: 'pages', label: copy.gallery.pages },
              { value: 'blocks', label: copy.gallery.blocks },
            ]}
          />
        </div>

        {galleryTab === 'pages' ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPages.map((page) => {
              const tone = (page.tone as TileTone) || 'sky'
              const title = pickLocale(locale, page.title, page.enTitle)
              return (
                <div
                  key={page.slug}
                  className="group flex flex-col gap-4 rounded-tile bg-glaze-n0 p-4 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <a
                    href={`/view/pages/${page.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block no-underline"
                    aria-label={copy.gallery.previewAria(title)}
                  >
                    <MiniThumb slug={page.slug} tone={tone} />
                  </a>
                  <div className="flex items-center justify-between gap-3 px-1 pb-1">
                    <div className="flex min-w-0 flex-col gap-0.5">
                      <span className="truncate font-glaze-display text-[16px] font-semibold text-glaze-n900">
                        {title}
                      </span>
                      <span className="font-glaze-mono text-[12px] text-glaze-n600">
                        @glaze/{page.registryName}
                      </span>
                    </div>
                    <a
                      href={`/view/pages/${page.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        'inline-flex h-8 shrink-0 items-center gap-1 rounded-full bg-glaze-n50 px-3.5 text-[12px] font-semibold text-glaze-n900 no-underline transition-colors hover:bg-glaze-inverse hover:text-glaze-on-inverse',
                        PRESS_CLASS,
                      )}
                    >
                      <span>{copy.gallery.preview}</span>
                      <ArrowUpRight size={13} weight="bold" />
                    </a>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredBlocks.map((block) => {
              const tone = (block.tone as TileTone) || 'periwinkle'
              const title = pickLocale(locale, block.title, block.enTitle)
              return (
                <div
                  key={block.slug}
                  className="group flex flex-col gap-4 rounded-tile bg-glaze-n0 p-4 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <a
                    href={`/view/blocks/${block.slug}${locale === 'en' ? '?lang=en' : ''}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block no-underline"
                    aria-label={copy.gallery.previewAria(title)}
                  >
                    <MiniThumb slug={block.slug} tone={tone} />
                  </a>
                  <div className="flex items-center justify-between gap-3 px-1 pb-1">
                    <div className="flex min-w-0 flex-col gap-0.5">
                      <span className="truncate font-glaze-display text-[16px] font-semibold text-glaze-n900">
                        {title}
                      </span>
                      <span className="font-glaze-mono text-[12px] text-glaze-n600">
                        @glaze/{block.slug}
                      </span>
                    </div>
                    <a
                      href={`/view/blocks/${block.slug}${locale === 'en' ? '?lang=en' : ''}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        'inline-flex h-8 shrink-0 items-center gap-1 rounded-full bg-glaze-n50 px-3.5 text-[12px] font-semibold text-glaze-n900 no-underline transition-colors hover:bg-glaze-inverse hover:text-glaze-on-inverse',
                        PRESS_CLASS,
                      )}
                    >
                      <span>{copy.gallery.preview}</span>
                      <ArrowUpRight size={13} weight="bold" />
                    </a>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>

      {/* ====================================================================
          BAND 6: One-Line Start Banner & Minimal Footer
          ==================================================================== */}
      <section className="flex flex-col gap-10">
        <div className="grid grid-cols-1 items-center gap-8 rounded-tile glaze-on-dark bg-glaze-sky-dark p-7 text-white sm:p-10 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-6">
            <h2 className="m-0 font-glaze-display text-[28px] leading-tight font-semibold tracking-[-0.015em] text-white sm:text-[34px]">
              {copy.banner.title}
            </h2>
            <div className="flex flex-wrap gap-2">
              {copy.banner.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white/12 px-3 py-1 text-[12px] font-semibold text-white/85"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3.5 lg:col-span-6">
            <CliCommand command="shadcn@latest add @glaze/style" />
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={L('/docs/installation')}
                className={cn(
                  'inline-flex h-11 items-center gap-2 rounded-full bg-glaze-n0 px-5 text-[14px] font-semibold text-glaze-sky-900 no-underline hover:bg-glaze-sky-50',
                  PRESS_CLASS,
                )}
              >
                <span>{copy.banner.installation}</span>
                <ArrowRight size={14} weight="bold" />
              </a>
              <a
                href={L('/docs/ai-agent')}
                className={cn(
                  'inline-flex h-11 items-center gap-2 rounded-full bg-white/14 px-5 text-[14px] font-semibold text-white no-underline hover:bg-white/22',
                  PRESS_CLASS,
                )}
              >
                <span>{copy.banner.forAi}</span>
              </a>
            </div>
          </div>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-glaze-n100 pt-7 text-[13px] text-glaze-n600">
          <div className="flex items-center gap-2.5">
            <GlazeLogo size={26} />
            <span className="font-glaze-display font-bold text-glaze-sky-900">Glaze UI</span>
            <span className="text-glaze-n500">·</span>
            <span>MIT License</span>
          </div>

          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2" aria-label={copy.banner.footerAria}>
            {[
              { label: ui.nav.docs, href: L('/docs') },
              { label: ui.nav.components, href: L('/docs/components') },
              { label: ui.nav.icons, href: L('/icons') },
              { label: ui.nav.cards, href: L('/cards') },
              { label: ui.nav.blocks, href: L('/blocks') },
              { label: ui.nav.pages, href: L('/pages') },
              { label: 'llms.txt', href: '/llms.txt', external: true },
              { label: 'GitHub', href: SITE_CONFIG.githubUrl, external: true },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="font-medium text-glaze-n700 no-underline transition-colors hover:text-glaze-sky-900"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </footer>
      </section>
    </main>
  )
}
