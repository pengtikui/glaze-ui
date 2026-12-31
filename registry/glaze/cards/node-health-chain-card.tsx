import { ArrowDownIcon, ArrowRightIcon } from '@phosphor-icons/react'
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

export interface NodeHealthChainCardProps extends CardTileProps<'w' | 't' | 'f'> {
  /** Heading of the card */
  title?: string
  /** Status color of the summary pill */
  summaryStatus?: Status
  /** Text of the summary pill, e.g. the end-to-end latency; omit to hide the pill */
  summaryLabel?: string
  /** Services of the chain in call order, left to right */
  nodes: HealthChainNode[]
  /** Card background */
  tone?: TileTone
}

export function NodeHealthChainCard({
  title = '调用链路',
  summaryStatus = 'normal',
  summaryLabel,
  nodes,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: NodeHealthChainCardProps) {
  const theme = TILE_THEMES[tone]

  const tall = size === 't'

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-4', className)} data-slot="node-health-chain-card" {...props}>
      <div className="flex items-center justify-between gap-2">
        <span className="font-glaze-display text-base font-semibold">{title}</span>
        {summaryLabel && <StatusPill status={summaryStatus} size="sm">{summaryLabel}</StatusPill>}
      </div>

      <div className={cn('flex gap-1.5', tall ? 'flex-1 flex-col justify-between' : 'items-center overflow-x-auto pb-0.5')}>
        {nodes.map((node, idx) => (
          <div key={node.id} className={cn('flex shrink-0 items-center gap-1.5', tall && 'flex-col')}>
            <div
              className={cn('flex items-center gap-2.5 rounded-inner px-3 py-2.5', tall && 'w-full')}
              style={{
                backgroundColor: theme.dark
                  ? alpha(theme.ink, 8)
                  : theme.id === 'white'
                    ? 'var(--glaze-n25)'
                    : glass(0.68),
              }}
            >
              <ItemIcon hue={node.hue} size="sm">
                <TopologyKindIcon kind={node.kind} />
              </ItemIcon>
              <div className={cn('flex', tall ? 'flex-1 items-center justify-between gap-2' : 'flex-col')}>
                <span className="flex items-center gap-1.5 text-xs font-medium whitespace-nowrap">
                  <span>{node.label}</span>
                  <StatusDot status={node.status} className="size-1.5" />
                </span>
                <span
                  className="text-xs tabular-nums"
                  style={{ color: theme.soft }}
                >
                  {node.latency}
                </span>
              </div>
            </div>
            {idx < nodes.length - 1 &&
              (tall ? (
                <ArrowDownIcon size={14} weight="bold" style={{ color: theme.soft }} />
              ) : (
                <ArrowRightIcon className="rtl:-scale-x-100" size={14} weight="bold" style={{ color: theme.soft }} />
              ))}
          </div>
        ))}
      </div>
    </Tile>
  )
}
