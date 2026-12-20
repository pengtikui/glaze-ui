import { Tile, type CardTileProps } from '@/components/ui/tile'
import { cn } from 'cn'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface CountdownCardProps extends CardTileProps {
  label: string
  remaining: number | string
  unit: string
  deadlineText: string
  totalSteps?: number
  elapsedSteps?: number
  tone?: TileTone
}

export function CountdownCard({
  label,
  remaining,
  unit,
  deadlineText,
  totalSteps = 7,
  elapsedSteps = 4,
  tone = 'coral',
  size = 's',
  className,
  ...props
}: CountdownCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size={size} tone={tone} data-slot="countdown-card" className={className} {...props}>
      <span className="text-[14px] font-medium" style={{ color: theme.soft }}>
        {label}
      </span>
      <span className="flex items-baseline gap-1.5">
        <span className="font-glaze-display text-[48px] leading-[50px] font-bold tracking-[-0.03em]">
          {remaining}
        </span>
        <span className="text-[17px] font-bold">{unit}</span>
      </span>
      <span className="flex flex-col gap-2">
        <span
          aria-hidden="true"
          className="grid gap-1"
          style={{ gridTemplateColumns: `repeat(${totalSteps}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: totalSteps }, (_, i) => (
            <span
              key={i}
              className="h-2 rounded-full"
              style={{
                backgroundColor: i < elapsedSteps ? theme.accent : theme.track,
              }}
            />
          ))}
        </span>
        <span className="text-[14px]" style={{ color: theme.soft }}>
          {deadlineText}
        </span>
      </span>
    </Tile>
  )
}
