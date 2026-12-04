# TopologyGroup (逻辑与物理分组容器)

> 用于表达 VPC、可用区 AZ、子网、K8s 集群、VLAN 与机柜边界的柔彩浅底分组容器，自带区域健康汇总胶囊。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/topology-group
```

- **Registry JSON**: `/r/topology-group.json`
- **Import Path**: `@/components/ui/topology-group`
- **Exports**: `TopologyGroupSurface`, `TopologyGroup`
- **NPM Dependencies**: `@xyflow/react`, `cn`
- **Registry Dependencies**: `@glaze/hue-tag`, `@glaze/status-dot`, `@glaze/style`, `@glaze/tokens`, `@glaze/topology`

## API Reference

### TopologyGroupSurface

Extends: `React.HTMLAttributes<HTMLDivElement>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `TopologyGroupData` | — | Group container metadata |
| `selected?` | `boolean` | `false` | Whether the group container is currently selected |
| `dimmed?` | `boolean` | `false` | Dim when outside an active trace |
| `effectiveStatus?` | `Status` | — | Status override (e.g. from cascading fault impact) |

### TopologyGroup

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-kind` | 分组类型（vpc | az | subnet | cluster | vlan | rack | zone） |
| `data-status` | 区域汇总状态 |
| `data-selected` | 分组被选中高亮 |

### CSS Variables

- `--radius-tile`

## Source Code

```tsx
import * as React from 'react'
import type { NodeProps } from '@xyflow/react'
import { cn } from 'cn'
import { HueTag } from '@/components/ui/hue-tag'
import { StatusDot } from '@/components/ui/status-dot'
import { HUE_PALETTES, SEMANTIC_TOKENS, type Hue, type Status, alpha } from '@/lib/tokens'
import {
  TOPOLOGY_GROUP_META,
  useTopologyView,
  type TopologyGroupData,
  type TopologyGroupItem,
} from '@/lib/topology'

export interface TopologyGroupSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Group container metadata */
  data: TopologyGroupData
  /** Whether the group container is currently selected */
  selected?: boolean
  /** Dim when outside an active trace */
  dimmed?: boolean
  /** Status override (e.g. from cascading fault impact) */
  effectiveStatus?: Status
}

/**
 * Pure presentational Glaze topology group container (VPC, AZ, Subnet, VLAN, Rack).
 * Uses soft pastel background tint and subtle inner hairline rather than heavy borders.
 */
export function TopologyGroupSurface({
  data,
  selected = false,
  dimmed = false,
  effectiveStatus,
  className,
  style,
  children,
  ...props
}: TopologyGroupSurfaceProps) {
  const kind = data.kind ?? 'zone'
  const meta = TOPOLOGY_GROUP_META[kind]
  const hue: Hue = data.hue ?? meta.defaultHue
  const palette = HUE_PALETTES[hue]
  const status: Status = effectiveStatus ?? data.status ?? 'normal'
  const sem = SEMANTIC_TOKENS[status]

  const isFault = status === 'error'
  const isWarn = status === 'warning'

  const surfaceBg = isFault
    ? alpha('var(--glaze-coral-50)', 78)
    : isWarn
      ? alpha('var(--glaze-peach-50)', 78)
      : alpha(palette[50], 80)

  const ringColor = selected
    ? palette[500]
    : isFault
      ? 'var(--glaze-coral-300)'
      : isWarn
        ? 'var(--glaze-peach-300)'
        : palette[300]

  return (
    <div
      data-kind={kind}
      data-status={status}
      data-selected={selected ? '' : undefined}
      data-dimmed={dimmed ? '' : undefined}
      className={cn(
        'relative h-full w-full rounded-tile transition-[opacity,box-shadow,background-color] duration-150 select-none',
        dimmed && 'opacity-35',
        className,
      )}
      style={{
        backgroundColor: surfaceBg,
        boxShadow: selected
          ? `0 0 0 2px ${ringColor}`
          : `inset 0 0 0 1.5px ${ringColor}`,
        ...style,
      }}
      {...props}
    >
      {/* Top Group Header Strip */}
      <div className="flex items-center justify-between gap-2 px-4 pt-3.5 pb-2">
        <div className="flex min-w-0 items-center gap-2">
          <HueTag hue={isFault ? 'coral' : isWarn ? 'peach' : hue} size="xs" tone="solid">
            {data.badge ?? meta.label}
          </HueTag>
          <span
            className="truncate font-glaze-display text-[13px] font-bold"
            style={{ color: isFault ? 'var(--glaze-coral-900)' : isWarn ? 'var(--glaze-peach-900)' : palette[900] }}
          >
            {data.label}
          </span>
          {data.subtitle && (
            <span
              className="hidden truncate font-glaze-mono text-[11px] sm:inline"
              style={{ color: isFault ? 'var(--glaze-coral-700)' : isWarn ? 'var(--glaze-peach-700)' : palette[700] }}
            >
              {data.subtitle}
            </span>
          )}
        </div>

        {(data.summary || isFault || isWarn) && (
          <div
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
            style={{
              backgroundColor: 'var(--glaze-n0)',
              color: sem.ink,
            }}
          >
            <StatusDot status={status} size="sm" animated={isFault || isWarn} />
            <span>{data.summary ?? (isFault ? '区域异常' : isWarn ? '部分降级' : '正常')}</span>
          </div>
        )}
      </div>

      {children}
    </div>
  )
}

export type TopologyGroupProps = NodeProps<TopologyGroupItem>

/**
 * Interactive React Flow group node registered as `topologyGroup`.
 */
export const TopologyGroup = React.memo(function TopologyGroup({
  id,
  data,
  selected,
}: TopologyGroupProps) {
  const {
    hasActiveHighlight,
    highlightedNodeIds,
    nodeStatusOverrides,
    selection,
  } = useTopologyView()

  const effectiveStatus = nodeStatusOverrides.get(id) ?? data.status ?? 'normal'
  const isSelected = Boolean(selected || (selection?.type === 'node' && selection.id === id))
  const dimmed = hasActiveHighlight && !highlightedNodeIds.has(id) && !isSelected

  return (
    <TopologyGroupSurface
      data={data}
      selected={isSelected}
      dimmed={dimmed}
      effectiveStatus={effectiveStatus}
      className="cursor-pointer"
    />
  )
})
```
