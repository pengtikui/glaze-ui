import { StarIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { HueTag } from '@/components/ui/hue-tag'
import { Rating } from '@/components/ui/rating'
import { Tile, type CardTileProps } from '@/components/ui/tile'

export interface ReviewSummaryCardProps extends CardTileProps<'w' | 't' | 'l'> {
  /** Heading of the card */
  title?: string
  /** Average score out of 5 */
  score: number
  /** Number of reviews for 5, 4, 3, 2 and 1 stars */
  distribution: [number, number, number, number, number]
  /** Points mentioned most often */
  keywords?: { label: string; count: number }[]
}

export function ReviewSummaryCard({
  title = '用户评价',
  score,
  distribution,
  keywords = [],
  size = 't',
  tone = 'white',
  className,
  ...props
}: ReviewSummaryCardProps) {
  const total = distribution.reduce((sum, n) => sum + n, 0)
  const wide = size === 'w'

  return (
    <Tile size={size} tone={tone} data-slot="review-summary-card" className={cn('@container', className)} {...props}>
      <div className={cn('flex flex-1 flex-col gap-5', wide && '@sm:grid @sm:grid-cols-2 @sm:grid-rows-[auto_1fr] @sm:gap-x-10 @sm:gap-y-3')}>
        <div className="flex flex-col gap-5">
          <span className="text-base font-semibold">{title}</span>

          <div className="flex items-center gap-4">
            <span className="text-5xl font-bold tracking-tight">{score.toFixed(1)}</span>
            <div className="flex flex-col gap-1">
              <Rating value={score} readOnly allowHalf size="sm" hue="lemon" aria-label={`${score} 分`} />
              <span className="text-xs text-(--tile-soft)">{total.toLocaleString('en-US')} 条评价</span>
            </div>
          </div>
        </div>

        <ul className={cn('m-0 flex list-none flex-col gap-2.5 p-0', wide && '@sm:col-start-2 @sm:row-span-2 @sm:row-start-1 @sm:self-center')}>
          {distribution.map((count, i) => {
            const pct = total ? Math.round((count / total) * 100) : 0
            return (
              <li key={i} className="flex items-center gap-2.5 text-xs">
                <span className="flex w-6 shrink-0 items-center gap-0.5 text-(--tile-soft)">
                  {5 - i}
                  <StarIcon size={10} weight="fill" aria-label="星" />
                </span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-(--tile-track)">
                  <span className="block h-full rounded-full bg-(--tile-accent)" style={{ width: `${pct}%` }} />
                </span>
                <span className="w-8 shrink-0 text-end text-(--tile-soft)">{pct}%</span>
              </li>
            )
          })}
        </ul>

        {keywords.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-1.5">
            {keywords.map((k) => (
              <HueTag key={k.label} tone="neutral" size="sm">
                {k.label} {k.count}
              </HueTag>
            ))}
          </div>
        )}
      </div>
    </Tile>
  )
}
