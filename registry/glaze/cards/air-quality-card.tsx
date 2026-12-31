import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, type PastelHue } from '@/lib/tokens'

export interface AirQualityCardProps extends CardTileProps<'s' | 'w'> {
  /** Place of the reading */
  location: string
  /** Air quality index, 0–500 */
  aqi: number
  /** Readings under the scale, such as PM2.5 and ozone */
  pollutants?: { label: string; value: number | string }[]
}

const LEVELS: { max: number; label: string; hue: PastelHue }[] = [
  { max: 50, label: '优', hue: 'mint' },
  { max: 100, label: '良', hue: 'lemon' },
  { max: 150, label: '轻度污染', hue: 'peach' },
  { max: 200, label: '中度污染', hue: 'coral' },
  { max: 300, label: '重度污染', hue: 'rose' },
  { max: 500, label: '严重污染', hue: 'lilac' },
]

export function AirQualityCard({
  location,
  aqi,
  pollutants = [],
  size = 's',
  tone = 'white',
  className,
  ...props
}: AirQualityCardProps) {
  const value = Math.min(500, Math.max(0, aqi))
  const index = LEVELS.findIndex((l) => value <= l.max)
  const level = LEVELS[index]!
  const floor = LEVELS[index - 1]?.max ?? 0
  // Levels take equal widths on the scale, so the marker moves within its own segment
  const position = ((index + (value - floor) / (level.max - floor)) / LEVELS.length) * 100

  return (
    <Tile size={size} tone={tone} data-slot="air-quality-card" className={cn('gap-3', className)} {...props}>
      <span className="truncate text-sm font-medium text-(--tile-soft)">{location}</span>

      <div className="flex items-baseline gap-2">
        <span className="text-4xl font-bold tracking-tight">{aqi}</span>
        <span className="text-sm font-medium">{level.label}</span>
      </div>

      <div className="flex flex-col gap-3">
        <div className="relative flex gap-0.5" role="img" aria-label={`AQI ${aqi}，${level.label}`}>
          {LEVELS.map((l) => (
            <span
              key={l.max}
              className="h-1.5 flex-1 first:rounded-s-full last:rounded-e-full"
              style={{ backgroundColor: HUE_PALETTES[l.hue][500] }}
            />
          ))}
          <span
            className="absolute top-1/2 size-3.5 -translate-x-1/2 rtl:translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-(--tile-bg)"
            style={{ insetInlineStart: `${Math.min(97, Math.max(3, position))}%`, backgroundColor: HUE_PALETTES[level.hue][700] }}
          />
        </div>
        {pollutants.length > 0 && (
          <dl className="flex justify-between gap-2 text-xs">
            {pollutants.map((p) => (
              <div key={p.label} className="flex gap-1">
                <dt className="text-(--tile-soft)">{p.label}</dt>
                <dd className="m-0 font-medium">{p.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </Tile>
  )
}
