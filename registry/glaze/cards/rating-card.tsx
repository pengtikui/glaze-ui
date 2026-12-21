import { Rating } from '@/components/ui/rating'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface RatingCardProps extends CardTileProps {
  label: string
  score: string
  reviews: string
  tone?: TileTone
}

export function RatingCard({
  label,
  score,
  reviews,
  tone = 'lemon',
  size = 's',
  className,
  ...props
}: RatingCardProps) {
  const theme = TILE_THEMES[tone]
  const numericScore = Number.parseFloat(score)
  return (
    <Tile size={size} tone={tone} className={cn('justify-between', className)} data-slot="rating-card" {...props}>
      <span className="text-[14px] font-medium" style={{ color: theme.soft }}>
        {label}
      </span>
      <div className="font-glaze-display text-[48px] leading-none font-bold tracking-[-0.03em]">
        {score}
      </div>
      <div className="flex flex-col gap-1">
        <Rating
          value={Number.isFinite(numericScore) ? numericScore : 5}
          allowHalf
          readOnly
          size="sm"
        />
        <span className="text-[12px]" style={{ color: theme.soft }}>
          {reviews}
        </span>
      </div>
    </Tile>
  )
}
