import { CloudSunIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, TILE_THEMES, type TileTone, glass } from '@/lib/tokens'

export interface WeatherForecastCardProps extends CardTileProps {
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
  return (
    <Tile size={size} tone={tone} className={cn('justify-between', className)} data-slot="weather-forecast-card" {...props}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold" style={{ color: theme.soft }}>
          {location} · 5 日预报
        </span>
        <CloudSunIcon size={18} weight="duotone" style={{ color: theme.accent }} />
      </div>
      <div className="grid grid-cols-5 gap-2">
        {days.slice(0, 5).map((d) => (
          <div
            key={d.day}
            className="flex min-w-0 flex-col items-center gap-1 rounded-inner px-1.5 py-2.5"
            style={{
              backgroundColor: theme.dark
                ? alpha(theme.ink, 10)
                : theme.id === 'white'
                  ? 'var(--glaze-n25)'
                  : glass(0.6),
            }}
          >
            <span className="text-xs font-medium whitespace-nowrap" style={{ color: theme.soft }}>
              {d.day}
            </span>
            <span className="font-glaze-display text-base font-semibold whitespace-nowrap">
              {d.high}°
            </span>
            <span className="text-xs whitespace-nowrap" style={{ color: theme.soft }}>
              {d.low}° · {d.rain}
            </span>
          </div>
        ))}
      </div>
    </Tile>
  )
}
