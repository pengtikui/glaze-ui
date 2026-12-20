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
import { HUE_HEX, HUE_LIST, HUE_PALETTES, type Hue } from '@/lib/tokens'

type CodeTab = 'jsx' | 'install' | 'svg'

interface IconCategory {
  id: string
  en: string
  cn: string
  hue: Hue
}

interface IconCatalogItem {
  name: string
  exportName: string
  zh: string
  category: string
  /** 图标自己的默认颜色，没有时用分类的颜色 */
  hue?: Hue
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

function iconComponent(item: IconCatalogItem, defaultHue: Hue): GlazeIconComponent {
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
function buildStaticSvg(item: IconCatalogItem, hue: Hue, dark: boolean, px = 48) {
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
  hue: Hue,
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
  hue: Hue
  surface: FeatureIconSurface
  iconPx: number
  selected: boolean
  onSelect: (item: IconCatalogItem) => void
  onQuickCopy: (item: IconCatalogItem, hue: Hue) => void
}) {
  // 整个格子悬停或用键盘聚焦时播放图标的动效
  const [hot, setHot] = React.useState(false)
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      onDoubleClick={() => onQuickCopy(item, hue)}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHot(true)}
      onPointerLeave={() => setHot(false)}
      onFocus={(e) => e.currentTarget.matches(':focus-visible') && setHot(true)}
      onBlur={() => setHot(false)}
      title={`${item.zh} · ${item.exportName}`}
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
          'w-full truncate font-glaze-mono text-[11px] leading-tight',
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
  hue: Hue
  onChangeHue: (h: Hue) => void
  surface: FeatureIconSurface
  darkCard: boolean
  codeTab: CodeTab
  onChangeCodeTab: (tab: CodeTab) => void
  previewSize: FeatureIconSize
  onChangePreviewSize: (sz: FeatureIconSize) => void
}) {
  const p = HUE_PALETTES[hue]
  const Icon = icon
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
            <span className="text-[11px] font-medium text-glaze-n600">浅色</span>
          </div>
          <div className="dark flex flex-col items-center justify-center gap-2 rounded-inner bg-glaze-n0 py-4 text-glaze-n900">
            <FeatureIcon icon={icon} hue={hue} surface={surface} size={previewSize} />
            <span className="flex items-center gap-2">
              <Icon hue={hue} size={24} />
              <Icon hue={hue} size={16} />
            </span>
            <span className="text-[11px] font-medium text-glaze-n600">深色</span>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-inner bg-glaze-n25 p-3.5">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-semibold text-glaze-n700">颜色 · {p.cn}</span>
              <span className="font-glaze-mono text-[11px] text-glaze-n600">{hue}</span>
            </div>
            <div className="flex items-center justify-between gap-1">
              {HUE_LIST.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => onChangeHue(h.id)}
                  title={`${h.cn} (${h.id})`}
                  aria-label={h.cn}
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
            <span className="text-[12px] font-semibold text-glaze-n700">尺寸</span>
            <div className="flex items-center gap-1">
              {(['md', 'lg', 'xl'] as FeatureIconSize[]).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => onChangePreviewSize(sz)}
                  className={cn(
                    'h-6 cursor-pointer rounded-full px-2.5 font-glaze-mono text-[11px] font-semibold uppercase transition-colors',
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
                ['install', '安装'],
                ['svg', 'SVG'],
              ] as [CodeTab, string][]
            ).map(([t, label]) => (
              <button
                key={t}
                type="button"
                onClick={() => onChangeCodeTab(t)}
                className={cn(
                  'h-7 cursor-pointer rounded-full px-3 text-[11px] font-semibold transition-colors',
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
                  className="rounded-full bg-glaze-n25 px-2 py-0.5 text-[11px] text-glaze-n600"
                >
                  {word}
                </span>
              ))}
            </div>
          )}
        </div>

        <pre className="m-0 max-h-36 overflow-auto rounded-inner glaze-on-dark bg-glaze-ink p-3.5 font-glaze-mono text-[12px] leading-relaxed text-glaze-n100">
          <code>{snippet}</code>
        </pre>
      </div>
    </div>
  )
}

export function IconsIndexPage({ hideHeader = false }: { hideHeader?: boolean } = {}) {
  const toast = useToast()

  const [catalog, setCatalog] = React.useState<IconCatalog | null>(catalogCache)
  const items = catalog?.icons ?? []
  const loading = !catalog
  const [error, setError] = React.useState<string | null>(null)

  const [query, setQuery] = React.useState('')
  const [category, setCategory] = React.useState('all')
  const [hueMode, setHueMode] = React.useState<Hue | 'semantic'>('semantic')
  const [inspectorHueOverride, setInspectorHueOverride] = React.useState<Hue | null>(null)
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
        if (alive) setError('图标加载失败，请先运行 pnpm run build:registry')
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
    (item: IconCatalogItem): Hue =>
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
      toast({ title: `已复制 ${label}`, status: 'normal' })
    },
    [toast],
  )

  const handleSelect = React.useCallback((item: IconCatalogItem) => {
    setSelected(item)
    setInspectorHueOverride(null)
    setDrawerCopied(false)
  }, [])

  const handleQuickCopy = React.useCallback(
    (item: IconCatalogItem, hue: Hue) => {
      const jsx = buildCodeSnippet('jsx', item, hue, surface, 'lg', darkCard)
      copyText(jsx, `${item.exportName} JSX`)
    },
    [surface, darkCard, copyText],
  )

  const handleDownloadSvg = React.useCallback(
    (item: IconCatalogItem, hue: Hue) => {
      const svg = buildStaticSvg(item, hue, darkCard)
      const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${item.name}.svg`
      a.click()
      URL.revokeObjectURL(url)
      toast({ title: `已下载 ${item.name}.svg`, status: 'normal' })
    },
    [darkCard, toast],
  )

  const copyCli = () => {
    const cmd = 'npx shadcn@latest add @glaze/feature-icon'
    navigator.clipboard?.writeText(cmd).catch(() => {})
    setCliCopied(true)
    toast({ title: '已复制安装命令', description: cmd, status: 'normal' })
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
              <h1 className="m-0 font-glaze-display text-[34px] leading-10 font-semibold tracking-[-0.015em] text-glaze-sky-900">
                图标
              </h1>
              <a
                href="/docs/icons"
                className="inline-flex items-center gap-1 rounded-full bg-glaze-n0 px-3 py-1 text-[12px] font-semibold text-glaze-periwinkle-700 no-underline transition-colors hover:bg-glaze-periwinkle-100"
              >
                用法
                <ArrowRight size={12} weight="bold" />
              </a>
              <button
                type="button"
                onClick={copyCli}
                className="hidden cursor-pointer items-center gap-1.5 rounded-full bg-glaze-n0 px-3 py-1 font-glaze-mono text-[12px] font-medium text-glaze-n700 transition-colors hover:bg-glaze-n100 hover:text-glaze-n900 md:inline-flex"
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
                  placeholder="搜索图标"
                />
                <InputGroupAddon align="inline-end">
                  {query ? (
                    <button
                      type="button"
                      aria-label="清空搜索"
                      onClick={() => setQuery('')}
                      className="cursor-pointer text-glaze-n500 hover:text-glaze-n900"
                    >
                      <X size={13} />
                    </button>
                  ) : (
                    <kbd className="hidden rounded bg-glaze-n100 px-1.5 py-0.5 font-glaze-mono text-[10px] font-semibold text-glaze-n700 sm:inline">
                      /
                    </kbd>
                  )}
                </InputGroupAddon>
              </InputGroup>
            </div>

            {/* Hue Swatches */}
            <div className="flex items-center gap-1.5" role="group" aria-label="图标颜色">
              <button
                type="button"
                onClick={() => {
                  setHueMode('semantic')
                  setInspectorHueOverride(null)
                }}
                title="按分类自动配色"
                className={cn(
                  'inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2.5 text-[12px] font-semibold transition-colors',
                  hueMode === 'semantic'
                    ? 'bg-glaze-inverse text-glaze-on-inverse'
                    : 'bg-glaze-n25 text-glaze-n700 hover:bg-glaze-n100',
                )}
              >
                <Sparkle size={12} weight="fill" />
                多彩
              </button>
              {HUE_LIST.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => {
                    setHueMode(h.id)
                    setInspectorHueOverride(null)
                  }}
                  title={`${h.cn} (${h.id})`}
                  aria-label={h.cn}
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
                    ['soft', '灰底'],
                    ['tinted', '彩底'],
                    ['solid', '实色'],
                    ['circle', '圆底'],
                    ['none', '无底'],
                  ] as [FeatureIconSurface, string][]
                ).map(([v, lbl]) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setSurface(v)}
                    className={cn(
                      'h-7 cursor-pointer rounded-full px-2.5 text-[12px] font-semibold transition-colors',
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
                      'h-7 cursor-pointer rounded-full px-2 font-glaze-mono text-[11px] font-semibold transition-colors',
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
                aria-label="切换预览背景"
                title={darkCard ? '浅色背景' : '深色背景'}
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
                'shrink-0 cursor-pointer rounded-full px-3 py-1.5 text-[12px] font-semibold',
                category === 'all' ? 'bg-glaze-sky-900 text-glaze-on-inverse' : 'bg-glaze-n0 text-glaze-n700',
              )}
            >
              全部 ({items.length})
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
                    'shrink-0 cursor-pointer rounded-full px-3 py-1.5 text-[12px] font-medium',
                    category === cat.id
                      ? 'bg-glaze-sky-900 font-semibold text-glaze-on-inverse'
                      : 'bg-glaze-n0 text-glaze-n700',
                  )}
                >
                  {cat.cn} ({count})
                </button>
              )
            })}
          </div>
        )}

        {/* Main 3-Column Workspace */}
        <div className="flex items-start gap-5">
          {/* Left Sticky Category Rail (lg+) */}
          <aside className="sticky top-[132px] hidden w-[204px] shrink-0 lg:block">
            <ScrollArea className="max-h-[calc(100vh-152px)] rounded-tile bg-glaze-n0 [&_[data-slot=scroll-area-scrollbar]]:my-4 [&_[data-slot=scroll-area-scrollbar]]:mr-1 [&_[data-slot=scroll-area-scrollbar]]:w-1 [&_[data-slot=scroll-area-thumb]]:bg-glaze-n300/80 [&_[data-slot=scroll-area-viewport]]:max-h-[calc(100vh-152px)]">
              <div className="flex flex-col gap-0.5 p-2.5">
                <button
                  type="button"
                  onClick={() => setCategory('all')}
                  className={cn(
                    'flex cursor-pointer items-center justify-between rounded-[14px] px-3 py-2 text-[13px] transition-colors',
                    category === 'all'
                      ? 'bg-glaze-periwinkle-50 font-bold text-glaze-periwinkle-900'
                      : 'font-medium text-glaze-n700 hover:bg-glaze-n25 hover:text-glaze-n900',
                  )}
                >
                  <span>全部分类</span>
                  <span className="font-glaze-mono text-[11px] opacity-65 tabular-nums">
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
                        'flex cursor-pointer items-center justify-between rounded-[14px] px-3 py-1.5 text-[13px] transition-colors',
                        active
                          ? 'bg-glaze-periwinkle-50 font-bold text-glaze-periwinkle-900'
                          : 'font-medium text-glaze-n700 hover:bg-glaze-n25 hover:text-glaze-n900',
                      )}
                    >
                      <span className="truncate">{cat.cn}</span>
                      <span className="font-glaze-mono text-[11px] opacity-60 tabular-nums">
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
              <div className="py-16 text-center text-[14px] text-glaze-coral-700">{error}</div>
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
                <EmptyStateTitle>没有找到图标</EmptyStateTitle>
                <EmptyStateActions>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      setQuery('')
                      setCategory('all')
                    }}
                  >
                    重置筛选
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
                      加载更多（剩余 {filtered.length - visibleCount}）
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setVisibleCount(filtered.length)}
                    >
                      展开全部
                    </Button>
                  </div>
                )}
              </>
            )}
          </section>
        </div>

        <p className="m-0 text-center text-[12px] text-glaze-n600">
          画法、工具和分类参考{' '}
          <a
            href="https://github.com/kubai087/kubai-icons"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-glaze-n700 underline decoration-glaze-n300 underline-offset-2 hover:text-glaze-n900"
          >
            Kubai Icons
          </a>
          （MIT License，© 2026 Kubai087 and the Kubai Icons contributors）；图标清单对照了 Lucide、Tabler
          Icons 和 Phosphor Icons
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
            <DrawerTitle>{selected ? `${selected.zh} · ${selected.exportName}` : '图标详情'}</DrawerTitle>
            {selected && (
              <DrawerDescription>
                {selected.name} · {categoryMap.get(selected.category)?.cn ?? selected.category}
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
                下载 SVG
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
                  copyText(text, `${selected.exportName} ${drawerCodeTab === 'install' ? '安装命令' : drawerCodeTab.toUpperCase()}`)
                  setDrawerCopied(true)
                  window.setTimeout(() => setDrawerCopied(false), 1400)
                }}
              >
                {drawerCopied ? <Check size={14} weight="bold" /> : <Copy size={14} weight="bold" />}
                {drawerCopied ? '已复制' : drawerCodeTab === 'install' ? '复制命令' : `复制 ${drawerCodeTab.toUpperCase()}`}
              </Button>
            </DrawerFooter>
          )}
        </DrawerContent>
      </Drawer>
    </div>
  )
}
