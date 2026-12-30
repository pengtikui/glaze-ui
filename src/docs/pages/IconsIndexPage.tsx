import * as React from 'react'
import { Radio as BaseRadio } from '@base-ui/react/radio'
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BellIcon,
  CalendarBlankIcon,
  CaretDownIcon,
  CopyIcon,
  GearSixIcon,
  MagnifyingGlassIcon,
  SlidersHorizontalIcon,
  WalletIcon,
  XIcon,
  type IconWeight,
} from '@phosphor-icons/react'
import {
  RiCalendarLine,
  RiNotification3Fill,
  RiNotification3Line,
  RiSearchLine,
  RiSettings3Line,
  RiWallet3Line,
} from '@remixicon/react'
import { cn } from 'cn'
import type { KubaiIconComponent, KubaiIconProps } from 'kubai-icons-react'
import BellKubai from 'kubai-icons-react/icons/bell'
import CalendarKubai from 'kubai-icons-react/icons/calendar'
import BellDuotone from 'kubai-icons-react/duotone/icons/bell'
import CalendarDuotone from 'kubai-icons-react/duotone/icons/calendar'
import BellLine from 'kubai-icons-react/line/icons/bell'
import CalendarLine from 'kubai-icons-react/line/icons/calendar'
import SearchKubai from 'kubai-icons-react/icons/search'
import {
  Bell as BellLucide,
  Calendar as CalendarLucide,
  Search as SearchLucide,
  Settings as SettingsLucide,
  Wallet as WalletLucide,
} from 'lucide-react'
import { KUBAI_CATEGORIES } from 'virtual:kubai-icons'
import { Button } from '@/components/ui/button'
import { ColorSwatch, ColorSwatchGroup } from '@/components/ui/color-swatch'
import {
  Drawer,
  DrawerBody,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer'
import { EmptyState, EmptyStateActions, EmptyStateIcon, EmptyStateTitle } from '@/components/ui/empty-state'
import { FeatureIcon, type FeatureIconSurface } from '@/components/ui/feature-icon'
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input'
import { ItemIcon } from '@/components/ui/item-icon'
import { Kbd } from '@/components/ui/kbd'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { RadioGroup } from '@/components/ui/radio-group'
import { ScrollArea } from '@/components/ui/scroll-area'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import { LinkButton } from '@/docs/components/LinkButton'
import { SiteCopyButton } from '@/docs/components/SiteCopyButton'
import { SiteDrawerContent } from '@/docs/components/SiteOverlays'
import {
  ICON_SETS,
  ICON_SET_BY_ID,
  type IconEntry,
  type IconSetId,
  type IconSetIndex,
  type IconSetMeta,
  type IconShapes,
  type KubaiStyle,
} from '@/docs/data/icon-sets'
import { categoryEn, ICON_CATEGORY_ZH, iconSearchWords } from '@/docs/data/icon-terms'
import { localizePath, type Locale } from '@/docs/i18n'
import { useLocale } from '@/docs/router'
import { CONTROL_SOFT } from '@/lib/motion'
import { HUE_LIST, type PastelHue } from '@/lib/tokens'

const COPY_ZH = {
  title: '图标',
  usage: '用法',
  roles: { ui: '界面图标', feature: '展示图标' },
  roleSizes: { ui: '14–20px', feature: '24px 以上' },
  count: (n: number) => `${n.toLocaleString('en-US')} 个`,
  searchPlaceholder: (name: string) => `搜索 ${name}`,
  clearSearch: '清空搜索',
  all: '全部',
  settings: '更多',
  resetLook: '重置',
  style: '样式',
  variant: '效果',
  stroke: '线条粗细',
  surface: '底色',
  size: '尺寸',
  hue: '颜色',
  styles: {
    thin: '极细', light: '细', regular: '常规', bold: '粗', fill: '填充', duotone: '双色', line: '线性', layered: '立体',
  } as Record<string, string>,
  variants: {
    color: '标准', soft: '柔和', outline: '线框', 'line-duo': '深浅线', fill: '填充', 'solid-tint': '浅底',
  } as Record<string, string>,
  surfaces: { none: '无底', soft: '灰底', tinted: '彩底', solid: '实色' } as Record<string, string>,
  loadError: '图标没有加载出来',
  retry: '重试',
  empty: '没有找到图标',
  reset: '清空条件',
  more: (rest: number) => `加载更多（还有 ${rest} 个）`,
  details: '图标详情',
  inUse: '新建',
  badges: '带角标',
  install: '安装',
  copyCode: '复制代码',
  website: '官网',
  licenses: '许可证',
}

type IconsCopy = typeof COPY_ZH

const ICONS_COPY: Record<Locale, IconsCopy> = {
  'zh-CN': COPY_ZH,
  en: {
    title: 'Icons',
    usage: 'Usage',
    roles: { ui: 'UI icons', feature: 'Feature icons' },
    roleSizes: { ui: '14–20px', feature: '24px and up' },
    count: (n) => n.toLocaleString('en-US'),
    searchPlaceholder: (name) => `Search ${name}`,
    clearSearch: 'Clear search',
    all: 'All',
    settings: 'More',
    resetLook: 'Reset',
    style: 'Style',
    variant: 'Variant',
    stroke: 'Stroke width',
    surface: 'Backplate',
    size: 'Size',
    hue: 'Color',
    styles: {
      thin: 'Thin', light: 'Light', regular: 'Regular', bold: 'Bold', fill: 'Fill', duotone: 'Duotone', line: 'Line', layered: 'Layered',
    },
    variants: {
      color: 'Color', soft: 'Soft', outline: 'Outline', 'line-duo': 'Line duo', fill: 'Fill', 'solid-tint': 'Tinted',
    },
    surfaces: { none: 'None', soft: 'Soft', tinted: 'Tinted', solid: 'Solid' },
    loadError: 'Icons failed to load',
    retry: 'Retry',
    empty: 'No icons found',
    reset: 'Clear filters',
    more: (rest) => `Load more (${rest} left)`,
    details: 'Icon details',
    inUse: 'New',
    badges: 'With a badge',
    install: 'Install',
    copyCode: 'Copy code',
    website: 'Website',
    licenses: 'Licenses',
  },
}

/** The same concepts in every library, so the difference in style shows at a glance; Kubai shows two in each of its styles */
const SAMPLES: Record<IconSetId, React.ReactNode[]> = {
  phosphor: [WalletIcon, BellIcon, CalendarBlankIcon, MagnifyingGlassIcon, GearSixIcon].map((I, i) => <I key={i} size={20} />),
  lucide: [WalletLucide, BellLucide, CalendarLucide, SearchLucide, SettingsLucide].map((I, i) => (
    <I key={i} size={20} strokeWidth={1.75} />
  )),
  remix: [RiWallet3Line, RiNotification3Line, RiCalendarLine, RiSearchLine, RiSettings3Line].map((I, i) => (
    <I key={i} size={20} />
  )),
  kubai: [
    <BellKubai key="layered-0" size={28} color="var(--glaze-accent-500)" />,
    <CalendarKubai key="layered-1" size={28} color="var(--glaze-accent-500)" />,
    <BellDuotone key="duotone-0" size={24} color="var(--glaze-accent-500)" />,
    <CalendarDuotone key="duotone-1" size={24} color="var(--glaze-accent-500)" />,
    <BellLine key="line-0" size={24} color="var(--glaze-accent-500)" />,
    <CalendarLine key="line-1" size={24} color="var(--glaze-accent-500)" />,
  ],
}

/** Drawings of one Kubai style; the first is the default */
const KUBAI_VARIANTS: Record<KubaiStyle, string[]> = {
  layered: ['color', 'soft'],
  duotone: [],
  line: ['outline', 'line-duo', 'fill', 'solid-tint'],
}
const SURFACES: FeatureIconSurface[] = ['none', 'soft', 'tinted', 'solid']
const SIZES: Record<IconSetMeta['role'], number[]> = { ui: [14, 16, 20, 24, 28, 32], feature: [24, 28, 32, 36, 40] }
const LUCIDE_STROKES = [1, 1.5, 1.75, 2, 2.5]
const KUBAI_STROKES = [1, 1.5, 2, 2.5]
const PAGE_SIZE = 160

const jsonCache = new Map<string, unknown>()
async function loadJson<T>(file: string): Promise<T> {
  if (!jsonCache.has(file)) {
    const res = await fetch(`/icon-sets/${file}.json`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    jsonCache.set(file, await res.json())
  }
  return jsonCache.get(file) as T
}

const kubaiCache: Record<KubaiStyle, Record<string, KubaiIconComponent>> = { layered: {}, duotone: {}, line: {} }
const kubaiLoaded = new Set<string>()
/** Loads the live components of the given categories; resolves to true when something new arrived */
async function loadKubai(style: KubaiStyle, categories: string[]) {
  const missing = categories.filter((c) => !kubaiLoaded.has(`${style}/${c}`) && KUBAI_CATEGORIES[style][c])
  await Promise.all(
    missing.map(async (c) => {
      Object.assign(kubaiCache[style], (await KUBAI_CATEGORIES[style][c]()).default)
      kubaiLoaded.add(`${style}/${c}`)
    }),
  )
  return missing.length > 0
}

interface LoadedSet {
  id: IconSetId
  style: string
  index: IconSetIndex
  shapes: IconShapes
}

interface Look {
  /** Phosphor weight, Remix line / fill, Kubai style */
  style: string
  /** Drawing within a Kubai style */
  variant: string
  /** Stroke width of Lucide and of Kubai line icons */
  stroke: number
  size: number
  hue: PastelHue | 'accent'
  surface: FeatureIconSurface
}

const DEFAULT_STYLE: Record<IconSetId, string> = { phosphor: 'regular', lucide: 'outline', remix: 'line', kubai: 'layered' }

const defaultVariant = (id: IconSetId, style: string) => (id === 'kubai' ? (KUBAI_VARIANTS[style as KubaiStyle][0] ?? '') : '')

const defaultLook = (id: IconSetId, style = DEFAULT_STYLE[id]): Look => ({
  style,
  variant: defaultVariant(id, style),
  stroke: id === 'kubai' ? 2 : 1.75,
  size: id === 'kubai' ? 32 : 24,
  hue: 'periwinkle',
  surface: 'soft',
})

function Shape({ set, markup, size, stroke }: { set: LoadedSet; markup: string; size: number; stroke: number }) {
  const outline =
    set.id === 'lucide'
      ? { fill: 'none', stroke: 'currentColor', strokeWidth: stroke, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
      : { fill: 'currentColor' }
  return (
    <svg
      viewBox={set.index.viewBox}
      width={size}
      height={size}
      aria-hidden="true"
      className="shrink-0"
      {...outline}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  )
}

/** Component name to import; Remix encodes the style in the name */
const exportName = (id: IconSetId, icon: IconEntry, look: Look) =>
  id === 'remix' && !icon.single ? `${icon.e}${look.style === 'fill' ? 'Fill' : 'Line'}` : icon.e

function snippet(id: IconSetId, icon: IconEntry, look: Look) {
  const name = exportName(id, icon, look)
  if (id === 'kubai') {
    const style = look.style as KubaiStyle
    const dir = style === 'layered' ? '' : `${style}/`
    const props = [
      `hue="${look.hue}"`,
      look.surface !== 'soft' && `surface="${look.surface}"`,
    ]
    const iconProps = [
      look.variant !== KUBAI_VARIANTS[style][0] && look.variant && `variant="${look.variant}"`,
      style === 'line' && look.stroke !== 2 && `strokeWidth={${look.stroke}}`,
    ]
    return `import ${name} from 'kubai-icons-react/${dir}icons/${icon.n}'
import { FeatureIcon } from '@/components/ui/feature-icon'

<FeatureIcon ${props.filter(Boolean).join(' ')}>
  <${[name, ...iconProps].filter(Boolean).join(' ')} />
</FeatureIcon>`
  }
  const props = [
    'size={16}',
    id === 'phosphor' && look.style !== 'regular' && `weight="${look.style}"`,
    id === 'lucide' && look.stroke !== 2 && `strokeWidth={${look.stroke}}`,
  ]
  return `import { ${name} } from '${ICON_SET_BY_ID[id].pkg}'

<${name} ${props.filter(Boolean).join(' ')} />`
}

const IconCell = React.memo(function IconCell({
  icon,
  selected,
  onSelect,
  children,
}: {
  icon: IconEntry
  selected: boolean
  onSelect: (icon: IconEntry) => void
  children: (hot: boolean) => React.ReactNode
}) {
  // Hovering or focusing the whole cell plays the icon's motion
  const [hot, setHot] = React.useState(false)
  return (
    <button
      type="button"
      title={icon.e}
      onClick={() => onSelect(icon)}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHot(true)}
      onPointerLeave={() => setHot(false)}
      onFocus={(e) => e.currentTarget.matches(':focus-visible') && setHot(true)}
      onBlur={() => setHot(false)}
      className={cn(
        'glaze-focus flex min-w-0 cursor-pointer flex-col items-center gap-2 rounded-inner px-2 py-3 text-glaze-n900 transition-colors hover:bg-glaze-n25',
        selected && 'bg-glaze-accent-50 hover:bg-glaze-accent-50',
      )}
    >
      <span className="flex min-h-12 items-center justify-center">{children(hot)}</span>
      <span className="w-full truncate text-center text-2xs text-glaze-n600">{icon.n}</span>
    </button>
  )
})

function SetTile({ set, count, copy }: { set: IconSetMeta; count: number; copy: IconsCopy }) {
  return (
    <BaseRadio.Root
      value={set.id}
      nativeButton
      render={<button type="button" />}
      className="glaze-focus flex min-w-0 flex-1 cursor-pointer flex-row-reverse items-center justify-between gap-5 rounded-tile border border-glaze-hairline bg-glaze-n0 px-5 py-3.5 text-left transition-colors hover:bg-glaze-n25 data-checked:bg-glaze-n0 data-checked:ring-2 data-checked:ring-glaze-accent-500 sm:flex-col sm:items-stretch sm:py-5"
    >
      <span className="flex h-8 items-center justify-between gap-2.5 text-glaze-n900 sm:max-w-52 sm:gap-0">{SAMPLES[set.id]}</span>
      <span className="flex shrink-0 flex-col justify-between sm:flex-row sm:items-baseline sm:gap-2">
        <span className="text-base font-semibold text-glaze-n900">{set.name}</span>
        <span className="text-xs text-glaze-n600">{copy.count(count)}</span>
      </span>
    </BaseRadio.Root>
  )
}

interface LookOption {
  value: string
  label: string
  preview: React.ReactNode
}

/** The setting that matters most in a library: every option in view on wide screens, a menu on narrow ones */
function MainPicker({
  label,
  value,
  options,
  numeric,
  onChange,
}: {
  label: string
  value: string
  options: LookOption[]
  /** Bare numbers say little on their own, so their label and previews stay longer */
  numeric: boolean
  onChange: (value: string) => void
}) {
  return (
    <>
      <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
        {numeric && <span className="hidden text-sm text-glaze-n600 xl:inline">{label}</span>}
        <SegmentedControl
          aria-label={label}
          value={value}
          onValueChange={onChange}
          options={options.map((o) => ({
            value: o.value,
            label: o.label,
            icon: <span className={cn('items-center', numeric ? 'flex' : 'hidden xl:flex')}>{o.preview}</span>,
          }))}
          className="[&_[data-slot=segmented-control-item]]:px-3"
        />
      </div>
      <Select value={value} onValueChange={(next) => onChange(next as string)}>
        <SelectTrigger aria-label={label} className="w-auto shrink-0 px-3 lg:hidden">
          <SelectValue className="flex items-center gap-2">
            {(current: string) => {
              const option = options.find((o) => o.value === current)
              return (
                <>
                  {option?.preview}
                  {option?.label}
                </>
              )
            }}
          </SelectValue>
        </SelectTrigger>
        <SelectContent align="end">
          {options.map((o) => (
            <SelectItem key={o.value} value={o.value}>
              <span className="flex items-center gap-2">
                {o.preview}
                {o.label}
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </>
  )
}

/** Single choice shown as tiles, each previewing a real icon with that option applied */
function OptionTiles({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: LookOption[]
  onChange: (value: string) => void
}) {
  const id = React.useId()
  return (
    <div className="flex flex-col gap-1">
      <span id={id} className="text-xs font-medium text-glaze-n600">
        {label}
      </span>
      <RadioGroup
        aria-labelledby={id}
        value={value}
        onValueChange={(next) => onChange(next as string)}
        className="-mx-1.5 grid auto-cols-fr grid-flow-col gap-1"
      >
        {options.map((option) => (
          <BaseRadio.Root
            key={option.value}
            value={option.value}
            nativeButton
            render={<button type="button" />}
            className="glaze-focus flex min-w-0 cursor-pointer flex-col items-center gap-0.5 rounded-item py-1.5 text-2xs font-medium text-glaze-n700 transition-colors hover:bg-glaze-n25 data-checked:bg-glaze-accent-100 data-checked:text-glaze-accent-900"
          >
            <span className="flex h-8 items-center justify-center">{option.preview}</span>
            <span className="max-w-full truncate">{option.label}</span>
          </BaseRadio.Root>
        ))}
      </RadioGroup>
    </div>
  )
}

/** The page picks icon sizes in pixels; a backplate is 1.85 times the icon */
const kubaiBox = (size: number, surface: FeatureIconSurface): React.CSSProperties => {
  const side = surface === 'none' ? size : Math.round(size * 1.85)
  return { width: side, height: side }
}

const KUBAI_BELL: Record<KubaiStyle, KubaiIconComponent> = { layered: BellKubai, duotone: BellDuotone, line: BellLine }

/**
 * Settings of the current library, in one row: the main one, then color and size. The rest is behind "More",
 * which on phones takes color and size too.
 */
function LookControls({
  setId,
  look,
  copy,
  isEn,
  onPatch,
  onStyle,
}: {
  setId: IconSetId
  look: Look
  copy: IconsCopy
  isEn: boolean
  onPatch: (next: Partial<Look>) => void
  onStyle: (style: string) => void
}) {
  const { styles, role } = ICON_SET_BY_ID[setId]
  const isFeature = role === 'feature'
  const kubaiStyle = setId === 'kubai' ? (look.style as KubaiStyle) : null
  const variants = kubaiStyle ? KUBAI_VARIANTS[kubaiStyle] : []
  const hasStyles = styles.length > 1
  const sizes = SIZES[role]

  const defaults = defaultLook(setId, look.style)
  const keys: (keyof Look)[] = isFeature ? ['variant', 'stroke', 'size', 'hue', 'surface'] : ['size']
  const changed = keys.some((key) => look[key] !== defaults[key])
  const reset = () => onPatch(Object.fromEntries(keys.map((key) => [key, defaults[key]])))

  const kubaiPreview = (style: KubaiStyle, size: number, props?: KubaiIconProps, surface: FeatureIconSurface = 'none') => {
    const Bell = KUBAI_BELL[style]
    return (
      <FeatureIcon hue={look.hue} surface={surface} onTone="white" className="rounded-item" style={kubaiBox(size, surface)}>
        <Bell trigger="none" {...props} />
      </FeatureIcon>
    )
  }
  const stylePreview = (style: string) => {
    if (setId === 'phosphor') return <BellIcon size={18} weight={style as IconWeight} />
    if (setId === 'remix') return style === 'fill' ? <RiNotification3Fill size={18} /> : <RiNotification3Line size={18} />
    return kubaiPreview(style as KubaiStyle, 20)
  }
  const mainOptions: LookOption[] = hasStyles
    ? styles.map((v) => ({ value: v, label: copy.styles[v], preview: stylePreview(v) }))
    : LUCIDE_STROKES.map((v) => ({ value: String(v), label: String(v), preview: <BellLucide size={18} strokeWidth={v} /> }))

  const swatches = (
    <ColorSwatchGroup
      size="sm"
      aria-label={copy.hue}
      value={look.hue}
      onValueChange={(hue) => onPatch({ hue: hue as PastelHue })}
      className="flex w-full flex-nowrap justify-between gap-0"
    >
      {HUE_LIST.map((h) => (
        <ColorSwatch key={h.id} value={h.id} aria-label={isEn ? h.en : h.cn} title={isEn ? h.en : h.cn} className="size-4.5" />
      ))}
    </ColorSwatchGroup>
  )

  return (
    <>
      <MainPicker
        label={hasStyles ? copy.style : copy.stroke}
        value={hasStyles ? look.style : String(look.stroke)}
        options={mainOptions}
        numeric={!hasStyles}
        onChange={(next) => (hasStyles ? onStyle(next) : onPatch({ stroke: Number(next) }))}
      />

      {isFeature && (
        <Popover>
          <PopoverTrigger
            render={<Button variant="secondary" aria-label={copy.hue} className={cn(CONTROL_SOFT, 'hidden shrink-0 px-3 md:inline-flex')} />}
          >
            <span className="hidden font-normal text-glaze-n600 xl:inline">{copy.hue}</span>
            <span className="size-4 rounded-full" style={{ backgroundColor: `var(--glaze-${look.hue}-500)` }} />
            <CaretDownIcon size={12} weight="bold" className="text-glaze-n500" />
          </PopoverTrigger>
          <PopoverContent align="end" className="w-64 p-4">
            {swatches}
          </PopoverContent>
        </Popover>
      )}

      <Select value={look.size} onValueChange={(size) => onPatch({ size: size as number })}>
        <SelectTrigger aria-label={copy.size} className="hidden w-auto shrink-0 px-3 md:inline-flex">
          <span className="flex items-center gap-2">
            <span className="hidden text-glaze-n600 xl:inline">{copy.size}</span>
            <SelectValue className="tabular-nums">{(size: number) => `${size}px`}</SelectValue>
          </span>
        </SelectTrigger>
        <SelectContent align="end">
          {sizes.map((size) => (
            <SelectItem key={size} value={size}>
              <span className="tabular-nums">{size}px</span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Popover>
        <PopoverTrigger
          render={
            <Button
              variant="secondary"
              aria-label={copy.settings}
              className={cn(CONTROL_SOFT, 'shrink-0 max-md:w-10 max-md:p-0 md:px-3', !isFeature && 'md:hidden')}
            />
          }
        >
          <SlidersHorizontalIcon size={16} weight="bold" />
          <span className="max-md:hidden">{copy.settings}</span>
        </PopoverTrigger>
        <PopoverContent align="end" collisionPadding={16} className="flex max-h-(--available-height) w-68 flex-col gap-3.5 overflow-y-auto p-4">
          {kubaiStyle && variants.length > 0 && (
            <OptionTiles
              label={copy.variant}
              value={look.variant}
              onChange={(variant) => onPatch({ variant })}
              options={variants.map((v) => ({
                value: v,
                label: copy.variants[v],
                preview: kubaiPreview(kubaiStyle, 24, { variant: v as KubaiIconProps['variant'] }),
              }))}
            />
          )}
          {kubaiStyle && (
            <OptionTiles
              label={copy.surface}
              value={look.surface}
              onChange={(surface) => onPatch({ surface: surface as FeatureIconSurface })}
              options={SURFACES.map((v) => ({
                value: v,
                label: copy.surfaces[v],
                preview: kubaiPreview(kubaiStyle, 16, undefined, v),
              }))}
            />
          )}
          {kubaiStyle === 'line' && (
            <OptionTiles
              label={copy.stroke}
              value={String(look.stroke)}
              onChange={(stroke) => onPatch({ stroke: Number(stroke) })}
              options={KUBAI_STROKES.map((v) => ({
                value: String(v),
                label: String(v),
                preview: kubaiPreview('line', 24, { strokeWidth: v }),
              }))}
            />
          )}
          {isFeature && (
            <div className="flex flex-col gap-2 md:hidden">
              <span className="text-xs font-medium text-glaze-n600">{copy.hue}</span>
              {swatches}
            </div>
          )}
          <div className="flex flex-col gap-1.5 md:hidden">
            <span className="text-xs font-medium text-glaze-n600">{copy.size}</span>
            <SegmentedControl
              size="sm"
              aria-label={copy.size}
              value={String(look.size)}
              onValueChange={(size) => onPatch({ size: Number(size) })}
              options={sizes.map((size) => ({ value: String(size), label: size }))}
              className="flex w-full tabular-nums [&_[data-slot=segmented-control-item]]:flex-1 [&_[data-slot=segmented-control-item]]:px-0"
            />
          </div>
          <Button size="sm" variant="secondary" disabled={!changed} onClick={reset}>
            {copy.resetLook}
          </Button>
        </PopoverContent>
      </Popover>
    </>
  )
}

export function IconsIndexPage({ counts }: { counts: Record<IconSetId, number> }) {
  const locale = useLocale()
  const isEn = locale === 'en'
  const copy = ICONS_COPY[locale]

  const [setId, setSetId] = React.useState<IconSetId>('phosphor')
  const [look, setLook] = React.useState<Look>(() => defaultLook('phosphor'))
  const [query, setQuery] = React.useState('')
  const [category, setCategory] = React.useState('all')
  const [limit, setLimit] = React.useState(PAGE_SIZE)
  const [selected, setSelected] = React.useState<IconEntry | null>(null)
  const [loaded, setLoaded] = React.useState<LoadedSet | null>(null)
  const [failed, setFailed] = React.useState(false)
  const [attempt, setAttempt] = React.useState(0)
  const [, bumpKubai] = React.useReducer((n: number) => n + 1, 0)
  const searchRef = React.useRef<HTMLInputElement>(null)
  const sentinelRef = React.useRef<HTMLDivElement>(null)

  const meta = ICON_SET_BY_ID[setId]
  const isFeature = meta.role === 'feature'
  const kubaiStyle: KubaiStyle | null = setId === 'kubai' ? (look.style as KubaiStyle) : null
  const patch = (next: Partial<Look>) => setLook((l) => ({ ...l, ...next }))

  // `?set=kubai&style=line&q=user` opens the page on a library, a style and a search
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const id = params.get('set') as IconSetId | null
    if (id && ICON_SET_BY_ID[id]) selectSet(id, params.get('style') ?? undefined)
    setQuery(params.get('q') ?? '')
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null
      if (e.key !== '/' || !(e.metaKey || e.ctrlKey) || el?.closest('input, textarea, [contenteditable]')) return
      e.preventDefault()
      searchRef.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  function selectSet(id: IconSetId, style = DEFAULT_STYLE[id]) {
    setSetId(id)
    setCategory('all')
    setSelected(null)
    const { size, stroke } = defaultLook(id)
    patch({ size, stroke })
    selectStyle(id, ICON_SET_BY_ID[id].styles.includes(style) ? style : DEFAULT_STYLE[id])
  }

  function selectStyle(id: IconSetId, style: string) {
    patch({ style, variant: defaultVariant(id, style) })
    const url = new URL(window.location.href)
    url.searchParams.set('set', id)
    if (style === DEFAULT_STYLE[id]) url.searchParams.delete('style')
    else url.searchParams.set('style', style)
    window.history.replaceState(window.history.state, '', url)
  }

  React.useEffect(() => {
    let alive = true
    setFailed(false)
    Promise.all([
      loadJson<IconSetIndex>(setId),
      setId === 'kubai' ? Promise.resolve<IconShapes>({}) : loadJson<IconShapes>(`${setId}-${look.style}`),
    ])
      .then(([index, shapes]) => alive && setLoaded({ id: setId, style: look.style, index, shapes }))
      .catch(() => alive && setFailed(true))
    return () => {
      alive = false
    }
  }, [setId, look.style, attempt])

  // While a new style loads, the previous one of the same library stays on screen
  const current = loaded?.id === setId ? loaded : null
  const icons = React.useMemo(
    () => current?.index.icons.filter((i) => !kubaiStyle || i.s?.includes(kubaiStyle)),
    [current?.index, kubaiStyle],
  )

  const words = React.useMemo(() => iconSearchWords(query), [query])
  const matched = React.useMemo(() => {
    if (!icons) return []
    if (!query.trim()) return icons
    const zh = words.join(' ') !== query.trim().toLowerCase().replace(/\s+/g, ' ')
    const hit = (i: IconEntry, w: string) => i.n.includes(w) || i.t.includes(w)
    // Chinese terms map to several English words: any of them counts. English input needs every word.
    const list = icons.filter((i) => (zh ? words.some((w) => hit(i, w)) : words.every((w) => hit(i, w))))
    const rank = (i: IconEntry) => (words.includes(i.n) ? 0 : words.some((w) => i.n.startsWith(w)) ? 1 : words.some((w) => i.n.includes(w)) ? 2 : 3)
    return list.map((i) => [rank(i), i] as const).sort((a, b) => a[0] - b[0]).map(([, i]) => i)
  }, [icons, query, words])

  const categories = React.useMemo(() => {
    const n = new Map<string, number>()
    for (const i of matched) n.set(i.c, (n.get(i.c) ?? 0) + 1)
    const label = (id: string) => (isEn ? categoryEn(id) : (ICON_CATEGORY_ZH[id] ?? categoryEn(id)))
    return [...n].map(([id, count]) => ({ id, count, label: label(id) })).sort((a, b) => b.count - a.count)
  }, [matched, isEn])

  const activeCategory = categories.some((c) => c.id === category) ? category : 'all'
  const list = React.useMemo(() => {
    if (activeCategory !== 'all') return matched.filter((i) => i.c === activeCategory)
    // Kubai components load by category, so keep each category together when browsing
    if (setId === 'kubai' && !query.trim()) return categories.flatMap((c) => matched.filter((i) => i.c === c.id))
    return matched
  }, [matched, activeCategory, categories, setId, query])
  const visible = list.slice(0, limit)

  React.useEffect(() => setLimit(PAGE_SIZE), [setId, query, activeCategory])

  const neededKubai = kubaiStyle ? [...new Set(visible.map((i) => i.c))].join() : ''
  React.useEffect(() => {
    if (!neededKubai || !kubaiStyle) return
    let alive = true
    loadKubai(kubaiStyle, neededKubai.split(','))
      .then((fresh) => alive && fresh && bumpKubai())
      .catch(() => alive && setFailed(true))
    return () => {
      alive = false
    }
  }, [neededKubai, kubaiStyle, attempt])

  // The details show the icon in every style it comes in
  React.useEffect(() => {
    if (!selected?.s) return
    let alive = true
    Promise.all(selected.s.map((style) => loadKubai(style, [selected.c])))
      .then((fresh) => alive && fresh.some(Boolean) && bumpKubai())
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [selected])

  React.useEffect(() => {
    const node = sentinelRef.current
    if (!node) return
    const obs = new IntersectionObserver((e) => e[0].isIntersecting && setLimit((n) => n + PAGE_SIZE), { rootMargin: '400px' })
    obs.observe(node)
    return () => obs.disconnect()
  }, [limit, list.length])

  const renderIcon = (icon: IconEntry, size: number, hot?: boolean) => {
    if (kubaiStyle) {
      const Icon = kubaiCache[kubaiStyle][icon.n]
      if (!Icon) return <Skeleton shape="box" style={{ width: size, height: size }} />
      return (
        <FeatureIcon
          hue={look.hue}
          surface={look.surface}
          onTone="white"
          className={size >= 32 ? 'rounded-inner' : undefined}
          style={kubaiBox(size, look.surface)}
        >
          <Icon
            hover={hot}
            variant={(look.variant || undefined) as KubaiIconProps['variant']}
            strokeWidth={kubaiStyle === 'line' ? look.stroke : undefined}
          />
        </FeatureIcon>
      )
    }
    const markup = current?.shapes[icon.n]
    return markup ? <Shape set={current!} markup={markup} size={size} stroke={look.stroke} /> : null
  }

  const reset = () => {
    setQuery('')
    setCategory('all')
  }

  const categoryButton = (id: string, label: string, count: number) => (
    <button
      key={id}
      type="button"
      aria-pressed={activeCategory === id}
      onClick={() => setCategory(id)}
      className={cn(
        'glaze-focus flex shrink-0 cursor-pointer items-center justify-between gap-2 rounded-full px-3 py-1.5 text-sm transition-colors lg:rounded-item',
        activeCategory === id
          ? 'bg-glaze-accent-100 font-medium text-glaze-accent-900'
          : 'bg-glaze-n0 text-glaze-n700 hover:bg-glaze-n25 hover:text-glaze-n900',
      )}
    >
      <span className="truncate">{label}</span>
      <span className="text-xs text-glaze-n600">{count}</span>
    </button>
  )

  return (
    <main className="mx-auto flex max-w-[1440px] flex-col gap-5 px-4 pt-8 pb-24 text-glaze-n900 sm:px-6">
      <header className="flex flex-wrap items-center gap-3">
        <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight">{copy.title}</h1>
        <LinkButton href={localizePath('/docs/icons', locale)} size="sm" variant="secondary">
          {copy.usage}
          <ArrowRightIcon size={14} weight="bold" />
        </LinkButton>
      </header>

      <RadioGroup
        aria-label={copy.title}
        value={setId}
        onValueChange={(next) => selectSet(next as IconSetId)}
        className="grid gap-x-4 gap-y-5 lg:grid-cols-4"
      >
        {(['ui', 'feature'] as const).map((role) => (
          <div key={role} className={cn('flex min-w-0 flex-col gap-2', role === 'ui' && 'lg:col-span-3')}>
            <div className="flex items-baseline gap-2 px-1">
              <span className="text-sm font-medium text-glaze-n700">{copy.roles[role]}</span>
              <span className="text-xs text-glaze-n600">{copy.roleSizes[role]}</span>
            </div>
            <div className="flex flex-1 flex-col gap-2.5 sm:flex-row sm:gap-4">
              {ICON_SETS.filter((s) => s.role === role).map((s) => (
                <SetTile key={s.id} set={s} count={counts[s.id]} copy={copy} />
              ))}
            </div>
          </div>
        ))}
      </RadioGroup>

      <div className="flex min-w-0 gap-4 lg:items-start">
        <aside className="sticky top-19 hidden w-52 shrink-0 lg:block">
          <ScrollArea className="max-h-[calc(100vh-92px)] rounded-tile border border-glaze-hairline bg-glaze-n0 [&_[data-slot=scroll-area-viewport]]:max-h-[calc(100vh-92px)]">
            <div className="flex w-52 flex-col gap-0.5 p-2.5">
              {categoryButton('all', copy.all, matched.length)}
              {categories.map((c) => categoryButton(c.id, c.label, c.count))}
            </div>
          </ScrollArea>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-4">
          {/* The canvas color around the bar hides the icons scrolling under it */}
          <div className="sticky top-16 z-30 -my-3 bg-glaze-canvas py-3">
            <div className="flex items-center gap-2.5 rounded-tile border border-glaze-hairline bg-glaze-n0 p-3">
              <InputGroup className="min-w-0 flex-1">
                <InputGroupAddon>
                  <MagnifyingGlassIcon size={16} />
                </InputGroupAddon>
                <InputGroupInput
                  ref={searchRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Escape' && setQuery('')}
                  placeholder={copy.searchPlaceholder(meta.name)}
                  aria-label={copy.searchPlaceholder(meta.name)}
                />
                <InputGroupAddon align="inline-end">
                  {query ? (
                    <InputGroupButton aria-label={copy.clearSearch} onClick={() => setQuery('')}>
                      <XIcon size={14} />
                    </InputGroupButton>
                  ) : (
                    <Kbd className="hidden sm:inline-flex">Ctrl /</Kbd>
                  )}
                </InputGroupAddon>
              </InputGroup>
              <LookControls
                setId={setId}
                look={look}
                copy={copy}
                isEn={isEn}
                onPatch={patch}
                onStyle={(style) => selectStyle(setId, style)}
              />
            </div>
          </div>

          <div className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:hidden">
            {categoryButton('all', copy.all, matched.length)}
            {categories.map((c) => categoryButton(c.id, c.label, c.count))}
          </div>

          <section className="min-h-96 min-w-0 rounded-tile border border-glaze-hairline bg-glaze-n0 p-3 text-glaze-n900 sm:p-4">
            {failed ? (
              <EmptyState className="py-20">
                <EmptyStateIcon hue="coral" />
                <EmptyStateTitle>{copy.loadError}</EmptyStateTitle>
                <EmptyStateActions>
                  <Button size="sm" variant="secondary" onClick={() => setAttempt((n) => n + 1)}>
                    {copy.retry}
                  </Button>
                </EmptyStateActions>
              </EmptyState>
            ) : current && list.length === 0 ? (
              <EmptyState className="py-20">
                <EmptyStateIcon><SearchKubai /></EmptyStateIcon>
                <EmptyStateTitle>{copy.empty}</EmptyStateTitle>
                <EmptyStateActions>
                  <Button size="sm" variant="secondary" onClick={reset}>
                    {copy.reset}
                  </Button>
                </EmptyStateActions>
              </EmptyState>
            ) : (
              <div className="grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-1">
                {current
                  ? visible.map((icon) => (
                      <IconCell key={icon.n} icon={icon} selected={selected?.n === icon.n} onSelect={setSelected}>
                        {(hot) => renderIcon(icon, look.size, hot)}
                      </IconCell>
                    ))
                  : Array.from({ length: 48 }, (_, i) => (
                      <div key={i} className="flex flex-col items-center gap-2 py-3">
                        <Skeleton shape="box" className="size-12" />
                        <Skeleton className="h-2.5 w-12" />
                      </div>
                    ))}
              </div>
            )}
            {!failed && current && limit < list.length && (
              <div ref={sentinelRef} className="flex justify-center pt-5 pb-2">
                <Button size="sm" variant="secondary" onClick={() => setLimit((n) => n + PAGE_SIZE)}>
                  {copy.more(list.length - limit)}
                </Button>
              </div>
            )}
          </section>
        </div>
      </div>

      <footer className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-glaze-n600">
        <span>{copy.licenses}</span>
        {ICON_SETS.map((s) => (
          <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className="text-glaze-n700 no-underline hover:text-glaze-n900">
            {s.name} · {s.license}
          </a>
        ))}
      </footer>

      <Drawer open={selected !== null} onOpenChange={(open) => !open && setSelected(null)} swipeDirection="down">
        <SiteDrawerContent>
          <DrawerHeader>
            <DrawerTitle>{selected ? exportName(setId, selected, look) : copy.details}</DrawerTitle>
            {selected && (
              <DrawerDescription>
                {meta.name} · {isEn ? categoryEn(selected.c) : (ICON_CATEGORY_ZH[selected.c] ?? categoryEn(selected.c))}
              </DrawerDescription>
            )}
          </DrawerHeader>
          {selected && (
            <DrawerBody className="flex flex-col gap-4">
              {selected.s && (
                <RadioGroup
                  aria-label={copy.style}
                  value={kubaiStyle ?? ''}
                  onValueChange={(next) => selectStyle('kubai', next as KubaiStyle)}
                  className="grid grid-cols-3 gap-3"
                >
                  {selected.s.map((style) => {
                    const Icon = kubaiCache[style][selected.n]
                    return (
                      <BaseRadio.Root
                        key={style}
                        value={style}
                        nativeButton
                        render={<button type="button" />}
                        className="glaze-focus flex cursor-pointer flex-col items-center gap-2 rounded-inner bg-glaze-n25 px-2 py-4 text-sm font-medium text-glaze-n900 transition-colors hover:bg-glaze-n50 data-checked:bg-glaze-n25 data-checked:ring-2 data-checked:ring-glaze-accent-500 data-checked:ring-inset"
                      >
                        {Icon ? (
                          <FeatureIcon hue={look.hue} surface="none" size="md" onTone="white">
                            <Icon trigger="parent" />
                          </FeatureIcon>
                        ) : (
                          <Skeleton shape="box" className="size-10" />
                        )}
                        {copy.styles[style]}
                      </BaseRadio.Root>
                    )
                  })}
                </RadioGroup>
              )}
              <div className="grid gap-3 sm:grid-cols-2">
                {[false, true].map((isDark) => (
                  <div
                    key={String(isDark)}
                    className={cn(
                      'flex min-h-36 flex-wrap items-center justify-center gap-5 rounded-inner bg-glaze-n25 p-5 text-glaze-n900',
                      isDark ? 'dark' : 'light',
                    )}
                  >
                    {isFeature ? (
                      <>
                        {[26, 34, 42].map((s) => (
                          <React.Fragment key={s}>{renderIcon(selected, s)}</React.Fragment>
                        ))}
                      </>
                    ) : (
                      <>
                        <Button size="sm" tabIndex={-1}>
                          {renderIcon(selected, 16)}
                          {copy.inUse}
                        </Button>
                        <ItemIcon>{renderIcon(selected, 20)}</ItemIcon>
                        <span className="flex items-end gap-3">
                          {[14, 16, 20, 24].map((s) => (
                            <React.Fragment key={s}>{renderIcon(selected, s)}</React.Fragment>
                          ))}
                        </span>
                      </>
                    )}
                  </div>
                ))}
              </div>
              {kubaiStyle && selected.b?.[kubaiStyle] && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 text-sm text-glaze-n700">{copy.badges}</span>
                  {selected.b[kubaiStyle].map((badge) => (
                    <code key={badge} className="rounded-full bg-glaze-n25 px-2.5 py-1 font-glaze-mono text-xs text-glaze-n700">
                      {selected.n}-{badge}
                    </code>
                  ))}
                </div>
              )}
              <pre className="glaze-on-dark m-0 overflow-x-auto rounded-inner bg-(--docs-code-surface) p-4 font-glaze-mono text-xs leading-5 text-glaze-n100">
                {snippet(setId, selected, look)}
              </pre>
            </DrawerBody>
          )}
          {selected && (
            <DrawerFooter>
              <LinkButton href={meta.url} external variant="ghost" size="sm">
                {copy.website}
                <ArrowUpRightIcon size={14} weight="bold" />
              </LinkButton>
              <SiteCopyButton
                size="sm"
                variant="secondary"
                value={setId === 'kubai' ? 'npx shadcn@latest add @glaze/feature-icon' : `npm i ${meta.pkg}`}
              >
                <CopyIcon size={14} weight="bold" />
                {copy.install}
              </SiteCopyButton>
              <SiteCopyButton size="sm" variant="primary" value={snippet(setId, selected, look)}>
                <CopyIcon size={14} weight="bold" />
                {copy.copyCode}
              </SiteCopyButton>
            </DrawerFooter>
          )}
        </SiteDrawerContent>
      </Drawer>
    </main>
  )
}
