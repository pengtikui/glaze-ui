import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface DotMatrixCardProps extends CardTileProps<'s' | 'w'> {
  /** Name of the metric */
  label: string
  /** Short note opposite the label; omit to hide it */
  subLabel?: string
  /** Number of filled dots */
  active: number
  /** Number of dots */
  total: number
  /** Card background */
  tone?: TileTone
}

export function DotMatrixCard({
  label,
  subLabel,
  active,
  total,
  tone = 'lilac',
  size = 's',
  className,
  ...props
}: DotMatrixCardProps) {
  const theme = TILE_THEMES[tone]
  const perRow = size === 'w' ? 24 : 10
  const cols = Math.min(perRow, Math.max(total, 5))
  return (
    <Tile size={size} tone={tone} data-slot="dot-matrix-card" className={cn('@container', className)} {...props}>
      <span
        className="flex items-center justify-between gap-2 text-sm font-medium"
        style={{ color: theme.soft }}
      >
        <span className="truncate">{label}</span>
        {subLabel && <span className="shrink-0 whitespace-nowrap">{subLabel}</span>}
      </span>
      <span className="font-glaze-display text-5xl leading-12.5 font-bold tracking-tight whitespace-nowrap">
        {active}
        <span style={{ opacity: 0.48 }}>/{total}</span>
      </span>
      <span
        aria-hidden="true"
        className="grid justify-items-center gap-1.5"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className={cn('size-3.5 rounded-full', size === 'w' && '@sm:size-4')}
            style={{
              backgroundColor: i < active ? theme.accent : theme.track,
            }}
          />
        ))}
      </span>
    </Tile>
  )
}
