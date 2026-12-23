# SunburstChart

> Rings of nested categories; each ring outward splits the segments of the ring before it.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/sunburst-chart
```

- **Registry JSON**: `/r/sunburst-chart.json`
- **Import Path**: `@/components/ui/sunburst-chart`
- **Exports**: `SunburstChart`
- **NPM Dependencies**: `cn`, `recharts`
- **Registry Dependencies**: `@glaze/chart`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Two or three levels of categories where the whole and each breakdown matter (expenses, organizations, product lines)

| Alternative | When to Choose It Instead |
| --- | --- |
| [PieChart](/llms/components/pie-chart.md) | A single level, or just an inner and an outer ring |
| [TreemapChart](/llms/components/treemap-chart.md) | Many categories, or a need to open the next level |

## API Reference

### SunburstChart

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `readonly SunburstNode[]` | — | Items of the innermost ring; `children` form the next ring outward |
| `tone?` | `TileTone` | — | — |
| `innerRadius?` | `number` | `44` | Radius of the hole in px |
| `startAngle?` | `number` | `90` | — |
| `endAngle?` | `number` | `450` | — |
| `centerValue?` | `React.ReactNode` | — | Main value in the center |
| `centerLabel?` | `React.ReactNode` | — | Caption below the center value |
| `showLabels?` | `boolean` | `true` | Names on the segments that have room for them |
| `showTooltip?` | `boolean` | `true` | — |
| `valueFormatter?` | `(value: number \| string, name?: string) => React.ReactNode` | — | — |
| `onNodeClick?` | `(node: SunburstNode) => void` | — | Called with the item when a segment is clicked |

### Supporting Types

#### `SunburstNode`

| Property | Type | Required |
| --- | --- | --- |
| `name` | `string` | Yes |
| `value` | `number` | No |
| `hue` | `Hue` | No |
| `children` | `SunburstNode[]` | No |

#### `ResolvedNode`

| Property | Type | Required |
| --- | --- | --- |
| `name` | `string` | Yes |
| `value` | `number` | Yes |
| `fill` | `string` | Yes |
| `ink` | `string` | Yes |
| `path` | `string[]` | Yes |
| `source` | `SunburstNode` | Yes |
| `children` | `ResolvedNode[]` | No |

## Source Code

```tsx
import * as React from 'react'
import { SunburstChart as RechartsSunburstChart } from 'recharts'
import { cn } from 'cn'
import { HUE_PALETTES, type Hue, type TileTone } from '@/lib/tokens'
import { ChartContainer, ChartTooltip, useChartTheme, type ChartConfig } from '@/components/ui/chart'

export interface SunburstNode {
  name: string
  /** Value of a leaf; a node with children uses the sum of its children */
  value?: number
  /** Color family of the node and everything below it */
  hue?: Hue
  children?: SunburstNode[]
}

export interface SunburstChartProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  /** Items of the innermost ring; `children` form the next ring outward */
  data: readonly SunburstNode[]
  tone?: TileTone
  /** Radius of the hole in px */
  innerRadius?: number
  startAngle?: number
  endAngle?: number
  /** Main value in the center */
  centerValue?: React.ReactNode
  /** Caption below the center value */
  centerLabel?: React.ReactNode
  /** Names on the segments that have room for them */
  showLabels?: boolean
  showTooltip?: boolean
  valueFormatter?: (value: number | string, name?: string) => React.ReactNode
  /** Called with the item when a segment is clicked */
  onNodeClick?: (node: SunburstNode) => void
}

interface ResolvedNode {
  name: string
  value: number
  fill: string
  ink: string
  path: string[]
  source: SunburstNode
  children?: ResolvedNode[]
  [key: string]: unknown
}

/** Families for top-level items without a `hue`, starting with the accent */
const DEFAULT_HUES: readonly Hue[] = ['accent', 'aqua', 'peach', 'rose', 'sky', 'mint', 'lemon', 'lilac']
const SHADES = [500, 300, 100] as const

function resolveNode(node: SunburstNode, hue: Hue, depth: number, parents: string[]): ResolvedNode {
  const own = node.hue ?? hue
  const path = [...parents, node.name]
  const children = node.children?.map((child) => resolveNode(child, own, depth + 1, path))
  const shade = SHADES[Math.min(depth, SHADES.length - 1)]!
  return {
    name: node.name,
    value: children?.length ? children.reduce((sum, c) => sum + c.value, 0) : (node.value ?? 0),
    fill: HUE_PALETTES[own][shade],
    ink: depth === 0 ? 'var(--glaze-on-accent)' : HUE_PALETTES[own][900],
    path,
    source: node,
    children,
  }
}

/** Same order in which Recharts lays out the segments: a node, then its children */
function flatten(nodes: readonly ResolvedNode[]): ResolvedNode[] {
  return nodes.flatMap((n) => [n, ...flatten(n.children ?? [])])
}

interface SegmentLabelProps {
  index?: number
  viewBox?: unknown
}

function SegmentLabel({ index = 0, viewBox, nodes }: SegmentLabelProps & { nodes: readonly ResolvedNode[] }) {
  const node = nodes[index]
  const box = viewBox as
    | { cx: number; cy: number; innerRadius: number; outerRadius: number; startAngle: number; endAngle: number }
    | undefined
  if (!node || !box) return null
  const radius = (box.innerRadius + box.outerRadius) / 2
  const thickness = box.outerRadius - box.innerRadius
  const sweep = Math.abs(box.endAngle - box.startAngle)
  const arc = (sweep * Math.PI * radius) / 180
  // CJK glyphs are about as wide as the font size, Latin ones a little over half of it
  const width = [...node.name].reduce((sum, ch) => sum + (ch.charCodeAt(0) > 255 ? 12 : 6.6), 0)
  if (arc < 16 || width > thickness - 6) return null

  const mid = (box.startAngle + box.endAngle) / 2
  const angle = (-mid * Math.PI) / 180
  const x = box.cx + radius * Math.cos(angle)
  const y = box.cy + radius * Math.sin(angle)
  // Horizontal when the segment is long enough, otherwise along the radius and never upside down
  const flat = arc >= Math.max(width, 24) && sweep > 28
  const turned = ((-mid % 180) + 180) % 180
  const rotation = flat ? 0 : turned > 90 ? turned - 180 : turned
  return (
    <text
      x={x}
      y={y}
      transform={rotation ? `rotate(${rotation} ${x} ${y})` : undefined}
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={12}
      fontWeight={600}
      fill={node.ink}
      stroke="none"
      pointerEvents="none"
    >
      {node.name}
    </text>
  )
}

function SunburstTooltip({
  active,
  payload,
  total,
  valueFormatter,
}: {
  active?: boolean
  payload?: readonly { payload?: Partial<ResolvedNode> }[]
  total: number
  valueFormatter?: SunburstChartProps['valueFormatter']
}) {
  const node = active ? payload?.[0]?.payload : undefined
  if (!node?.name || !node.path) return null
  const value = node.value ?? 0
  return (
    <div className="glaze-elevated rounded-inner border border-glaze-n100 bg-glaze-n0 px-3.5 py-2.5 text-xs text-glaze-n900 shadow-glaze-overlay">
      <div className="flex items-center gap-1.5 font-semibold">
        <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: node.fill }} />
        {node.path.join(' / ')}
      </div>
      <div className="mt-1 flex items-center justify-between gap-4 tabular-nums">
        <span className="font-glaze-display font-bold">
          {valueFormatter ? valueFormatter(value, node.name) : value.toLocaleString('en-US')}
        </span>
        <span className="text-glaze-n600">{total > 0 ? Math.round((value / total) * 100) : 0}%</span>
      </div>
    </div>
  )
}

/** Hierarchy drawn as rings: each ring outward splits the segments of the ring before it */
export function SunburstChart({
  data,
  tone,
  innerRadius = 44,
  startAngle = 90,
  endAngle = 450,
  centerValue,
  centerLabel,
  showLabels = true,
  showTooltip = true,
  valueFormatter,
  onNodeClick,
  className,
  ...props
}: SunburstChartProps) {
  const theme = useChartTheme(tone)

  const { root, nodes, total, config, summary } = React.useMemo(() => {
    const children = data.map((node, idx) =>
      resolveNode(node, DEFAULT_HUES[idx % DEFAULT_HUES.length]!, 0, []),
    )
    const sum = children.reduce((s, c) => s + c.value, 0)
    const flat = flatten(children)
    const cfg: ChartConfig = Object.fromEntries(flat.map((n) => [n.name, { label: n.name, color: n.fill }]))
    return {
      root: { name: '', value: sum, children },
      nodes: flat,
      total: sum,
      config: cfg,
      summary: flat.map(
        (n) => `${n.path.join(' / ')}：${n.value.toLocaleString('en-US')}（${sum > 0 ? Math.round((n.value / sum) * 100) : 0}%）`,
      ),
    }
  }, [data])

  return (
    <ChartContainer
      data-slot="sunburst-chart"
      config={config}
      tone={tone}
      a11ySummary={summary}
      className={cn('aspect-square h-80 max-w-full', className)}
      {...props}
    >
      <RechartsSunburstChart
        data={root}
        innerRadius={innerRadius}
        startAngle={startAngle}
        endAngle={endAngle}
        stroke={theme.tile.bg}
        label={showLabels ? (props) => <SegmentLabel {...props} index={props.index} nodes={nodes} /> : false}
        onClick={onNodeClick ? (node) => onNodeClick((node as unknown as ResolvedNode).source) : undefined}
      >
        {showTooltip && (
          <ChartTooltip content={<SunburstTooltip total={total} valueFormatter={valueFormatter} />} />
        )}
        {(centerValue !== undefined || centerLabel !== undefined) && (
          <foreignObject
            x="50%"
            y="50%"
            width={innerRadius * 2}
            height={innerRadius * 2}
            transform={`translate(${-innerRadius} ${-innerRadius})`}
            pointerEvents="none"
          >
            <div className="flex h-full flex-col items-center justify-center text-center">
              {centerValue !== undefined && (
                <span className="font-glaze-display text-xl font-bold" style={{ color: theme.tile.ink }}>
                  {centerValue}
                </span>
              )}
              {centerLabel !== undefined && (
                <span className="text-xs font-medium" style={{ color: theme.axisColor }}>
                  {centerLabel}
                </span>
              )}
            </div>
          </foreignObject>
        )}
      </RechartsSunburstChart>
    </ChartContainer>
  )
}
```
