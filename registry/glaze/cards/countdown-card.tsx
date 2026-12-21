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
  tone = 'accent',
  size = 's',
  className,
  ...props
}: CountdownCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size={size} tone={tone} data-slot="countdown-card" className={className} {...props}>
      <span className="text-sm font-medium" style={{ color: theme.soft }}>
        {label}
      </span>
      <span className="flex items-baseline gap-1.5">
        <span className="font-glaze-display text-5xl leading-12.5 font-bold tracking-tight">
          {remaining}
        </span>
        <span className="text-base font-semibold">{unit}</span>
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
        <span className="text-sm" style={{ color: theme.soft }}>
          {deadlineText}
        </span>
      </span>
    </Tile>
  )
}
