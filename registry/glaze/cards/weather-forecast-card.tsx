import { CloudSunIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, TILE_THEMES, type TileTone, glass } from '@/lib/tokens'

export interface WeatherForecastCardProps extends CardTileProps<'w' | 't' | 'f'> {
  /** Place name shown in the header */
  location: string
  /** Daily forecasts, only the first five are shown */
  days: { day: string; low: number; high: number; rain: string }[]
  /** Card background */
  tone?: TileTone
}

export function WeatherForecastCard({
  location,
  days,
  tone = 'sky',
  size = 'w',
  className,
  ...props
}: WeatherForecastCardProps) {
  const theme = TILE_THEMES[tone]
  const tall = size === 't'

  return (
    <Tile size={size} tone={tone} className={cn('justify-between', size === 't' && 'gap-4', className)} data-slot="weather-forecast-card" {...props}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold" style={{ color: theme.soft }}>
          {location} · 5 日预报
        </span>
        <CloudSunIcon size={18} weight="duotone" style={{ color: theme.accent }} />
      </div>
      <div className={cn('grid gap-2', tall ? 'flex-1 auto-rows-fr' : 'grid-cols-5')}>
        {days.slice(0, 5).map((d) => (
          <div
            key={d.day}
            className={cn(
              'flex min-w-0 items-center rounded-inner',
              tall ? 'gap-3 px-4 py-2' : 'flex-col gap-1 px-1.5 py-2.5',
            )}
            style={{
              backgroundColor: theme.dark
                ? alpha(theme.ink, 10)
                : theme.id === 'white'
                  ? 'var(--glaze-n25)'
                  : glass(0.6),
            }}
          >
            <span className={cn('text-xs font-medium whitespace-nowrap', tall && 'flex-1')} style={{ color: theme.soft }}>
              {d.day}
            </span>
            <span className="font-glaze-display text-base font-semibold whitespace-nowrap">
              {d.high}°
            </span>
            <span className={cn('text-xs whitespace-nowrap', tall && 'w-18 text-end')} style={{ color: theme.soft }}>
              {d.low}° · {d.rain}
            </span>
          </div>
        ))}
      </div>
    </Tile>
  )
}
