import { Thermometer } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface DiskTempCardProps extends CardTileProps {
  label: string
  tempC: number
  maxC?: number
  device: string
  tone?: TileTone
}

export function DiskTempCard({
  label,
  tempC,
  maxC = 75,
  device,
  tone = 'coral',
  size = 's',
  className,
  ...props
}: DiskTempCardProps) {
  const theme = TILE_THEMES[tone]
  const pct = Math.min(100, Math.round((tempC / maxC) * 100))
  return (
    <Tile size={size} tone={tone} className={cn('justify-between', className)} data-slot="disk-temp-card" {...props}>
      <div className="flex items-center justify-between">
        <span className="text-[14px] font-medium" style={{ color: theme.soft }}>
          {label}
        </span>
        <Thermometer size={18} weight="bold" style={{ color: theme.accent }} />
      </div>
      <div className="flex items-center justify-between">
        <div>
          <div className="font-glaze-display text-[48px] leading-none font-bold">
            {tempC}°
          </div>
          <div className="mt-1 text-[12px]" style={{ color: theme.soft }}>
            {device}
          </div>
        </div>
        <div
          className="flex h-20 w-4 items-end overflow-hidden rounded-full p-0.5"
          style={{ backgroundColor: theme.track }}
        >
          <div
            className="w-full rounded-full"
            style={{ height: `${pct}%`, backgroundColor: theme.accent }}
          />
        </div>
      </div>
    </Tile>
  )
}
