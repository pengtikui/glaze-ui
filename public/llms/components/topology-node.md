# TopologyNode (拓扑节点)

> 服务器、数据库、网络设备等节点。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/topology-node
```

- **Registry JSON**: `/r/topology-node.json`
- **Import Path**: `@/components/ui/topology-node`
- **Exports**: `TopologyKindIcon`, `TopologyNodeCard`, `TopologyNodeHeader`, `TopologyNodeIcon`, `TopologyNodeTitle`, `TopologyNodeDescription`, `TopologyNodeStatusDot`, `TopologyNodeMetrics`, `TopologyNodeMetric`, `TopologyNodeFooter`, `TopologyNodeBadge`, `TopologyNodeCount`, `TopologyNodeToolbar`, `TopologyNodeHandle`, `useTopologyNodeState`, `TopologyNode`
- **NPM Dependencies**: `@phosphor-icons/react`, `@xyflow/react`, `cn`
- **Registry Dependencies**: `@glaze/count-badge`, `@glaze/hue-tag`, `@glaze/item-icon`, `@glaze/status-dot`, `@glaze/status-pill`, `@glaze/style`, `@glaze/tokens`, `@glaze/topology`

## API Reference

### TopologyKindIcon

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `kind?` | `TopologyNodeKind` | `'service'` | — |
| `size?` | `number` | `18` | — |

### TopologyNodeCard

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `kind?` | `TopologyNodeKind` | `'service'` | 节点类型，决定默认图标和颜色 |
| `hue?` | `Hue` | — | 图标和选中描边的颜色，默认取节点类型的颜色 |
| `tone?` | `TileTone` | `'white'` | 卡片底色 |
| `status?` | `Status` | `'normal'` | 健康状态 |
| `selected?` | `boolean` | `false` | 选中 |
| `dimmed?` | `boolean` | `false` | 链路追踪或筛选时弱化 |
| `density?` | `'compact' \| 'detailed'` | `'detailed'` | 密度：detailed 显示指标，compact 只显示标题 |

### TopologyNodeHeader

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### TopologyNodeIcon

Extends: `React.ComponentProps<typeof ItemIcon>`

Inherits standard Base UI / HTML element props.

### TopologyNodeTitle

Extends: `React.ComponentProps<'span'>`

Inherits standard Base UI / HTML element props.

### TopologyNodeDescription

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### TopologyNodeStatusDot

Extends: `Partial<React.ComponentProps<typeof StatusDot>>`

Inherits standard Base UI / HTML element props.

### TopologyNodeMetrics

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### TopologyNodeMetric

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `React.ReactNode` | — | — |
| `value` | `React.ReactNode` | — | — |
| `status?` | `Status` | — | 数值按状态着色 |

### TopologyNodeFooter

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### TopologyNodeBadge

Extends: `React.ComponentProps<'span'>`

Inherits standard Base UI / HTML element props.

### TopologyNodeCount

Extends: `React.ComponentProps<typeof CountBadge>`

Inherits standard Base UI / HTML element props.

### TopologyNodeToolbar

Inherits standard Base UI / HTML element props.

### TopologyNodeHandle

Extends: `Omit<React.ComponentProps<typeof Handle>, 'position'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `position?` | `Position` | — | 默认按画布方向放在左右（LR）或上下（TB） |

### useTopologyNodeState

Inherits standard Base UI / HTML element props.

### TopologyNode

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `TopologyNodeContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `kind` | `TopologyNodeKind` | Yes |
| `hue` | `Hue` | Yes |
| `tone` | `TileTone` | Yes |
| `status` | `Status` | Yes |
| `selected` | `boolean` | Yes |
| `compact` | `boolean` | Yes |
| `dark` | `boolean` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-kind` | 节点语义类型（service | database | firewall | switch 等 26 种） |
| `data-status` | 当前健康状态（normal | warning | error | info | disabled） |
| `data-selected` | 节点处于选中高亮态 |
| `data-dimmed` | 链路追踪或过滤时弱化显示 |

### CSS Variables

- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { Handle, NodeToolbar, Position, useNodeId, type NodeProps } from '@xyflow/react'
import {
  Archive,
  ArrowsSplit,
  Brain,
  Broadcast,
  CirclesThreePlus,
  Cloud,
  Cpu,
  Cube,
  Database,
  Desktop,
  Devices,
  Function as FunctionIcon,
  GitFork,
  Globe,
  HardDrives,
  Lightning,
  LockKey,
  Network,
  Package,
  Plugs,
  Queue,
  SecurityCamera,
  ShieldCheck,
  Signpost,
  Users,
  WifiHigh,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { CountBadge } from '@/components/ui/count-badge'
import { HueTag } from '@/components/ui/hue-tag'
import { ItemIcon } from '@/components/ui/item-icon'
import { StatusDot } from '@/components/ui/status-dot'
import { StatusPill } from '@/components/ui/status-pill'
import {
  HUE_PALETTES,
  SEMANTIC_TOKENS,
  TILE_THEMES,
  type Hue,
  type Status,
  type TileTone,
} from '@/lib/tokens'
import {
  TOPOLOGY_KIND_META,
  useTopologyView,
  type TopologyNodeData,
  type TopologyNodeItem,
  type TopologyNodeKind,
} from '@/lib/topology'

export interface TopologyNodeCardProps extends React.ComponentProps<'div'> {
  /** 节点类型，决定默认图标和颜色 */
  kind?: TopologyNodeKind
  /** 图标和选中描边的颜色，默认取节点类型的颜色 */
  hue?: Hue
  /** 卡片底色 */
  tone?: TileTone
  /** 健康状态 */
  status?: Status
  /** 选中 */
  selected?: boolean
  /** 链路追踪或筛选时弱化 */
  dimmed?: boolean
  /** 密度：detailed 显示指标，compact 只显示标题 */
  density?: 'compact' | 'detailed'
}

type CSSVars = React.CSSProperties & Record<`--${string}`, string | undefined>

export function TopologyKindIcon({
  kind = 'service',
  size = 18,
}: {
  kind?: TopologyNodeKind
  size?: number
}) {
  switch (kind) {
    case 'internet':
      return <Globe size={size} weight="duotone" />
    case 'cdn':
      return <Cloud size={size} weight="duotone" />
    case 'firewall':
      return <ShieldCheck size={size} weight="duotone" />
    case 'gateway':
      return <GitFork size={size} weight="duotone" />
    case 'load-balancer':
      return <ArrowsSplit size={size} weight="duotone" />
    case 'router':
      return <Network size={size} weight="duotone" />
    case 'switch':
      return <Broadcast size={size} weight="duotone" />
    case 'ap':
      return <WifiHigh size={size} weight="duotone" />
    case 'cluster':
      return <CirclesThreePlus size={size} weight="duotone" />
    case 'database':
      return <Database size={size} weight="duotone" />
    case 'cache':
      return <Lightning size={size} weight="duotone" />
    case 'queue':
      return <Queue size={size} weight="duotone" />
    case 'storage':
      return <Archive size={size} weight="duotone" />
    case 'server':
      return <Cpu size={size} weight="duotone" />
    case 'nas':
      return <HardDrives size={size} weight="duotone" />
    case 'client':
      return <Desktop size={size} weight="duotone" />
    case 'iot':
      return <Devices size={size} weight="duotone" />
    case 'dns':
      return <Signpost size={size} weight="duotone" />
    case 'vpn':
      return <LockKey size={size} weight="duotone" />
    case 'function':
      return <FunctionIcon size={size} weight="duotone" />
    case 'container':
      return <Package size={size} weight="duotone" />
    case 'model':
      return <Brain size={size} weight="duotone" />
    case 'user':
      return <Users size={size} weight="duotone" />
    case 'external':
      return <Plugs size={size} weight="duotone" />
    case 'camera':
      return <SecurityCamera size={size} weight="duotone" />
    case 'service':
    default:
      return <Cube size={size} weight="duotone" />
  }
}

interface TopologyNodeContextValue {
  kind: TopologyNodeKind
  hue: Hue
  tone: TileTone
  status: Status
  selected: boolean
  compact: boolean
  dark: boolean
}

const TopologyNodeContext = React.createContext<TopologyNodeContextValue>({
  kind: 'service',
  hue: TOPOLOGY_KIND_META.service.defaultHue,
  tone: 'white',
  status: 'normal',
  selected: false,
  compact: false,
  dark: false,
})

function useTopologyNodeContext() {
  return React.useContext(TopologyNodeContext)
}

/**
 * 节点卡片外壳。底色、文字色和描边走 `--topology-node-*` 变量，`className` 可以直接覆盖。
 * 在 React Flow 自定义节点里，把 `TopologyNodeHandle` 放进来即可连线。
 */
export function TopologyNodeCard({
  kind = 'service',
  hue: hueProp,
  tone = 'white',
  status = 'normal',
  selected = false,
  dimmed = false,
  density = 'detailed',
  className,
  style,
  children,
  ...props
}: TopologyNodeCardProps) {
  const hue: Hue = hueProp ?? TOPOLOGY_KIND_META[kind].defaultHue
  const theme = TILE_THEMES[tone]
  const isFault = status === 'error'
  const isWarn = status === 'warning'
  const compact = density === 'compact'

  let ringColor: string | undefined
  if (isFault) ringColor = 'var(--glaze-coral-500)'
  else if (isWarn) ringColor = 'var(--glaze-peach-500)'
  else if (selected) ringColor = HUE_PALETTES[hue][500]

  const ctx = React.useMemo<TopologyNodeContextValue>(
    () => ({ kind, hue, tone, status, selected, compact, dark: Boolean(theme.dark) }),
    [kind, hue, tone, status, selected, compact, theme.dark],
  )

  return (
    <TopologyNodeContext.Provider value={ctx}>
      <div
        data-slot="topology-node"
        data-kind={kind}
        data-status={status}
        data-selected={selected ? '' : undefined}
        data-dimmed={dimmed ? '' : undefined}
        data-density={density}
        className={cn(
          'group/topology-node relative flex flex-col rounded-inner bg-(--topology-node-bg) text-(--topology-node-ink) transition-[opacity,transform,box-shadow] duration-150 select-none',
          compact ? 'w-[196px] gap-2 p-3' : 'w-[228px] gap-2.5 p-3.5',
          theme.dark && 'glaze-on-dark',
          ringColor &&
            (selected
              ? 'shadow-[0_0_0_2.5px_var(--topology-node-ring)]'
              : 'shadow-[inset_0_0_0_1.5px_var(--topology-node-ring)]'),
          dimmed && 'opacity-30',
          className,
        )}
        style={
          {
            '--topology-node-bg': theme.bg,
            '--topology-node-ink': theme.ink,
            '--topology-node-soft': theme.soft,
            '--topology-node-ring': ringColor,
            ...style,
          } as CSSVars
        }
        {...props}
      >
        {children}
      </div>
    </TopologyNodeContext.Provider>
  )
}

export function TopologyNodeHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="topology-node-header"
      className={cn('flex items-start gap-2.5', className)}
      {...props}
    />
  )
}

/** 节点图标底托；不传 children 时显示节点类型的默认图标。 */
export function TopologyNodeIcon({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ItemIcon>) {
  const { kind, hue, tone, compact } = useTopologyNodeContext()
  return (
    <ItemIcon
      data-slot="topology-node-icon"
      hue={hue}
      onTone={tone}
      size={compact ? 'sm' : 'md'}
      className={cn('shrink-0', className)}
      {...props}
    >
      {children ?? <TopologyKindIcon kind={kind} size={compact ? 16 : 18} />}
    </ItemIcon>
  )
}

export function TopologyNodeTitle({ className, ...props }: React.ComponentProps<'span'>) {
  const { compact } = useTopologyNodeContext()
  return (
    <span
      data-slot="topology-node-title"
      className={cn(
        'truncate font-semibold leading-tight',
        compact ? 'text-[12px]' : 'text-[14px]',
        className,
      )}
      {...props}
    />
  )
}

export function TopologyNodeDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="topology-node-description"
      className={cn(
        'mt-0.5 truncate font-glaze-mono text-[12px] leading-4 text-(--topology-node-soft)',
        className,
      )}
      {...props}
    />
  )
}

/** 节点状态圆点，默认读取卡片的 `status`。 */
export function TopologyNodeStatusDot({
  className,
  ...props
}: Partial<React.ComponentProps<typeof StatusDot>>) {
  const { status } = useTopologyNodeContext()
  return (
    <StatusDot
      data-slot="topology-node-status-dot"
      status={status}
      size="sm"
      mode={status === 'normal' || status === 'warning' || status === 'error' ? 'ripple' : 'static'}
      className={cn('shrink-0', className)}
      {...props}
    />
  )
}

/** 指标区，子项等宽排成一行。 */
export function TopologyNodeMetrics({ className, ...props }: React.ComponentProps<'div'>) {
  const { dark } = useTopologyNodeContext()
  return (
    <div
      data-slot="topology-node-metrics"
      className={cn(
        'grid auto-cols-fr grid-flow-col gap-1.5 rounded-item px-2.5 py-2',
        dark ? 'bg-glaze-n0/9' : 'bg-glaze-n25',
        className,
      )}
      {...props}
    />
  )
}

export interface TopologyNodeMetricProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  label: React.ReactNode
  value: React.ReactNode
  /** 数值按状态着色 */
  status?: Status
}

export function TopologyNodeMetric({
  label,
  value,
  status,
  className,
  style,
  ...props
}: TopologyNodeMetricProps) {
  const { dark } = useTopologyNodeContext()
  return (
    <div
      data-slot="topology-node-metric"
      className={cn('flex min-w-0 flex-col', className)}
      style={
        status
          ? ({ '--topology-node-metric-ink': SEMANTIC_TOKENS[status].ink, ...style } as CSSVars)
          : style
      }
      {...props}
    >
      <span
        className={cn(
          'truncate text-[12px] leading-4 font-medium',
          dark ? 'text-(--topology-node-soft)' : 'text-glaze-n500',
        )}
      >
        {label}
      </span>
      <span
        className={cn(
          'truncate font-glaze-mono text-[12px] leading-4.5 font-semibold',
          status
            ? 'text-(--topology-node-metric-ink)'
            : dark
              ? 'text-(--topology-node-ink)'
              : 'text-glaze-n900',
        )}
      >
        {value}
      </span>
    </div>
  )
}

export function TopologyNodeFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="topology-node-footer"
      className={cn('flex flex-wrap items-center justify-between gap-1.5', className)}
      {...props}
    />
  )
}

/** 等宽字体的小标签，如版本号、链路规格。 */
export function TopologyNodeBadge({ className, ...props }: React.ComponentProps<'span'>) {
  const { dark } = useTopologyNodeContext()
  return (
    <span
      data-slot="topology-node-badge"
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 font-glaze-mono text-[12px] font-semibold',
        dark ? 'bg-glaze-n0/14 text-(--topology-node-ink)' : 'bg-glaze-n50 text-glaze-n700',
        className,
      )}
      {...props}
    />
  )
}

/** 卡片右上角的数字角标，用来显示未处理的告警数。 */
export function TopologyNodeCount({ className, ...props }: React.ComponentProps<typeof CountBadge>) {
  return (
    <CountBadge
      data-slot="topology-node-count"
      className={cn('absolute -top-2 -right-2 z-10 shadow-glaze-subtle', className)}
      {...props}
    />
  )
}

export type TopologyNodeToolbarProps = React.ComponentProps<typeof NodeToolbar>

/**
 * 浮在节点旁的操作条，不随画布缩放。写在自定义节点里时跟随该节点，选中后显示；
 * 直接放进 `TopologyCanvas` 时跟随当前选中的节点。
 */
export function TopologyNodeToolbar({
  nodeId,
  isVisible,
  className,
  onClick,
  ...props
}: TopologyNodeToolbarProps) {
  const ownerId = useNodeId()
  const { selection } = useTopologyView()
  const { selected } = useTopologyNodeContext()
  const selectedId = selection?.type === 'node' ? selection.id : undefined
  const targetId = nodeId ?? (ownerId === null ? selectedId : undefined)

  if (ownerId === null && !targetId) return null

  return (
    <NodeToolbar
      data-slot="topology-node-toolbar"
      nodeId={targetId}
      isVisible={isVisible ?? (ownerId === null ? true : selected)}
      onClick={(e) => {
        e.stopPropagation()
        onClick?.(e)
      }}
      className={cn(
        'flex items-center gap-0.5 rounded-full border border-glaze-n100 bg-glaze-n0 p-1 shadow-glaze-overlay',
        className,
      )}
      {...props}
    />
  )
}

export interface TopologyNodeHandleProps
  extends Omit<React.ComponentProps<typeof Handle>, 'position'> {
  /** 默认按画布方向放在左右（LR）或上下（TB） */
  position?: Position
}

/** 连线端口，悬停或选中时显示，颜色跟随卡片状态。 */
export function TopologyNodeHandle({
  type,
  position,
  className,
  style,
  ...props
}: TopologyNodeHandleProps) {
  const { direction } = useTopologyView()
  const { status, selected } = useTopologyNodeContext()
  const resolved =
    position ??
    (type === 'target'
      ? direction === 'LR'
        ? Position.Left
        : Position.Top
      : direction === 'LR'
        ? Position.Right
        : Position.Bottom)

  return (
    <Handle
      data-slot="topology-node-handle"
      data-selected={selected ? '' : undefined}
      type={type}
      position={resolved}
      isConnectable={false}
      className={cn(
        '!h-2.5 !w-2.5 !rounded-full !bg-(--topology-node-handle) opacity-0 group-hover/topology-node:opacity-100 data-[selected]:opacity-100',
        className,
      )}
      style={{ '--topology-node-handle': SEMANTIC_TOKENS[status].dot, ...style } as CSSVars}
      {...props}
    />
  )
}

/**
 * 自定义节点里读取画布状态：叠加故障模拟后的状态、是否选中、是否因追踪或筛选被弱化。
 */
export function useTopologyNodeState(
  id: string,
  { selected, status }: { selected?: boolean; status?: Status } = {},
) {
  const { hasActiveHighlight, highlightedNodeIds, nodeStatusOverrides, selection } =
    useTopologyView()
  const effectiveStatus: Status = nodeStatusOverrides.get(id) ?? status ?? 'normal'
  const isSelected = Boolean(selected || (selection?.type === 'node' && selection.id === id))
  const highlighted = highlightedNodeIds.has(id)
  return {
    status: effectiveStatus,
    selected: isSelected,
    highlighted,
    dimmed: hasActiveHighlight && !highlighted && !isSelected,
  }
}

export type TopologyNodeProps = NodeProps<TopologyNodeItem>

function TopologyNodeBody({ data }: { data: TopologyNodeData }) {
  const { status, compact, dark } = useTopologyNodeContext()
  const isFault = status === 'error'
  const isWarn = status === 'warning'
  const subtitle = data.subtitle ?? data.address
  const hasFooter =
    data.badge || data.statusLabel || (data.tags && data.tags.length > 0) || isFault || isWarn

  return (
    <>
      <TopologyNodeHeader>
        <TopologyNodeIcon>{data.icon}</TopologyNodeIcon>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-1.5">
            <TopologyNodeTitle title={data.label}>{data.label}</TopologyNodeTitle>
            <TopologyNodeStatusDot />
          </div>
          {subtitle && <TopologyNodeDescription title={subtitle}>{subtitle}</TopologyNodeDescription>}
        </div>
      </TopologyNodeHeader>

      {!compact && data.metrics && data.metrics.length > 0 && (
        <TopologyNodeMetrics>
          {data.metrics.slice(0, 3).map((m, idx) => (
            <TopologyNodeMetric key={idx} label={m.label} value={m.value} status={m.status} />
          ))}
        </TopologyNodeMetrics>
      )}

      {hasFooter && (
        <TopologyNodeFooter>
          <div className="flex flex-wrap items-center gap-1">
            {data.badge && <TopologyNodeBadge>{data.badge}</TopologyNodeBadge>}
            {data.tags?.slice(0, compact ? 1 : 2).map((t, idx) => (
              <HueTag key={idx} hue={t.hue} size="xs" tone={dark ? 'solid' : 'soft'}>
                {t.label}
              </HueTag>
            ))}
          </div>
          {(isFault || isWarn || data.statusLabel) && (
            <StatusPill status={status} size="sm">
              {data.statusLabel ??
                (isFault ? '故障' : isWarn ? '降级' : SEMANTIC_TOKENS[status].label)}
            </StatusPill>
          )}
        </TopologyNodeFooter>
      )}
    </>
  )
}

/**
 * 注册为 `topologyNode` 的 React Flow 节点，按 `data` 渲染。
 * 要换结构时用 `TopologyNodeCard` 等部件写自己的节点，再通过 `TopologyCanvas` 的 `nodeTypes` 注册。
 */
export const TopologyNode = React.memo(function TopologyNode({
  id,
  data,
  selected,
}: TopologyNodeProps) {
  const { density } = useTopologyView()
  const state = useTopologyNodeState(id, { selected, status: data.status })

  return (
    <TopologyNodeCard
      kind={data.kind}
      hue={data.hue}
      tone={data.tone}
      status={state.status}
      selected={state.selected}
      dimmed={state.dimmed}
      density={data.density ?? density}
      className="cursor-pointer"
    >
      <TopologyNodeHandle type="target" />
      {data.alerts ? (
        <TopologyNodeCount
          count={data.alerts > 99 ? '99+' : data.alerts}
          hue={state.status === 'warning' ? 'peach' : 'coral'}
          aria-label={`${data.alerts} 条告警`}
        />
      ) : null}
      <TopologyNodeBody data={data} />
      <TopologyNodeHandle type="source" />
    </TopologyNodeCard>
  )
})
```
