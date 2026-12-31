import { cn } from 'cn'
import { SparkChart } from '@/components/ui/spark-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import {
  HUE_PALETTES,
  SEMANTIC_TOKENS,
  TILE_THEMES,
  type Hue,
  type Status,
} from '@/lib/tokens'

export interface MultiMetricItem {
  /** Metric label */
  label: string
  /** Metric value */
  value: string | number
  /** Optional unit */
  unit?: string
  /** Optional period-over-period text, e.g. +14.2% */
  delta?: string
  /** Optional semantic status of the change */
  deltaStatus?: Status
  /** Optional mini bar series */
  bars?: number[]
  /** Optional mini bar / accent hue */
  hue?: Hue
}

export interface MultiMetricCardProps extends CardTileProps<'w' | 't' | 'f'> {
  /** Optional title at the top of the card */
  title?: string
  /** Metrics shown side by side (2–4 recommended) */
  items: MultiMetricItem[]
}

export function MultiMetricCard({
  title,
  items,
  size = 'w',
  tone = 'sky',
  className,
  ...props
}: MultiMetricCardProps) {
  const theme = TILE_THEMES[tone]

  const tall = size === 't'

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="multi-metric-card"
      className={cn(title ? 'justify-between' : 'justify-center', className)}
      {...props}
    >
      {title && (
        <span className="truncate text-sm font-medium" style={{ color: theme.soft }}>
          {title}
        </span>
      )}

      <div
        className={cn('grid', tall && 'flex-1 auto-rows-fr')}
        style={{ gridTemplateColumns: tall ? undefined : `repeat(${Math.max(items.length, 1)}, minmax(0, 1fr))` }}
      >
        {items.map((m, i) => {
          const deltaColor = m.deltaStatus
            ? theme.dark
              ? theme.ink
              : SEMANTIC_TOKENS[m.deltaStatus].ink
            : m.hue
              ? theme.dark
                ? HUE_PALETTES[m.hue][300]
                : HUE_PALETTES[m.hue][700]
              : theme.ink
          return (
            <div
              key={m.label}
              className={cn('flex min-w-0 flex-col gap-1', tall && 'justify-center py-1')}
              style={
                tall
                  ? { borderBlockStart: i === 0 ? 'none' : `1px solid ${theme.divider}` }
                  : {
                      paddingInlineStart: i === 0 ? 0 : 18,
                      paddingInlineEnd: i === items.length - 1 ? 0 : 18,
                      borderInlineStart: i === 0 ? 'none' : `1px solid ${theme.divider}`,
                    }
              }
            >
              <span className="truncate text-xs font-medium" style={{ color: theme.soft }}>
                {m.label}
              </span>
              <span className="flex items-baseline gap-0.5 whitespace-nowrap">
                <span className="font-glaze-display text-3xl leading-9 font-bold tracking-tight tabular-nums">
                  {m.value}
                </span>
                {m.unit && (
                  <span className="text-base font-semibold" style={{ color: theme.soft }}>
                    {m.unit}
                  </span>
                )}
              </span>
              {m.delta && (
                <span className="text-xs font-medium tabular-nums" style={{ color: deltaColor }}>
                  <bdi dir="ltr">{m.delta}</bdi>
                </span>
              )}
              {m.bars && m.bars.length > 0 && (
                <div className="mt-1.5">
                  <SparkChart
                    data={m.bars}
                    variant="bar"
                    hue={m.hue}
                    color={m.hue ? undefined : theme.accent}
                    mutedColor={theme.mutedBar}
                    label={m.label}
                    tone={tone}
                    className="h-7.5"
                  />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </Tile>
  )
}
