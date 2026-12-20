import { ArrowRight } from '@phosphor-icons/react'
import { cn } from 'cn'
import { ItemIcon } from '@/components/ui/item-icon'
import { StatusDot } from '@/components/ui/status-dot'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TopologyKindIcon } from '@/components/ui/topology-node'
import { alpha, TILE_THEMES, type Hue, type Status, type TileTone, glass } from '@/lib/tokens'
import type { TopologyNodeKind } from '@/lib/topology'

export interface HealthChainNode {
  id: string
  label: string
  kind: TopologyNodeKind
  hue: Hue
  status: Status
  latency: string
}

export interface NodeHealthChainCardProps extends CardTileProps {
  title?: string
  summaryStatus?: Status
  summaryLabel?: string
  nodes: HealthChainNode[]
  tone?: TileTone
}

export function NodeHealthChainCard({
  title = '调用链路',
  summaryStatus = 'normal',
  summaryLabel = '端到端 14ms',
  nodes,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: NodeHealthChainCardProps) {
  const theme = TILE_THEMES[tone]

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-4', className)} data-slot="node-health-chain-card" {...props}>
      <div className="flex items-center justify-between gap-2">
        <span className="font-glaze-display text-[17px] font-semibold">{title}</span>
        <StatusPill status={summaryStatus} size="sm">{summaryLabel}</StatusPill>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
        {nodes.map((node, idx) => (
          <div key={node.id} className="flex shrink-0 items-center gap-1.5">
            <div
              className="flex items-center gap-2.5 rounded-inner px-3 py-2.5"
              style={{
                backgroundColor: theme.dark
                  ? alpha(theme.ink, 8)
                  : theme.id === 'white'
                    ? 'var(--glaze-n25)'
                    : glass(0.68),
              }}
            >
              <ItemIcon hue={node.hue} size="sm">
                <TopologyKindIcon kind={node.kind} size={16} />
              </ItemIcon>
              <div className="flex flex-col">
                <span className="flex items-center gap-1.5 text-[12px] font-semibold whitespace-nowrap">
                  <span>{node.label}</span>
                  <StatusDot status={node.status} className="size-1.5" />
                </span>
                <span
                  className="font-glaze-mono text-[12px] tabular-nums"
                  style={{ color: theme.soft }}
                >
                  {node.latency}
                </span>
              </div>
            </div>
            {idx < nodes.length - 1 && (
              <ArrowRight size={14} weight="bold" style={{ color: theme.soft }} />
            )}
          </div>
        ))}
      </div>
    </Tile>
  )
}
