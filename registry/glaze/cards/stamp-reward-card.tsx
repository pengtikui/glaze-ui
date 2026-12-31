import * as React from 'react'
import { CoffeeIcon, GiftIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface StampRewardCardProps extends CardTileProps<'s' | 'w'> {
  /** Shop name */
  shop: string
  /** What a full card is worth */
  reward: string
  /** Stamps needed; the last spot is the reward */
  total?: number
  /** Stamps collected at first */
  defaultStamps?: number
  /** Icon pressed onto each collected spot */
  icon?: React.ReactNode
  /** Called when a full card is redeemed; the card then starts over */
  onRedeem?: () => void
}

/** Slight turns, so the stamps look pressed by hand */
const TURNS = [-14, 9, -6, 16, -10, 5, -18, 12, -4, 8]

export function StampRewardCard({
  shop,
  reward,
  total = 10,
  defaultStamps = 0,
  icon = <CoffeeIcon weight="fill" />,
  onRedeem,
  size = 'w',
  tone = 'peach',
  className,
  ...props
}: StampRewardCardProps) {
  const theme = TILE_THEMES[tone]
  const [stamps, setStamps] = React.useState(defaultStamps)
  const full = stamps >= total

  return (
    <Tile size={size} tone={tone} data-slot="stamp-reward-card" className={cn('gap-5', className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <span className="font-glaze-display text-xl font-semibold">{shop}</span>
        {full ? (
          <Button
            size="sm"
            variant={theme.dark ? 'dark-surface' : 'primary'}
            onClick={() => {
              setStamps(0)
              onRedeem?.()
            }}
          >
            兑换{reward}
          </Button>
        ) : (
          <span className="pt-1 text-sm text-(--tile-soft)">
            还差 {total - stamps} 个换{reward}
          </span>
        )}
      </div>
      <ol
        className="m-0 grid list-none gap-3 p-0"
        style={{ gridTemplateColumns: `repeat(${Math.ceil(total / 2)}, minmax(0, 1fr))` }}
        aria-label={`已集 ${stamps} 个，共 ${total} 个`}
      >
        {Array.from({ length: total }, (_, i) => {
          const stamped = i < stamps
          const last = i === total - 1
          return (
            <li
              key={i}
              className="flex aspect-square w-full max-w-14 items-center justify-center justify-self-center rounded-full text-sm tabular-nums [&_svg]:size-7"
              style={
                stamped
                  ? { backgroundColor: theme.accent, color: theme.bg, rotate: `${TURNS[i % TURNS.length]}deg` }
                  : { boxShadow: `inset 0 0 0 2px ${last ? theme.accent : theme.mutedBar}`, color: last ? theme.accent : theme.soft }
              }
            >
              {stamped ? icon : last ? <GiftIcon weight="fill" aria-label={reward} /> : i + 1}
            </li>
          )
        })}
      </ol>
    </Tile>
  )
}
