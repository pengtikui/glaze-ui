# TreemapChart

> Proportional area treemap for cost, storage, and sector breakdown.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/treemap-chart
```

- **Registry JSON**: `/r/treemap-chart.json`
- **Import Path**: `@/components/ui/treemap-chart`
- **Exports**: `TreemapChart`
- **NPM Dependencies**: `cn`, `recharts`
- **Registry Dependencies**: `@glaze/breadcrumb`, `@glaze/chart`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Comparing proportional volume across many categories in a compact rectangle (disk usage, budget breakdown, category revenue)

| Alternative | When to Choose It Instead |
| --- | --- |
| [PieChart](/llms/components/pie-chart.md) | 6 or fewer categories where a donut chart is easier to scan |
| [BarChart](/llms/components/bar-chart.md) | Exact rankings and direct length comparisons |

## Keyboard & Reduced Motion

- **Reduced Motion**: useChartAnimate disables Recharts transitions when reduced motion is enabled

## API Reference

### TreemapChart

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly TreemapNode[]` | — | — |
| `dataKey?` | `string` | `'size'` | Value key, defaults to size |
| `tone?` | `TileTone` | — | — |
| `drilldown?` | `boolean` | `false` | Shows one level at a time; clicking a group opens it, the breadcrumb leads back |
| `rootLabel?` | `string` | `'全部'` | First breadcrumb, for the top level |
| `showTooltip?` | `boolean` | `true` | — |
| `valueFormatter?` | `(value: number \| string, name?: string) => React.ReactNode` | — | — |
| `onNodeClick?` | `(node: TreemapNode) => void` | — | Called with the item when a cell is clicked |
| `animate?` | `boolean` | `true` | — |

### Supporting Types

#### `TreemapNode`

| Property | Type | Required |
| --- | --- | --- |
| `name` | `string` | Yes |
| `size` | `number` | No |
| `hue` | `Hue` | No |
| `color` | `string` | No |
| `children` | `TreemapNode[]` | No |

#### `ResolvedNodeStyle`

| Property | Type | Required |
| --- | --- | --- |
| `fill` | `string` | Yes |
| `titleColor` | `string` | Yes |
| `valueColor` | `string` | Yes |
| `dotColor` | `string` | Yes |

## Source Code

```tsx
import * as React from 'react'
import { Treemap as RechartsTreemap } from 'recharts'
import { cn } from 'cn'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import {
  CHART_ANIMATION_DURATION,
  CHART_ANIMATION_EASING,
  ChartContainer,
  ChartTooltip,
  useChartAnimate,
  useChartTheme,
  type ChartConfig,
} from '@/components/ui/chart'
import { HUE_PALETTES, type Hue, type TileTone } from '@/lib/tokens'

export interface TreemapNode {
  name: string
  size?: number
  hue?: Hue
  color?: string
  children?: TreemapNode[]
  [key: string]: unknown
}

export interface TreemapChartProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  data: readonly TreemapNode[]
  /** Value key, defaults to size */
  dataKey?: string
  tone?: TileTone
  /** Shows one level at a time; clicking a group opens it, the breadcrumb leads back */
  drilldown?: boolean
  /** First breadcrumb, for the top level */
  rootLabel?: string
  showTooltip?: boolean
  valueFormatter?: (value: number | string, name?: string) => React.ReactNode
  /** Called with the item when a cell is clicked */
  onNodeClick?: (node: TreemapNode) => void
  animate?: boolean
}


interface ResolvedNodeStyle {
  fill: string
  titleColor: string
  valueColor: string
  dotColor: string
}

/**
 * Default cell colours: shades of the accent from deep to light, then a neutral,
 * so a treemap without explicit `hue` / `color` reads as one family.
 */
const DEFAULT_CELL_STYLES: readonly ResolvedNodeStyle[] = [
  {
    fill: HUE_PALETTES.accent[700],
    titleColor: 'var(--glaze-on-inverse)',
    valueColor: 'var(--glaze-on-inverse)',
    dotColor: HUE_PALETTES.accent[700],
  },
  {
    fill: HUE_PALETTES.accent[500],
    titleColor: 'var(--glaze-on-accent)',
    valueColor: 'var(--glaze-on-accent)',
    dotColor: HUE_PALETTES.accent[500],
  },
  {
    fill: HUE_PALETTES.accent[300],
    titleColor: HUE_PALETTES.accent[900],
    valueColor: HUE_PALETTES.accent[900],
    dotColor: HUE_PALETTES.accent[300],
  },
  {
    fill: HUE_PALETTES.accent[100],
    titleColor: HUE_PALETTES.accent[900],
    valueColor: HUE_PALETTES.accent[700],
    dotColor: HUE_PALETTES.accent[100],
  },
  {
    fill: 'var(--glaze-n100)',
    titleColor: 'var(--glaze-n900)',
    valueColor: 'var(--glaze-n700)',
    dotColor: 'var(--glaze-n300)',
  },
]

function resolveNodeStyle(node: TreemapNode | undefined, index: number): ResolvedNodeStyle {
  if (node?.color) {
    return {
      fill: node.color,
      titleColor: 'var(--glaze-on-accent)',
      valueColor: 'var(--glaze-on-accent)',
      dotColor: node.color,
    }
  }
  if (!node?.hue) return DEFAULT_CELL_STYLES[index % DEFAULT_CELL_STYLES.length]!
  const palette = HUE_PALETTES[node.hue]
  return {
    fill: palette[100],
    titleColor: palette[900],
    valueColor: palette[700],
    dotColor: palette[500],
  }
}

interface CustomCellProps {
  x?: number
  y?: number
  width?: number
  height?: number
  index?: number
  depth?: number
  name?: string
  value?: number
  nodeMap: Map<string, { node: TreemapNode; index: number }>
  gapColor: string
  valueFormatter?: (value: number | string, name?: string) => React.ReactNode
  /** Click handler of a cell; undefined when the cell does nothing */
  actionOf?: (node: TreemapNode) => (() => void) | undefined
}

function GlazeTreemapCell({
  x = 0,
  y = 0,
  width = 0,
  height = 0,
  index = 0,
  depth = 1,
  name,
  value,
  nodeMap,
  gapColor,
  valueFormatter,
  actionOf,
}: CustomCellProps) {
  if (depth === 0 || width <= 4 || height <= 4) return null

  const entry = name ? nodeMap.get(name) : undefined
  // A group is the area of its children; its own fill would show in the gaps
  if (entry?.node.children?.length) return null
  const style = resolveNodeStyle(entry?.node, entry?.index ?? index)
  const pad = 2.5
  const rectW = Math.max(0, width - pad * 2)
  const rectH = Math.max(0, height - pad * 2)
  const showLabel = rectW >= 54 && rectH >= 28
  const showValue = rectW >= 64 && rectH >= 48 && value !== undefined
  const maxChars = Math.max(3, Math.floor((rectW - 20) / 11))
  const labelText = String(name ?? '')
  const clippedLabel = labelText.length > maxChars ? `${labelText.slice(0, maxChars - 1)}…` : labelText

  const action = entry && actionOf?.(entry.node)

  return (
    <g onClick={action} className={action && 'cursor-pointer transition-opacity hover:opacity-85'}>
      <rect
        x={x + pad}
        y={y + pad}
        width={rectW}
        height={rectH}
        rx={14}
        ry={14}
        fill={style.fill}
        stroke={gapColor}
        strokeWidth={2}
      />
      {showLabel && (
        <text
          x={x + pad + 11}
          y={y + pad + 21}
          fill={style.titleColor}
          stroke="none"
          fontSize={14}
          fontWeight={600}
          style={{ pointerEvents: 'none' }}
        >
          {clippedLabel}
        </text>
      )}
      {showValue && (
        <text
          x={x + pad + 11}
          y={y + pad + 39}
          fill={style.valueColor}
          stroke="none"
          fontSize={12}
          fontWeight={500}
          style={{ pointerEvents: 'none', fontVariantNumeric: 'tabular-nums' }}
        >
          {String(valueFormatter ? valueFormatter(value, name) : value.toLocaleString())}
        </text>
      )}
    </g>
  )
}

function TreemapTooltipBox({
  active,
  payload,
  nodeMap,
  total,
  valueFormatter,
}: {
  active?: boolean
  payload?: readonly { payload?: { name?: string; value?: number; size?: number } }[]
  nodeMap: Map<string, { node: TreemapNode; index: number }>
  total: number
  valueFormatter?: (value: number | string, name?: string) => React.ReactNode
}) {
  if (!active || !payload?.length) return null
  const raw = payload[0]?.payload
  if (!raw?.name) return null
  const val = raw.value ?? raw.size ?? 0
  const entry = nodeMap.get(raw.name)
  const style = resolveNodeStyle(entry?.node, entry?.index ?? 0)
  const share = total > 0 ? Math.round((val / total) * 100) : 0

  return (
    <div className="rounded-overlay border border-glaze-n100 bg-glaze-n0 px-3 py-2 text-xs text-glaze-n900 shadow-glaze-overlay">
      <div className="flex items-center gap-2">
        <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: style.dotColor }} />
        <span className="font-semibold">{raw.name}</span>
      </div>
      <div className="mt-1 flex items-center justify-between gap-4 font-glaze-mono tabular-nums">
        <span className="font-bold text-glaze-n900">
          {valueFormatter ? valueFormatter(val, raw.name) : val.toLocaleString()}
        </span>
        <span className="text-glaze-n500">{share}%</span>
      </div>
    </div>
  )
}

/** Value of a node: its own, or the sum of its children */
function nodeSize(node: TreemapNode, dataKey: string): number {
  if (node.children?.length) return node.children.reduce((sum, child) => sum + nodeSize(child, dataKey), 0)
  return Number(node[dataKey] ?? node.size ?? 0)
}

export function TreemapChart({
  data: rootData,
  dataKey = 'size',
  tone,
  drilldown = false,
  rootLabel = '全部',
  onNodeClick,
  showTooltip = true,
  valueFormatter,
  animate = true,
  className,
  ...props
}: TreemapChartProps) {
  const theme = useChartTheme(tone)
  const shouldAnimate = useChartAnimate(animate)
  const [path, setPath] = React.useState<string[]>([])

  // Names instead of nodes, so the open level survives a data refresh
  const trail: TreemapNode[] = []
  for (const name of path) {
    const next = (trail.length ? trail[trail.length - 1]!.children : rootData)?.find((n) => n.name === name)
    if (!next?.children?.length) break
    trail.push(next)
  }
  const level = trail.length ? trail[trail.length - 1]!.children! : rootData
  const parentHue = trail.length ? trail[trail.length - 1]!.hue : undefined
  const groups = new Set(level.filter((n) => n.children?.length).map((n) => n.name))
  const data = React.useMemo(
    () =>
      drilldown
        ? level.map(({ children: _children, ...node }) => ({
            hue: parentHue,
            ...node,
            [dataKey]: nodeSize({ ...node, children: _children } as TreemapNode, dataKey),
          }))
        : rootData,
    [drilldown, level, parentHue, dataKey, rootData],
  ) as readonly TreemapNode[]

  const actionOf = (node: TreemapNode) => {
    const opens = drilldown && groups.has(node.name)
    if (!opens && !onNodeClick) return undefined
    return () => {
      onNodeClick?.(node)
      if (opens) setPath([...trail.map((n) => n.name), node.name])
    }
  }

  const { nodeMap, total, config } = React.useMemo(() => {
    const map = new Map<string, { node: TreemapNode; index: number }>()
    const cfg: ChartConfig = {}
    let sum = 0
    let counter = 0

    const walk = (items: readonly TreemapNode[]) => {
      for (const item of items) {
        const idx = counter++
        map.set(item.name, { node: item, index: idx })
        const style = resolveNodeStyle(item, idx)
        cfg[item.name] = { label: item.name, color: style.dotColor }
        if (item.children?.length) {
          walk(item.children)
        } else {
          sum += Number(item[dataKey] ?? item.size ?? 0)
        }
      }
    }
    walk(data)
    return { nodeMap: map, total: sum, config: cfg }
  }, [data, dataKey])

  const chart = (
    <ChartContainer
      data-slot="treemap-chart"
      config={config}
      tone={tone}
      className={cn('aspect-auto h-64', className)}
      {...props}
    >
      <RechartsTreemap
        data={data as TreemapNode[]}
        dataKey={dataKey}
        stroke={theme.tile.bg}
        isAnimationActive={shouldAnimate}
        animationDuration={CHART_ANIMATION_DURATION}
        animationEasing={CHART_ANIMATION_EASING}
        content={
          <GlazeTreemapCell
            nodeMap={nodeMap}
            gapColor={theme.tile.bg}
            valueFormatter={valueFormatter}
            actionOf={actionOf}
          />
        }
      >
        {showTooltip && (
          <ChartTooltip
            content={
              <TreemapTooltipBox
                nodeMap={nodeMap}
                total={total}
                valueFormatter={valueFormatter}
              />
            }
          />
        )}
      </RechartsTreemap>
    </ChartContainer>
  )

  if (!drilldown) return chart
  return (
    <div className="flex w-full min-w-0 flex-col gap-2">
      <Breadcrumb>
        <BreadcrumbList>
          {[rootLabel, ...trail.map((n) => n.name)].map((name, idx, all) => (
            <React.Fragment key={`${name}-${idx}`}>
              {idx > 0 && <BreadcrumbSeparator />}
              <BreadcrumbItem>
                {idx === all.length - 1 ? (
                  <BreadcrumbPage>{name}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink
                    render={<button type="button" onClick={() => setPath(trail.slice(0, idx).map((n) => n.name))} />}
                  >
                    {name}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
      {chart}
    </div>
  )
}
```
