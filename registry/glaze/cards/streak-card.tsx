import { FireIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface StreakCardProps extends CardTileProps<'s' | 'w'> {
  /** Name of the habit or activity */
  label: string
  /** Length of the current streak in days */
  days: number
  /** Whether each day was done, Monday to Sunday */
  week: boolean[]
  /** Card background */
  tone?: TileTone
}

export function StreakCard({
  label,
  days,
  week,
  tone = 'peach',
  size = 's',
  className,
  ...props
}: StreakCardProps) {
  const theme = TILE_THEMES[tone]
  const dayNames = ['一', '二', '三', '四', '五', '六', '日']
  return (
    <Tile size={size} tone={tone} className={cn('justify-between', className)} data-slot="streak-card" {...props}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium" style={{ color: theme.soft }}>
          {label}
        </span>
        <FireIcon size={20} weight="fill" style={{ color: theme.accent }} />
      </div>
      <div className="flex items-baseline gap-1.5">
        <span className="font-glaze-display text-5xl leading-none font-bold">
          {days}
        </span>
        <span className="text-sm font-semibold" style={{ color: theme.soft }}>
          天连续
        </span>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {week.slice(0, 7).map((done, i) => (
          <div key={i} className="flex flex-col items-center gap-1">
            <span
              className="h-3.5 w-3.5 rounded-full"
              style={{ backgroundColor: done ? theme.accent : theme.track }}
            />
            <span className="text-xs" style={{ color: theme.soft }}>
              {dayNames[i]}
            </span>
          </div>
        ))}
      </div>
    </Tile>
  )
}
