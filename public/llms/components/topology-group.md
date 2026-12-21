# TopologyGroup

> Grouping container for nodes such as VPCs, availability zones, and racks.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/topology-group
```

- **Registry JSON**: `/r/topology-group.json`
- **Import Path**: `@/components/ui/topology-group`
- **Exports**: `TopologyGroupSurface`, `TopologyGroupHeader`, `TopologyGroupCollapseTrigger`, `TopologyGroupBadge`, `TopologyGroupTitle`, `TopologyGroupDescription`, `TopologyGroupSummary`, `TopologyGroupContent`, `TopologyGroup`
- **NPM Dependencies**: `@phosphor-icons/react`, `@xyflow/react`, `cn`
- **Registry Dependencies**: `@glaze/hue-tag`, `@glaze/status-dot`, `@glaze/style`, `@glaze/tokens`, `@glaze/topology`

## API Reference

### TopologyGroupSurface

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `kind?` | `TopologyGroupKind` | `'zone'` | Group type; sets the default color and label |
| `hue?` | `Hue` | — | Color; defaults to the group type's color |
| `status?` | `Status` | `'normal'` | Aggregate status of the area; switches to orange or red when degraded or down |
| `selected?` | `boolean` | `false` | Selected |
| `dimmed?` | `boolean` | `false` | Dimmed during path tracing or filtering |
| `collapsed?` | `boolean` | `false` | Collapsed: only the header remains |

### TopologyGroupHeader

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### TopologyGroupCollapseTrigger

Extends: `React.ComponentProps<'button'>`

Inherits standard Base UI / HTML element props.

### TopologyGroupBadge

Extends: `Partial<React.ComponentProps<typeof HueTag>>`

Inherits standard Base UI / HTML element props.

### TopologyGroupTitle

Extends: `React.ComponentProps<'span'>`

Inherits standard Base UI / HTML element props.

### TopologyGroupDescription

Extends: `React.ComponentProps<'span'>`

Inherits standard Base UI / HTML element props.

### TopologyGroupSummary

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### TopologyGroupContent

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### TopologyGroup

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `TopologyGroupContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `kind` | `TopologyGroupKind` | Yes |
| `hue` | `Hue` | Yes |
| `status` | `Status` | Yes |
| `collapsed` | `boolean` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-kind` | Group type (vpc | az | subnet | cluster | vlan | rack | zone) |
| `data-status` | Aggregated group health status |
| `data-collapsed` | Present when the group is collapsed |
| `data-selected` | Present when the group is selected |
| `data-dimmed` | Present when dimmed during path tracing or filtering |

### CSS Variables

- `--radius-tile`

## Source Code

```tsx
import * as React from 'react'
import { Handle, Position, type NodeProps } from '@xyflow/react'
import { CaretDown, CaretRight } from '@phosphor-icons/react'
import { cn } from 'cn'
import { HueTag } from '@/components/ui/hue-tag'
import { StatusDot } from '@/components/ui/status-dot'
import { HUE_PALETTES, SEMANTIC_TOKENS, type Hue, type Status, alpha } from '@/lib/tokens'
import {
  TOPOLOGY_GROUP_META,
  useTopologyView,
  type TopologyGroupItem,
  type TopologyGroupKind,
} from '@/lib/topology'

export interface TopologyGroupSurfaceProps extends React.ComponentProps<'div'> {
  /** Group type; sets the default color and label */
  kind?: TopologyGroupKind
  /** Color; defaults to the group type's color */
  hue?: Hue
  /** Aggregate status of the area; switches to orange or red when degraded or down */
  status?: Status
  /** Selected */
  selected?: boolean
  /** Dimmed during path tracing or filtering */
  dimmed?: boolean
  /** Collapsed: only the header remains */
  collapsed?: boolean
}

type CSSVars = React.CSSProperties & Record<`--${string}`, string | undefined>

interface TopologyGroupContextValue {
  kind: TopologyGroupKind
  /** Color already adjusted for status */
  hue: Hue
  status: Status
  collapsed: boolean
}

const TopologyGroupContext = React.createContext<TopologyGroupContextValue>({
  kind: 'zone',
  hue: TOPOLOGY_GROUP_META.zone.defaultHue,
  status: 'normal',
  collapsed: false,
})

/**
 * Group area shell (VPC, availability zone, subnet, VLAN, rack).
 * Background, border and text color use the `--topology-group-*` variables; `className` overrides them directly.
 */
export function TopologyGroupSurface({
  kind = 'zone',
  hue: hueProp,
  status = 'normal',
  selected = false,
  dimmed = false,
  collapsed = false,
  className,
  style,
  children,
  ...props
}: TopologyGroupSurfaceProps) {
  const baseHue: Hue = hueProp ?? TOPOLOGY_GROUP_META[kind].defaultHue
  const isFault = status === 'error'
  const isWarn = status === 'warning'
  const hue: Hue = isFault ? 'coral' : isWarn ? 'peach' : baseHue
  const palette = HUE_PALETTES[hue]
  const basePalette = HUE_PALETTES[baseHue]

  const ring = selected ? basePalette[500] : isFault || isWarn ? palette[300] : basePalette[300]

  const ctx = React.useMemo(
    () => ({ kind, hue, status, collapsed }),
    [kind, hue, status, collapsed],
  )

  return (
    <TopologyGroupContext.Provider value={ctx}>
      <div
        data-slot="topology-group"
        data-kind={kind}
        data-status={status}
        data-selected={selected ? '' : undefined}
        data-dimmed={dimmed ? '' : undefined}
        data-collapsed={collapsed ? '' : undefined}
        className={cn(
          '@container/topology-group relative h-full w-full rounded-tile bg-(--topology-group-bg) transition-[opacity,box-shadow,background-color] duration-150 select-none',
          selected
            ? 'shadow-[0_0_0_2px_var(--topology-group-ring)]'
            : 'shadow-[inset_0_0_0_1.5px_var(--topology-group-ring)]',
          dimmed && 'opacity-35',
          className,
        )}
        style={
          {
            '--topology-group-bg': alpha(palette[50], isFault || isWarn ? 78 : 80),
            '--topology-group-ring': ring,
            '--topology-group-ink': palette[900],
            '--topology-group-soft': palette[700],
            ...style,
          } as CSSVars
        }
        {...props}
      >
        {children}
      </div>
    </TopologyGroupContext.Provider>
  )
}

export function TopologyGroupHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="topology-group-header"
      className={cn(
        // Narrow groups use two rows: type and title on one, description and status on the other; ::after is a forced line-break placeholder
        "flex flex-wrap items-center gap-x-2 gap-y-0.5 px-4 pt-3 pb-2 after:order-3 after:basis-full after:content-[''] @[380px]/topology-group:after:hidden",
        className,
      )}
      {...props}
    />
  )
}

/** Button that collapses or expands the group, placed first in the header; the icon follows the group's `collapsed`. */
export function TopologyGroupCollapseTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<'button'>) {
  const { collapsed } = React.useContext(TopologyGroupContext)
  return (
    <button
      data-slot="topology-group-collapse-trigger"
      type="button"
      aria-expanded={!collapsed}
      aria-label={collapsed ? '展开分组' : '收起分组'}
      className={cn(
        'nodrag nopan -ml-1 flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-(--topology-group-soft) outline-none transition-colors hover:bg-glaze-n0 hover:text-(--topology-group-ink) focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500',
        className,
      )}
      {...props}
    >
      {children ??
        (collapsed ? <CaretRight size={14} weight="bold" /> : <CaretDown size={14} weight="bold" />)}
    </button>
  )
}

/** Group type tag; shows the type name (e.g. "VPC", "Availability zone", Chinese labels) when children is omitted. */
export function TopologyGroupBadge({
  className,
  children,
  ...props
}: Partial<React.ComponentProps<typeof HueTag>>) {
  const { kind, hue } = React.useContext(TopologyGroupContext)
  return (
    <HueTag
      data-slot="topology-group-badge"
      hue={hue}
      size="xs"
      tone="solid"
      className={cn('order-1 shrink-0', className)}
      {...props}
    >
      {children ?? TOPOLOGY_GROUP_META[kind].label}
    </HueTag>
  )
}

export function TopologyGroupTitle({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="topology-group-title"
      className={cn(
        'order-2 min-w-0 flex-1 truncate font-glaze-display text-[14px] font-bold text-(--topology-group-ink) @[380px]/topology-group:flex-none',
        className,
      )}
      {...props}
    />
  )
}

export function TopologyGroupDescription({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="topology-group-description"
      className={cn(
        'order-4 min-w-0 flex-1 truncate font-glaze-mono text-[12px] leading-4 text-(--topology-group-soft) @[380px]/topology-group:order-3 @[380px]/topology-group:flex-initial',
        className,
      )}
      {...props}
    />
  )
}

/** Status pill, right-aligned; shows a Chinese "Healthy / Partially degraded / Down" label by status when children is omitted. */
export function TopologyGroupSummary({
  className,
  style,
  children,
  ...props
}: React.ComponentProps<'div'>) {
  const { status } = React.useContext(TopologyGroupContext)
  const isFault = status === 'error'
  const isWarn = status === 'warning'
  return (
    <div
      data-slot="topology-group-summary"
      className={cn(
        'order-5 ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-glaze-n0 px-2.5 py-0.5 text-[12px] font-semibold text-(--topology-group-summary-ink)',
        className,
      )}
      style={{ '--topology-group-summary-ink': SEMANTIC_TOKENS[status].ink, ...style } as CSSVars}
      {...props}
    >
      <StatusDot status={status} size="sm" mode={isFault || isWarn ? 'ripple' : 'static'} />
      <span>{children ?? (isFault ? '故障' : isWarn ? '部分降级' : '正常')}</span>
    </div>
  )
}

/** Area inside the group for nodes or other content. */
export function TopologyGroupContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div data-slot="topology-group-content" className={cn('px-4 pb-4', className)} {...props} />
  )
}

export type TopologyGroupProps = NodeProps<TopologyGroupItem>

const HIDDEN_HANDLE_CLASS = '!pointer-events-none !h-px !w-px !min-h-0 !min-w-0 !border-0 opacity-0'

/**
 * React Flow group node registered as `topologyGroup`, rendered from `data`.
 * When collapsed only the header remains, and edges into or out of the group reconnect to the group.
 */
export const TopologyGroup = React.memo(function TopologyGroup({
  id,
  data,
  selected,
}: TopologyGroupProps) {
  const {
    direction,
    hasActiveHighlight,
    highlightedNodeIds,
    nodeStatusOverrides,
    selection,
    collapsedGroupIds,
    collapsibleGroups,
    groupSummaries,
    setCollapsedGroupIds,
  } = useTopologyView()

  const collapsed = collapsedGroupIds.has(id)
  const members = groupSummaries.get(id)
  const statusOverride = nodeStatusOverrides.get(id)
  // Nodes inside aren't visible when collapsed, so the group status reflects the most severe one
  const memberStatus: Status | undefined =
    collapsed && members
      ? members.error > 0
        ? 'error'
        : members.warning > 0
          ? 'warning'
          : undefined
      : undefined
  const status = statusOverride ?? memberStatus ?? data.status ?? 'normal'
  const isSelected = Boolean(selected || (selection?.type === 'node' && selection.id === id))
  const dimmed = hasActiveHighlight && !highlightedNodeIds.has(id) && !isSelected

  let summaryText: React.ReactNode
  if (collapsed && members) {
    summaryText =
      members.error > 0
        ? `${members.error} 个故障`
        : members.warning > 0
          ? `${members.warning} 个降级`
          : `${members.total} 个节点`
  } else if (statusOverride !== 'error' && statusOverride !== 'warning') {
    summaryText = data.summary
  }

  return (
    <TopologyGroupSurface
      kind={data.kind}
      hue={data.hue}
      status={status}
      selected={isSelected}
      dimmed={dimmed}
      collapsed={collapsed}
      className="cursor-pointer"
    >
      <Handle
        type="target"
        position={direction === 'LR' ? Position.Left : Position.Top}
        isConnectable={false}
        className={HIDDEN_HANDLE_CLASS}
      />
      <TopologyGroupHeader>
        {collapsibleGroups && (
          <TopologyGroupCollapseTrigger
            onClick={(e) => {
              e.stopPropagation()
              setCollapsedGroupIds(
                collapsed
                  ? [...collapsedGroupIds].filter((groupId) => groupId !== id)
                  : [...collapsedGroupIds, id],
              )
            }}
          />
        )}
        <TopologyGroupBadge>{data.badge}</TopologyGroupBadge>
        <TopologyGroupTitle title={data.label}>{data.label}</TopologyGroupTitle>
        {data.subtitle && (
          <TopologyGroupDescription title={data.subtitle}>{data.subtitle}</TopologyGroupDescription>
        )}
        {(collapsed || data.summary || status === 'error' || status === 'warning') && (
          <TopologyGroupSummary>{summaryText}</TopologyGroupSummary>
        )}
      </TopologyGroupHeader>
      <Handle
        type="source"
        position={direction === 'LR' ? Position.Right : Position.Bottom}
        isConnectable={false}
        className={HIDDEN_HANDLE_CLASS}
      />
    </TopologyGroupSurface>
  )
})
```
