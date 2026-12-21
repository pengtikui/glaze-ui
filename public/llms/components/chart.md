# Chart

> Chart container, tooltip, and legend that inherit colors from the enclosing card.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/chart
```

- **Registry JSON**: `/r/chart.json`
- **Import Path**: `@/components/ui/chart`
- **Exports**: `CHART_ANIMATION_DURATION`, `CHART_ANIMATION_EASING`, `usePrefersReducedMotion`, `useChartAnimate`, `getChartTheme`, `useChartTheme`, `resolveSeriesColor`, `chartLegendOrder`, `useChart`, `ChartContainer`, `ChartTooltip`, `ChartTooltipContent`, `ChartLegend`, `ChartLegendContent`, `ChartCenter`, `useChartHiddenKeys`
- **NPM Dependencies**: `cn`, `recharts`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tile`, `@glaze/tokens`

## When to Use & Alternatives

- Shared wrapper (ChartContainer), palette mapping, legends, and tooltips for all Recharts visualizations
- Pass a11ySummary for keyboard point-by-point navigation and aria-live announcements; uses useChartAnimate for reduced motion

| Alternative | When to Choose It Instead |
| --- | --- |
| [LineChart](/llms/components/line-chart.md) | Ready-to-use time-series line chart without wiring Recharts manually |
| [BarChart](/llms/components/bar-chart.md) | Ready-to-use categorical comparison bar chart |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | Step through and announce data points |
| `Home / End` | Jump to the first or last data point |
| `Esc` | Clear active reading focus |

- **Reduced Motion**: useChartAnimate disables Recharts transitions when reduced motion is enabled

## API Reference

### CHART_ANIMATION_DURATION

Inherits standard Base UI / HTML element props.

### CHART_ANIMATION_EASING

Inherits standard Base UI / HTML element props.

### usePrefersReducedMotion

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

### useChart

Inherits standard Base UI / HTML element props.

### ChartContainer

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `config?` | `ChartConfig` | `{}` | Name, color and unit of each series, keyed by dataKey; colors are written as `--color-<key>` variables |
| `tone?` | `TileTone` | — | Card theme the colors follow; inherits from the enclosing Tile by default |
| `a11ySummary?` | `readonly string[]` | — | Data summary read point by point with arrow keys (← / → / Home / End); when passed, the chart becomes focusable and announces via aria-live |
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
  Legend as RechartsLegend,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  usePlotArea,
  type LegendPayload,
  type TooltipPayloadEntry,
} from 'recharts'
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
  /** Data summary read point by point with arrow keys (← / → / Home / End); when passed, the chart becomes focusable and announces via aria-live */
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
        ? 'var(--glaze-n150)'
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
  return DATAVIZ_PALETTES.categorical[index % DATAVIZ_PALETTES.categorical.length]
}

/** Legend follows the given key order (Recharts sorts by name by default); keys not in the list go last */
export function chartLegendOrder(keys: readonly string[]) {
  return (item: LegendPayload) => {
    let idx = keys.indexOf(String(item.dataKey ?? item.value))
    if (idx === -1) idx = keys.indexOf(String(item.value))
    return idx === -1 ? keys.length : idx
  }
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
          hasKeyboardNav && 'rounded-item outline-none focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500',
          '[&_.recharts-surface]:outline-none [&_.recharts-wrapper]:outline-none',
          // Recharts 3 renders tick labels in a sibling `.recharts-cartesian-axis-tick-labels` layer,
          // so target the `*-tick-value` text class directly instead of `.recharts-cartesian-axis-tick text`.
          '[&_.recharts-cartesian-axis-tick-value]:fill-(--chart-axis) [&_.recharts-cartesian-axis-tick-value]:text-[12px] [&_.recharts-cartesian-axis-tick-value]:font-medium',
          '[&_.recharts-polar-angle-axis-tick-value]:fill-(--chart-axis) [&_.recharts-polar-angle-axis-tick-value]:text-[12px] [&_.recharts-polar-angle-axis-tick-value]:font-semibold',
          // Recharts defaults (#ccc) for grid and cursor follow the tile theme.
          "[&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-(--chart-grid) [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-(--chart-grid)",
          "[&_.recharts-tooltip-cursor[stroke='#ccc']]:stroke-(--chart-cursor) [&_.recharts-rectangle.recharts-tooltip-cursor[fill='#ccc']]:fill-(--chart-cursor-fill)",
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
                className="pointer-events-none absolute top-1.5 right-1.5 z-20 max-w-[85%] truncate rounded-full bg-glaze-inverse px-3 py-1 text-[12px] font-semibold text-glaze-on-inverse shadow-glaze-overlay"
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
  const formattedLabel = labelFormatter ? labelFormatter(label, payload) : label

  return (
    <div
      data-slot="chart-tooltip"
      className={cn(
        'pointer-events-none tabular-nums',
        compact ? 'min-w-26 rounded-item px-2.5 py-1.5 text-[12px]' : 'min-w-36 rounded-inner px-3.5 py-2.5 text-[12px]',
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
            compact ? 'mb-1 text-[12px]' : 'mb-1.5 text-[12px]',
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
            (entry.color && entry.color !== 'none' ? entry.color : undefined) ??
            (typeof entryPayload?.fill === 'string' ? entryPayload.fill : undefined) ??
            cfg?.color ??
            (cfg?.hue ? HUE_PALETTES[cfg.hue][500] : undefined) ??
            DATAVIZ_PALETTES.categorical[idx % DATAVIZ_PALETTES.categorical.length]

          const displayName = cfg?.label ?? entry.name ?? dataKey
          const rawVal = entry.value
          const itemUnit = cfg?.unit ?? unit
          const formattedVal =
            valueFormatter && rawVal !== undefined && rawVal !== null
              ? valueFormatter(rawVal as number | string, String(displayName), entry)
              : typeof rawVal === 'number'
                ? `${rawVal.toLocaleString('en-US')}${itemUnit ? ` ${itemUnit}` : ''}`
                : `${rawVal ?? ''}${itemUnit ? ` ${itemUnit}` : ''}`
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
              </span>
            </div>
          )
        })}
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
        'flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px]',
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
