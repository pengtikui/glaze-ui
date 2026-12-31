import CloudSunIcon from 'kubai-icons-react/icons/cloud-sun'
import { cn } from 'cn'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface WeatherCardProps extends CardTileProps<'s'> {
  /** Name of the city */
  city: string
  /** Current temperature in degrees */
  temp: number
  /** Weather condition text */
  condition: string
  /** Text beside the condition, such as the apparent temperature */
  feelsLike: string
  /** Card background */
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
        <span className="truncate text-sm font-medium" style={{ color: theme.soft }}>
          {city}
        </span>
        <FeatureIcon hue={tone in HUE_PALETTES ? (tone as Hue) : 'sky'} surface="none" className="size-7">
          <CloudSunIcon />
        </FeatureIcon>
      </div>
      <div className="min-w-0">
        <div className="font-glaze-display text-5xl leading-none font-bold tracking-tight">
          {temp}°
        </div>
        <div className="mt-2 flex items-center justify-between gap-2 text-xs" style={{ color: theme.soft }}>
          <span className="shrink-0 font-semibold whitespace-nowrap" style={{ color: theme.ink }}>
            {condition}
          </span>
          <span className="truncate">{feelsLike}</span>
        </div>
      </div>
    </Tile>
  )
}
