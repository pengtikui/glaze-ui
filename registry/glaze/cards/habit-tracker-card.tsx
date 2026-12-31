import { Tile, type CardTileProps } from '@/components/ui/tile'
import { cn } from 'cn'
import { alpha, HUE_PALETTES, TILE_THEMES, type Hue, type TileTone, glass } from '@/lib/tokens'

export interface HabitTrackerCardProps extends CardTileProps<'t' | 'l'> {
  /** Heading of the card */
  title: string
  /** Habits with one done flag per day of the week, up to 7 */
  habits: { name: string; hue: Hue; days: boolean[] }[]
  /** Card background */
  tone?: TileTone
}

export function HabitTrackerCard({
  title,
  habits,
  tone = 'mint',
  size = 't',
  className,
  ...props
}: HabitTrackerCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-4', className)} data-slot="habit-tracker-card" {...props}>
      <div className="flex items-center justify-between">
        <span className="font-glaze-display text-base font-semibold">{title}</span>
        <span className="text-xs font-medium" style={{ color: theme.soft }}>
          本周
        </span>
      </div>
      <div className="flex flex-col gap-3">
        {habits.map((h) => (
          <div
            key={h.name}
            className="flex flex-col gap-1.5 rounded-inner p-3"
            style={{
              backgroundColor: theme.dark
                ? alpha(theme.ink, 10)
                : theme.id === 'white'
                  ? 'var(--glaze-n25)'
                  : glass(0.65),
            }}
          >
            <div className="flex items-center justify-between gap-2 text-sm font-semibold" style={{ color: theme.ink }}>
              <span className="truncate">{h.name}</span>
              <span className="shrink-0 text-xs whitespace-nowrap" style={{ color: theme.soft }}>
                {h.days.filter(Boolean).length}/7
              </span>
            </div>
            <div className="grid grid-cols-7 gap-1">
              {h.days.slice(0, 7).map((done, i) => (
                <span
                  key={i}
                  role="img"
                  aria-label={`第 ${i + 1} 天 · ${done ? '已完成' : '未完成'}`}
                  className="h-3 rounded-full"
                  style={{
                    backgroundColor: done ? HUE_PALETTES[h.hue][500] : theme.track,
                  }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Tile>
  )
}
