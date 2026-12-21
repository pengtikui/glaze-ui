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

export interface ForecastAlertCardProps extends CardTileProps {
  title: string
  /** Current usage summary, e.g. "82.4 / 100 GB" */
  usageText: string
  /** Forecast alert pill text, e.g. "Over limit in 6 days" */
  alertLabel: string
  status?: Status
  /** Trend and forecast series */
  data: ForecastAlertPoint[]
  /** Quota limit line */
  limit: number
  /** Forecast start point (matches data.label) */
  todayPoint?: string
  hue?: Hue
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
          <span className="font-glaze-display text-[17px] font-semibold" style={{ color: theme.ink }}>
            {title}
          </span>
          <span className="font-glaze-mono text-[12px] font-semibold tabular-nums" style={{ color: theme.soft }}>
            {usageText}
          </span>
        </div>
        <StatusPill status={status} size="sm">
          {alertLabel}
        </StatusPill>
      </div>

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
        className="h-30"
      />
    </Tile>
  )
}
