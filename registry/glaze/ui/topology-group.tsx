import * as React from 'react'
import type { NodeProps } from '@xyflow/react'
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
  /** 分组类型，决定默认颜色和标签 */
  kind?: TopologyGroupKind
  /** 颜色，默认取分组类型的颜色 */
  hue?: Hue
  /** 区域汇总状态，降级和故障时改用橙色、红色 */
  status?: Status
  /** 选中 */
  selected?: boolean
  /** 链路追踪或筛选时弱化 */
  dimmed?: boolean
}

type CSSVars = React.CSSProperties & Record<`--${string}`, string | undefined>

interface TopologyGroupContextValue {
  kind: TopologyGroupKind
  /** 已按状态换算过的颜色 */
  hue: Hue
  status: Status
}

const TopologyGroupContext = React.createContext<TopologyGroupContextValue>({
  kind: 'zone',
  hue: TOPOLOGY_GROUP_META.zone.defaultHue,
  status: 'normal',
})

/**
 * 分组区域外壳（VPC、可用区、子网、VLAN、机柜）。
 * 底色、描边和文字色走 `--topology-group-*` 变量，`className` 可以直接覆盖。
 */
export function TopologyGroupSurface({
  kind = 'zone',
  hue: hueProp,
  status = 'normal',
  selected = false,
  dimmed = false,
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

  const ctx = React.useMemo(() => ({ kind, hue, status }), [kind, hue, status])

  return (
    <TopologyGroupContext.Provider value={ctx}>
      <div
        data-slot="topology-group"
        data-kind={kind}
        data-status={status}
        data-selected={selected ? '' : undefined}
        data-dimmed={dimmed ? '' : undefined}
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
      className={cn('flex flex-wrap items-center gap-x-2 gap-y-0.5 px-4 pt-3 pb-2', className)}
      {...props}
    />
  )
}

/** 分组类型标签；不传 children 时显示类型名（如「VPC」「可用区」）。 */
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
        'order-4 basis-full truncate font-glaze-mono text-[12px] leading-4 text-(--topology-group-soft) @[380px]/topology-group:order-3 @[380px]/topology-group:min-w-0 @[380px]/topology-group:basis-auto',
        className,
      )}
      {...props}
    />
  )
}

/** 状态胶囊，靠右对齐；不传 children 时按状态显示「正常 / 部分降级 / 故障」。 */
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
        'order-3 ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-glaze-n0 px-2.5 py-0.5 text-[12px] font-semibold text-(--topology-group-summary-ink) @[380px]/topology-group:order-4',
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

/** 分组内放节点或其它内容的区域。 */
export function TopologyGroupContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div data-slot="topology-group-content" className={cn('px-4 pb-4', className)} {...props} />
  )
}

export type TopologyGroupProps = NodeProps<TopologyGroupItem>

/**
 * 注册为 `topologyGroup` 的 React Flow 分组节点，按 `data` 渲染。
 */
export const TopologyGroup = React.memo(function TopologyGroup({
  id,
  data,
  selected,
}: TopologyGroupProps) {
  const { hasActiveHighlight, highlightedNodeIds, nodeStatusOverrides, selection } =
    useTopologyView()

  const statusOverride = nodeStatusOverrides.get(id)
  const status = statusOverride ?? data.status ?? 'normal'
  const isSelected = Boolean(selected || (selection?.type === 'node' && selection.id === id))
  const dimmed = hasActiveHighlight && !highlightedNodeIds.has(id) && !isSelected
  const summaryText =
    statusOverride === 'error' || statusOverride === 'warning' ? undefined : data.summary

  return (
    <TopologyGroupSurface
      kind={data.kind}
      hue={data.hue}
      status={status}
      selected={isSelected}
      dimmed={dimmed}
      className="cursor-pointer"
    >
      <TopologyGroupHeader>
        <TopologyGroupBadge>{data.badge}</TopologyGroupBadge>
        <TopologyGroupTitle title={data.label}>{data.label}</TopologyGroupTitle>
        {data.subtitle && (
          <TopologyGroupDescription title={data.subtitle}>{data.subtitle}</TopologyGroupDescription>
        )}
        {(data.summary || status === 'error' || status === 'warning') && (
          <TopologyGroupSummary>{summaryText}</TopologyGroupSummary>
        )}
      </TopologyGroupHeader>
    </TopologyGroupSurface>
  )
})
