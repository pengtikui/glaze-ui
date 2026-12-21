import * as React from 'react'
import {
  ArrowRight,
  Check,
  Copy,
  DownloadSimple,
  MagnifyingGlass,
  Moon,
  Sparkle,
  Sun,
  TerminalWindow,
  X,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer'
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'
import {
  FeatureIcon,
  type FeatureIconSize,
  type FeatureIconSurface,
} from '@/components/ui/feature-icon'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Skeleton } from '@/components/ui/skeleton'
import { useToast } from '@/components/ui/toast'
import { SiteHeader } from '@/docs/components/SiteHeader'
import glazeIconsUrl from '@/docs/generated/glaze-icons.json?url'
import {
  createGlazeIcon,
  type GlazeIconComponent,
  type GlazeIconLayer,
  type GlazeIconMotion,
} from '@/lib/glaze-icon'
import { HUE_HEX, HUE_LIST, HUE_PALETTES, type PastelHue } from '@/lib/tokens'
import { localizePath, type Locale } from '@/docs/i18n'
import { getUi } from '@/docs/i18n/ui'
import { useLocale } from '@/docs/router'

type CodeTab = 'jsx' | 'install' | 'svg'

const ICONS_COPY_ZH = {
  title: '图标',
  usage: '用法',
  light: '浅色',
  dark: '深色',
  color: (hue: string) => `颜色 · ${hue}`,
  size: '尺寸',
  install: '安装',
  loadError: '图标加载失败，请先运行 pnpm run build:registry',
  copied: (label: string) => `已复制 ${label}`,
  downloaded: (file: string) => `已下载 ${file}`,
  searchPlaceholder: '搜索图标',
  clearSearch: '清空搜索',
  iconColorAria: '图标颜色',
  autoColorTitle: '按分类自动配色',
  multicolor: '多彩',
  surfaces: { soft: '灰底', tinted: '彩底', solid: '实色', circle: '圆底', none: '无底' } as Record<string, string>,
  toggleBackgroundAria: '切换预览背景',
  lightBackground: '浅色背景',
  darkBackground: '深色背景',
  all: (count: number) => `全部 (${count})`,
  allCategories: '全部分类',
  empty: '没有找到图标',
  resetFilters: '重置筛选',
  loadMore: (rest: number) => `加载更多（剩余 ${rest}）`,
  showAll: '展开全部',
  creditPrefix: '画法、工具和分类参考',
  creditSuffix: '（MIT License，© 2026 Kubai087 and the Kubai Icons contributors）；图标清单对照了 Lucide、Tabler Icons 和 Phosphor Icons',
  details: '图标详情',
  downloadSvg: '下载 SVG',
  installCommand: '安装命令',
  copiedShort: '已复制',
  copyCommand: '复制命令',
  copyFormat: (format: string) => `复制 ${format}`,
}

const ICONS_COPY: Record<Locale, typeof ICONS_COPY_ZH> = {
  'zh-CN': ICONS_COPY_ZH,
  en: {
    title: 'Icons',
    usage: 'Usage',
    light: 'Light',
    dark: 'Dark',
    color: (hue) => `Color · ${hue}`,
    size: 'Size',
    install: 'Install',
    loadError: 'Failed to load icons. Run pnpm run build:registry first.',
    copied: (label) => `Copied ${label}`,
    downloaded: (file) => `Downloaded ${file}`,
    searchPlaceholder: 'Search icons',
    clearSearch: 'Clear search',
    iconColorAria: 'Icon color',
    autoColorTitle: 'Color by category',
    multicolor: 'Multicolor',
    surfaces: { soft: 'Soft', tinted: 'Tinted', solid: 'Solid', circle: 'Circle', none: 'None' },
    toggleBackgroundAria: 'Toggle preview background',
    lightBackground: 'Light background',
    darkBackground: 'Dark background',
    all: (count) => `All (${count})`,
    allCategories: 'All categories',
    empty: 'No icons found',
    resetFilters: 'Reset filters',
    loadMore: (rest) => `Load more (${rest} left)`,
    showAll: 'Show all',
    creditPrefix: 'Drawing style, tooling, and categories based on',
    creditSuffix: ' (MIT License, © 2026 Kubai087 and the Kubai Icons contributors). The icon list was cross-checked against Lucide, Tabler Icons, and Phosphor Icons.',
    details: 'Icon details',
    downloadSvg: 'Download SVG',
    installCommand: 'install command',
    copiedShort: 'Copied',
    copyCommand: 'Copy command',
    copyFormat: (format) => `Copy ${format}`,
  },
}

function useIconsCopy() {
  const locale = useLocale()
  return { locale, isEn: locale === 'en', copy: ICONS_COPY[locale] }
}

interface IconCategory {
  id: string
  en: string
  cn: string
  hue: PastelHue
}

interface IconCatalogItem {
  name: string
  exportName: string
  zh: string
  category: string
  /** 图标自己的默认颜色，没有时用分类的颜色 */
  hue?: PastelHue
  words: string[]
  base?: string
  badge?: string
  layers: GlazeIconLayer[]
  knock?: string
  knockWide?: string
  motion?: GlazeIconMotion
}

interface IconCatalog {
  categories: IconCategory[]
  icons: IconCatalogItem[]
}

const PAGE_SIZE = 120
let catalogCache: IconCatalog | null = null
const componentCache = new Map<string, GlazeIconComponent>()

function iconComponent(item: IconCatalogItem, defaultHue: PastelHue): GlazeIconComponent {
  let c = componentCache.get(item.name)
  if (!c) {
    c = createGlazeIcon({
      name: item.name,
      hue: defaultHue,
      layers: item.layers,
      knock: item.knock,
      knockWide: item.knockWide,
      motion: item.motion,
    })
    componentCache.set(item.name, c)
  }
  return c
}

function mixHex(a: string, b: string, t: number) {
  const ch = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16)
  return `#${[0, 1, 2]
    .map((i) => Math.round(ch(a, i) + (ch(b, i) - ch(a, i)) * t).toString(16).padStart(2, '0'))
    .join('')}`
}

/** 写死颜色的独立 SVG，数值与 glaze.css 的 .glaze-icon 一致 */
function buildStaticSvg(item: IconCatalogItem, hue: PastelHue, dark: boolean, px = 48) {
  const p = HUE_HEX[dark ? 'dark' : 'light'][hue]
  const tone: Record<string, string> = dark
    ? { back: p[300], body: p[500], deep: p[50], paper: p[900] }
    : { back: p[500], body: mixHex(p[300], p[500], 0.18), deep: p[700], paper: '#FFFFFF' }
  const g = dark ? { top: 0.24, bottom: 0.3, glint: 0.42 } : { top: 0.42, bottom: 0.12, glint: 0.72 }
  const sheenInk = dark ? p[50] : p[700]
  const id = `gi-${item.name}`
  const defs = [
    `<linearGradient id="${id}-s" gradientUnits="userSpaceOnUse" x1="0" y1="2" x2="0" y2="22"><stop offset="0" stop-color="#FFFFFF" stop-opacity="${g.top}"/><stop offset="0.5" stop-color="#FFFFFF" stop-opacity="0"/><stop offset="0.6" stop-color="${sheenInk}" stop-opacity="0"/><stop offset="1" stop-color="${sheenInk}" stop-opacity="${g.bottom}"/></linearGradient>`,
    item.knock
      ? `<mask id="${id}-k" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24"><rect width="24" height="24" fill="#fff"/><path d="${item.knock}" fill="#000"/></mask><mask id="${id}-w" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24"><rect width="24" height="24" fill="#fff"/><path d="${item.knockWide ?? item.knock}" fill="#000"/></mask>`
      : '',
  ].join('')
  const paths = item.layers
    .map(([t, d, o]) => {
      const mask = o?.k && item.knock ? ` mask="url(#${id}-${o.k === 2 ? 'w' : 'k'})"` : ''
      const rule = o?.e ? ' fill-rule="evenodd"' : ''
      if (o?.w) {
        return `<path d="${d}" fill="none" stroke="${tone[t]}" stroke-width="${o.w}" stroke-linecap="round" stroke-linejoin="round"${mask}/>`
      }
      if (t === 'glint') return `<path d="${d}" fill="#FFFFFF" fill-opacity="${g.glint}"${mask}/>`
      const base = `<path d="${d}" fill="${tone[t]}"${rule}${mask}/>`
      return o?.s ? `${base}<path d="${d}" fill="url(#${id}-s)"${rule}${mask}/>` : base
    })
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${px}" height="${px}" fill="none"><defs>${defs}</defs>${paths}</svg>`
}

function buildCodeSnippet(
  tab: CodeTab,
  item: IconCatalogItem,
  hue: PastelHue,
  surface: FeatureIconSurface,
  size: FeatureIconSize,
  dark: boolean,
) {
  if (tab === 'install') return `npx shadcn@latest add @glaze/icon-${item.name}`
  if (tab === 'svg') return buildStaticSvg(item, hue, dark)
  const props: string[] = [`icon={${item.exportName}}`, `hue="${hue}"`]
  if (surface !== 'soft') props.push(`surface="${surface}"`)
  if (size !== 'md') props.push(`size="${size}"`)
  return `import { ${item.exportName} } from '@/components/icons/${item.name}'
import { FeatureIcon } from '@/components/ui/feature-icon'

<FeatureIcon ${props.join(' ')} />`
}

const IconGridCell = React.memo(function IconGridCell({
  item,
  icon,
  hue,
  surface,
  iconPx,
  selected,
  onSelect,
  onQuickCopy,
}: {
  item: IconCatalogItem
  icon: GlazeIconComponent
  hue: PastelHue
  surface: FeatureIconSurface
  iconPx: number
  selected: boolean
  onSelect: (item: IconCatalogItem) => void
  onQuickCopy: (item: IconCatalogItem, hue: PastelHue) => void
}) {
  // 整个格子悬停或用键盘聚焦时播放图标的动效
  const [hot, setHot] = React.useState(false)
  const { isEn } = useIconsCopy()
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      onDoubleClick={() => onQuickCopy(item, hue)}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHot(true)}
      onPointerLeave={() => setHot(false)}
      onFocus={(e) => e.currentTarget.matches(':focus-visible') && setHot(true)}
      onBlur={() => setHot(false)}
      title={isEn ? item.exportName : `${item.zh} · ${item.exportName}`}
      className={cn(
        'group relative flex cursor-pointer flex-col items-center gap-2 rounded-[20px] px-2 py-3 text-center transition-colors',
        selected
          ? 'bg-glaze-periwinkle-50 ring-2 ring-glaze-periwinkle-500/60'
          : 'hover:bg-glaze-n25',
      )}
    >
      <FeatureIcon
        icon={icon}
        hue={hue}
        surface={surface}
        size={iconPx}
        onTone="white"
        hover={hot}
      />
      <span
        className={cn(
          'w-full truncate font-glaze-mono text-2xs leading-tight',
          selected ? 'font-bold text-glaze-periwinkle-900' : 'text-glaze-n700',
        )}
      >
        {item.name}
      </span>
    </button>
  )
})

function InspectorDrawerContent({
  item,
  icon,
  hue,
  onChangeHue,
  surface,
  darkCard,
  codeTab,
  onChangeCodeTab,
  previewSize,
  onChangePreviewSize,
}: {
  item: IconCatalogItem
  icon: GlazeIconComponent
  hue: PastelHue
  onChangeHue: (h: PastelHue) => void
  surface: FeatureIconSurface
  darkCard: boolean
  codeTab: CodeTab
  onChangeCodeTab: (tab: CodeTab) => void
  previewSize: FeatureIconSize
  onChangePreviewSize: (sz: FeatureIconSize) => void
}) {
  const p = HUE_PALETTES[hue]
  const Icon = icon
  const { isEn, copy } = useIconsCopy()
  const snippet = buildCodeSnippet(codeTab, item, hue, surface, previewSize, darkCard)

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="grid grid-cols-2 gap-2.5">
          <div className="light flex flex-col items-center justify-center gap-2 rounded-inner bg-glaze-n25 py-4">
            <FeatureIcon icon={icon} hue={hue} surface={surface} size={previewSize} className={surface === 'soft' ? 'bg-glaze-n0' : undefined} />
            <span className="flex items-center gap-2">
              <Icon hue={hue} size={24} />
              <Icon hue={hue} size={16} />
            </span>
            <span className="text-2xs font-medium text-glaze-n600">{copy.light}</span>
          </div>
          <div className="dark flex flex-col items-center justify-center gap-2 rounded-inner bg-glaze-n0 py-4 text-glaze-n900">
            <FeatureIcon icon={icon} hue={hue} surface={surface} size={previewSize} />
            <span className="flex items-center gap-2">
              <Icon hue={hue} size={24} />
              <Icon hue={hue} size={16} />
            </span>
            <span className="text-2xs font-medium text-glaze-n600">{copy.dark}</span>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-inner bg-glaze-n25 p-3.5">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-glaze-n700">{copy.color(isEn ? p.en : p.cn)}</span>
              <span className="font-glaze-mono text-2xs text-glaze-n600">{hue}</span>
            </div>
            <div className="flex items-center justify-between gap-1">
              {HUE_LIST.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => onChangeHue(h.id)}
                  title={isEn ? h.en : `${h.cn} (${h.id})`}
                  aria-label={isEn ? h.en : h.cn}
                  className={cn(
                    'flex h-6 w-6 cursor-pointer items-center justify-center rounded-full transition-transform hover:scale-110',
                    hue === h.id && 'ring-2 ring-glaze-n900 ring-offset-2 ring-offset-glaze-n25',
                  )}
                  style={{
                    background: `linear-gradient(135deg, ${h[300]} 0%, ${h[500]} 100%)`,
                  }}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-glaze-n100 pt-2.5">
            <span className="text-xs font-medium text-glaze-n700">{copy.size}</span>
            <div className="flex items-center gap-1">
              {(['md', 'lg', 'xl'] as FeatureIconSize[]).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => onChangePreviewSize(sz)}
                  className={cn(
                    'h-6 cursor-pointer rounded-full px-2.5 font-glaze-mono text-2xs font-medium uppercase transition-colors',
                    previewSize === sz
                      ? 'bg-glaze-inverse text-glaze-on-inverse'
                      : 'bg-glaze-n0 text-glaze-n700 hover:bg-glaze-n100',
                  )}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex rounded-full bg-glaze-n50 p-0.5">
            {(
              [
                ['jsx', 'JSX'],
                ['install', copy.install],
                ['svg', 'SVG'],
              ] as [CodeTab, string][]
            ).map(([t, label]) => (
              <button
                key={t}
                type="button"
                onClick={() => onChangeCodeTab(t)}
                className={cn(
                  'h-7 cursor-pointer rounded-full px-3 text-2xs font-medium transition-colors',
                  codeTab === t
                    ? 'bg-glaze-n0 text-glaze-sky-900'
                    : 'text-glaze-n600 hover:text-glaze-n900',
                )}
              >
                {label}
              </button>
            ))}
          </div>

          {item.words.length > 0 && (
            <div className="hidden flex-wrap justify-end gap-1 sm:flex">
              {item.words.slice(0, 5).map((word) => (
                <span
                  key={word}
                  className="rounded-full bg-glaze-n25 px-2 py-0.5 text-2xs text-glaze-n600"
                >
                  {word}
                </span>
              ))}
            </div>
          )}
        </div>

        <pre className="m-0 max-h-36 overflow-auto rounded-inner glaze-on-dark bg-glaze-ink p-3.5 font-glaze-mono text-xs leading-relaxed text-glaze-n100">
          <code>{snippet}</code>
        </pre>
      </div>
    </div>
  )
}

export function IconsIndexPage({ hideHeader = false }: { hideHeader?: boolean } = {}) {
  const { locale, isEn, copy } = useIconsCopy()
  const ui = getUi(locale)
  const toast = useToast()

  const [catalog, setCatalog] = React.useState<IconCatalog | null>(catalogCache)
  const items = catalog?.icons ?? []
  const loading = !catalog
  const [error, setError] = React.useState<string | null>(null)

  const [query, setQuery] = React.useState('')
  const [category, setCategory] = React.useState('all')
  const [hueMode, setHueMode] = React.useState<PastelHue | 'semantic'>('semantic')
  const [inspectorHueOverride, setInspectorHueOverride] = React.useState<PastelHue | null>(null)
  const [surface, setSurface] = React.useState<FeatureIconSurface>('soft')
  const [iconPx, setIconPx] = React.useState<24 | 32 | 40>(32)
  const [darkCard, setDarkCard] = React.useState(false)
  const [visibleCount, setVisibleCount] = React.useState(PAGE_SIZE)

  const [selected, setSelected] = React.useState<IconCatalogItem | null>(null)
  const [drawerCodeTab, setDrawerCodeTab] = React.useState<CodeTab>('jsx')
  const [drawerPreviewSize, setDrawerPreviewSize] = React.useState<FeatureIconSize>('lg')
  const [drawerCopied, setDrawerCopied] = React.useState(false)
  const [cliCopied, setCliCopied] = React.useState(false)

  const searchRef = React.useRef<HTMLInputElement | null>(null)
  const sentinelRef = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    if (catalogCache) return
    let alive = true
    fetch(glazeIconsUrl)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json()
      })
      .then((d: IconCatalog) => {
        catalogCache = d
        if (alive) setCatalog(d)
      })
      .catch(() => {
        if (alive) setError(copy.loadError)
      })
    return () => {
      alive = false
    }
  }, [])

  const categoryMap = React.useMemo(() => {
    const m = new Map<string, IconCategory>()
    catalog?.categories.forEach((c) => m.set(c.id, c))
    return m
  }, [catalog])

  const resolveIconHue = React.useCallback(
    (item: IconCatalogItem): PastelHue =>
      hueMode === 'semantic' ? (item.hue ?? categoryMap.get(item.category)?.hue ?? 'sky') : hueMode,
    [hueMode, categoryMap],
  )

  const categoryCounts = React.useMemo(() => {
    const m = new Map<string, number>()
    for (const it of items) {
      m.set(it.category, (m.get(it.category) ?? 0) + 1)
    }
    return m
  }, [items])

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((it) => {
      if (category !== 'all' && it.category !== category) return false
      if (!q) return true
      const cat = categoryMap.get(it.category)
      return (
        it.name.includes(q) ||
        it.zh.includes(q) ||
        it.exportName.toLowerCase().includes(q) ||
        it.category.includes(q) ||
        (cat && (cat.cn.includes(q) || cat.en.toLowerCase().includes(q))) ||
        it.words.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [items, category, query, categoryMap])

  React.useEffect(() => {
    setVisibleCount(PAGE_SIZE)
  }, [filtered])

  // Keyboard shortcuts: "/" focuses search, Escape clears
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const inInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      if (e.key === '/' && !inInput && !e.metaKey && !e.ctrlKey) {
        e.preventDefault()
        searchRef.current?.focus()
      } else if (e.key === 'Escape' && inInput && document.activeElement === searchRef.current) {
        setQuery('')
        searchRef.current?.blur()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  // Infinite scroll sentinel
  React.useEffect(() => {
    const node = sentinelRef.current
    if (!node || visibleCount >= filtered.length) return
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((v) => Math.min(v + PAGE_SIZE, filtered.length))
        }
      },
      { rootMargin: '360px' },
    )
    obs.observe(node)
    return () => obs.disconnect()
  }, [visibleCount, filtered.length])

  const copyText = React.useCallback(
    (text: string, label: string) => {
      navigator.clipboard?.writeText(text).catch(() => {})
      toast({ title: copy.copied(label), status: 'normal' })
    },
    [toast, copy],
  )

  const handleSelect = React.useCallback((item: IconCatalogItem) => {
    setSelected(item)
    setInspectorHueOverride(null)
    setDrawerCopied(false)
  }, [])

  const handleQuickCopy = React.useCallback(
    (item: IconCatalogItem, hue: PastelHue) => {
      const jsx = buildCodeSnippet('jsx', item, hue, surface, 'lg', darkCard)
      copyText(jsx, `${item.exportName} JSX`)
    },
    [surface, darkCard, copyText],
  )

  const handleDownloadSvg = React.useCallback(
    (item: IconCatalogItem, hue: PastelHue) => {
      const svg = buildStaticSvg(item, hue, darkCard)
      const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${item.name}.svg`
      a.click()
      URL.revokeObjectURL(url)
      toast({ title: copy.downloaded(`${item.name}.svg`), status: 'normal' })
    },
    [darkCard, toast, copy],
  )

  const copyCli = () => {
    const cmd = 'npx shadcn@latest add @glaze/feature-icon'
    navigator.clipboard?.writeText(cmd).catch(() => {})
    setCliCopied(true)
    toast({ title: ui.common.copiedCommandToast, description: cmd, status: 'normal' })
    window.setTimeout(() => setCliCopied(false), 1500)
  }

  const activeHue = selected
    ? (inspectorHueOverride ?? resolveIconHue(selected))
    : 'sky'

  return (
    <div className="min-h-screen bg-glaze-canvas text-glaze-n900">
      {!hideHeader && <SiteHeader />}

      <main className="mx-auto flex max-w-[1440px] flex-col gap-5 px-4 pt-8 pb-24 sm:px-6">
        {/* Top Compact Header */}
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-baseline gap-3">
              <h1 className="m-0 font-glaze-display text-3xl leading-10 font-semibold tracking-tight text-glaze-sky-900">
                {copy.title}
              </h1>
              <a
                href={localizePath('/docs/icons', locale)}
                className="inline-flex items-center gap-1 rounded-full bg-glaze-n0 px-3 py-1 text-xs font-medium text-glaze-periwinkle-700 no-underline transition-colors hover:bg-glaze-periwinkle-100"
              >
                {copy.usage}
                <ArrowRight size={12} weight="bold" />
              </a>
              <button
                type="button"
                onClick={copyCli}
                className="hidden cursor-pointer items-center gap-1.5 rounded-full bg-glaze-n0 px-3 py-1 font-glaze-mono text-xs font-medium text-glaze-n700 transition-colors hover:bg-glaze-n100 hover:text-glaze-n900 md:inline-flex"
              >
                {cliCopied ? (
                  <Check size={12} weight="bold" className="text-glaze-mint-500" />
                ) : (
                  <TerminalWindow size={13} />
                )}
                npx shadcn@latest add @glaze/feature-icon
              </button>
            </div>
          </div>

        </header>

        {/* Sticky Control Toolbar */}
        <div className="sticky top-15 z-30 -mx-4 bg-glaze-canvas/95 px-4 py-2.5 sm:-mx-6 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-[22px] bg-glaze-n0 px-3.5 py-2.5">
            {/* Search */}
            <div className="w-full sm:w-64">
              <InputGroup size="sm">
                <InputGroupAddon>
                  <MagnifyingGlass size={15} />
                </InputGroupAddon>
                <InputGroupInput
                  ref={searchRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={copy.searchPlaceholder}
                />
                <InputGroupAddon align="inline-end">
                  {query ? (
                    <button
                      type="button"
                      aria-label={copy.clearSearch}
                      onClick={() => setQuery('')}
                      className="cursor-pointer text-glaze-n500 hover:text-glaze-n900"
                    >
                      <X size={13} />
                    </button>
                  ) : (
                    <kbd className="hidden rounded bg-glaze-n100 px-1.5 py-0.5 font-glaze-mono text-2xs font-medium text-glaze-n700 sm:inline">
                      /
                    </kbd>
                  )}
                </InputGroupAddon>
              </InputGroup>
            </div>

            {/* PastelHue Swatches */}
            <div className="flex items-center gap-1.5" role="group" aria-label={copy.iconColorAria}>
              <button
                type="button"
                onClick={() => {
                  setHueMode('semantic')
                  setInspectorHueOverride(null)
                }}
                title={copy.autoColorTitle}
                className={cn(
                  'inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2.5 text-xs font-medium transition-colors',
                  hueMode === 'semantic'
                    ? 'bg-glaze-inverse text-glaze-on-inverse'
                    : 'bg-glaze-n25 text-glaze-n700 hover:bg-glaze-n100',
                )}
              >
                <Sparkle size={12} weight="fill" />
                {copy.multicolor}
              </button>
              {HUE_LIST.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => {
                    setHueMode(h.id)
                    setInspectorHueOverride(null)
                  }}
                  title={isEn ? h.en : `${h.cn} (${h.id})`}
                  aria-label={isEn ? h.en : h.cn}
                  className={cn(
                    'h-5 w-5 cursor-pointer rounded-full transition-transform hover:scale-115',
                    hueMode === h.id && 'ring-2 ring-glaze-n900 ring-offset-2 ring-offset-white',
                  )}
                  style={{
                    background: `linear-gradient(135deg, ${h[300]} 0%, ${h[500]} 100%)`,
                  }}
                />
              ))}
            </div>

            {/* Surface, Size, Dark, Motion */}
            <div className="flex flex-wrap items-center gap-1.5">
              <div className="inline-flex rounded-full bg-glaze-n25 p-0.5">
                {(
                  [
                    ['soft', copy.surfaces.soft],
                    ['tinted', copy.surfaces.tinted],
                    ['solid', copy.surfaces.solid],
                    ['circle', copy.surfaces.circle],
                    ['none', copy.surfaces.none],
                  ] as [FeatureIconSurface, string][]
                ).map(([v, lbl]) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setSurface(v)}
                    className={cn(
                      'h-7 cursor-pointer rounded-full px-2.5 text-xs font-medium transition-colors',
                      surface === v
                        ? 'bg-glaze-sky-900 text-glaze-on-inverse'
                        : 'text-glaze-n700 hover:text-glaze-n900',
                    )}
                  >
                    {lbl}
                  </button>
                ))}
              </div>

              <div className="hidden rounded-full bg-glaze-n25 p-0.5 sm:inline-flex">
                {([24, 32, 40] as const).map((px) => (
                  <button
                    key={px}
                    type="button"
                    onClick={() => setIconPx(px)}
                    className={cn(
                      'h-7 cursor-pointer rounded-full px-2 font-glaze-mono text-2xs font-medium transition-colors',
                      iconPx === px
                        ? 'bg-glaze-n0 text-glaze-sky-900'
                        : 'text-glaze-n600 hover:text-glaze-n900',
                    )}
                  >
                    {px}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setDarkCard((d) => !d)}
                aria-label={copy.toggleBackgroundAria}
                title={darkCard ? copy.lightBackground : copy.darkBackground}
                className={cn(
                  'inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors',
                  darkCard
                    ? 'bg-glaze-inverse text-glaze-on-inverse'
                    : 'bg-glaze-n25 text-glaze-n700 hover:bg-glaze-n100',
                )}
              >
                {darkCard ? <Moon size={14} weight="fill" /> : <Sun size={14} weight="fill" />}
              </button>

            </div>
          </div>
        </div>

        {/* Mobile Category Strip (< lg) */}
        {catalog && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:hidden">
            <button
              type="button"
              onClick={() => setCategory('all')}
              className={cn(
                'shrink-0 cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium',
                category === 'all' ? 'bg-glaze-sky-900 text-glaze-on-inverse' : 'bg-glaze-n0 text-glaze-n700',
              )}
            >
              {copy.all(items.length)}
            </button>
            {catalog.categories.map((cat) => {
              const count = categoryCounts.get(cat.id) ?? 0
              if (count === 0) return null
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={cn(
                    'shrink-0 cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium',
                    category === cat.id
                      ? 'bg-glaze-sky-900 font-semibold text-glaze-on-inverse'
                      : 'bg-glaze-n0 text-glaze-n700',
                  )}
                >
                  {isEn ? cat.en : cat.cn} ({count})
                </button>
              )
            })}
          </div>
        )}

        {/* Main 3-Column Workspace */}
        <div className="flex items-start gap-5">
          {/* Left Sticky Category Rail (lg+) */}
          <aside className="sticky top-[132px] hidden w-[204px] shrink-0 lg:block">
            <ScrollArea className="max-h-[calc(100vh-152px)] rounded-tile shadow-glaze-tile bg-glaze-n0 [&_[data-slot=scroll-area-scrollbar]]:my-4 [&_[data-slot=scroll-area-scrollbar]]:mr-1 [&_[data-slot=scroll-area-scrollbar]]:w-1 [&_[data-slot=scroll-area-thumb]]:bg-glaze-n300/80 [&_[data-slot=scroll-area-viewport]]:max-h-[calc(100vh-152px)]">
              <div className="flex flex-col gap-0.5 p-2.5">
                <button
                  type="button"
                  onClick={() => setCategory('all')}
                  className={cn(
                    'flex cursor-pointer items-center justify-between rounded-[14px] px-3 py-2 text-sm transition-colors',
                    category === 'all'
                      ? 'bg-glaze-periwinkle-50 font-bold text-glaze-periwinkle-900'
                      : 'font-medium text-glaze-n700 hover:bg-glaze-n25 hover:text-glaze-n900',
                  )}
                >
                  <span>{copy.allCategories}</span>
                  <span className="font-glaze-mono text-2xs opacity-65 tabular-nums">
                    {items.length}
                  </span>
                </button>
                {catalog?.categories.map((cat) => {
                  const count = categoryCounts.get(cat.id) ?? 0
                  if (count === 0) return null
                  const active = category === cat.id
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategory(cat.id)}
                      className={cn(
                        'flex cursor-pointer items-center justify-between rounded-[14px] px-3 py-1.5 text-sm transition-colors',
                        active
                          ? 'bg-glaze-periwinkle-50 font-bold text-glaze-periwinkle-900'
                          : 'font-medium text-glaze-n700 hover:bg-glaze-n25 hover:text-glaze-n900',
                      )}
                    >
                      <span className="truncate">{isEn ? cat.en : cat.cn}</span>
                      <span className="font-glaze-mono text-2xs opacity-60 tabular-nums">
                        {count}
                      </span>
                    </button>
                  )
                })}
              </div>
            </ScrollArea>
          </aside>

          {/* Center Icon Grid Stage */}
          <section
            className={cn(
              'min-w-0 flex-1 rounded-tile p-4 transition-colors sm:p-5',
              darkCard ? 'dark' : 'light',
              'bg-glaze-n0 text-glaze-n900',
            )}
          >
            {error ? (
              <div className="py-16 text-center text-sm text-glaze-coral-700">{error}</div>
            ) : loading ? (
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7 xl:grid-cols-8 2xl:grid-cols-9">
                {Array.from({ length: 45 }).map((_, i) => (
                  <div key={i} className="flex flex-col items-center gap-2 py-3">
                    <Skeleton shape="box" className="h-14 w-14" />
                    <Skeleton className="h-2.5 w-12" />
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <EmptyState className="py-20">
                <EmptyStateIcon hue="periwinkle" />
                <EmptyStateTitle>{copy.empty}</EmptyStateTitle>
                <EmptyStateActions>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      setQuery('')
                      setCategory('all')
                    }}
                  >
                    {copy.resetFilters}
                  </Button>
                </EmptyStateActions>
              </EmptyState>
            ) : (
              <>
                <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7 xl:grid-cols-8 2xl:grid-cols-9">
                  {filtered.slice(0, visibleCount).map((item) => (
                    <IconGridCell
                      key={item.name}
                      item={item}
                      icon={iconComponent(item, categoryMap.get(item.category)?.hue ?? 'sky')}
                      hue={resolveIconHue(item)}
                      surface={surface}
                      iconPx={iconPx}
                      selected={selected?.name === item.name}
                      onSelect={handleSelect}
                      onQuickCopy={handleQuickCopy}
                    />
                  ))}
                </div>

                {visibleCount < filtered.length && (
                  <div
                    ref={sentinelRef}
                    className="mt-6 flex items-center justify-center gap-2.5 pt-2"
                  >
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() =>
                        setVisibleCount((v) => Math.min(v + PAGE_SIZE * 2, filtered.length))
                      }
                    >
                      {copy.loadMore(filtered.length - visibleCount)}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setVisibleCount(filtered.length)}
                    >
                      {copy.showAll}
                    </Button>
                  </div>
                )}
              </>
            )}
          </section>
        </div>

        <p className="m-0 text-center text-xs text-glaze-n600">
          {copy.creditPrefix}{' '}
          <a
            href="https://github.com/kubai087/kubai-icons"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-glaze-n700 underline decoration-glaze-n300 underline-offset-2 hover:text-glaze-n900"
          >
            Kubai Icons
          </a>
          {copy.creditSuffix}
        </p>
      </main>

      {/* Bottom Inspector Drawer */}
      <Drawer
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null)
        }}
        swipeDirection="down"
      >
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>
              {selected ? (isEn ? selected.exportName : `${selected.zh} · ${selected.exportName}`) : copy.details}
            </DrawerTitle>
            {selected && (
              <DrawerDescription>
                {selected.name} ·{' '}
                {(isEn ? categoryMap.get(selected.category)?.en : categoryMap.get(selected.category)?.cn) ?? selected.category}
              </DrawerDescription>
            )}
          </DrawerHeader>
          <DrawerBody>
            {selected && (
              <InspectorDrawerContent
                item={selected}
                icon={iconComponent(selected, categoryMap.get(selected.category)?.hue ?? 'sky')}
                hue={activeHue}
                onChangeHue={setInspectorHueOverride}
                surface={surface}
                darkCard={darkCard}
                codeTab={drawerCodeTab}
                onChangeCodeTab={setDrawerCodeTab}
                previewSize={drawerPreviewSize}
                onChangePreviewSize={setDrawerPreviewSize}
              />
            )}
          </DrawerBody>
          {selected && (
            <DrawerFooter>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => handleDownloadSvg(selected, activeHue)}
              >
                <DownloadSimple size={14} weight="bold" />
                {copy.downloadSvg}
              </Button>
              <Button
                size="sm"
                onClick={() => {
                  const text = buildCodeSnippet(
                    drawerCodeTab,
                    selected,
                    activeHue,
                    surface,
                    drawerPreviewSize,
                    darkCard,
                  )
                  copyText(text, `${selected.exportName} ${drawerCodeTab === 'install' ? copy.installCommand : drawerCodeTab.toUpperCase()}`)
                  setDrawerCopied(true)
                  window.setTimeout(() => setDrawerCopied(false), 1400)
                }}
              >
                {drawerCopied ? <Check size={14} weight="bold" /> : <Copy size={14} weight="bold" />}
                {drawerCopied
                  ? copy.copiedShort
                  : drawerCodeTab === 'install'
                    ? copy.copyCommand
                    : copy.copyFormat(drawerCodeTab.toUpperCase())}
              </Button>
            </DrawerFooter>
          )}
        </DrawerContent>
      </Drawer>
    </div>
  )
}
