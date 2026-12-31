import { Progress } from '@/components/ui/progress'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface BarListItem {
  label: string
  value: string
  percent: number
}

export interface BarListCardProps extends CardTileProps<'w' | 't' | 'l'> {
  /** Small caption at the top of the card */
  label: string
  /** Headline figure */
  bigValue: string | number
  /** Unit set smaller right after the figure, omit to hide */
  bigUnit?: string
  /** Line under the headline figure */
  subtitle: string
  /** Labelled bars at the bottom, percent is the bar length from 0 to 100 */
  items: BarListItem[]
  /** Card background */
  tone?: TileTone
}

export function BarListCard({
  label,
  bigValue,
  bigUnit,
  subtitle,
  items,
  tone = 'lilac',
  size = 't',
  className,
  ...props
}: BarListCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size={size} tone={tone} className={cn('@container', className)} data-slot="bar-list-card" {...props}>
      <div className={cn('flex flex-1 flex-col gap-4', size === 'w' && '@sm:flex-row @sm:gap-10')}>
        <div className={cn('flex min-w-0 flex-col gap-4', size === 'w' && '@sm:w-2/5 @sm:justify-between')}>
          <span className="text-sm font-medium" style={{ color: theme.soft }}>
            {label}
          </span>
          <span className="flex flex-col gap-0.5">
            <span className="font-glaze-display text-5xl leading-12.5 font-bold tracking-tight">
              {bigValue}
              {bigUnit && <span className="text-3xl">{bigUnit}</span>}
            </span>
            <span className="text-sm" style={{ color: theme.soft }}>
              {subtitle}
            </span>
          </span>
        </div>
        <div className={cn('flex min-w-0 flex-1 flex-col justify-end gap-3.5', size === 'w' && '@sm:justify-between @sm:gap-2')}>
          {items.map((item, i) => (
            <div key={i} className={cn('flex flex-col gap-1.5 text-xs', size === 'w' && '@sm:gap-1')}>
              <span className="flex justify-between gap-2">
                <span className="truncate font-semibold">{item.label}</span>
                <span className="shrink-0 whitespace-nowrap" style={{ color: theme.soft }}>{item.value}</span>
              </span>
              <Progress
                aria-label={item.label}
                value={item.percent}
                size="md"
              />
            </div>
          ))}
        </div>
      </div>
    </Tile>
  )
}
