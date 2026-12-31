import { cn } from 'cn'
import { LineChart, type LineSeries } from '@/components/ui/line-chart'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type Hue, type Status } from '@/lib/tokens'

export interface LineTrendLegend {
  /** Series name */
  name: string
  /** Current value */
  current: string
  /** Series hue */
  hue: Hue
}

export interface LineTrendCardProps extends CardTileProps<'s' | 'w' | 'l'> {
  /** Card title */
  title: string
  /** Current main value (common in target line mode) */
  currentValue?: string
  /** Structured data array */
  data: readonly object[]
  /** X-axis field key */
  xKey: string
  /** Line series config (solid/dashed multi-series comparison) */
  series: LineSeries[]
  /** Optional custom legend with current values in the top-right corner (two-line comparison mode) */
  legends?: LineTrendLegend[]
  /** Optional horizontal target line value */
  targetValue?: number
  /** Target line label */
  targetLabel?: string
  /** Semantic status of meeting the target */
  status?: Status
  /** Status pill text */
  statusLabel?: string
  /** Whether to show data points */
  showDots?: boolean
  /** Whether to show the Y axis */
  showYAxis?: boolean
}

export function LineTrendCard({
  title,
  currentValue,
  data,
  xKey,
  series,
  legends,
  targetValue,
  targetLabel = '目标线',
  status = 'normal',
  statusLabel,
  showDots,
  showYAxis,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: LineTrendCardProps) {
  const theme = TILE_THEMES[tone]
  const hasTarget = targetValue !== undefined

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="line-trend-card"
      className={cn('justify-between gap-2 pb-4.5', className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-baseline gap-2.5">
          <span className="truncate text-base font-semibold">{title}</span>
          {currentValue && (
            <span
              className="shrink-0 font-glaze-display text-base font-semibold tabular-nums"
              style={{ color: theme.ink }}
            >
              {currentValue}
            </span>
          )}
        </div>

        {statusLabel ? (
          <StatusPill status={status} size="sm">
            {statusLabel}
          </StatusPill>
        ) : legends && legends.length > 0 ? (
          <div className="flex flex-wrap items-center gap-3.5 text-xs">
            {legends.map((lg) => (
              <span key={lg.name} className="inline-flex items-center gap-1.5 font-semibold">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: HUE_PALETTES[lg.hue][500] }}
                />
                <span style={{ color: theme.soft }}>{lg.name}</span>
                <strong className="font-glaze-display tabular-nums">{lg.current}</strong>
              </span>
            ))}
          </div>
        ) : null}
      </div>

      <div className={cn('relative w-full flex-1', hasTarget ? 'min-h-30.5' : 'min-h-24')}>
        <LineChart
          data={data}
          xKey={xKey}
          series={series}
          showGrid
          showDots={showDots ?? hasTarget}
          showXAxis={hasTarget}
          showYAxis={showYAxis ?? hasTarget}
          referenceLine={
            hasTarget
              ? { y: targetValue, label: targetLabel, color: 'var(--glaze-coral-500)' }
              : undefined
          }
          tone={tone}
          margin={hasTarget ? undefined : { top: 8, right: 6, bottom: 2, left: 6 }}
          className="absolute inset-0 h-full"
        />
      </div>
    </Tile>
  )
}
