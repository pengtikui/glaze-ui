import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'

export interface RunSplitsCardProps extends CardTileProps<'t' | 'l'> {
  /** Name of the run */
  title: string
  /** Date and time */
  subtitle?: string
  /** Distance in km */
  distance: number
  /** Totals next to the distance, such as time, pace and heart rate */
  stats: { label: string; value: string }[]
  /** One entry per kilometer */
  splits: RunSplit[]
}

export interface RunSplit {
  /** Pace in seconds per kilometer */
  pace: number
  heartRate?: number
}

const formatPace = (seconds: number) => `${Math.floor(seconds / 60)}'${String(Math.round(seconds % 60)).padStart(2, '0')}"`

export function RunSplitsCard({
  title,
  subtitle,
  distance,
  stats,
  splits,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: RunSplitsCardProps) {
  const paces = splits.map((s) => s.pace)
  const fastest = Math.min(...paces)
  const slowest = Math.max(...paces)
  // Faster kilometers get longer bars; the slowest keeps 45% so differences stay readable
  const widthOf = (pace: number) =>
    slowest === fastest ? 100 : 45 + ((slowest - pace) / (slowest - fastest)) * 55

  return (
    <Tile size={size} tone={tone} data-slot="run-splits-card" className={cn('justify-start gap-6', className)} {...props}>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-sm text-(--tile-soft)">{[title, subtitle].filter(Boolean).join(' · ')}</span>
          <span className="flex items-baseline gap-1.5">
            <span className="text-5xl font-bold tracking-tight">{distance.toFixed(2)}</span>
            <span className="text-sm text-(--tile-soft)">公里</span>
          </span>
        </div>
        <dl className="flex gap-6">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col">
              <dt className="text-xs text-(--tile-soft)">{s.label}</dt>
              <dd className="m-0 text-lg font-semibold">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <ol className="m-0 flex flex-1 list-none flex-col justify-between gap-1.5 p-0">
        {splits.map((split, i) => {
          const best = split.pace === fastest
          return (
            <li key={i} className="flex items-center gap-3 text-sm">
              <span className="w-5 shrink-0 text-end text-xs text-(--tile-soft)">{i + 1}</span>
              <span className="flex h-5 flex-1 items-center">
                <span
                  className={cn('h-full rounded-[4px]', best ? 'bg-(--tile-accent)' : 'bg-(--tile-accent)/35')}
                  style={{ width: `${widthOf(split.pace)}%` }}
                />
              </span>
              <span className={cn('w-12 shrink-0 text-end', best ? 'font-semibold' : 'text-(--tile-soft)')}>
                {formatPace(split.pace)}
              </span>
              {split.heartRate !== undefined && (
                <span className="w-10 shrink-0 text-end text-xs text-(--tile-soft)" aria-label={`心率 ${split.heartRate}`}>
                  {split.heartRate}
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </Tile>
  )
}
