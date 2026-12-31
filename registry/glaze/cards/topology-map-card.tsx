import * as React from 'react'
import { cn } from 'cn'
import { ArrowsOutSimpleIcon, PulseIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import {
  TopologyLegend,
  TopologyToolbar,
  TopologyToolbarFlowToggle,
  TopologyToolbarSeparator,
  TopologyToolbarZoom,
} from '@/components/ui/topology-controls'
import type { Hue, Status, TileTone } from '@/lib/tokens'
import type {
  TopologyDirection,
  TopologyFlowEdge,
  TopologyFlowNode,
  TopologySelection,
} from '@/lib/topology'

export interface TopologyMapCardProps extends CardTileProps<'f'> {
  /** Card header title */
  title: string
  /** Optional subtitle describing the architecture or subnet */
  subtitle?: string
  /** Optional category tag */
  tag?: string
  /** Tag hue */
  tagHue?: Hue
  /** Overall health status pill */
  status?: Status
  /** Overall health status label */
  statusLabel?: string
  /** Topology graph nodes */
  nodes: TopologyFlowNode[]
  /** Topology graph edges */
  edges: TopologyFlowEdge[]
  /** Initial layout orientation */
  direction?: TopologyDirection
  /** Height of the embedded interactive canvas in px */
  canvasHeight?: number
  /** Card background tone */
  tone?: TileTone
  /** Optional callback for expanding into a dedicated full-screen workbench */
  onExpand?: () => void
}

/**
 * Full-width Bento dashboard card (`size="f"`) embedding an interactive Glaze TopologyCanvas.
 * Clicking any node highlights its upstream/downstream path directly inside the dashboard.
 */
export function TopologyMapCard({
  title,
  subtitle,
  tag,
  tagHue = 'sky',
  status = 'normal',
  statusLabel = '链路健康',
  nodes,
  edges,
  direction = 'LR',
  canvasHeight = 420,
  tone = 'white',
  onExpand,
  size = 'f',
  className,
  ...props
}: TopologyMapCardProps) {
  const [selection, setSelection] = React.useState<TopologySelection | null>(null)
  const [animateFlow, setAnimateFlow] = React.useState(true)

  const selectedLabel = React.useMemo(() => {
    if (!selection) return null
    if (selection.type === 'node') {
      return nodes.find((n) => n.id === selection.id)?.data.label ?? null
    }
    return edges.find((e) => e.id === selection.id)?.data?.label ?? '选中链路'
  }, [selection, nodes, edges])

  return (
    <Tile size={size} tone={tone} className={cn('gap-4', className)} data-slot="topology-map-card" {...props}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="m-0 font-glaze-display text-xl leading-6.5 font-semibold text-(--tile-ink)">
              {title}
            </h2>
            {tag && (
              <HueTag hue={tagHue} size="xs">
                {tag}
              </HueTag>
            )}
            <StatusPill status={status} size="sm">
              {statusLabel}
            </StatusPill>
          </div>
          {subtitle && <p className="m-0 text-sm text-(--tile-soft)">{subtitle}</p>}
        </div>

        <div className="flex items-center gap-2">
          {selectedLabel && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-glaze-periwinkle-50 px-3 py-1 text-xs font-medium text-glaze-periwinkle-700">
              <PulseIcon size={14} weight="bold" />
              <span>已追踪：{selectedLabel}</span>
            </span>
          )}
          {onExpand && (
            <Button size="sm" variant="secondary" onClick={onExpand}>
              <ArrowsOutSimpleIcon size={14} />
              <span>全屏</span>
            </Button>
          )}
        </div>
      </div>

      <div
        className="w-full overflow-hidden rounded-inner"
        style={{ height: canvasHeight }}
      >
        <TopologyCanvas
          nodes={nodes}
          edges={edges}
          direction={direction}
          animateFlow={animateFlow}
          density="compact"
          selection={selection}
          onSelectionChange={setSelection}
        >
          <TopologyLegend position="top-left" />
          <TopologyToolbar position="bottom-right">
            <TopologyToolbarFlowToggle onAnimateFlowChange={setAnimateFlow} />
            <TopologyToolbarSeparator />
            <TopologyToolbarZoom />
          </TopologyToolbar>
        </TopologyCanvas>
      </div>
    </Tile>
  )
}
