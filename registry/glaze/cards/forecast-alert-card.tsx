import { LineChart } from '@/components/ui/line-chart'
import { cn } from 'cn'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type Hue, type Status, type TileTone } from '@/lib/tokens'

export interface ForecastAlertPoint {
  label: string
  actual?: number
  forecast?: number
}

export interface ForecastAlertCardProps extends CardTileProps<'w' | 'l' | 'f'> {
  /** Heading of the card */
  title: string
  /** Current usage summary, e.g. "82.4 / 100 GB" */
  usageText: string
  /** Forecast alert pill text, e.g. "Over limit in 6 days" */
  alertLabel: string
  /** Status color of the alert pill */
  status?: Status
  /** Trend and forecast series */
  data: ForecastAlertPoint[]
  /** Quota limit line */
  limit: number
  /** Forecast start point (matches data.label) */
  todayPoint?: string
  /** Color of the dashed forecast line */
  hue?: Hue
  /** Card background */
  tone?: TileTone
}

export function ForecastAlertCard({
  title,
  usageText,
  alertLabel,
  status = 'warning',
  data,
  limit,
  todayPoint,
  hue = 'peach',
  tone = 'white',
  size = 'w',
  className,
  ...props
}: ForecastAlertCardProps) {
  const theme = TILE_THEMES[tone]

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-2.5', className)} data-slot="forecast-alert-card" {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-baseline gap-2">
          <span className="font-glaze-display text-base font-semibold" style={{ color: theme.ink }}>
            {title}
          </span>
          <span className="text-xs font-medium tabular-nums" style={{ color: theme.soft }}>
            {usageText}
          </span>
        </div>
        <StatusPill status={status} size="sm">
          {alertLabel}
        </StatusPill>
      </div>

      <div className="relative min-h-30 w-full flex-1">
        <LineChart
          data={data}
          xKey="label"
          tone={tone}
          series={[
            { dataKey: 'actual', label: '实际用量', hue: 'periwinkle' },
            { dataKey: 'forecast', label: '预测趋势', hue, dashed: true },
          ]}
          referenceLine={{ y: limit, label: `配额 ${limit}`, color: HUE_PALETTES.coral[500] }}
          annotations={todayPoint ? [{ x: todayPoint, label: '今日', hue: 'periwinkle' }] : undefined}
          showGrid={false}
          className="absolute inset-0 h-full"
        />
      </div>
    </Tile>
  )
}
