import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface SunPathCardProps extends CardTileProps<'s' | 'w'> {
  /** Sunrise as HH:mm */
  sunrise: string
  /** Sunset as HH:mm */
  sunset: string
  /** Current time as HH:mm */
  now: string
  /** Difference in day length to yesterday */
  change?: string
}

const minutes = (time: string) => {
  const [hour = 0, minute = 0] = time.split(':').map(Number)
  return hour * 60 + minute
}

const HORIZON = 96

export function SunPathCard({ sunrise, sunset, now, change, size = 'w', tone = 'peach', className, ...props }: SunPathCardProps) {
  const theme = TILE_THEMES[tone]
  const rise = minutes(sunrise)
  const set = minutes(sunset)
  const noon = (rise + set) / 2
  const length = set - rise

  // One day as a cosine wave that crosses the horizon at sunrise and sunset
  const offset = Math.cos((length / 1440) * Math.PI)
  const height = (time: number) => HORIZON - ((Math.cos(((time - noon) / 720) * Math.PI) - offset) / (1 - offset)) * 72
  const x = (time: number) => (time / 1440) * 480
  const curve = Array.from({ length: 97 }, (_, i) => `${i ? 'L' : 'M'}${x(i * 15)} ${height(i * 15).toFixed(1)}`).join('')
  const current = minutes(now)
  const up = current >= rise && current <= set

  return (
    <Tile size={size} tone={tone} data-slot="sun-path-card" className={cn('p-0', className)} {...props}>
      <div className="flex items-start justify-between gap-3 px-6 pt-5">
        <span className="text-3xl font-bold tracking-tight tabular-nums">
          {Math.floor(length / 60)}
          <span className="mx-1 text-base font-medium">小时</span>
          {length % 60}
          <span className="ms-1 text-base font-medium">分</span>
        </span>
        {change && <span dir="auto" className="pt-2 text-sm text-(--tile-soft)">比昨天 {change}</span>}
      </div>
      <svg viewBox="0 0 480 140" preserveAspectRatio="none" role="img" aria-label={`日出 ${sunrise}，日落 ${sunset}，现在 ${now}`} className="h-36 w-full">
        <path d={`${curve}L480 ${HORIZON}H0Z`} fill={theme.mutedBar} opacity="0.55" />
        <rect y={HORIZON} width="480" height={140 - HORIZON} fill={theme.accent} />
        <path d={curve} fill="none" stroke={theme.ink} strokeWidth="2" vectorEffect="non-scaling-stroke" strokeDasharray="1 6" strokeLinecap="round" />
      </svg>
      <span
        aria-hidden
        className={cn('absolute size-9 -translate-x-1/2 translate-y-1/2 rounded-full', up ? 'bg-(--tile-ink)' : 'bg-glaze-n0/60')}
        style={{ left: `${Math.round((current / 1440) * 1000) / 10}%`, bottom: `${Math.round(((140 - height(current)) / 140) * 144)}px` }}
      />
      <div dir="ltr" className="absolute inset-x-6 bottom-2.5 flex justify-between text-sm font-medium text-glaze-on-accent-ink tabular-nums">
        <span>日出 {sunrise}</span>
        <span>日落 {sunset}</span>
      </div>
    </Tile>
  )
}
