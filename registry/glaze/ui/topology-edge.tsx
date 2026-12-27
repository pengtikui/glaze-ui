import * as React from 'react'
import {
  BaseEdge,
  useViewport,
  EdgeLabelRenderer,
  getBezierPath,
  getSmoothStepPath,
  getStraightPath,
  Position,
  type EdgeProps,
} from '@xyflow/react'
import { cn } from 'cn'
import { useMergedRefs } from '@/lib/controllable'
import { SEMANTIC_TOKENS, type Status } from '@/lib/tokens'
import { useTopologyView, type TopologyFlowEdge } from '@/lib/topology'

export interface TopologyEdgeLabelProps extends React.ComponentProps<'button'> {
  /** Canvas x of the label center, the labelX returned by `getSmoothStepPath` etc. */
  x: number
  /** Canvas y of the label center, the labelY */
  y: number
  /** Link status */
  status?: Status
  /** Selected */
  selected?: boolean
  /** Dimmed during path tracing or filtering */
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
  normal: 'var(--glaze-accent-500)',
  info: 'var(--glaze-sky-500)',
  warning: 'var(--glaze-peach-500)',
  error: 'var(--glaze-coral-500)',
  disabled: 'var(--glaze-n500)',
}

// Several links can have the same midpoint. Pack nearby labels in canvas coordinates
// once per frame, independently of the current pan and the order of React updates.
const pendingLayouts = new WeakSet<HTMLElement>()

function arrangeLabels(layer: HTMLElement) {
  if (pendingLayouts.has(layer)) return
  pendingLayouts.add(layer)
  requestAnimationFrame(() => {
    pendingLayouts.delete(layer)
    const labels = Array.from(layer.querySelectorAll<HTMLElement>('[data-slot="topology-edge-label"]'), (element) => ({
      element,
      x: Number(element.dataset.labelX),
      y: Number(element.dataset.labelY),
      width: element.offsetWidth,
      height: element.offsetHeight,
    })).sort((a, b) => a.y - b.y)
    const placed: typeof labels = []
    for (const label of labels) {
      const origin = label.y
      for (const other of placed) {
        if (Math.abs(label.x - other.x) < (label.width + other.width) / 2 + 4) {
          label.y = Math.max(label.y, other.y + (label.height + other.height) / 2 + 4)
        }
      }
      label.element.style.setProperty('--topology-label-offset', `${label.y - origin}px`)
      placed.push(label)
    }
  })
}

/**
 * Pill label at the edge midpoint, already wrapped in `EdgeLabelRenderer`.
 * Background and text color use the `--topology-edge-label-*` variables; `className` overrides them directly.
 */
export function TopologyEdgeLabel({
  x,
  y,
  status = 'normal',
  selected = false,
  dimmed = false,
  ref,
  className,
  style,
  children,
  ...props
}: TopologyEdgeLabelProps) {
  const { zoom } = useViewport()
  const hitSize = 24 / Math.min(1, zoom)
  const labelRef = React.useRef<HTMLButtonElement>(null)
  const mergedRef = useMergedRefs(labelRef, ref)
  React.useLayoutEffect(() => {
    const label = labelRef.current
    const layer = label?.parentElement
    if (!label || !layer) return
    const observer = new ResizeObserver(() => arrangeLabels(layer))
    observer.observe(label)
    arrangeLabels(layer)
    return () => {
      observer.disconnect()
      arrangeLabels(layer)
    }
  }, [x, y])
  const isFault = status === 'error'
  const isWarn = status === 'warning'

  return (
    <EdgeLabelRenderer>
      <button
        type="button"
        ref={mergedRef}
        data-slot="topology-edge-label"
        data-label-x={x}
        data-label-y={y}
        data-status={status}
        data-selected={selected ? '' : undefined}
        className={cn(
          'nodrag nopan pointer-events-auto absolute inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-(--topology-edge-label-bg) px-2.5 py-0.5 font-glaze-mono text-xs font-medium text-(--topology-edge-label-ink) outline-none transition-[opacity,transform,box-shadow] duration-150 focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-offset-2',
          selected
            ? 'z-20 shadow-[0_0_0_1.5px_var(--topology-edge-label-ring)]'
            : 'z-10 shadow-glaze-subtle',
          dimmed && 'grayscale',
          className,
        )}
        style={
          {
            top: 'var(--topology-label-offset, 0px)',
            minWidth: hitSize,
            minHeight: hitSize,
            transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
            '--topology-edge-label-bg': isFault
              ? 'var(--glaze-coral-100)'
              : isWarn
                ? 'var(--glaze-peach-100)'
                : selected
                  ? 'var(--glaze-accent-100)'
                  : 'var(--glaze-n0)',
            '--topology-edge-label-ink': isFault
              ? 'var(--glaze-coral-700)'
              : isWarn
                ? 'var(--glaze-peach-700)'
                : selected
                  ? 'var(--glaze-accent-900)'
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
 * Reads canvas state inside a custom edge: status with failure simulation applied, selected, highlighted or dimmed, and stroke color.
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

/** Arrow direction: the arrow points opposite to the side where the edge enters the node */
const ARROW_ANGLE_BY_SIDE: Record<Position, number> = {
  [Position.Left]: 0,
  [Position.Top]: 90,
  [Position.Right]: 180,
  [Position.Bottom]: 270,
}

export interface TopologyEdgeArrowProps extends Omit<React.ComponentProps<'path'>, 'd'> {
  /** Canvas coordinates of the arrow tip */
  x: number
  /** Vertical canvas coordinate of the arrow tip */
  y: number
  /** Orientation in degrees: 0 points right, 90 points down */
  angle: number
}

/** Arrowhead at an edge endpoint; pass its color via `stroke` to match the edge. */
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
 * React Flow edge registered as `topologyEdge`: step, bezier or straight path, direction arrows, traffic animation, status coloring, pill label.
 * `style`, `markerStart`, `markerEnd` and `interactionWidth` on the edge object pass through to the path.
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
        ? 'var(--glaze-accent-500)'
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
        {/* No DOM id: two canvases showing the same edge would repeat it */}
        <BaseEdge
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
