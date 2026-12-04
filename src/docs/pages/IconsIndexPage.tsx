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
import type { KubaiIconData } from 'kubai-icons'
import { Button } from '@/components/ui/button'
import { Drawer } from '@/components/ui/drawer'
import {
  GlazeIcon,
  type GlazeIconSize,
  type GlazeIconSurface,
} from '@/components/ui/glaze-icon'
import { Input } from '@/components/ui/input'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { useToast } from '@/components/ui/toast'
import { SiteHeader } from '@/docs/components/SiteHeader'
import { HUE_LIST, HUE_PALETTES, type Hue } from '@/lib/tokens'

type KubaiStyle = 'duotone' | 'layered' | 'line'
type CodeTab = 'jsx' | 'import' | 'svg'

interface KubaiCategory {
  id: string
  en: string
  cn: string
}

interface KubaiMeta {
  version: string
  license: string
  counts: {
    duotone: number
    line: number
    layered: number
    total: number
  }
  categories: KubaiCategory[]
}

interface KubaiCatalogItem {
  name: string
  exportName: string
  category: string
  tags: string[]
  markup: string
  viewBox: string
  style: KubaiStyle
  moves?: Record<string, unknown>
  ms?: number
  tone?: string
  badge?: string
  base?: string
}

const CATEGORY_DEFAULT_HUE: Record<string, Hue> = {
  files: 'sky',
  text: 'lemon',
  interface: 'lilac',
  layout: 'periwinkle',
  arrows: 'sky',
  communication: 'mint',
  people: 'peach',
  security: 'lilac',
  devices: 'periwinkle',
  media: 'rose',
  charts: 'aqua',
  commerce: 'peach',
  time: 'sky',
  weather: 'sky',
  nature: 'mint',
  home: 'rose',
  food: 'peach',
  travel: 'aqua',
  transport: 'coral',
  tools: 'coral',
  development: 'periwinkle',
  science: 'aqua',
  education: 'lemon',
  health: 'mint',
  sports: 'coral',
  shapes: 'lilac',
}

const IMPORT_PATH: Record<KubaiStyle, string> = {
  duotone: 'kubai-icons-react/duotone',
  layered: 'kubai-icons-react',
  line: 'kubai-icons-react/line',
}

const STYLE_CN: Record<KubaiStyle, string> = {
  duotone: '双色面性',
  layered: '层叠动态',
  line: '线性',
}

const PAGE_SIZE = 120
const styleCache = new Map<KubaiStyle, KubaiCatalogItem[]>()

function resolveIconHue(category: string, hueMode: Hue | 'semantic'): Hue {
  return hueMode === 'semantic' ? (CATEGORY_DEFAULT_HUE[category] ?? 'sky') : hueMode
}

function toDuotoneData(item: KubaiCatalogItem): KubaiIconData {
  return {
    name: item.name,
    markup: item.markup,
    viewBox: item.viewBox,
    style: 'duotone',
    moves: item.moves,
    ms: item.ms,
    tone: item.tone,
    tap: false,
  } as unknown as KubaiIconData
}

function buildStaticSvg(item: KubaiCatalogItem, hue: Hue, dark: boolean, px = 32) {
  const p = HUE_PALETTES[hue]
  const accent = dark ? '#FFFFFF' : p[500]
  const soft = p[300]
  const cleanMarkup = item.markup
    .replace(/__K__/g, `glaze-${item.name}`)
    .replace(/var\(--kd-b,color-mix\(in srgb,currentColor 40%,#fff\)\)/g, soft)
    .replace(/var\(--kl-light,[^)]+\)/g, soft)
    .replace(/var\(--kl-fill,[^)]+\)/g, p[100])
    .replace(/var\(--ki-b,\s*currentColor\)/g, accent)
    .replace(/currentColor/g, accent)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${item.viewBox}" width="${px}" height="${px}" fill="none">${cleanMarkup}</svg>`
}

function buildCodeSnippet(
  tab: CodeTab,
  item: KubaiCatalogItem,
  hue: Hue,
  surface: GlazeIconSurface,
  size: GlazeIconSize,
  motion: boolean,
  dark: boolean,
) {
  const pkg = IMPORT_PATH[item.style]
  if (tab === 'import') {
    return `import { ${item.exportName} } from '${pkg}'`
  }
  if (tab === 'svg') {
    return buildStaticSvg(item, hue, dark, 32)
  }
  const props: string[] = [`icon={${item.exportName}}`, `hue="${hue}"`]
  if (surface !== 'soft') props.push(`surface="${surface}"`)
  if (size !== 'md') props.push(`size="${size}"`)
  if (!motion) props.push('trigger="none"')
  return `import { ${item.exportName} } from '${pkg}'
import { GlazeIcon } from '@/components/ui/glaze-icon'

<GlazeIcon ${props.join(' ')} />`
}

const IconGridCell = React.memo(function IconGridCell({
  item,
  hue,
  surface,
  iconPx,
  dark,
  motion,
  selected,
  onSelect,
  onQuickCopy,
}: {
  item: KubaiCatalogItem
  hue: Hue
  surface: GlazeIconSurface
  iconPx: number
  dark: boolean
  motion: boolean
  selected: boolean
  onSelect: (item: KubaiCatalogItem) => void
  onQuickCopy: (item: KubaiCatalogItem, hue: Hue) => void
}) {
  const p = HUE_PALETTES[hue]
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const useLiveDuotone = item.style === 'duotone' && motion

  const iconData = React.useMemo(
    () => (useLiveDuotone ? toDuotoneData(item) : null),
    [item, useLiveDuotone],
  )

  const staticHtml = React.useMemo(
    () => (useLiveDuotone ? '' : item.markup.replace(/__K__/g, `k${uid}`)),
    [item.markup, uid, useLiveDuotone],
  )

  const boxSize = Math.round(iconPx * 1.85)
  const boxRadius = iconPx >= 32 ? 'rounded-inner' : 'rounded-control'
  const boxBg =
    surface === 'none'
      ? 'transparent'
      : dark
        ? 'rgba(255, 255, 255, 0.11)'
        : surface === 'soft'
          ? 'var(--glaze-n25)'
          : p[50]

  const accent = dark && surface === 'none' ? '#FFFFFF' : p[500]

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      onDoubleClick={() => onQuickCopy(item, hue)}
      title={`${item.exportName} · 双击快速复制 JSX`}
      className={cn(
        'group relative flex cursor-pointer flex-col items-center gap-2 rounded-[20px] px-2 py-3 text-center transition-colors',
        selected
          ? dark
            ? 'bg-white/14 ring-2 ring-glaze-periwinkle-300/70'
            : 'bg-glaze-periwinkle-50 ring-2 ring-glaze-periwinkle-500/60'
          : dark
            ? 'hover:bg-white/7'
            : 'hover:bg-glaze-n25',
      )}
    >
      {useLiveDuotone && iconData ? (
        <GlazeIcon
          icon={iconData}
          hue={hue}
          surface={surface}
          size={iconPx}
          onTone={dark ? 'ink' : 'white'}
        />
      ) : (
        <span
          className={cn(
            'inline-flex shrink-0 items-center justify-center transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5',
            surface === 'circle'
              ? 'rounded-full'
              : surface !== 'none' && boxRadius,
          )}
          style={{
            width: surface === 'none' ? iconPx : boxSize,
            height: surface === 'none' ? iconPx : boxSize,
            backgroundColor: boxBg,
          }}
        >
          <svg
            viewBox={item.viewBox}
            width={iconPx}
            height={iconPx}
            fill="none"
            overflow="visible"
            aria-hidden="true"
            style={
              {
                color: accent,
                '--kd-b': p[300],
                '--kl-light': p[300],
                '--kl-fill': p[100],
              } as React.CSSProperties
            }
            dangerouslySetInnerHTML={{ __html: staticHtml }}
          />
        </span>
      )}
      <span
        className={cn(
          'w-full truncate font-glaze-mono text-[11px] leading-tight',
          selected
            ? dark
              ? 'font-bold text-white'
              : 'font-bold text-glaze-periwinkle-900'
            : dark
              ? 'text-white/70'
              : 'text-glaze-n700',
        )}
      >
        {item.name}
      </span>
    </button>
  )
})

function InspectorDrawerContent({
  item,
  hue,
  onChangeHue,
  surface,
  motion,
  darkCard,
  codeTab,
  onChangeCodeTab,
  previewSize,
  onChangePreviewSize,
}: {
  item: KubaiCatalogItem
  hue: Hue
  onChangeHue: (h: Hue) => void
  surface: GlazeIconSurface
  motion: boolean
  darkCard: boolean
  codeTab: CodeTab
  onChangeCodeTab: (tab: CodeTab) => void
  previewSize: GlazeIconSize
  onChangePreviewSize: (sz: GlazeIconSize) => void
}) {
  const [pulseHover, setPulseHover] = React.useState(false)

  const p = HUE_PALETTES[hue]
  const duotoneData = React.useMemo(
    () => (item.style === 'duotone' ? toDuotoneData(item) : null),
    [item],
  )

  const snippet = buildCodeSnippet(
    codeTab,
    item,
    hue,
    surface,
    previewSize,
    motion,
    darkCard,
  )

  const triggerReplay = () => {
    if (item.style !== 'duotone') return
    setPulseHover(true)
    window.setTimeout(() => setPulseHover(false), 680)
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Top Row: Dual Preview + Hue/Size Controls */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={triggerReplay}
            title={item.style === 'duotone' ? '点击重放微动效' : undefined}
            className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-inner bg-glaze-n25 py-4 transition-colors hover:bg-glaze-n150"
          >
            {duotoneData ? (
              <GlazeIcon
                icon={duotoneData}
                hue={hue}
                surface={surface}
                size="xl"
                hover={pulseHover ? true : undefined}
                className={surface === 'soft' ? 'bg-glaze-n0' : undefined}
              />
            ) : (
              <span className="inline-flex h-20 w-20 items-center justify-center rounded-[22px] bg-glaze-n0">
                <svg
                  viewBox={item.viewBox}
                  width={42}
                  height={42}
                  fill="none"
                  overflow="visible"
                  style={
                    {
                      color: p[500],
                      '--kd-b': p[300],
                      '--kl-light': p[300],
                      '--kl-fill': p[100],
                    } as React.CSSProperties
                  }
                  dangerouslySetInnerHTML={{
                    __html: item.markup.replace(/__K__/g, 'ins-light'),
                  }}
                />
              </span>
            )}
            <span className="text-[11px] font-medium text-glaze-n600">浅色预览</span>
          </button>

          <button
            type="button"
            onClick={triggerReplay}
            title={item.style === 'duotone' ? '点击重放微动效' : undefined}
            className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-inner glaze-on-dark bg-glaze-ink py-4 text-white transition-colors hover:brightness-110"
          >
            {duotoneData ? (
              <GlazeIcon
                icon={duotoneData}
                hue={hue}
                surface={surface}
                size="xl"
                onTone="ink"
                hover={pulseHover ? true : undefined}
              />
            ) : (
              <span className="inline-flex h-20 w-20 items-center justify-center rounded-[22px] bg-white/12">
                <svg
                  viewBox={item.viewBox}
                  width={42}
                  height={42}
                  fill="none"
                  overflow="visible"
                  style={
                    {
                      color: p[500],
                      '--kd-b': p[300],
                      '--kl-light': p[300],
                      '--kl-fill': 'rgba(255,255,255,0.16)',
                    } as React.CSSProperties
                  }
                  dangerouslySetInnerHTML={{
                    __html: item.markup.replace(/__K__/g, 'ins-dark'),
                  }}
                />
              </span>
            )}
            <span className="text-[11px] font-medium text-white/65">深墨预览</span>
          </button>
        </div>

        {/* Per-icon Hue Swatches & Size */}
        <div className="flex flex-col justify-between gap-3 rounded-inner bg-glaze-n25 p-3.5">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-semibold text-glaze-n700">色相 · {p.cn}</span>
              <span className="font-glaze-mono text-[11px] text-glaze-n600">
                {p[300]} / {p[500]}
              </span>
            </div>
            <div className="flex items-center justify-between gap-1">
              {HUE_LIST.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => onChangeHue(h.id)}
                  title={`${h.cn} (${h.id})`}
                  aria-label={`切换色相为 ${h.cn}`}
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
            <span className="text-[12px] font-semibold text-glaze-n700">代码尺寸</span>
            <div className="flex items-center gap-1">
              {(['sm', 'md', 'lg', 'xl'] as GlazeIconSize[]).map((sz) => (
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

      {/* Code Tabs + Snippet */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex rounded-full bg-glaze-n50 p-0.5">
            {(
              [
                ['jsx', 'JSX'],
                ['import', 'Import'],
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

          {item.tags.length > 0 && (
            <div className="hidden flex-wrap justify-end gap-1 sm:flex">
              {item.tags.slice(0, 5).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-glaze-n25 px-2 py-0.5 font-glaze-mono text-[10.5px] text-glaze-n600"
                >
                  {tag}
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

  const [meta, setMeta] = React.useState<KubaiMeta | null>(null)
  const [style, setStyle] = React.useState<KubaiStyle>('duotone')
  const [items, setItems] = React.useState<KubaiCatalogItem[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)

  const [query, setQuery] = React.useState('')
  const [category, setCategory] = React.useState('all')
  const [hueMode, setHueMode] = React.useState<Hue | 'semantic'>('semantic')
  const [inspectorHueOverride, setInspectorHueOverride] = React.useState<Hue | null>(null)
  const [surface, setSurface] = React.useState<GlazeIconSurface>('soft')
  const [iconPx, setIconPx] = React.useState<24 | 32 | 40>(32)
  const [darkCard, setDarkCard] = React.useState(false)
  const [motionEnabled, setMotionEnabled] = React.useState(true)
  const [visibleCount, setVisibleCount] = React.useState(PAGE_SIZE)

  const [selected, setSelected] = React.useState<KubaiCatalogItem | null>(null)
  const [drawerCodeTab, setDrawerCodeTab] = React.useState<CodeTab>('jsx')
  const [drawerPreviewSize, setDrawerPreviewSize] = React.useState<GlazeIconSize>('lg')
  const [drawerCopied, setDrawerCopied] = React.useState(false)
  const [cliCopied, setCliCopied] = React.useState(false)

  const searchRef = React.useRef<HTMLInputElement | null>(null)
  const sentinelRef = React.useRef<HTMLDivElement | null>(null)

  // Fetch meta
  React.useEffect(() => {
    let alive = true
    fetch('/data/kubai-meta.json')
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json()
      })
      .then((d: KubaiMeta) => {
        if (alive) setMeta(d)
      })
      .catch(() => {
        if (alive) setError('图标索引加载失败，请先执行 pnpm run build:registry')
      })
    return () => {
      alive = false
    }
  }, [])

  // Fetch active style data
  React.useEffect(() => {
    let alive = true
    const cached = styleCache.get(style)
    if (cached) {
      setItems(cached)
      setLoading(false)
      setVisibleCount(PAGE_SIZE)
      return
    }
    setLoading(true)
    setError(null)
    fetch(`/data/kubai-${style}.json`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json()
      })
      .then((d: KubaiCatalogItem[]) => {
        styleCache.set(style, d)
        if (alive) {
          setItems(d)
          setLoading(false)
          setVisibleCount(PAGE_SIZE)
        }
      })
      .catch(() => {
        if (alive) {
          setError(`加载 kubai-${style}.json 失败`)
          setLoading(false)
        }
      })
    return () => {
      alive = false
    }
  }, [style])

  const categoryMap = React.useMemo(() => {
    const m = new Map<string, KubaiCategory>()
    meta?.categories.forEach((c) => m.set(c.id, c))
    return m
  }, [meta])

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
        it.exportName.toLowerCase().includes(q) ||
        it.category.includes(q) ||
        (cat && (cat.cn.includes(q) || cat.en.toLowerCase().includes(q))) ||
        it.tags.some((t) => t.toLowerCase().includes(q))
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

  const handleSelect = React.useCallback((item: KubaiCatalogItem) => {
    setSelected(item)
    setInspectorHueOverride(null)
    setDrawerCopied(false)
  }, [])

  const handleQuickCopy = React.useCallback(
    (item: KubaiCatalogItem, hue: Hue) => {
      const jsx = buildCodeSnippet('jsx', item, hue, surface, 'lg', motionEnabled, darkCard)
      copyText(jsx, `${item.exportName} JSX`)
    },
    [surface, motionEnabled, darkCard, copyText],
  )

  const handleDownloadSvg = React.useCallback(
    (item: KubaiCatalogItem, hue: Hue) => {
      const svg = buildStaticSvg(item, hue, darkCard, 32)
      const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${item.name}-${item.style}.svg`
      a.click()
      URL.revokeObjectURL(url)
      toast({ title: `已下载 ${item.name}.svg`, status: 'normal' })
    },
    [darkCard, toast],
  )

  const copyCli = () => {
    const cmd = 'npx shadcn@latest add @glaze/glaze-icon'
    navigator.clipboard?.writeText(cmd).catch(() => {})
    setCliCopied(true)
    toast({ title: '已复制安装命令', description: cmd, status: 'normal' })
    window.setTimeout(() => setCliCopied(false), 1500)
  }

  const activeHue = selected
    ? (inspectorHueOverride ?? resolveIconHue(selected.category, hueMode))
    : 'sky'

  return (
    <div className="min-h-screen bg-glaze-canvas text-glaze-n900">
      {!hideHeader && <SiteHeader />}

      <main className="mx-auto flex max-w-[1440px] flex-col gap-5 px-4 pt-8 pb-24 sm:px-6">
        {/* Top Compact Header */}
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-baseline gap-3">
              <h1 className="m-0 font-glaze-display text-[34px] leading-10 font-extrabold tracking-[-0.02em] text-glaze-sky-900">
                图标
              </h1>
              <span className="font-glaze-mono text-[13px] font-semibold text-glaze-n600 tabular-nums">
                {filtered.length} / {meta?.counts.total.toLocaleString() ?? '5,345'}
              </span>
              <a
                href="/docs/icons"
                className="inline-flex items-center gap-1 rounded-full bg-glaze-n0 px-3 py-1 text-[12px] font-semibold text-glaze-periwinkle-700 no-underline transition-colors hover:bg-glaze-periwinkle-100"
              >
                使用规范
                <ArrowRight size={12} weight="bold" />
              </a>
              <button
                type="button"
                onClick={copyCli}
                className="hidden cursor-pointer items-center gap-1.5 rounded-full bg-glaze-n0 px-3 py-1 font-glaze-mono text-[11.5px] font-medium text-glaze-n700 transition-colors hover:bg-glaze-n100 hover:text-glaze-n900 md:inline-flex"
              >
                {cliCopied ? (
                  <Check size={12} weight="bold" className="text-glaze-mint-500" />
                ) : (
                  <TerminalWindow size={13} />
                )}
                npx shadcn@latest add @glaze/glaze-icon
              </button>
            </div>
            <p className="m-0 text-[13.5px] text-glaze-n700">
              全量 Kubai Icons（MIT）适配 Glaze 9 组色板；点击查看详情与复制代码，双击直接复制 JSX。
            </p>
          </div>

          <SegmentedControl
            size="sm"
            value={style}
            onValueChange={(v) => setStyle(v as KubaiStyle)}
            listClassName="bg-glaze-n100"
            ariaLabel="Kubai 图标风格"
            options={[
              { value: 'duotone', label: '双色面性', badge: meta?.counts.duotone ?? 802 },
              { value: 'layered', label: '层叠动态', badge: meta?.counts.layered ?? 3105 },
              { value: 'line', label: '线性', badge: meta?.counts.line ?? 1438 },
            ]}
          />
        </header>

        {/* Sticky Control Toolbar */}
        <div className="sticky top-15 z-30 -mx-4 bg-glaze-canvas/95 px-4 py-2.5 sm:-mx-6 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-[22px] bg-glaze-n0 px-3.5 py-2.5">
            {/* Search */}
            <div className="w-full sm:w-64">
              <Input
                ref={searchRef}
                inputSize="sm"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索图标名称、标签或分类..."
                leadingIcon={<MagnifyingGlass size={15} />}
                trailingElement={
                  query ? (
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
                  )
                }
              />
            </div>

            {/* Hue Swatches */}
            <div className="flex items-center gap-1.5" role="group" aria-label="图标色相">
              <button
                type="button"
                onClick={() => {
                  setHueMode('semantic')
                  setInspectorHueOverride(null)
                }}
                title="语义多彩（按分类自动配色）"
                className={cn(
                  'inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2.5 text-[11.5px] font-semibold transition-colors',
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
                  aria-label={`全部切换为${h.cn}`}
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
                    ['soft', '柔灰'],
                    ['tinted', '柔彩'],
                    ['circle', '圆形'],
                    ['none', '无底'],
                  ] as [GlazeIconSurface, string][]
                ).map(([v, lbl]) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setSurface(v)}
                    className={cn(
                      'h-7 cursor-pointer rounded-full px-2.5 text-[11.5px] font-semibold transition-colors',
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
                aria-label="切换纯白或深墨画布"
                title={darkCard ? '切回纯白底' : '切换深墨底'}
                className={cn(
                  'inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors',
                  darkCard
                    ? 'bg-glaze-inverse text-glaze-on-inverse'
                    : 'bg-glaze-n25 text-glaze-n700 hover:bg-glaze-n100',
                )}
              >
                {darkCard ? <Moon size={14} weight="fill" /> : <Sun size={14} weight="fill" />}
              </button>

              {style === 'duotone' && (
                <button
                  type="button"
                  onClick={() => setMotionEnabled((m) => !m)}
                  className={cn(
                    'h-8 cursor-pointer rounded-full px-3 text-[11.5px] font-semibold transition-colors',
                    motionEnabled
                      ? 'bg-glaze-mint-100 text-glaze-mint-700'
                      : 'bg-glaze-n25 text-glaze-n700',
                  )}
                >
                  动效 {motionEnabled ? '开' : '关'}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Category Strip (< lg) */}
        {meta && (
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
            {meta.categories.map((cat) => {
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
          <aside className="docs-sidebar-scroll sticky top-[132px] hidden max-h-[calc(100vh-152px)] w-[204px] shrink-0 overflow-y-auto pr-1 lg:block">
            <div className="flex flex-col gap-0.5 rounded-tile bg-glaze-n0 p-2.5">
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
              {meta?.categories.map((cat) => {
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
          </aside>

          {/* Center Icon Grid Stage */}
          <section
            className={cn(
              'min-w-0 flex-1 rounded-tile p-4 transition-colors sm:p-5',
              darkCard ? 'glaze-on-dark bg-glaze-ink text-white' : 'bg-glaze-n0 text-glaze-n900',
            )}
          >
            {error ? (
              <div className="py-16 text-center text-[14px] text-glaze-coral-700">{error}</div>
            ) : loading ? (
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7 xl:grid-cols-8 2xl:grid-cols-9">
                {Array.from({ length: 45 }).map((_, i) => (
                  <div key={i} className="flex flex-col items-center gap-2 py-3">
                    <div className="h-14 w-14 animate-pulse rounded-inner bg-glaze-n50" />
                    <div className="h-2.5 w-12 animate-pulse rounded-full bg-glaze-n50" />
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="flex flex-col items-center gap-3 py-20 text-center">
                <p className="m-0 text-[15px] font-semibold">没有找到匹配的图标</p>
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
              </div>
            ) : (
              <>
                <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7 xl:grid-cols-8 2xl:grid-cols-9">
                  {filtered.slice(0, visibleCount).map((item) => (
                    <IconGridCell
                      key={`${item.style}:${item.name}`}
                      item={item}
                      hue={resolveIconHue(item.category, hueMode)}
                      surface={surface}
                      iconPx={iconPx}
                      dark={darkCard}
                      motion={motionEnabled}
                      selected={
                        selected?.name === item.name && selected?.style === item.style
                      }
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
      </main>

      {/* Bottom Inspector Drawer */}
      <Drawer
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null)
        }}
        side="bottom"
        title={selected?.exportName ?? '图标详情'}
        description={
          selected
            ? `${selected.name} · ${categoryMap.get(selected.category)?.cn ?? selected.category} · ${STYLE_CN[selected.style]}`
            : undefined
        }
        footer={
          selected ? (
            <>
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
                    motionEnabled,
                    darkCard,
                  )
                  copyText(text, `${selected.exportName} ${drawerCodeTab.toUpperCase()}`)
                  setDrawerCopied(true)
                  window.setTimeout(() => setDrawerCopied(false), 1400)
                }}
              >
                {drawerCopied ? <Check size={14} weight="bold" /> : <Copy size={14} weight="bold" />}
                {drawerCopied ? '已复制' : `复制 ${drawerCodeTab.toUpperCase()}`}
              </Button>
            </>
          ) : undefined
        }
      >
        {selected && (
          <InspectorDrawerContent
            item={selected}
            hue={activeHue}
            onChangeHue={setInspectorHueOverride}
            surface={surface}
            motion={motionEnabled}
            darkCard={darkCard}
            codeTab={drawerCodeTab}
            onChangeCodeTab={setDrawerCodeTab}
            previewSize={drawerPreviewSize}
            onChangePreviewSize={setDrawerPreviewSize}
          />
        )}
      </Drawer>
    </div>
  )
}
