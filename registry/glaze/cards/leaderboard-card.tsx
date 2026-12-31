import { TrophyIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { Hue, TileTone } from '@/lib/tokens'

export interface LeaderboardCardProps extends CardTileProps<'w' | 't'> {
  /** Heading of the card */
  title: string
  /** Ranked entries, first place first, each with a score and optional second line */
  entries: { name: string; initials: string; hue: Hue; score: string; sub?: string }[]
  /** Card background */
  tone?: TileTone
}

export function LeaderboardCard({
  title,
  entries,
  tone = 'white',
  size = 't',
  className,
  ...props
}: LeaderboardCardProps) {
  return (
    <Tile size={size} tone={tone} className={cn('@container justify-start gap-4', className)} data-slot="leaderboard-card" {...props}>
      <div className="flex items-center justify-between">
        <span className="font-glaze-display text-base font-semibold">{title}</span>
        <TrophyIcon size={18} weight="duotone" className="text-glaze-peach-500" />
      </div>
      <div className={cn('grid grid-cols-1 gap-3', size === 'w' && 'flex-1 content-evenly @sm:grid-cols-2 @sm:gap-x-10')}>
        {entries.map((e, idx) => (
          <div key={e.name} className="flex items-center justify-between gap-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <span
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-glaze-display text-xs font-medium"
                style={{
                  backgroundColor: idx === 0 ? 'var(--glaze-lemon-100)' : 'var(--glaze-n50)',
                  color: idx === 0 ? 'var(--glaze-lemon-700)' : 'var(--glaze-n700)',
                }}
              >
                {idx + 1}
              </span>
              <Avatar hue={e.hue} size="sm"><AvatarFallback>{e.initials}</AvatarFallback></Avatar>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-(--tile-ink)">{e.name}</div>
                {e.sub && <div className="truncate text-xs text-(--tile-soft)">{e.sub}</div>}
              </div>
            </div>
            <span className="shrink-0 font-glaze-display text-sm font-semibold text-(--tile-ink)">
              {e.score}
            </span>
          </div>
        ))}
      </div>
    </Tile>
  )
}
