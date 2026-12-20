# TopologyEdge (拓扑连线)

> 节点之间的连线，带方向箭头、状态和流量动画。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/topology-edge
```

- **Registry JSON**: `/r/topology-edge.json`
- **Import Path**: `@/components/ui/topology-edge`
- **Exports**: `TopologyEdgeLabel`, `useTopologyEdgeState`, `TopologyEdgeArrow`, `TopologyEdge`
- **NPM Dependencies**: `@xyflow/react`, `cn`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tokens`, `@glaze/topology`

## API Reference

### TopologyEdgeLabel

Extends: `React.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `x` | `number` | — | 标签中心点的画布坐标，取 `getSmoothStepPath` 等返回的 labelX |
| `y` | `number` | — | 标签中心点的画布坐标，取 labelY |
| `status?` | `Status` | `'normal'` | 链路状态 |
| `selected?` | `boolean` | `false` | 选中 |
| `dimmed?` | `boolean` | `false` | 链路追踪或筛选时弱化 |

### useTopologyEdgeState

Inherits standard Base UI / HTML element props.

### TopologyEdgeArrow

Extends: `Omit<React.ComponentProps<'path'>, 'd'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `x` | `number` | — | 箭头尖端的画布坐标 |
| `y` | `number` | — | — |
| `angle` | `number` | — | 朝向，单位度：0 朝右，90 朝下 |

### TopologyEdge

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-status` | 链路健康状态（normal | warning | error | disabled） |
| `data-selected` | 链路被选中高亮 |

## Source Code

```tsx
import * as React from 'react'
import {
  BaseEdge,
  EdgeLabelRenderer,
  getBezierPath,
  getSmoothStepPath,
  getStraightPath,
  Position,
  type EdgeProps,
} from '@xyflow/react'
import { cn } from 'cn'
import { SEMANTIC_TOKENS, type Status } from '@/lib/tokens'
import { useTopologyView, type TopologyFlowEdge } from '@/lib/topology'

export interface TopologyEdgeLabelProps extends React.ComponentProps<'button'> {
  /** 标签中心点的画布坐标，取 `getSmoothStepPath` 等返回的 labelX */
  x: number
  /** 标签中心点的画布坐标，取 labelY */
  y: number
  /** 链路状态 */
  status?: Status
  /** 选中 */
  selected?: boolean
  /** 链路追踪或筛选时弱化 */
  dimmed?: boolean
}

type CSSVars = React.CSSProperties & Record<`--${string}`, string | undefined>

const EDGE_STROKE_BY_STATUS: Record<Status, string> = {
  normal: 'var(--glaze-n500)',
  info: 'var(--glaze-sky-500)',
  warning: 'var(--glaze-peach-500)',
  error: 'var(--glaze-coral-500)',
  disabled: 'var(--glaze-n300)',
}

const EDGE_ACTIVE_STROKE_BY_STATUS: Record<Status, string> = {
  normal: 'var(--glaze-periwinkle-500)',
  info: 'var(--glaze-sky-500)',
  warning: 'var(--glaze-peach-500)',
  error: 'var(--glaze-coral-500)',
  disabled: 'var(--glaze-n500)',
}

/**
 * 连线中点的胶囊标签，已包在 `EdgeLabelRenderer` 里。
 * 底色、文字色走 `--topology-edge-label-*` 变量，`className` 可以直接覆盖。
 */
export function TopologyEdgeLabel({
  x,
  y,
  status = 'normal',
  selected = false,
  dimmed = false,
  className,
  style,
  children,
  ...props
}: TopologyEdgeLabelProps) {
  const isFault = status === 'error'
  const isWarn = status === 'warning'

  return (
    <EdgeLabelRenderer>
      <button
        type="button"
        data-slot="topology-edge-label"
        data-status={status}
        data-selected={selected ? '' : undefined}
        className={cn(
          'nodrag nopan pointer-events-auto absolute inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-(--topology-edge-label-bg) px-2.5 py-0.5 font-glaze-mono text-[12px] font-semibold text-(--topology-edge-label-ink) outline-none transition-[opacity,transform,box-shadow] duration-150 focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500 focus-visible:ring-offset-2',
          selected
            ? 'z-20 shadow-[0_0_0_1.5px_var(--topology-edge-label-ring)]'
            : 'z-10 shadow-glaze-subtle',
          dimmed ? 'opacity-20' : 'opacity-100',
          className,
        )}
        style={
          {
            transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
            '--topology-edge-label-bg': isFault
              ? 'var(--glaze-coral-100)'
              : isWarn
                ? 'var(--glaze-peach-100)'
                : selected
                  ? 'var(--glaze-periwinkle-100)'
                  : 'var(--glaze-n0)',
            '--topology-edge-label-ink': isFault
              ? 'var(--glaze-coral-700)'
              : isWarn
                ? 'var(--glaze-peach-700)'
                : selected
                  ? 'var(--glaze-periwinkle-900)'
                  : 'var(--glaze-n700)',
            '--topology-edge-label-ring': EDGE_ACTIVE_STROKE_BY_STATUS[status],
            ...style,
          } as CSSVars
        }
        {...props}
      >
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-full"
          style={{ backgroundColor: SEMANTIC_TOKENS[status].dot }}
        />
        <span>{children}</span>
      </button>
    </EdgeLabelRenderer>
  )
}

/**
 * 自定义连线里读取画布状态：叠加故障模拟后的状态、是否选中、是否高亮或弱化，以及描边色。
 */
export function useTopologyEdgeState(
  id: string,
  { selected, status }: { selected?: boolean; status?: Status } = {},
) {
  const { hasActiveHighlight, highlightedEdgeIds, edgeStatusOverrides, selection } =
    useTopologyView()
  const effectiveStatus: Status = edgeStatusOverrides.get(id) ?? status ?? 'normal'
  const isSelected = Boolean(selected || (selection?.type === 'edge' && selection.id === id))
  const highlighted = highlightedEdgeIds.has(id)
  return {
    status: effectiveStatus,
    selected: isSelected,
    highlighted,
    dimmed: hasActiveHighlight && !highlighted && !isSelected,
    stroke:
      isSelected || highlighted
        ? EDGE_ACTIVE_STROKE_BY_STATUS[effectiveStatus]
        : EDGE_STROKE_BY_STATUS[effectiveStatus],
  }
}

export type TopologyEdgeProps = EdgeProps<TopologyFlowEdge>

/** 线头朝向：连线从哪一侧接入节点，箭头就指向相反方向 */
const ARROW_ANGLE_BY_SIDE: Record<Position, number> = {
  [Position.Left]: 0,
  [Position.Top]: 90,
  [Position.Right]: 180,
  [Position.Bottom]: 270,
}

export interface TopologyEdgeArrowProps extends Omit<React.ComponentProps<'path'>, 'd'> {
  /** 箭头尖端的画布坐标 */
  x: number
  y: number
  /** 朝向，单位度：0 朝右，90 朝下 */
  angle: number
}

/** 连线端点的箭头，颜色用 `stroke` 传入，和连线保持一致。 */
export function TopologyEdgeArrow({ x, y, angle, stroke, className, ...props }: TopologyEdgeArrowProps) {
  return (
    <path
      data-slot="topology-edge-arrow"
      d="M -7.5 -4 L 0 0 L -7.5 4 Z"
      transform={`translate(${x} ${y}) rotate(${angle})`}
      fill={stroke}
      stroke={stroke}
      strokeWidth={1.5}
      strokeLinejoin="round"
      className={cn('pointer-events-none', className)}
      {...props}
    />
  )
}

/**
 * 注册为 `topologyEdge` 的 React Flow 连线：直角、贝塞尔或直线路径，方向箭头、流量动画、按状态着色、胶囊标签。
 * 连线对象上的 `style`、`markerStart`、`markerEnd`、`interactionWidth` 会透传给路径。
 */
export const TopologyEdge = React.memo(function TopologyEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
  selected,
  style,
  markerStart,
  markerEnd,
  interactionWidth,
}: TopologyEdgeProps) {
  const { animateFlow, selectItem } = useTopologyView()
  const state = useTopologyEdgeState(id, { selected, status: data?.status })
  const { status, dimmed } = state
  const active = state.selected || state.highlighted
  const curve = data?.curve ?? 'smoothstep'

  const [edgePath, labelX, labelY] =
    curve === 'straight'
      ? getStraightPath({ sourceX, sourceY, targetX, targetY })
      : curve === 'bezier'
        ? getBezierPath({
            sourceX,
            sourceY,
            targetX,
            targetY,
            sourcePosition,
            targetPosition,
            curvature: 0.28,
          })
        : getSmoothStepPath({
            sourceX,
            sourceY,
            targetX,
            targetY,
            sourcePosition,
            targetPosition,
            borderRadius: 16,
          })

  const isFault = status === 'error'
  const isWarn = status === 'warning'
  const isDisabled = status === 'disabled'
  const bidirectional = Boolean(data?.bidirectional)
  const showArrow = (data?.arrow ?? true) && !markerEnd
  const showAnimatedOverlay = animateFlow && (data?.animated ?? true) && !isDisabled && !dimmed
  const strokeWidth = state.selected ? 2.75 : state.highlighted || isFault || isWarn ? 2.25 : 1.75

  const straightAngle =
    curve === 'straight'
      ? (Math.atan2(targetY - sourceY, targetX - sourceX) * 180) / Math.PI
      : undefined
  const targetAngle = straightAngle ?? ARROW_ANGLE_BY_SIDE[targetPosition]
  const sourceAngle =
    straightAngle !== undefined ? straightAngle + 180 : ARROW_ANGLE_BY_SIDE[sourcePosition]

  const flowStroke = isFault
    ? 'var(--glaze-coral-500)'
    : isWarn
      ? 'var(--glaze-peach-500)'
      : active
        ? 'var(--glaze-periwinkle-500)'
        : 'var(--glaze-sky-500)'
  const flowClassName = cn(
    'pointer-events-none',
    isFault ? 'animate-glaze-flow-slow' : 'animate-glaze-flow',
  )
  const flowOpacity = active || isFault || isWarn ? 0.95 : 0.65

  const labelText =
    data?.label || [data?.bandwidth, data?.latency].filter(Boolean).join(' · ') || data?.protocol

  return (
    <>
      <g
        data-slot="topology-edge"
        data-status={status}
        data-selected={state.selected ? '' : undefined}
        className="transition-opacity duration-150"
        style={{ opacity: dimmed ? 0.2 : 1 }}
      >
        <BaseEdge
          id={id}
          path={edgePath}
          markerStart={markerStart}
          markerEnd={markerEnd}
          interactionWidth={interactionWidth}
          style={{
            stroke: state.stroke,
            strokeWidth,
            strokeDasharray: data?.dashed || isDisabled ? '5 5' : undefined,
            ...style,
          }}
        />

        {showAnimatedOverlay && (
          <path
            d={edgePath}
            fill="none"
            stroke={flowStroke}
            strokeWidth={strokeWidth}
            strokeDasharray="6 18"
            strokeLinecap="round"
            className={flowClassName}
            style={{ opacity: flowOpacity }}
          />
        )}
        {showAnimatedOverlay && bidirectional && (
          <path
            d={edgePath}
            fill="none"
            stroke={flowStroke}
            strokeWidth={strokeWidth}
            strokeDasharray="6 18"
            strokeDashoffset={12}
            strokeLinecap="round"
            className={flowClassName}
            style={{ opacity: flowOpacity * 0.6, animationDirection: 'reverse' }}
          />
        )}

        {showArrow && (
          <TopologyEdgeArrow x={targetX} y={targetY} angle={targetAngle} stroke={state.stroke} />
        )}
        {showArrow && bidirectional && !markerStart && (
          <TopologyEdgeArrow x={sourceX} y={sourceY} angle={sourceAngle} stroke={state.stroke} />
        )}
      </g>

      {labelText && (
        <TopologyEdgeLabel
          x={labelX}
          y={labelY}
          status={status}
          selected={state.selected}
          dimmed={dimmed}
          onClick={(e) => {
            e.stopPropagation()
            selectItem(state.selected ? null : { type: 'edge', id })
          }}
        >
          {labelText}
        </TopologyEdgeLabel>
      )}
    </>
  )
})
```
