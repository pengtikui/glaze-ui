# TopologyInspector

> Detail panel opened when inspecting a selected node, group, or edge.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/topology-inspector
```

- **Registry JSON**: `/r/topology-inspector.json`
- **Import Path**: `@/components/ui/topology-inspector`
- **Exports**: `TopologyInspectorContent`, `TopologyInspectorHeader`, `TopologyInspectorTitle`, `TopologyInspectorDescription`, `TopologyInspectorClose`, `TopologyInspectorBody`, `TopologyInspectorSection`, `TopologyInspectorLabel`, `TopologyInspectorMetrics`, `TopologyInspectorMetric`, `TopologyInspectorItem`, `TopologyInspectorFooter`, `TopologyInspector`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/button`, `@glaze/hue-tag`, `@glaze/item-icon`, `@glaze/scroll-area`, `@glaze/spark-chart`, `@glaze/status-dot`, `@glaze/status-pill`, `@glaze/style`, `@glaze/tokens`, `@glaze/topology`, `@glaze/topology-node`

## API Reference

### TopologyInspectorContent

Extends: `React.ComponentProps<'aside'>`

Inherits standard Base UI / HTML element props.

### TopologyInspectorHeader

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### TopologyInspectorTitle

Extends: `React.ComponentProps<'h3'>`

Inherits standard Base UI / HTML element props.

### TopologyInspectorDescription

Extends: `React.ComponentProps<'p'>`

Inherits standard Base UI / HTML element props.

### TopologyInspectorClose

Extends: `React.ComponentProps<typeof Button>`

Inherits standard Base UI / HTML element props.

### TopologyInspectorBody

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### TopologyInspectorSection

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### TopologyInspectorLabel

Extends: `React.ComponentProps<'span'>`

Inherits standard Base UI / HTML element props.

### TopologyInspectorMetrics

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### TopologyInspectorMetric

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `React.ReactNode` | — | — |
| `value` | `React.ReactNode` | — | — |
| `status?` | `Status` | — | Colors the value by status |

### TopologyInspectorItem

Extends: `React.ComponentProps<'button'>`

Inherits standard Base UI / HTML element props.

### TopologyInspectorFooter

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### TopologyInspector

Extends: `Omit<React.ComponentProps<'aside'>, 'onSelect' | 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nodes` | `TopologyFlowNode[]` | — | All nodes on the canvas |
| `edges` | `TopologyFlowEdge[]` | — | All edges on the canvas |
| `selection` | `TopologySelection \| null` | — | Currently selected node or edge; renders nothing when empty |
| `onClose?` | `() => void` | — | Close button click; the close button is hidden when omitted |
| `onSelect?` | `(selection: TopologySelection) => void` | — | Navigates when an upstream/downstream item, endpoint or group member is clicked |
| `nodeStatusOverrides?` | `Map<string, Status>` | — | Node status overrides, e.g. failure simulation |
| `edgeStatusOverrides?` | `Map<string, Status>` | — | Edge status overrides |
| `isFaultInjected?` | `boolean` | — | The selected node is in simulated failure |
| `onToggleFault?` | `(nodeId: string) => void` | — | When passed, a "Simulate failure / Restore node" button is shown at the bottom of node details |
| `footerActions?` | `React.ReactNode` | — | Other actions at the bottom of node details |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-kind` | Inspected element type (edge | group | node kind) |
| `data-status` | Current health status of the inspected element |

### CSS Variables

- `--radius-tile`
- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { ArrowLeft, ArrowRight, FlowArrow, Pulse, WarningCircle, X } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import { ItemIcon } from '@/components/ui/item-icon'
import { ScrollArea } from '@/components/ui/scroll-area'
import { SparkChart } from '@/components/ui/spark-chart'
import { StatusDot } from '@/components/ui/status-dot'
import { StatusPill } from '@/components/ui/status-pill'
import { TopologyKindIcon } from '@/components/ui/topology-node'
import { SEMANTIC_TOKENS, type Hue, type Status } from '@/lib/tokens'
import {
  TOPOLOGY_GROUP_META,
  TOPOLOGY_KIND_META,
  collectTopologyDescendantNodes,
  isTopologyGroupNode,
  type TopologyFlowEdge,
  type TopologyFlowNode,
  type TopologyGroupItem,
  type TopologyNodeItem,
  type TopologySelection,
} from '@/lib/topology'

export interface TopologyInspectorProps
  extends Omit<React.ComponentProps<'aside'>, 'onSelect' | 'children'> {
  /** All nodes on the canvas */
  nodes: TopologyFlowNode[]
  /** All edges on the canvas */
  edges: TopologyFlowEdge[]
  /** Currently selected node or edge; renders nothing when empty */
  selection: TopologySelection | null
  /** Close button click; the close button is hidden when omitted */
  onClose?: () => void
  /** Navigates when an upstream/downstream item, endpoint or group member is clicked */
  onSelect?: (selection: TopologySelection) => void
  /** Node status overrides, e.g. failure simulation */
  nodeStatusOverrides?: Map<string, Status>
  /** Edge status overrides */
  edgeStatusOverrides?: Map<string, Status>
  /** The selected node is in simulated failure */
  isFaultInjected?: boolean
  /** When passed, a "Simulate failure / Restore node" button is shown at the bottom of node details */
  onToggleFault?: (nodeId: string) => void
  /** Other actions at the bottom of node details */
  footerActions?: React.ReactNode
}

/**
 * Details panel shell. Clicks and touches don't bubble to the canvas, so closing it doesn't select the node behind.
 */
export function TopologyInspectorContent({
  className,
  onClick,
  onPointerDown,
  onTouchStart,
  ...props
}: React.ComponentProps<'aside'>) {
  return (
    <aside
      data-slot="topology-inspector"
      onClick={(e) => {
        e.stopPropagation()
        onClick?.(e)
      }}
      onPointerDown={(e) => {
        e.stopPropagation()
        onPointerDown?.(e)
      }}
      onTouchStart={(e) => {
        e.stopPropagation()
        onTouchStart?.(e)
      }}
      className={cn(
        'flex w-full max-w-[356px] touch-manipulation flex-col overflow-hidden rounded-tile border border-glaze-n100 bg-glaze-n0 shadow-glaze-overlay',
        className,
      )}
      {...props}
    />
  )
}

export function TopologyInspectorHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="topology-inspector-header"
      className={cn('flex items-start justify-between gap-3 px-5 pt-5 pb-3', className)}
      {...props}
    />
  )
}

export function TopologyInspectorTitle({ className, ...props }: React.ComponentProps<'h3'>) {
  return (
    <h3
      data-slot="topology-inspector-title"
      className={cn(
        'm-0 truncate font-glaze-display text-[17px] font-semibold text-glaze-n900',
        className,
      )}
      {...props}
    />
  )
}

export function TopologyInspectorDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return (
    <p
      data-slot="topology-inspector-description"
      className={cn('m-0 mt-0.5 truncate font-glaze-mono text-[12px] text-glaze-n600', className)}
      {...props}
    />
  )
}

/** Close button in the top-right corner; shows a × icon when children is omitted. */
export function TopologyInspectorClose({
  className,
  children,
  onClick,
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      data-slot="topology-inspector-close"
      type="button"
      size="icon"
      variant="ghost"
      aria-label="关闭"
      className={cn('h-8 w-8 shrink-0 touch-manipulation', className)}
      onClick={(e) => {
        e.stopPropagation()
        e.preventDefault()
        onClick?.(e)
      }}
      {...props}
    >
      {children ?? <X size={15} />}
    </Button>
  )
}

/** Scrollable body; `className` goes on the content container. */
export function TopologyInspectorBody({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <ScrollArea className="max-h-[calc(100vh-220px)] flex-1">
      <div
        data-slot="topology-inspector-body"
        className={cn('flex flex-col gap-4 px-5 pb-5', className)}
        {...props}
      />
    </ScrollArea>
  )
}

export function TopologyInspectorSection({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="topology-inspector-section"
      className={cn('flex flex-col gap-1.5', className)}
      {...props}
    />
  )
}

export function TopologyInspectorLabel({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="topology-inspector-label"
      className={cn('text-[12px] font-semibold text-glaze-n600', className)}
      {...props}
    />
  )
}

export function TopologyInspectorMetrics({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="topology-inspector-metrics"
      className={cn('grid grid-cols-2 gap-2', className)}
      {...props}
    />
  )
}

export interface TopologyInspectorMetricProps
  extends Omit<React.ComponentProps<'div'>, 'children'> {
  label: React.ReactNode
  value: React.ReactNode
  /** Colors the value by status */
  status?: Status
}

export function TopologyInspectorMetric({
  label,
  value,
  status,
  className,
  ...props
}: TopologyInspectorMetricProps) {
  return (
    <div
      data-slot="topology-inspector-metric"
      className={cn('rounded-control bg-glaze-n25 p-3', className)}
      {...props}
    >
      <span className="block text-[12px] font-medium text-glaze-n600">{label}</span>
      <span
        className="mt-0.5 block font-glaze-mono text-[15px] font-bold"
        style={{ color: status ? SEMANTIC_TOKENS[status].ink : 'var(--glaze-n900)' }}
      >
        {value}
      </span>
    </div>
  )
}

/** Clickable row for endpoints, upstream/downstream items and group members. */
export function TopologyInspectorItem({ className, ...props }: React.ComponentProps<'button'>) {
  return (
    <button
      data-slot="topology-inspector-item"
      type="button"
      className={cn(
        'flex cursor-pointer items-center justify-between gap-2 rounded-item bg-glaze-n25 px-3 py-2 text-left transition-colors hover:bg-glaze-sky-50',
        className,
      )}
      {...props}
    />
  )
}

export function TopologyInspectorFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="topology-inspector-footer"
      className={cn('flex flex-wrap items-center gap-2 pt-1', className)}
      {...props}
    />
  )
}

type InspectorViewProps = Omit<TopologyInspectorProps, 'selection' | 'className' | 'style'> & {
  nodeMap: Map<string, TopologyFlowNode>
}

function statusText(status: Status) {
  return status === 'error' ? '故障' : status === 'warning' ? '降级' : SEMANTIC_TOKENS[status].label
}

function EdgeView({
  edge,
  nodeMap,
  onClose,
  onSelect,
  edgeStatusOverrides,
}: InspectorViewProps & { edge: TopologyFlowEdge }) {
  const src = nodeMap.get(edge.source)
  const tgt = nodeMap.get(edge.target)
  const status: Status = edgeStatusOverrides?.get(edge.id) ?? edge.data?.status ?? 'normal'
  const hue: Hue = status === 'error' ? 'coral' : status === 'warning' ? 'peach' : 'sky'
  const d = edge.data

  return (
    <>
      <TopologyInspectorHeader>
        <div className="flex min-w-0 items-center gap-3">
          <ItemIcon hue={hue} size="md">
            <FlowArrow size={18} weight="duotone" />
          </ItemIcon>
          <div className="min-w-0">
            <TopologyInspectorTitle>{d?.label ?? '网络链路'}</TopologyInspectorTitle>
            <TopologyInspectorDescription>{d?.protocol ?? 'TCP / IP'}</TopologyInspectorDescription>
          </div>
        </div>
        {onClose && <TopologyInspectorClose onClick={onClose} />}
      </TopologyInspectorHeader>

      <TopologyInspectorBody>
        <div className="flex items-center justify-between">
          <StatusPill status={status}>{statusText(status)}</StatusPill>
          {d?.utilization !== undefined && (
            <span className="font-glaze-mono text-[12px] font-semibold text-glaze-n700">
              负载 {d.utilization}%
            </span>
          )}
        </div>

        <TopologyInspectorSection className="gap-2 rounded-inner bg-glaze-n25 p-3">
          <TopologyInspectorLabel>链路端点</TopologyInspectorLabel>
          <div className="flex flex-col gap-1.5">
            {src && (
              <TopologyInspectorItem
                className="bg-glaze-n0"
                onClick={() => onSelect?.({ type: 'node', id: src.id })}
              >
                <span className="inline-flex min-w-0 items-center gap-2 text-[14px] font-semibold text-glaze-n900">
                  <ArrowRight size={14} className="shrink-0 text-glaze-sky-500" />
                  <span className="truncate">{src.data.label}</span>
                </span>
                <span className="shrink-0 text-[12px] text-glaze-n600">源端</span>
              </TopologyInspectorItem>
            )}
            {tgt && (
              <TopologyInspectorItem
                className="bg-glaze-n0"
                onClick={() => onSelect?.({ type: 'node', id: tgt.id })}
              >
                <span className="inline-flex min-w-0 items-center gap-2 text-[14px] font-semibold text-glaze-n900">
                  <ArrowLeft size={14} className="shrink-0 text-glaze-periwinkle-500" />
                  <span className="truncate">{tgt.data.label}</span>
                </span>
                <span className="shrink-0 text-[12px] text-glaze-n600">目标</span>
              </TopologyInspectorItem>
            )}
          </div>
        </TopologyInspectorSection>

        <TopologyInspectorMetrics>
          {d?.bandwidth && <TopologyInspectorMetric label="带宽" value={d.bandwidth} />}
          {d?.latency && <TopologyInspectorMetric label="往返延迟" value={d.latency} />}
          {d?.loss && (
            <TopologyInspectorMetric
              label="丢包率"
              value={d.loss}
              status={status === 'error' ? 'error' : undefined}
            />
          )}
          {d?.protocol && <TopologyInspectorMetric label="传输协议" value={d.protocol} />}
        </TopologyInspectorMetrics>

        {d?.series && d.series.length > 1 && (
          <div className="rounded-inner bg-glaze-n25 p-3.5">
            <div className="mb-2 flex items-center justify-between text-[12px]">
              <span className="font-semibold text-glaze-n700">吞吐趋势</span>
              <Pulse size={14} className="text-glaze-sky-500" />
            </div>
            <SparkChart data={d.series} variant="area" hue={hue} className="h-16" label="吞吐" />
          </div>
        )}

        {d?.description && (
          <p className="m-0 text-[14px] leading-5 text-glaze-n700">{d.description}</p>
        )}
      </TopologyInspectorBody>
    </>
  )
}

function GroupView({
  node,
  nodes,
  onClose,
  onSelect,
  nodeStatusOverrides,
}: InspectorViewProps & { node: TopologyGroupItem }) {
  const members = collectTopologyDescendantNodes(node.id, nodes).filter(
    (n): n is TopologyNodeItem => !isTopologyGroupNode(n),
  )
  const statusOverride = nodeStatusOverrides?.get(node.id)
  const status: Status = statusOverride ?? node.data.status ?? 'normal'
  const meta = TOPOLOGY_GROUP_META[node.data.kind ?? 'zone']
  const hue: Hue = node.data.hue ?? meta.defaultHue
  const summaryLabel =
    statusOverride === 'error'
      ? '故障'
      : statusOverride === 'warning'
        ? '部分降级'
        : (node.data.summary ?? SEMANTIC_TOKENS[status].label)

  return (
    <>
      <TopologyInspectorHeader>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <HueTag hue={hue} size="xs" tone="solid">
              {node.data.badge ?? meta.label}
            </HueTag>
            <StatusPill status={status} size="sm">
              {summaryLabel}
            </StatusPill>
          </div>
          <TopologyInspectorTitle className="mt-2 text-[17px]">{node.data.label}</TopologyInspectorTitle>
          {node.data.subtitle && (
            <TopologyInspectorDescription className="whitespace-normal">
              {node.data.subtitle}
            </TopologyInspectorDescription>
          )}
        </div>
        {onClose && <TopologyInspectorClose onClick={onClose} />}
      </TopologyInspectorHeader>

      <TopologyInspectorBody className="gap-3">
        <span className="text-[12px] font-semibold text-glaze-n700">
          区域内节点（{members.length}）
        </span>
        <div className="flex flex-col gap-1.5">
          {members.map((child) => {
            const cStatus = nodeStatusOverrides?.get(child.id) ?? child.data.status ?? 'normal'
            return (
              <TopologyInspectorItem
                key={child.id}
                className="rounded-control py-2.5"
                onClick={() => onSelect?.({ type: 'node', id: child.id })}
              >
                <div className="min-w-0">
                  <div className="truncate text-[14px] font-semibold text-glaze-n900">
                    {child.data.label}
                  </div>
                  {(child.data.subtitle || child.data.address) && (
                    <div className="truncate font-glaze-mono text-[12px] text-glaze-n600">
                      {child.data.subtitle ?? child.data.address}
                    </div>
                  )}
                </div>
                <StatusDot status={cStatus} size="sm" mode={cStatus !== 'normal' ? 'ripple' : 'static'} />
              </TopologyInspectorItem>
            )
          })}
        </div>
      </TopologyInspectorBody>
    </>
  )
}

function HopList({
  title,
  edges,
  peerOf,
  nodeMap,
  edgeStatusOverrides,
  onSelect,
  downstream,
}: {
  title: string
  edges: TopologyFlowEdge[]
  peerOf: (edge: TopologyFlowEdge) => string
  nodeMap: Map<string, TopologyFlowNode>
  edgeStatusOverrides?: Map<string, Status>
  onSelect?: (selection: TopologySelection) => void
  downstream?: boolean
}) {
  return (
    <TopologyInspectorSection>
      <TopologyInspectorLabel>
        {title}（{edges.length}）
      </TopologyInspectorLabel>
      {edges.map((edge) => {
        const peer = nodeMap.get(peerOf(edge))
        if (!peer) return null
        const eStatus = edgeStatusOverrides?.get(edge.id) ?? edge.data?.status ?? 'normal'
        return (
          <TopologyInspectorItem
            key={edge.id}
            className={downstream ? 'hover:bg-glaze-periwinkle-50' : undefined}
            onClick={() => onSelect?.({ type: 'node', id: peer.id })}
          >
            <span className="inline-flex min-w-0 items-center gap-2 text-[12px] font-semibold text-glaze-n900">
              <ArrowRight
                size={14}
                className={cn(
                  'shrink-0',
                  downstream ? 'text-glaze-periwinkle-500' : 'text-glaze-sky-500',
                )}
              />
              <span className="truncate">{peer.data.label}</span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5 font-glaze-mono text-[12px] text-glaze-n600">
              {edge.data?.latency ?? edge.data?.bandwidth ?? edge.data?.protocol}
              <StatusDot status={eStatus} size="sm" />
            </span>
          </TopologyInspectorItem>
        )
      })}
    </TopologyInspectorSection>
  )
}

function NodeView({
  node,
  edges,
  nodeMap,
  onClose,
  onSelect,
  nodeStatusOverrides,
  edgeStatusOverrides,
  isFaultInjected = false,
  onToggleFault,
  footerActions,
}: InspectorViewProps & { node: TopologyNodeItem }) {
  const kind = node.data.kind ?? 'service'
  const kindMeta = TOPOLOGY_KIND_META[kind]
  const hue: Hue = node.data.hue ?? kindMeta.defaultHue
  const status: Status = nodeStatusOverrides?.get(node.id) ?? node.data.status ?? 'normal'
  const d = node.data

  const upstreamEdges = edges.filter((e) => e.target === node.id)
  const downstreamEdges = edges.filter((e) => e.source === node.id)

  return (
    <>
      <TopologyInspectorHeader>
        <div className="flex min-w-0 items-center gap-3">
          <ItemIcon hue={hue} size="md">
            {d.icon ?? <TopologyKindIcon kind={kind} size={18} />}
          </ItemIcon>
          <div className="min-w-0">
            <TopologyInspectorTitle>{d.label}</TopologyInspectorTitle>
            <TopologyInspectorDescription>
              {d.address ?? d.subtitle ?? kindMeta.label}
            </TopologyInspectorDescription>
          </div>
        </div>
        {onClose && <TopologyInspectorClose onClick={onClose} />}
      </TopologyInspectorHeader>

      <TopologyInspectorBody>
        <div className="flex flex-wrap items-center gap-1.5">
          <StatusPill status={status}>
            {isFaultInjected
              ? '模拟故障中'
              : status === 'error' || status === 'warning'
                ? statusText(status)
                : (d.statusLabel ?? SEMANTIC_TOKENS[status].label)}
          </StatusPill>
          <HueTag hue={hue} size="xs">
            {d.layer ?? kindMeta.label}
          </HueTag>
          {d.location && (
            <span className="rounded-full bg-glaze-n50 px-2 py-0.5 font-glaze-mono text-[12px] font-medium text-glaze-n700">
              {d.location}
            </span>
          )}
        </div>

        {d.description && (
          <p className="m-0 text-[14px] leading-5 text-glaze-n700">{d.description}</p>
        )}

        {d.metrics && d.metrics.length > 0 && (
          <TopologyInspectorMetrics>
            {d.metrics.map((m, idx) => (
              <TopologyInspectorMetric key={idx} label={m.label} value={m.value} status={m.status} />
            ))}
          </TopologyInspectorMetrics>
        )}

        {d.series && d.series.length > 1 && (
          <div className="rounded-inner bg-glaze-n25 p-3.5">
            <div className="mb-2 flex items-center justify-between text-[12px]">
              <span className="font-semibold text-glaze-n700">{d.seriesLabel ?? '负载趋势'}</span>
              <span className="font-glaze-mono text-[12px] text-glaze-n600">
                {d.series[d.series.length - 1]}
                {d.seriesUnit ?? ''}
              </span>
            </div>
            <SparkChart
              data={d.series}
              variant="area"
              hue={status === 'error' ? 'coral' : status === 'warning' ? 'peach' : hue}
              className="h-15.5"
              label={d.seriesLabel ?? '指标'}
              unit={d.seriesUnit}
            />
          </div>
        )}

        {(upstreamEdges.length > 0 || downstreamEdges.length > 0) && (
          <div className="flex flex-col gap-2.5">
            {upstreamEdges.length > 0 && (
              <HopList
                title="上游入口"
                edges={upstreamEdges}
                peerOf={(e) => e.source}
                nodeMap={nodeMap}
                edgeStatusOverrides={edgeStatusOverrides}
                onSelect={onSelect}
              />
            )}
            {downstreamEdges.length > 0 && (
              <HopList
                title="下游依赖"
                edges={downstreamEdges}
                peerOf={(e) => e.target}
                nodeMap={nodeMap}
                edgeStatusOverrides={edgeStatusOverrides}
                onSelect={onSelect}
                downstream
              />
            )}
          </div>
        )}

        {d.events && d.events.length > 0 && (
          <TopologyInspectorSection>
            <TopologyInspectorLabel>最近事件</TopologyInspectorLabel>
            <div className="flex flex-col gap-1.5 rounded-inner bg-glaze-n25 p-3">
              {d.events.map((ev) => (
                <div key={ev.id} className="flex items-start gap-2 text-[12px]">
                  <StatusDot status={ev.status} size="sm" className="mt-1 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <span className="block text-glaze-n900">{ev.message}</span>
                    <span className="font-glaze-mono text-[12px] text-glaze-n600">{ev.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </TopologyInspectorSection>
        )}

        {(onToggleFault || footerActions) && (
          <TopologyInspectorFooter>
            {onToggleFault && (
              <Button
                size="sm"
                variant={isFaultInjected ? 'secondary' : 'danger'}
                onClick={() => onToggleFault(node.id)}
                className="flex-1"
              >
                <WarningCircle size={15} weight="bold" />
                <span>{isFaultInjected ? '恢复节点' : '模拟故障'}</span>
              </Button>
            )}
            {footerActions}
          </TopologyInspectorFooter>
        )}
      </TopologyInspectorBody>
    </>
  )
}

/**
 * Details panel for a selected node, group or edge; renders data from `nodes` / `edges` per `selection`.
 * To change the structure, compose `TopologyInspectorContent`, `TopologyInspectorHeader` and other parts yourself.
 */
export function TopologyInspector({
  nodes,
  edges,
  selection,
  onClose,
  onSelect,
  nodeStatusOverrides,
  edgeStatusOverrides,
  isFaultInjected,
  onToggleFault,
  footerActions,
  ...props
}: TopologyInspectorProps) {
  if (!selection) return null

  const nodeMap = new Map(nodes.map((n) => [n.id, n]))
  const viewProps: InspectorViewProps = {
    nodes,
    edges,
    nodeMap,
    onClose,
    onSelect,
    nodeStatusOverrides,
    edgeStatusOverrides,
    isFaultInjected,
    onToggleFault,
    footerActions,
  }

  if (selection.type === 'edge') {
    const edge = edges.find((e) => e.id === selection.id)
    if (!edge) return null
    const status = edgeStatusOverrides?.get(edge.id) ?? edge.data?.status ?? 'normal'
    return (
      <TopologyInspectorContent data-kind="edge" data-status={status} {...props}>
        <EdgeView edge={edge} {...viewProps} />
      </TopologyInspectorContent>
    )
  }

  const node = nodeMap.get(selection.id)
  if (!node) return null
  const status = nodeStatusOverrides?.get(node.id) ?? node.data.status ?? 'normal'

  if (isTopologyGroupNode(node)) {
    return (
      <TopologyInspectorContent data-kind="group" data-status={status} {...props}>
        <GroupView node={node} {...viewProps} />
      </TopologyInspectorContent>
    )
  }

  return (
    <TopologyInspectorContent data-kind={node.data.kind ?? 'service'} data-status={status} {...props}>
      <NodeView node={node} {...viewProps} />
    </TopologyInspectorContent>
  )
}
```
