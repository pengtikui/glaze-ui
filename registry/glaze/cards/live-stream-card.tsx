import { cn } from 'cn'
import { RollingNumber } from '@/components/ui/rolling-number'
import { SparkChart } from '@/components/ui/spark-chart'
import { StatusDot } from '@/components/ui/status-dot'
import { Tile, type CardTileProps } from '@/components/ui/tile'

export interface LiveStreamCardProps extends CardTileProps {
  /** Stream title */
  title: string
  /** Time on air */
  duration: string
  /** People watching now */
  viewers: number
  /** Viewers over time, oldest first */
  trend: number[]
  /** Totals so far, such as peak viewers, likes and sales */
  stats: { label: string; value: string }[]
}

export function LiveStreamCard({
  title,
  duration,
  viewers,
  trend,
  stats,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: LiveStreamCardProps) {
  return (
    <Tile size={size} tone={tone} data-slot="live-stream-card" className={cn('gap-3', className)} {...props}>
      <div className="flex items-center justify-between gap-3">
        <span className="flex min-w-0 items-center gap-2">
          <StatusDot status="error" mode="ripple" />
          <span className="truncate text-base font-semibold">{title}</span>
        </span>
        <span className="shrink-0 text-sm text-(--tile-soft)">{duration}</span>
      </div>

      <div className="flex items-end justify-between gap-6">
        <div className="flex shrink-0 flex-col">
          <RollingNumber value={viewers} className="text-4xl font-bold tracking-tight" />
          <span className="text-xs text-(--tile-soft)">正在观看</span>
        </div>
        <SparkChart data={trend} variant="area" tone={tone} label="观看人数" className="h-14 min-w-0 flex-1" />
      </div>

      <dl className="flex justify-between gap-3">
        {stats.map((s) => (
          <div key={s.label} className="flex min-w-0 items-baseline gap-1.5 text-sm">
            <dt className="text-(--tile-soft)">{s.label}</dt>
            <dd className="m-0 truncate font-semibold">{s.value}</dd>
          </div>
        ))}
      </dl>
    </Tile>
  )
}
