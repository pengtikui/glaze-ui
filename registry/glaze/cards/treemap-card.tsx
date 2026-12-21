import * as React from 'react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TreemapChart, type TreemapNode } from '@/components/ui/treemap-chart'
import { TILE_THEMES } from '@/lib/tokens'

export interface TreemapCardProps extends CardTileProps {
  /** Card title */
  title: string
  /** Subtitle (scope or metric definition) */
  subtitle?: string
  /** Summary value in the top-right corner */
  total?: string
  /** Treemap node data */
  data: readonly TreemapNode[]
  /** Value formatter */
  valueFormatter?: (value: number | string, name?: string) => React.ReactNode
}

export function TreemapCard({
  title,
  subtitle,
  total,
  data,
  valueFormatter,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: TreemapCardProps) {
  const theme = TILE_THEMES[tone]

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="treemap-card"
      className={cn('justify-between gap-4', className)}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="font-glaze-display text-[22px] font-semibold">{title}</div>
          {subtitle && (
            <div className="mt-0.5 text-[14px]" style={{ color: theme.soft }}>
              {subtitle}
            </div>
          )}
        </div>

        {total && (
          <span
            className="shrink-0 font-glaze-display text-[22px] leading-7 font-semibold tabular-nums"
            style={{ color: theme.ink }}
          >
            {total}
          </span>
        )}
      </div>

      <TreemapChart
        data={data}
        tone={tone}
        valueFormatter={valueFormatter}
        className="min-h-68 flex-1"
      />
    </Tile>
  )
}
