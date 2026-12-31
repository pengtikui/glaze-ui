import * as React from 'react'
import { cn } from 'cn'
import { HueTag } from '@/components/ui/hue-tag'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import type { Hue, Status, TileTone } from '@/lib/tokens'
import type {
  TopologyFlowEdge,
  TopologyFlowNode,
  TopologySelection,
} from '@/lib/topology'

export interface ServiceMeshCardMetric {
  label: string
  value: string
  status?: Status
}

export interface ServiceMeshCardProps extends CardTileProps<'l' | 'f'> {
  /** Card title */
  title: string
  /** Optional badge text */
  badge?: string
  /** Badge hue */
  badgeHue?: Hue
  /** Health status */
  status?: Status
  /** Health status text */
  statusLabel?: string
  /** Compact summary metrics shown above the mini topology */
  metrics?: ServiceMeshCardMetric[]
  /** Compact nodes list (recommended 3-6 nodes for 2×2 card) */
  nodes: TopologyFlowNode[]
  /** Links between nodes */
  edges: TopologyFlowEdge[]
  /** Card tone */
  tone?: TileTone
}

/**
 * Compact 2×2 Bento card (`size="l"`) showing a live service dependency or subnet mesh preview
 * with instant click-to-trace highlighting.
 */
export function ServiceMeshCard({
  title,
  badge,
  badgeHue = 'accent',
  status = 'normal',
  statusLabel = '正常',
  metrics,
  nodes,
  edges,
  tone = 'white',
  size = 'l',
  className,
  ...props
}: ServiceMeshCardProps) {
  const [selection, setSelection] = React.useState<TopologySelection | null>(null)

  return (
    <Tile size={size} tone={tone} className={cn('gap-3.5', className)} data-slot="service-mesh-card" {...props}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <h2 className="m-0 font-glaze-display text-xl leading-6 font-semibold text-(--tile-ink)">
            {title}
          </h2>
          {badge && (
            <HueTag hue={badgeHue} size="xs">
              {badge}
            </HueTag>
          )}
        </div>
        <StatusPill status={status} size="sm">
          {statusLabel}
        </StatusPill>
      </div>

      {metrics && metrics.length > 0 && (
        <div
          className="grid gap-2"
          style={{ gridTemplateColumns: `repeat(${Math.min(metrics.length, 3)}, minmax(0, 1fr))` }}
        >
          {metrics.slice(0, 3).map((m, idx) => (
            <div key={idx} className="rounded-control bg-glaze-n25 px-3 py-2">
              <span className="block text-xs text-(--tile-soft)">{m.label}</span>
              <span className="mt-0.5 block text-base font-semibold text-(--tile-ink)">
                {m.value}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="relative min-h-[250px] flex-1 overflow-hidden rounded-inner">
        <div className="absolute inset-0">
          <TopologyCanvas
            nodes={nodes}
            edges={edges}
            density="compact"
            selection={selection}
            onSelectionChange={setSelection}
            zoomOnScroll={false}
          />
        </div>
      </div>
    </Tile>
  )
}
