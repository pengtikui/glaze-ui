import { cn } from 'cn'
import { Progress } from '@/components/ui/progress'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export interface ReadingProgressCardProps extends CardTileProps<'s' | 'w'> {
  /** Book title */
  title: string
  /** Author of the book */
  author: string
  /** Current page */
  page: number
  /** Number of pages */
  totalPages: number
  /** Time left at the current speed */
  timeLeft?: string
  /** Cover image; a plain cover in `hue` is drawn without it */
  cover?: string
  /** Color of the plain cover */
  hue?: Hue
}

export function ReadingProgressCard({
  title,
  author,
  page,
  totalPages,
  timeLeft,
  cover,
  hue = 'accent',
  size = 's',
  tone = 'white',
  className,
  ...props
}: ReadingProgressCardProps) {
  return (
    <Tile size={size} tone={tone} data-slot="reading-progress-card" className={cn('gap-4', className)} {...props}>
      <div className="flex items-start gap-3.5">
        {cover ? (
          <img src={cover} alt="" className="h-20 w-14 shrink-0 rounded-thumb object-cover" />
        ) : (
          <span
            aria-hidden
            className="flex h-20 w-14 shrink-0 items-end rounded-thumb border-s-4 px-1 py-1.5 text-2xs leading-tight font-medium"
            style={{
              backgroundColor: HUE_PALETTES[hue][300],
              borderColor: HUE_PALETTES[hue][500],
              color: HUE_PALETTES[hue][900],
            }}
          >
            <span className="line-clamp-4 min-w-0 wrap-anywhere">{title}</span>
          </span>
        )}
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="line-clamp-2 text-base font-semibold">{title}</span>
          <span className="truncate text-sm text-(--tile-soft)">{author}</span>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Progress value={page} max={totalPages} size="sm" aria-label={title} />
        <div className="flex justify-between gap-2 text-xs text-(--tile-soft)">
          <span className="whitespace-nowrap">
            {page} / {totalPages} 页
          </span>
          {timeLeft && <span className="truncate">{timeLeft}</span>}
        </div>
      </div>
    </Tile>
  )
}
