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
  /** 当前用量摘要，如 "82.4 / 100 GB" */
  usageText: string
  /** 预测告警胶囊文字，如 "预计 6 天后超限" */
  alertLabel: string
  status?: Status
  /** 趋势与预测序列 */
  data: ForecastAlertPoint[]
  /** 额度上限水平线 */
  limit: number
  /** 预测起始点（与 data.label 匹配） */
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
