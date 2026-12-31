import * as React from 'react'
import { cn } from 'cn'
import {
  SankeyChart,
  type SankeyLinkData,
  type SankeyNodeData,
} from '@/components/ui/sankey-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, alpha, glass } from '@/lib/tokens'

export interface SankeyFlowCardProps extends CardTileProps<'l' | 'f'> {
  /** Card title */
  title: string
  /** Subtitle (period or metric definition) */
  subtitle?: string
  /** Total summary tag in the top-right corner */
  totalLabel?: string
  /** Sankey nodes */
  nodes: readonly SankeyNodeData[]
  /** Sankey links */
  links: readonly SankeyLinkData[]
  /** Value formatter for nodes and tooltips */
  valueFormatter?: (value: number | string, name?: string) => React.ReactNode
}

export function SankeyFlowCard({
  title,
  subtitle,
  totalLabel,
  nodes,
  links,
  valueFormatter,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: SankeyFlowCardProps) {
  const theme = TILE_THEMES[tone]

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="sankey-flow-card"
      className={cn('justify-between gap-4', className)}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="font-glaze-display text-xl font-semibold">{title}</div>
          {subtitle && (
            <div className="mt-0.5 text-sm" style={{ color: theme.soft }}>
              {subtitle}
            </div>
          )}
        </div>

        {totalLabel && (
          <span
            className="shrink-0 rounded-full px-3 py-1 text-xs font-medium tabular-nums"
            style={{
              backgroundColor: theme.dark
                ? alpha(theme.ink, 14)
                : theme.id === 'white'
                  ? theme.track
                  : glass(0.65),
              color: theme.ink,
            }}
          >
            {totalLabel}
          </span>
        )}
      </div>

      <div className="relative min-h-68 flex-1">
        <SankeyChart
          nodes={nodes}
          links={links}
          tone={tone}
          valueFormatter={valueFormatter}
          className="absolute inset-0 h-full"
        />
      </div>
    </Tile>
  )
}
