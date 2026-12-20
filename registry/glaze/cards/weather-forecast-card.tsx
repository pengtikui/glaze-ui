import { CloudSun } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, TILE_THEMES, type TileTone, glass } from '@/lib/tokens'

export interface WeatherForecastCardProps extends CardTileProps {
  location: string
  days: { day: string; low: number; high: number; rain: string }[]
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
        <span className="text-[14px] font-semibold" style={{ color: theme.soft }}>
          {location} · 5 日预报
        </span>
        <CloudSun size={18} weight="duotone" style={{ color: theme.accent }} />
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
            <span className="text-[12px] font-semibold whitespace-nowrap" style={{ color: theme.soft }}>
              {d.day}
            </span>
            <span className="font-glaze-display text-[17px] font-semibold whitespace-nowrap">
              {d.high}°
            </span>
            <span className="text-[12px] whitespace-nowrap" style={{ color: theme.soft }}>
              {d.low}° · {d.rain}
            </span>
          </div>
        ))}
      </div>
    </Tile>
  )
}
