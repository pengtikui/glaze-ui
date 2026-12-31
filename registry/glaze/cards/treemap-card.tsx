import * as React from 'react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TreemapChart, type TreemapNode } from '@/components/ui/treemap-chart'
import { TILE_THEMES } from '@/lib/tokens'

export interface TreemapCardProps extends CardTileProps<'t' | 'l' | 'f'> {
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
          <div className="font-glaze-display text-xl font-semibold">{title}</div>
          {subtitle && (
            <div className="mt-0.5 text-sm" style={{ color: theme.soft }}>
              {subtitle}
            </div>
          )}
        </div>

        {total && (
          <span
            className="shrink-0 font-glaze-display text-xl leading-7 font-semibold tabular-nums"
            style={{ color: theme.ink }}
          >
            {total}
          </span>
        )}
      </div>

      <div className="relative min-h-68 flex-1">
        <TreemapChart
          data={data}
          tone={tone}
          valueFormatter={valueFormatter}
          className="absolute inset-0 h-full"
        />
      </div>
    </Tile>
  )
}
