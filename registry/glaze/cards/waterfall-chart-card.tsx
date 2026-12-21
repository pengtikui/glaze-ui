import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { WaterfallChart, type WaterfallItem } from '@/components/ui/waterfall-chart'
import { HUE_PALETTES, TILE_THEMES, type Hue, type Status } from '@/lib/tokens'

export interface WaterfallChartCardProps extends CardTileProps {
  /** Card title */
  title: string
  /** Subtitle (metric definition or time range) */
  subtitle?: string
  /** Change text in the top-right corner */
  delta?: string
  /** Semantic status of the change, drives its text colour */
  deltaStatus?: Status
  /** Waterfall data items */
  data: readonly WaterfallItem[]
  /** Hue of the total bars */
  totalHue?: Hue
  /** Y-axis tick formatter */
  yTickFormatter?: (value: unknown) => string
  /** Formatter for value labels and tooltips */
  valueFormatter?: (value: number, kind?: 'up' | 'down' | 'total') => string
}

const DELTA_HUES: Partial<Record<Status, Hue>> = {
  normal: 'mint',
  warning: 'peach',
  error: 'coral',
  info: 'sky',
}

export function WaterfallChartCard({
  title,
  subtitle,
  delta,
  deltaStatus = 'normal',
  data,
  totalHue = 'accent',
  yTickFormatter,
  valueFormatter,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: WaterfallChartCardProps) {
  const theme = TILE_THEMES[tone]

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="waterfall-chart-card"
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

        {delta && (
          <span
            className="text-sm font-medium whitespace-nowrap tabular-nums"
            style={{
              color: DELTA_HUES[deltaStatus]
                ? HUE_PALETTES[DELTA_HUES[deltaStatus]][theme.dark ? 300 : 700]
                : theme.soft,
            }}
          >
            {delta}
          </span>
        )}
      </div>

      <div className="w-full flex-1">
        <WaterfallChart
          data={data}
          totalHue={totalHue}
          tone={tone}
          showYAxis={Boolean(yTickFormatter)}
          yTickFormatter={yTickFormatter}
          valueFormatter={valueFormatter}
        />
      </div>
    </Tile>
  )
}
