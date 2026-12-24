# SankeyChart

> Sankey diagram visualizing node flows and proportional band widths.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/sankey-chart
```

- **Registry JSON**: `/r/sankey-chart.json`
- **Import Path**: `@/components/ui/sankey-chart`
- **Exports**: `SankeyChart`
- **NPM Dependencies**: `cn`, `recharts`
- **Registry Dependencies**: `@glaze/chart`, `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Multi-stage, multi-branch traffic, funds, or energy flows where volume is conserved across nodes

| Alternative | When to Choose It Instead |
| --- | --- |
| [FunnelChart](/llms/components/funnel-chart.md) | Single linear conversion pipeline without branching |
| [TopologyCanvas](/llms/components/topology-canvas.md) | Zoomable, draggable system architecture graph rather than proportional flows |

## Keyboard & Reduced Motion

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### SankeyChart

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nodes` | `readonly SankeyNodeData[]` | — | — |
| `links` | `readonly SankeyLinkData[]` | — | — |
| `tone?` | `TileTone` | — | — |
| `nodeWidth?` | `number` | `12` | — |
| `nodePadding?` | `number` | `20` | — |
| `align?` | `'justify' \| 'left'` | `'justify'` | `justify` moves end nodes to the right edge, `left` keeps each node at its own depth |
| `sort?` | `boolean` | `true` | Sorts the nodes of a column to reduce crossings; false keeps the given order |
| `linkCurvature?` | `number` | `0.5` | Curvature of the links, from 0 (straight) to 1 |
| `showTooltip?` | `boolean` | `true` | — |
| `onNodeClick?` | `(node: SankeyNodeData, index: number) => void` | — | Called with the node when it is clicked |
| `valueFormatter?` | `(value: number \| string, name?: string) => React.ReactNode` | — | — |

### Supporting Types

#### `SankeyNodeData`

| Property | Type | Required |
| --- | --- | --- |
| `name` | `string` | Yes |
| `hue` | `Hue` | No |
| `color` | `string` | No |

#### `SankeyLinkData`

| Property | Type | Required |
| --- | --- | --- |
| `source` | `number` | Yes |
| `target` | `number` | Yes |
| `value` | `number` | Yes |

## Source Code

```tsx
import * as React from 'react'
import { Sankey as RechartsSankey } from 'recharts'
import { cn } from 'cn'
import {
  ChartContainer,
  ChartTooltip,
  useChartTheme,
  type ChartConfig,
} from '@/components/ui/chart'
import { useMergedRefs } from '@/lib/controllable'
import { alpha, DATAVIZ_PALETTES, HUE_PALETTES, type Hue, type TileTone } from '@/lib/tokens'

export interface SankeyNodeData {
  name: string
  hue?: Hue
  color?: string
}

export interface SankeyLinkData {
  source: number
  target: number
  value: number
}

export interface SankeyChartProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  nodes: readonly SankeyNodeData[]
  links: readonly SankeyLinkData[]
  tone?: TileTone
  nodeWidth?: number
  nodePadding?: number
  /** `justify` moves end nodes to the right edge, `left` keeps each node at its own depth */
  align?: 'justify' | 'left'
  /** Sorts the nodes of a column to reduce crossings; false keeps the given order */
  sort?: boolean
  /** Curvature of the links, from 0 (straight) to 1 */
  linkCurvature?: number
  showTooltip?: boolean
  /** Called with the node when it is clicked */
  onNodeClick?: (node: SankeyNodeData, index: number) => void
  valueFormatter?: (value: number | string, name?: string) => React.ReactNode
}

function getNodeColor(node: SankeyNodeData | undefined, index: number): string {
  if (node?.color) return node.color
  if (node?.hue) return HUE_PALETTES[node.hue][500]
  return DATAVIZ_PALETTES.series[index % DATAVIZ_PALETTES.series.length]!
}

interface CustomSankeyNodeProps {
  x?: number
  y?: number
  width?: number
  height?: number
  index?: number
  payload?: SankeyNodeData & { value?: number }
  containerWidth: number
  inkColor: string
  softColor: string
  valueFormatter?: (value: number | string, name?: string) => React.ReactNode
}

function GlazeSankeyNode({
  x = 0,
  y = 0,
  width = 0,
  height = 0,
  index = 0,
  payload,
  containerWidth,
  inkColor,
  softColor,
  valueFormatter,
}: CustomSankeyNodeProps) {
  const fill = getNodeColor(payload, index)
  const isRightSide = x > containerWidth * 0.62
  const textX = isRightSide ? x - 8 : x + width + 8
  const anchor = isRightSide ? 'end' : 'start'
  const valText =
    payload?.value !== undefined
      ? String(valueFormatter ? valueFormatter(payload.value, payload.name) : payload.value.toLocaleString())
      : null

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={Math.max(4, height)}
        rx={5}
        ry={5}
        fill={fill}
      />
      {payload?.name && height >= 4 && (
        <text
          x={textX}
          y={y + height / 2 + 4}
          textAnchor={anchor}
          stroke="none"
          fontSize={12}
          fontWeight={600}
          style={{ pointerEvents: 'none' }}
        >
          <tspan fill={inkColor}>{payload.name}</tspan>
          {valText && (
            <tspan fill={softColor} fontSize={11} fontWeight={500} dx={5}>
              {valText}
            </tspan>
          )}
        </text>
      )}
    </g>
  )
}

interface CustomSankeyLinkProps {
  sourceX?: number
  targetX?: number
  sourceY?: number
  targetY?: number
  sourceControlX?: number
  targetControlX?: number
  linkWidth?: number
  index?: number
  payload?: { source?: SankeyNodeData }
}

function GlazeSankeyLink({
  sourceX = 0,
  targetX = 0,
  sourceY = 0,
  targetY = 0,
  sourceControlX = 0,
  targetControlX = 0,
  linkWidth = 1,
  index = 0,
  payload,
}: CustomSankeyLinkProps) {
  const baseColor = getNodeColor(payload?.source, index)
  const path = `M${sourceX},${sourceY} C${sourceControlX},${sourceY} ${targetControlX},${targetY} ${targetX},${targetY}`

  return (
    <path
      d={path}
      fill="none"
      stroke={alpha(baseColor, 34)}
      strokeWidth={Math.max(2, linkWidth)}
      className="transition-opacity hover:opacity-85"
    />
  )
}

function SankeyTooltipBox({
  active,
  payload,
  valueFormatter,
}: {
  active?: boolean
  payload?: readonly {
    payload?: {
      name?: string
      value?: number
      payload?: {
        source?: SankeyNodeData
        target?: SankeyNodeData
        value?: number
        name?: string
      }
    }
  }[]
  valueFormatter?: (value: number | string, name?: string) => React.ReactNode
}) {
  if (!active || !payload?.length) return null
  const outer = payload[0]?.payload
  const inner = outer?.payload ?? outer
  if (!inner) return null

  const sourceName = 'source' in inner ? inner.source?.name : undefined
  const targetName = 'target' in inner ? inner.target?.name : undefined
  const val = inner.value ?? outer?.value ?? 0
  const formatted = valueFormatter ? valueFormatter(val) : val.toLocaleString()

  return (
    <div className="rounded-overlay border border-glaze-n100 bg-glaze-n0 px-3 py-2 text-xs text-glaze-n900 shadow-glaze-overlay">
      <div className="font-semibold">
        {sourceName && targetName ? `${sourceName} → ${targetName}` : (inner.name ?? outer?.name)}
      </div>
      <div className="mt-0.5 font-glaze-mono font-bold text-glaze-n900 tabular-nums">{formatted}</div>
    </div>
  )
}

export function SankeyChart({
  nodes,
  links,
  tone,
  nodeWidth = 12,
  nodePadding = 20,
  align = 'justify',
  sort = true,
  linkCurvature = 0.5,
  showTooltip = true,
  onNodeClick,
  valueFormatter,
  className,
  ref,
  ...props
}: SankeyChartProps) {
  const theme = useChartTheme(tone)
  const containerRef = React.useRef<HTMLDivElement>(null)
  const mergedRef = useMergedRefs(containerRef, ref)
  const [width, setWidth] = React.useState(560)

  React.useEffect(() => {
    const el = containerRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver((entries) => {
      const next = entries[0]?.contentRect.width
      if (next && next > 0) setWidth(next)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const data = React.useMemo(
    () => ({
      nodes: nodes.map((n) => ({ ...n })),
      links: links.map((l) => ({ ...l })),
    }),
    [nodes, links],
  )

  const config = React.useMemo<ChartConfig>(() => {
    const out: ChartConfig = {}
    nodes.forEach((n, idx) => {
      out[n.name] = { label: n.name, color: getNodeColor(n, idx) }
    })
    return out
  }, [nodes])

  return (
    <ChartContainer
      ref={mergedRef}
      data-slot="sankey-chart"
      config={config}
      tone={tone}
      className={cn('aspect-auto h-68', className)}
      {...props}
    >
      <RechartsSankey
        data={data}
        nodeWidth={nodeWidth}
        nodePadding={nodePadding}
        align={align}
        sort={sort}
        linkCurvature={linkCurvature}
        onClick={
          onNodeClick
            ? (item, type) => {
                const node = type === 'node' ? nodes[item.index] : undefined
                if (node) onNodeClick(node, item.index)
              }
            : undefined
        }
        margin={{ top: 14, right: 16, bottom: 14, left: 16 }}
        node={
          <GlazeSankeyNode
            containerWidth={width}
            inkColor={theme.tile.ink}
            softColor={theme.axisColor}
            valueFormatter={valueFormatter}
          />
        }
        link={<GlazeSankeyLink />}
      >
        {showTooltip && (
          <ChartTooltip content={<SankeyTooltipBox valueFormatter={valueFormatter} />} />
        )}
      </RechartsSankey>
    </ChartContainer>
  )
}
```
