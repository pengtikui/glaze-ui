import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { cn } from 'cn'
import { Progress } from '@/components/ui/progress'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface MilestoneBannerCardProps extends CardTileProps<'s' | 'w' | 'f'> {
  /** Version tag above the title */
  version: string
  /** Name of the milestone */
  title: string
  /** Completion from 0 to 100 */
  progress: number
  /** Target delivery date, pre-formatted */
  dueDate: string
  /** Owners shown as overlapping avatars */
  owners: { initials: string; hue: Hue }[]
  /** Card background */
  tone?: TileTone
}

export function MilestoneBannerCard({
  version,
  title,
  progress,
  dueDate,
  owners,
  tone = 'mint',
  size = 'w',
  className,
  ...props
}: MilestoneBannerCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size={size} tone={tone} className={cn('justify-between', className)} data-slot="milestone-banner-card" {...props}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <span
            className="inline-block rounded-full px-2.5 py-0.5 font-glaze-mono text-xs font-medium whitespace-nowrap"
            style={{ backgroundColor: theme.track, color: theme.ink }}
          >
            {version}
          </span>
          <div className="mt-1.5 truncate font-glaze-display text-xl font-semibold">{title}</div>
        </div>
        <div className="flex shrink-0 -space-x-2">
          {owners.map((o, i) => (
            <Avatar key={i} hue={o.hue} size="sm" className="ring-2 ring-(color:--tile-bg)"><AvatarFallback>{o.initials}</AvatarFallback></Avatar>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <Progress aria-label={title} value={progress} />
        <div className="flex justify-between text-xs" style={{ color: theme.soft }}>
          <span>已完成 {progress}%</span>
          <span>目标交付：{dueDate}</span>
        </div>
      </div>
    </Tile>
  )
}
