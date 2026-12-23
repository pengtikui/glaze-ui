import { CloudSunIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface WeatherCardProps extends CardTileProps {
  city: string
  temp: number
  condition: string
  feelsLike: string
  tone?: TileTone
}

export function WeatherCard({
  city,
  temp,
  condition,
  feelsLike,
  tone = 'sky',
  size = 's',
  className,
  ...props
}: WeatherCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size={size} tone={tone} className={cn('justify-between', className)} data-slot="weather-card" {...props}>
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-[14px] font-medium" style={{ color: theme.soft }}>
          {city}
        </span>
        <FeatureIcon
          icon={<CloudSunIcon weight="duotone" />}
          hue={tone in HUE_PALETTES ? (tone as Hue) : 'sky'}
          surface="none"
          size={28}
        />
      </div>
      <div className="min-w-0">
        <div className="font-glaze-display text-[48px] leading-none font-bold tracking-[-0.03em]">
          {temp}°
        </div>
        <div className="mt-2 flex items-center justify-between gap-2 text-[12px]" style={{ color: theme.soft }}>
          <span className="shrink-0 font-semibold whitespace-nowrap" style={{ color: theme.ink }}>
            {condition}
          </span>
          <span className="truncate">{feelsLike}</span>
        </div>
      </div>
    </Tile>
  )
}
