# Chart

> Building blocks for your own Recharts charts: container, tooltip, legend, bands and markers, range slider, drag to zoom, and pattern fills.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/chart
```

- **Registry JSON**: `/r/chart.json`
- **Import Path**: `@/components/ui/chart`
- **Exports**: `CHART_ANIMATION_DURATION`, `CHART_ANIMATION_EASING`, `usePrefersReducedMotion`, `referenceHeadroom`, `useChartAnimate`, `getChartTheme`, `useChartTheme`, `resolveSeriesColor`, `chartLegendOrder`, `formatChartValue`, `chartFill`, `useChart`, `ChartContainer`, `ChartTooltip`, `ChartTooltipContent`, `ChartLegend`, `ChartLegendContent`, `ChartCenter`, `chartAxisTitle`, `ChartMarks`, `ChartBrush`, `ChartErrorBar`, `ChartValueLabels`, `useChartInteraction`, `ChartZoom`, `useChartHiddenKeys`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`, `recharts`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tile`, `@glaze/tokens`

## When to Use & Alternatives

- Shared wrapper (ChartContainer), palette mapping, legends, and tooltips for all Recharts visualizations
- Pass a nonempty a11ySummary array to ChartContainer to focus the chart and read each point with the arrow keys

| Alternative | When to Choose It Instead |
| --- | --- |
| [LineChart](/llms/components/line-chart.md) | Ready-to-use time-series line chart without wiring Recharts manually |
| [BarChart](/llms/components/bar-chart.md) | Ready-to-use categorical comparison bar chart |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / ↑` | Move to and announce the previous data point |
| `→ / ↓` | Move to and announce the next data point |
| `Home / End` | Jump to the first or last data point |
| `Esc` | Clear the active data point and keep focus on the chart |

- **Reduced Motion**: useChartAnimate disables Recharts transitions when reduced motion is enabled

## API Reference

### CHART_ANIMATION_DURATION

Inherits standard Base UI / HTML element props.

### CHART_ANIMATION_EASING

Inherits standard Base UI / HTML element props.

### usePrefersReducedMotion

Inherits standard Base UI / HTML element props.

### referenceHeadroom

Inherits standard Base UI / HTML element props.

### useChartAnimate

Inherits standard Base UI / HTML element props.

### getChartTheme

Inherits standard Base UI / HTML element props.

### useChartTheme

Inherits standard Base UI / HTML element props.

### resolveSeriesColor

Inherits standard Base UI / HTML element props.

### chartLegendOrder

Inherits standard Base UI / HTML element props.

### formatChartValue

Inherits standard Base UI / HTML element props.

### chartFill

Inherits standard Base UI / HTML element props.

### useChart

Inherits standard Base UI / HTML element props.

### ChartContainer

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `config?` | `ChartConfig` | `{}` | Name, color and unit of each series, keyed by dataKey; colors are written as `--color-<key>` variables |
| `tone?` | `TileTone` | — | Card theme the colors follow; inherits from the enclosing Tile by default |
| `a11ySummary?` | `readonly string[]` | — | Data point summaries. A nonempty array enables chart focus, keyboard navigation and aria-live announcements |
| `children` | `React.ReactNode` | — | Recharts chart, e.g. `<AreaChart>`, `<BarChart>` |

### ChartTooltip

Inherits standard Base UI / HTML element props.

### ChartTooltipContent

Extends: `Omit<React.ComponentProps<'div'>, 'children' | 'content'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `active?` | `boolean` | — | — |
| `payload?` | `readonly TooltipPayloadEntry[]` | — | — |
| `label?` | `React.ReactNode` | — | — |
| `indicator?` | `'dot' \| 'line' \| 'dashed'` | `'dot'` | Style of the series marker |
| `surface?` | `'white' \| 'ink'` | `'white'` | Popup background: white or dark |
| `compact?` | `boolean` | `false` | Compact size, for sparklines |
| `hideLabel?` | `boolean` | `false` | — |
| `hideIndicator?` | `boolean` | `false` | — |
| `unit?` | `string` | — | Default unit when config doesn't specify one |
| `showPercent?` | `boolean` | `false` | Appends each item's share of the total |
| `showTotal?` | `boolean` | `false` | Adds a row with the sum of all items, for stacked series |
| `totalLabel?` | `React.ReactNode` | `'合计'` | Label of the total row |
| `nameKey?` | `string` | — | Field of the data item used as the config key; defaults to dataKey |
| `labelFormatter?` | `(label: React.ReactNode, payload?: readonly TooltipPayloadEntry[]) => React.ReactNode` | — | — |
| `valueFormatter?` | `(value: number \| string, name?: string, item?: unknown) => React.ReactNode` | — | — |

### ChartLegend

Inherits standard Base UI / HTML element props.

### ChartLegendContent

Extends: `Omit<React.ComponentProps<'div'>, 'children' | 'content'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `payload?` | `readonly LegendPayload[]` | — | — |
| `verticalAlign?` | `'top' \| 'middle' \| 'bottom'` | `'bottom'` | — |
| `align?` | `'left' \| 'center' \| 'right'` | `'center'` | — |
| `layout?` | `'horizontal' \| 'vertical'` | `'horizontal'` | — |
| `nameKey?` | `string` | — | Field of the data item used as the config key; defaults to dataKey |
| `hideIcon?` | `boolean` | `false` | — |
| `onToggleKey?` | `(key: string) => void` | — | Called with the item's dataKey when a legend item is clicked; when passed, legend items become toggle buttons |

### ChartCenter

Inherits standard Base UI / HTML element props.

### chartAxisTitle

Inherits standard Base UI / HTML element props.

### ChartMarks

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `bands?` | `readonly ChartBand[]` | — | — |
| `annotations?` | `readonly ChartAnnotation[]` | — | — |
| `markers?` | `readonly ChartMarker[]` | — | — |
| `yAxisId?` | `string \| number` | — | Y axis the marks belong to, in charts with several axes |

### ChartBrush

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `dataKey?` | `string` | — | X field shown at the two ends while dragging |
| `startIndex?` | `number` | — | First visible data index |
| `endIndex?` | `number` | — | Last visible data index |
| `height?` | `number` | `28` | — |
| `tickFormatter?` | `(value: unknown) => string` | — | — |
| `onChange?` | `(range: { startIndex: number; endIndex: number }) => void` | — | — |

### ChartErrorBar

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `dataKey` | `string` | — | — |
| `direction?` | `'x' \| 'y'` | — | — |

### ChartValueLabels

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `dataKey?` | `string` | — | — |
| `position?` | `React.ComponentProps<typeof LabelList>['position']` | `'top'` | — |
| `formatter?` | `(value: number \| string, name?: string) => React.ReactNode` | — | — |
| `color?` | `string` | — | — |

### useChartInteraction

Extends: `ChartInteractionOptions<Row>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly Row[]` | — | — |
| `zoomable?` | `boolean` | `false` | Drag across the plot to zoom into a range |
| `onPointClick?` | `(row: Row, index: number) => void` | — | — |

### ChartZoom

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `interaction` | `Pick<ChartInteraction<object>, 'selection' \| 'zoomed' \| 'reset'>` | — | — |
| `yAxisId?` | `string \| number` | — | — |
| `resetLabel?` | `string` | `'重置缩放'` | — |

### useChartHiddenKeys

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `ChartSeriesConfig`

| Property | Type | Required |
| --- | --- | --- |
| `label` | `React.ReactNode` | No |
| `color` | `string` | No |
| `hue` | `Hue` | No |
| `unit` | `string` | No |
| `icon` | `React.ComponentType<{ className?: string }>` | No |

#### `ChartTheme`

| Property | Type | Required |
| --- | --- | --- |
| `tile` | `TileTheme` | Yes |
| `isDark` | `boolean` | Yes |
| `gridColor` | `string` | Yes |
| `axisColor` | `string` | Yes |
| `cursorFill` | `string` | Yes |
| `cursorStroke` | `string` | Yes |

#### `ChartContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `config` | `ChartConfig` | Yes |
| `theme` | `ChartTheme` | Yes |
| `colors` | `Record<string, string>` | Yes |

#### `ChartAnnotation`

| Property | Type | Required |
| --- | --- | --- |
| `x` | `string \| number` | No |
| `y` | `string \| number` | No |
| `label` | `string` | No |
| `hue` | `Hue` | No |
| `color` | `string` | No |

#### `ChartBand`

| Property | Type | Required |
| --- | --- | --- |
| `x1` | `string \| number` | No |
| `x2` | `string \| number` | No |
| `y1` | `string \| number` | No |
| `y2` | `string \| number` | No |
| `label` | `string` | No |
| `hue` | `Hue` | No |
| `color` | `string` | No |

#### `ChartMarker`

| Property | Type | Required |
| --- | --- | --- |
| `x` | `string \| number` | Yes |
| `y` | `string \| number` | Yes |
| `label` | `string` | No |
| `hue` | `Hue` | No |
| `color` | `string` | No |

#### `ChartInteraction`

| Property | Type | Required |
| --- | --- | --- |
| `data` | `readonly Row[]` | Yes |
| `handlers` | `{ throttledEvents?: never[] onMouseDown?: (state: MouseHandlerDataParam) => void onMouseMove?: (state: MouseHandlerDataParam) => void onMouseUp?: () => void onClick?: (state: MouseHandlerDataParam) => void }` | Yes |
| `selection` | `{ from: string \| number; to: string \| number } \| null` | Yes |
| `zoomed` | `boolean` | Yes |
| `reset` | `() => void` | Yes |

### CSS Variables

- `--color-<key>`
- `--chart-grid`
- `--chart-axis`
- `--chart-cursor`
- `--chart-cursor-fill`

## Source Code

```tsx
import * as React from 'react'
import {
  Brush,
  ErrorBar,
  LabelList,
  Legend as RechartsLegend,
  pattern,
  patterns,
  ReferenceArea,
  ReferenceDot,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  usePlotArea,
  type LegendPayload,
  type MouseHandlerDataParam,
  type TooltipPayloadEntry,
} from 'recharts'
import { ArrowsOutLineHorizontal } from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  DATAVIZ_PALETTES,
  alpha,
  HUE_PALETTES,
  TILE_THEMES,
  type Hue,
  type TileTheme,
  type TileTone,
} from '@/lib/tokens'
import { useTileTheme } from '@/components/ui/tile'

export interface ChartContainerProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  /** Name, color and unit of each series, keyed by dataKey; colors are written as `--color-<key>` variables */
  config?: ChartConfig
  /** Card theme the colors follow; inherits from the enclosing Tile by default */
  tone?: TileTone
  /** Data point summaries. A nonempty array enables chart focus, keyboard navigation and aria-live announcements */
  a11ySummary?: readonly string[]
  /** Recharts chart, e.g. `<AreaChart>`, `<BarChart>` */
  children: React.ReactNode
}

export interface ChartSeriesConfig {
  label?: React.ReactNode
  color?: string
  hue?: Hue
  unit?: string
  icon?: React.ComponentType<{ className?: string }>
}

export type ChartConfig = Record<string, ChartSeriesConfig>

export interface ChartTheme {
  tile: TileTheme
  isDark: boolean
  gridColor: string
  axisColor: string
  cursorFill: string
  cursorStroke: string
}

export interface ChartContextValue {
  config: ChartConfig
  theme: ChartTheme
  colors: Record<string, string>
}

export const CHART_ANIMATION_DURATION = 420
export const CHART_ANIMATION_EASING = 'ease-out' as const

/** Reads the system `prefers-reduced-motion: reduce` preference (SSR safe). */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return reduced
}

/** Upper bound that leaves headroom above a reference line, rounded to its own magnitude (0.1 → 0.12, 25 → 28). */
export function referenceHeadroom(value: number): number {
  if (!(value > 0)) return 0
  const digits = 1 - Math.floor(Math.log10(value))
  const unit = 10 ** digits
  return Math.ceil(value * 1.12 * unit) / unit
}

/** Combines the `animate` prop with the system reduced motion preference to decide whether Recharts animates. */
export function useChartAnimate(animate = true): boolean {
  const reduced = usePrefersReducedMotion()
  return animate && !reduced
}

export function getChartTheme(tile: TileTheme): ChartTheme {
  const isDark = Boolean(tile.dark)
  return {
    tile,
    isDark,
    gridColor: isDark
      ? alpha(tile.ink, 12)
      : tile.id === 'white'
        ? 'var(--glaze-n100)'
        : tile.divider,
    axisColor: isDark ? alpha(tile.ink, 68) : tile.soft,
    cursorFill: isDark ? alpha(tile.ink, 8) : alpha('var(--glaze-n900)', 4.5),
    cursorStroke: isDark ? alpha(tile.ink, 28) : 'var(--glaze-n300)',
  }
}

export function useChartTheme(tone?: TileTone): ChartTheme {
  const inherited = useTileTheme()
  const tile = tone ? TILE_THEMES[tone] : inherited
  return React.useMemo(() => getChartTheme(tile), [tile])
}

export function resolveSeriesColor(
  key: string,
  index: number,
  config?: ChartConfig,
  explicitColor?: string,
  explicitHue?: Hue,
): string {
  if (explicitColor) return explicitColor
  if (explicitHue) return HUE_PALETTES[explicitHue][500]
  const entry = config?.[key]
  if (entry?.color) return entry.color
  if (entry?.hue) return HUE_PALETTES[entry.hue][500]
  return DATAVIZ_PALETTES.series[index % DATAVIZ_PALETTES.series.length]
}

/** Legend follows the given key order (Recharts sorts by name by default); keys not in the list go last */
export function chartLegendOrder(keys: readonly string[]) {
  return (item: LegendPayload) => {
    let idx = keys.indexOf(String(item.dataKey ?? item.value))
    if (idx === -1) idx = keys.indexOf(String(item.value))
    return idx === -1 ? keys.length : idx
  }
}

/** Text of a data value: thousands separators, and `12 – 20` for a `[low, high]` range */
export function formatChartValue(value: unknown): string {
  if (Array.isArray(value)) return value.map((v) => formatChartValue(v)).join(' – ')
  if (typeof value === 'number') return value.toLocaleString('en-US')
  return value === undefined || value === null ? '' : String(value)
}

/** A plain color, or undefined for `none`, gradients and patterns (`url(#…)`) */
function solidColor(color: unknown): string | undefined {
  return typeof color === 'string' && color !== 'none' && !color.startsWith('url(') ? color : undefined
}

/** Fill pattern that tells series apart without relying on color */
export type ChartPattern = 'diagonal' | 'crosshatch' | 'horizontal' | 'vertical' | 'grid' | 'dots' | 'zigzag'

const PATTERN_DEFINITIONS = {
  diagonal: pattern(patterns.diagonal),
  crosshatch: pattern(patterns.crosshatch),
  horizontal: pattern(patterns.horizontal),
  vertical: pattern(patterns.vertical),
  grid: pattern(patterns.grid),
  dots: pattern(patterns.dots),
  zigzag: pattern(patterns.zigzag),
} satisfies Record<ChartPattern, unknown>

/** Recharts `fill` value: the color itself, or the color drawn as a pattern */
export function chartFill(color: string, name?: ChartPattern) {
  return name ? { color, definition: PATTERN_DEFINITIONS[name] } : color
}

const ChartContext = React.createContext<ChartContextValue | null>(null)

export function useChart(): ChartContextValue {
  const ctx = React.useContext(ChartContext)
  if (!ctx) {
    return {
      config: {},
      theme: getChartTheme(TILE_THEMES.white),
      colors: {},
    }
  }
  return ctx
}

/**
 * Recharts clones all Tooltip / Legend props into the content element.
 * Only pass DOM-known attributes to the root so `coordinate`, `chartWidth` and the like don't land on the div.
 */
function pickDomProps(props: Record<string, unknown>) {
  const out: Record<string, unknown> = {}
  for (const key of Object.keys(props)) {
    if (
      key === 'id' ||
      key === 'style' ||
      key === 'role' ||
      key === 'title' ||
      key === 'ref' ||
      key.startsWith('data-') ||
      key.startsWith('aria-') ||
      (/^on[A-Z]/.test(key) && key !== 'onBBoxUpdate')
    ) {
      out[key] = props[key]
    }
  }
  return out as React.ComponentProps<'div'>
}

export function ChartContainer({
  config = {},
  tone,
  a11ySummary,
  className,
  style,
  children,
  onKeyDown,
  onBlur,
  ...props
}: ChartContainerProps) {
  const theme = useChartTheme(tone)
  const [activeIdx, setActiveIdx] = React.useState<number | null>(null)
  const summaryCount = a11ySummary?.length ?? 0
  const hasKeyboardNav = summaryCount > 0
  const activeText =
    activeIdx !== null && a11ySummary && a11ySummary[activeIdx]
      ? a11ySummary[activeIdx]
      : null

  const { colors, cssVars } = React.useMemo(() => {
    const map: Record<string, string> = {}
    const vars: Record<string, string> = {}
    Object.keys(config).forEach((key, idx) => {
      const color = resolveSeriesColor(key, idx, config)
      map[key] = color
      vars[`--color-${key}`] = color
    })
    return { colors: map, cssVars: vars }
  }, [config])

  const contextValue = React.useMemo<ChartContextValue>(
    () => ({ config, theme, colors }),
    [config, theme, colors],
  )

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e)
    if (!hasKeyboardNav || e.defaultPrevented) return
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIdx((prev) => (prev === null ? 0 : (prev + 1) % summaryCount))
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIdx((prev) => (prev === null ? summaryCount - 1 : (prev - 1 + summaryCount) % summaryCount))
    } else if (e.key === 'Home') {
      e.preventDefault()
      setActiveIdx(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      setActiveIdx(summaryCount - 1)
    } else if (e.key === 'Escape' && activeIdx !== null) {
      e.preventDefault()
      setActiveIdx(null)
    }
  }

  return (
    <ChartContext.Provider value={contextValue}>
      <div
        data-slot="chart"
        tabIndex={hasKeyboardNav ? 0 : props.tabIndex}
        role={hasKeyboardNav ? 'region' : props.role}
        aria-roledescription={hasKeyboardNav ? '图表，按左右方向键逐点读取' : props['aria-roledescription']}
        onKeyDown={handleKeyDown}
        onBlur={(e) => {
          onBlur?.(e)
          if (activeIdx !== null) setActiveIdx(null)
        }}
        className={cn(
          'relative mx-auto aspect-video w-full min-w-0 select-none font-sans tabular-nums',
          hasKeyboardNav && 'rounded-item outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
          '[&_.recharts-surface]:outline-none [&_.recharts-wrapper]:outline-none',
          // Recharts 3 renders tick labels in a sibling `.recharts-cartesian-axis-tick-labels` layer,
          // so target the `*-tick-value` text class directly instead of `.recharts-cartesian-axis-tick text`.
          '[&_.recharts-cartesian-axis-tick-value]:fill-(--chart-axis) [&_.recharts-cartesian-axis-tick-value]:text-xs [&_.recharts-cartesian-axis-tick-value]:font-medium',
          '[&_.recharts-polar-angle-axis-tick-value]:fill-(--chart-axis) [&_.recharts-polar-angle-axis-tick-value]:text-xs [&_.recharts-polar-angle-axis-tick-value]:font-medium',
          // Recharts defaults (#ccc) for grid and cursor follow the tile theme.
          "[&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-(--chart-grid) [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-(--chart-grid)",
          "[&_.recharts-tooltip-cursor[stroke='#ccc']]:stroke-(--chart-cursor) [&_.recharts-rectangle.recharts-tooltip-cursor[fill='#ccc']]:fill-(--chart-cursor-fill)",
          // Range slider: rounded track without Recharts' default outline
          '[&_.recharts-brush>rect]:[rx:8px] [&_.recharts-brush>rect:first-child]:stroke-none [&_.recharts-brush-texts_text]:fill-(--chart-axis) [&_.recharts-brush-texts_text]:text-xs',
          // Drag to zoom: the cursor shows that the plot can be selected; Recharts sets an inline cursor
          '[&_.recharts-wrapper:has([data-slot=chart-zoom])]:cursor-crosshair!',
          className,
        )}
        style={
          {
            '--chart-grid': theme.gridColor,
            '--chart-axis': theme.axisColor,
            '--chart-cursor': theme.cursorStroke,
            '--chart-cursor-fill': theme.cursorFill,
            ...cssVars,
            ...style,
          } as React.CSSProperties
        }
        {...props}
      >
        {hasKeyboardNav && (
          <>
            <span className="sr-only" aria-live="polite" aria-atomic="true">
              {activeText ? `${activeIdx! + 1}/${summaryCount}：${activeText}` : ''}
            </span>
            {activeText && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1.5 right-1.5 z-20 max-w-[85%] truncate rounded-full bg-glaze-inverse px-3 py-1 text-xs font-medium text-glaze-on-inverse shadow-glaze-overlay"
              >
                <span className="mr-1.5 font-glaze-mono opacity-75">
                  {activeIdx! + 1}/{summaryCount}
                </span>
                <span>{activeText}</span>
              </div>
            )}
          </>
        )}
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          {children as React.ReactElement}
        </ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  )
}

export type ChartTooltipProps = React.ComponentProps<typeof RechartsTooltip>

/** Recharts Tooltip; default content is ChartTooltipContent */
export function ChartTooltip({
  isAnimationActive = false,
  wrapperStyle,
  content = <ChartTooltipContent />,
  ...props
}: ChartTooltipProps) {
  return (
    <RechartsTooltip
      isAnimationActive={isAnimationActive}
      wrapperStyle={{ outline: 'none', zIndex: 30, ...wrapperStyle }}
      content={content}
      {...props}
    />
  )
}

export interface ChartTooltipContentProps
  extends Omit<React.ComponentProps<'div'>, 'children' | 'content'> {
  active?: boolean
  payload?: readonly TooltipPayloadEntry[]
  label?: React.ReactNode
  /** Style of the series marker */
  indicator?: 'dot' | 'line' | 'dashed'
  /** Popup background: white or dark */
  surface?: 'white' | 'ink'
  /** Compact size, for sparklines */
  compact?: boolean
  hideLabel?: boolean
  hideIndicator?: boolean
  /** Default unit when config doesn't specify one */
  unit?: string
  /** Appends each item's share of the total */
  showPercent?: boolean
  /** Adds a row with the sum of all items, for stacked series */
  showTotal?: boolean
  /** Label of the total row */
  totalLabel?: React.ReactNode
  /** Field of the data item used as the config key; defaults to dataKey */
  nameKey?: string
  labelFormatter?: (label: React.ReactNode, payload?: readonly TooltipPayloadEntry[]) => React.ReactNode
  valueFormatter?: (value: number | string, name?: string, item?: unknown) => React.ReactNode
}

export function ChartTooltipContent({
  active,
  payload,
  label,
  indicator = 'dot',
  surface = 'white',
  compact = false,
  hideLabel = false,
  hideIndicator = false,
  unit,
  showPercent = false,
  showTotal = false,
  totalLabel = '合计',
  nameKey,
  labelFormatter,
  valueFormatter,
  className,
  ...props
}: ChartTooltipContentProps) {
  const { config } = useChart()

  if (!active || !payload || payload.length === 0) {
    return null
  }

  const isInk = surface === 'ink'
  const total =
    showPercent || showTotal
      ? payload.reduce((sum, entry) => sum + (typeof entry.value === 'number' ? entry.value : 0), 0)
      : 0
  const totalUnit = unit ?? config[String(payload[0]?.dataKey ?? '')]?.unit
  const formattedLabel = labelFormatter ? labelFormatter(label, payload) : label

  return (
    <div
      data-slot="chart-tooltip"
      className={cn(
        'pointer-events-none tabular-nums',
        compact ? 'min-w-26 rounded-item px-2.5 py-1.5 text-xs' : 'min-w-36 rounded-inner px-3.5 py-2.5 text-xs',
        isInk
          ? 'glaze-on-dark border border-glaze-n0/10 bg-glaze-ink text-glaze-n0 shadow-glaze-overlay'
          : 'glaze-elevated border border-glaze-n100 bg-glaze-n0 text-glaze-n900 shadow-glaze-overlay',
        className,
      )}
      {...pickDomProps(props)}
    >
      {!hideLabel && formattedLabel !== undefined && formattedLabel !== null && formattedLabel !== '' && (
        <div
          data-slot="chart-tooltip-label"
          className={cn(
            'font-semibold',
            compact ? 'mb-1 text-xs' : 'mb-1.5 text-xs',
            isInk ? 'text-glaze-n0/70' : 'text-glaze-n700',
          )}
        >
          {formattedLabel}
        </div>
      )}
      <div className={cn('flex flex-col', compact ? 'gap-1' : 'gap-1.5')}>
        {payload.map((entry, idx) => {
          const entryPayload = entry.payload as Record<string, unknown> | undefined
          const dataKey = String(
            (nameKey && entryPayload?.[nameKey]) ?? entry.dataKey ?? entry.name ?? idx,
          )
          const cfg = config[dataKey] ?? config[String(entry.name ?? '')]
          const swatchColor =
            solidColor(entry.color) ??
            solidColor(entryPayload?.fill) ??
            cfg?.color ??
            (cfg?.hue ? HUE_PALETTES[cfg.hue][500] : undefined) ??
            DATAVIZ_PALETTES.series[idx % DATAVIZ_PALETTES.series.length]

          const displayName = cfg?.label ?? entry.name ?? dataKey
          const rawVal = entry.value
          const itemUnit = cfg?.unit ?? unit
          const formattedVal =
            valueFormatter && rawVal !== undefined && rawVal !== null
              ? valueFormatter(rawVal as number | string, String(displayName), entry)
              : `${formatChartValue(rawVal)}${itemUnit ? ` ${itemUnit}` : ''}`
          const Icon = cfg?.icon

          return (
            <div
              key={`${dataKey}-${idx}`}
              data-slot="chart-tooltip-item"
              className="flex items-center justify-between gap-3"
            >
              <div className="flex min-w-0 items-center gap-1.5">
                {Icon ? (
                  <Icon className="size-3 shrink-0" />
                ) : (
                  !hideIndicator && (
                    <>
                      {indicator === 'dot' && (
                        <span
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: swatchColor }}
                        />
                      )}
                      {indicator === 'line' && (
                        <span
                          className="h-3 w-1 shrink-0 rounded-full"
                          style={{ backgroundColor: swatchColor }}
                        />
                      )}
                      {indicator === 'dashed' && (
                        <span
                          className="h-0 w-3 shrink-0 border-t-2 border-dashed"
                          style={{ borderColor: swatchColor }}
                        />
                      )}
                    </>
                  )
                )}
                <span className={cn('truncate', isInk ? 'text-glaze-n0/80' : 'text-glaze-n700')}>
                  {displayName}
                </span>
              </div>
              <span
                className={cn(
                  'shrink-0 font-glaze-display font-bold whitespace-nowrap',
                  isInk ? 'text-glaze-n0' : 'text-glaze-n900',
                )}
              >
                {formattedVal}
                {showPercent && typeof rawVal === 'number' && total > 0 && (
                  <span className={cn('ml-1.5 font-medium', isInk ? 'text-glaze-n0/60' : 'text-glaze-n600')}>
                    {Math.round((rawVal / total) * 100)}%
                  </span>
                )}
              </span>
            </div>
          )
        })}
        {showTotal && (
          <div
            data-slot="chart-tooltip-total"
            className={cn(
              'flex items-center justify-between gap-3 border-t pt-1.5',
              isInk ? 'border-glaze-n0/15 text-glaze-n0/80' : 'border-glaze-n100 text-glaze-n700',
            )}
          >
            <span>{totalLabel}</span>
            <span className={cn('font-glaze-display font-bold', isInk ? 'text-glaze-n0' : 'text-glaze-n900')}>
              {valueFormatter
                ? valueFormatter(total, String(totalLabel))
                : `${formatChartValue(total)}${totalUnit ? ` ${totalUnit}` : ''}`}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

export type ChartLegendProps = React.ComponentProps<typeof RechartsLegend>

/** Recharts Legend; default content is ChartLegendContent, ordered by config */
export function ChartLegend({
  content = <ChartLegendContent />,
  itemSorter,
  ...props
}: ChartLegendProps) {
  const { config } = useChart()
  const configOrder = React.useMemo(() => chartLegendOrder(Object.keys(config)), [config])
  return (
    <RechartsLegend
      content={content}
      itemSorter={itemSorter === undefined ? configOrder : itemSorter}
      {...props}
    />
  )
}

export interface ChartLegendContentProps
  extends Omit<React.ComponentProps<'div'>, 'children' | 'content'> {
  payload?: readonly LegendPayload[]
  verticalAlign?: 'top' | 'middle' | 'bottom'
  align?: 'left' | 'center' | 'right'
  layout?: 'horizontal' | 'vertical'
  /** Field of the data item used as the config key; defaults to dataKey */
  nameKey?: string
  hideIcon?: boolean
  /** Called with the item's dataKey when a legend item is clicked; when passed, legend items become toggle buttons */
  onToggleKey?: (key: string) => void
}

export function ChartLegendContent({
  payload,
  verticalAlign = 'bottom',
  align = 'center',
  layout = 'horizontal',
  nameKey,
  hideIcon = false,
  onToggleKey,
  className,
  style,
  ...props
}: ChartLegendContentProps) {
  const { config, theme } = useChart()

  if (!payload?.length) return null

  return (
    <div
      data-slot="chart-legend"
      className={cn(
        'flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs',
        layout === 'vertical' && 'flex-col items-start',
        verticalAlign === 'top' ? 'pb-2.5' : verticalAlign === 'bottom' && 'pt-3',
        align === 'center' && 'justify-center',
        align === 'right' && 'justify-end',
        className,
      )}
      style={{ color: theme.axisColor, ...style }}
      {...pickDomProps(props)}
    >
      {payload
        .filter((item) => item.type !== 'none')
        .map((item, idx) => {
          const itemPayload = item.payload as Record<string, unknown> | undefined
          const key = String(
            (nameKey && itemPayload?.[nameKey]) ?? item.dataKey ?? item.value ?? idx,
          )
          const cfg = config[key] ?? config[String(item.value ?? '')]
          const color = item.color ?? cfg?.color
          const dashed = Boolean(itemPayload?.strokeDasharray)
          const Icon = cfg?.icon
          const isHidden = Boolean(item.inactive)
          const content = (
            <>
              {Icon ? (
                <Icon className="size-3 shrink-0" />
              ) : (
                !hideIcon &&
                (dashed ? (
                  <span
                    className="w-3.5 shrink-0 border-t-2 border-dashed"
                    style={{ borderColor: color }}
                  />
                ) : (
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                ))
              )}
              <span className="font-medium whitespace-nowrap">{cfg?.label ?? item.value}</span>
            </>
          )

          if (!onToggleKey) {
            return (
              <span
                key={`${key}-${idx}`}
                data-slot="chart-legend-item"
                className="inline-flex items-center gap-1.5"
              >
                {content}
              </span>
            )
          }

          return (
            <button
              key={`${key}-${idx}`}
              type="button"
              data-slot="chart-legend-item"
              onClick={() => onToggleKey(key)}
              aria-pressed={!isHidden}
              className={cn(
                'inline-flex cursor-pointer items-center gap-1.5 rounded-full border-0 bg-transparent px-2 py-0.5 text-inherit transition-opacity glaze-focus',
                isHidden ? 'opacity-40 line-through' : 'opacity-100 hover:opacity-80',
              )}
            >
              {content}
            </button>
          )
        })}
    </div>
  )
}

export type ChartCenterProps = React.ComponentProps<'div'>

/** Content overlaid on the center of a pie or donut chart, placed inside the Recharts chart */
export function ChartCenter({ className, children, ...props }: ChartCenterProps) {
  const area = usePlotArea()
  if (!area) return null
  return (
    <foreignObject
      x={area.x}
      y={area.y}
      width={area.width}
      height={area.height}
      overflow="visible"
      pointerEvents="none"
    >
      <div
        data-slot="chart-center"
        className={cn(
          'pointer-events-none flex h-full w-full flex-col items-center justify-center text-center',
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </foreignObject>
  )
}

/** Title of an axis, for the Recharts `label` prop of `XAxis` / `YAxis` */
export function chartAxisTitle(title: string | undefined, side: 'bottom' | 'left' | 'right', color: string) {
  if (!title) return undefined
  const text = { value: title, fill: color, fontSize: 12, fontWeight: 500, style: { textAnchor: 'middle' as const } }
  if (side === 'bottom') return { ...text, position: 'insideBottom' as const, offset: 5 }
  return side === 'left'
    ? { ...text, position: 'insideLeft' as const, angle: -90 }
    : { ...text, position: 'insideRight' as const, angle: 90 }
}

function resolveMarkColor(theme: ChartTheme, item: { hue?: Hue; color?: string }) {
  return {
    line: item.color ?? (item.hue ? HUE_PALETTES[item.hue][500] : theme.cursorStroke),
    text: item.color ?? (item.hue ? HUE_PALETTES[item.hue][700] : theme.axisColor),
  }
}

/** Marker line: vertical when `x` is set, horizontal when `y` is set */
export interface ChartAnnotation {
  x?: string | number
  y?: string | number
  label?: string
  hue?: Hue
  color?: string
}

/** Shaded range; leave out a side to extend it to the edge of the plot */
export interface ChartBand {
  x1?: string | number
  x2?: string | number
  y1?: string | number
  y2?: string | number
  label?: string
  hue?: Hue
  color?: string
}

/** Highlighted point */
export interface ChartMarker {
  x: string | number
  y: string | number
  label?: string
  hue?: Hue
  color?: string
}

export interface ChartMarksProps {
  bands?: readonly ChartBand[]
  annotations?: readonly ChartAnnotation[]
  markers?: readonly ChartMarker[]
  /** Y axis the marks belong to, in charts with several axes */
  yAxisId?: string | number
}

/** Shaded ranges, marker lines and highlighted points, placed inside a Recharts Cartesian chart */
export function ChartMarks({ bands, annotations, markers, yAxisId }: ChartMarksProps) {
  const { theme } = useChart()
  const axis = yAxisId === undefined ? undefined : { yAxisId }
  return (
    <>
      {bands?.map((band, idx) => {
        const color = resolveMarkColor(theme, band)
        return (
          <ReferenceArea
            key={`band-${idx}`}
            {...axis}
            x1={band.x1}
            x2={band.x2}
            y1={band.y1}
            y2={band.y2}
            ifOverflow="hidden"
            fill={color.line}
            fillOpacity={theme.isDark ? 0.2 : 0.14}
            stroke="none"
            label={
              band.label
                ? { value: band.label, position: 'insideTopLeft', fill: color.text, fontSize: 12, fontWeight: 600 }
                : undefined
            }
          />
        )
      })}
      {annotations?.map((ann, idx) => {
        const color = resolveMarkColor(theme, ann)
        return (
          <ReferenceLine
            key={`annotation-${idx}`}
            {...axis}
            x={ann.x}
            y={ann.y}
            stroke={color.line}
            strokeDasharray="4 4"
            strokeWidth={1.5}
            label={
              ann.label
                ? { value: ann.label, position: 'insideTopRight', fill: color.text, fontSize: 12, fontWeight: 600 }
                : undefined
            }
          />
        )
      })}
      {markers?.map((marker, idx) => {
        const color = resolveMarkColor(theme, { hue: marker.hue ?? 'accent', color: marker.color })
        return (
          <ReferenceDot
            key={`marker-${idx}`}
            {...axis}
            x={marker.x}
            y={marker.y}
            r={5}
            fill={color.line}
            stroke={theme.tile.bg}
            strokeWidth={2}
            label={
              marker.label
                ? { value: marker.label, position: 'top', offset: 10, fill: color.text, fontSize: 12, fontWeight: 600 }
                : undefined
            }
          />
        )
      })}
    </>
  )
}

export interface ChartBrushProps {
  /** X field shown at the two ends while dragging */
  dataKey?: string
  /** First visible data index */
  startIndex?: number
  /** Last visible data index */
  endIndex?: number
  height?: number
  tickFormatter?: (value: unknown) => string
  onChange?: (range: { startIndex: number; endIndex: number }) => void
}

function ChartBrushHandle({ x, y, width, height }: { x: number; y: number; width: number; height: number }) {
  const { theme } = useChart()
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} rx={width / 2} fill={theme.tile.accent} />
      <rect x={x + width / 2 - 0.75} y={y + height / 2 - 5} width={1.5} height={10} rx={0.75} fill={theme.tile.bg} />
    </g>
  )
}

/** Range slider under a Cartesian chart; drag either end, or the middle, to pick the visible points */
export function ChartBrush({ height = 28, tickFormatter, onChange, ...props }: ChartBrushProps) {
  const { theme } = useChart()
  return (
    <Brush
      height={height}
      travellerWidth={8}
      fill={theme.tile.track}
      stroke={theme.tile.accent}
      traveller={(handle) => <ChartBrushHandle {...handle} />}
      tickFormatter={tickFormatter}
      onChange={
        onChange
          ? ({ startIndex, endIndex }) => {
              if (startIndex !== undefined && endIndex !== undefined) onChange({ startIndex, endIndex })
            }
          : undefined
      }
      {...props}
    />
  )
}

/** Error bars of a Bar, Line or Scatter; the field holds the distance, or `[below, above]` */
export function ChartErrorBar({ dataKey, direction }: { dataKey: string; direction?: 'x' | 'y' }) {
  const { theme } = useChart()
  return (
    <ErrorBar
      dataKey={dataKey}
      direction={direction}
      width={5}
      strokeWidth={1.5}
      stroke={alpha(theme.tile.ink, 72)}
      isAnimationActive={false}
    />
  )
}

export interface ChartValueLabelsProps {
  dataKey?: string
  position?: React.ComponentProps<typeof LabelList>['position']
  formatter?: (value: number | string, name?: string) => React.ReactNode
  color?: string
}

/** Value labels of a Bar, Line, Area or Scatter */
export function ChartValueLabels({ dataKey, position = 'top', formatter, color }: ChartValueLabelsProps) {
  const { theme } = useChart()
  return (
    <LabelList
      dataKey={dataKey}
      position={position}
      offset={position === 'top' ? 7 : 6}
      fill={color ?? theme.tile.ink}
      stroke="none"
      fontSize={12}
      fontWeight={600}
      formatter={(value) =>
        formatter && (typeof value === 'number' || typeof value === 'string')
          ? (formatter(value) as string)
          : formatChartValue(value)
      }
    />
  )
}

export interface ChartInteractionOptions<Row extends object> {
  data: readonly Row[]
  /** Drag across the plot to zoom into a range */
  zoomable?: boolean
  onPointClick?: (row: Row, index: number) => void
}

export interface ChartInteraction<Row extends object> {
  /** Data of the zoomed range */
  data: readonly Row[]
  /** Mouse handlers and event settings for the Recharts chart */
  handlers: {
    throttledEvents?: never[]
    onMouseDown?: (state: MouseHandlerDataParam) => void
    onMouseMove?: (state: MouseHandlerDataParam) => void
    onMouseUp?: () => void
    onClick?: (state: MouseHandlerDataParam) => void
  }
  selection: { from: string | number; to: string | number } | null
  zoomed: boolean
  reset: () => void
}

// Recharts updates the active point one frame after the mouse moves. A tap sends the move and the click
// at once, so a delayed update would report the point of the previous tap.
const UNTHROTTLED: never[] = []

/** Drag-to-zoom and point clicks of a Cartesian chart; render `<ChartZoom>` inside the chart */
export function useChartInteraction<Row extends object>({
  data,
  zoomable = false,
  onPointClick,
}: ChartInteractionOptions<Row>): ChartInteraction<Row> {
  type Edge = { index: number; label: string | number }
  const [range, setRange] = React.useState<[number, number] | null>(null)
  const [drag, setDrag] = React.useState<{ from: Edge; to: Edge } | null>(null)
  const dragged = React.useRef(false)

  const active = zoomable && range && range[1] < data.length ? range : null
  const start = active?.[0] ?? 0
  const visible = React.useMemo(() => (active ? data.slice(active[0], active[1] + 1) : data), [active, data])

  const edgeOf = (state: MouseHandlerDataParam): Edge | null => {
    const index = Number(state.activeTooltipIndex ?? NaN)
    return Number.isInteger(index) && state.activeLabel !== undefined
      ? { index: index + start, label: state.activeLabel }
      : null
  }

  // Releasing the button outside the chart ends the selection too
  const dragging = drag !== null
  React.useEffect(() => {
    if (!dragging) return
    const cancel = () => setDrag(null)
    window.addEventListener('mouseup', cancel)
    return () => window.removeEventListener('mouseup', cancel)
  }, [dragging])

  const handlers: ChartInteraction<Row>['handlers'] =
    zoomable || onPointClick ? { throttledEvents: UNTHROTTLED } : {}
  if (zoomable) {
    handlers.onMouseDown = (state) => {
      dragged.current = false
      const edge = edgeOf(state)
      if (edge) setDrag({ from: edge, to: edge })
    }
    handlers.onMouseMove = (state) => {
      if (!drag) return
      const edge = edgeOf(state)
      if (edge && edge.index !== drag.to.index) setDrag({ ...drag, to: edge })
    }
    handlers.onMouseUp = () => {
      if (!drag || drag.from.index === drag.to.index) return
      dragged.current = true
      setRange([Math.min(drag.from.index, drag.to.index), Math.max(drag.from.index, drag.to.index)])
      setDrag(null)
    }
  }
  if (onPointClick) {
    handlers.onClick = (state) => {
      if (dragged.current) {
        dragged.current = false
        return
      }
      const edge = edgeOf(state)
      const row = edge && data[edge.index]
      if (row) onPointClick(row, edge.index)
    }
  }

  return {
    data: visible,
    handlers,
    selection: drag && drag.from.index !== drag.to.index ? { from: drag.from.label, to: drag.to.label } : null,
    zoomed: active !== null,
    reset: () => setRange(null),
  }
}

/** Selection overlay and reset button of `useChartInteraction` */
export function ChartZoom({
  interaction,
  yAxisId,
  resetLabel = '重置缩放',
}: {
  interaction: Pick<ChartInteraction<object>, 'selection' | 'zoomed' | 'reset'>
  yAxisId?: string | number
  resetLabel?: string
}) {
  const { theme } = useChart()
  const area = usePlotArea()
  const { selection, zoomed, reset } = interaction
  return (
    <g data-slot="chart-zoom">
      {selection && (
        <ReferenceArea
          {...(yAxisId === undefined ? undefined : { yAxisId })}
          x1={selection.from}
          x2={selection.to}
          fill={theme.tile.accent}
          fillOpacity={0.16}
          stroke="none"
        />
      )}
      {zoomed && area && (
        <foreignObject x={area.x + area.width - 32} y={area.y} width={32} height={32} overflow="visible">
          <button
            type="button"
            aria-label={resetLabel}
            title={resetLabel}
            onMouseDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation()
              reset()
            }}
            className="glaze-focus glaze-elevated flex size-8 cursor-pointer items-center justify-center rounded-full border border-glaze-n100 bg-glaze-n0 text-glaze-n700 hover:text-glaze-n900"
          >
            <ArrowsOutLineHorizontal size={16} weight="bold" />
          </button>
        </foreignObject>
      )}
    </g>
  )
}

/** Tracks series hidden via the legend */
export function useChartHiddenKeys() {
  const [hiddenKeys, setHiddenKeys] = React.useState<ReadonlySet<string>>(() => new Set())
  const toggleKey = React.useCallback((key: string) => {
    setHiddenKeys((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }, [])
  return [hiddenKeys, toggleKey] as const
}
```
