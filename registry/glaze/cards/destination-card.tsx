import * as React from 'react'
import { HeartIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'

export interface DestinationCardProps extends Omit<CardTileProps<'s' | 'w' | 't' | 'l'>, 'tone'> {
  /** Picture that fills the card */
  picture: string
  /** Name of the destination */
  name: string
  /** Country or region */
  region?: string
  /** Price with currency, e.g. `¥1,280` */
  price?: string
  /** Label of the main button */
  action?: string
  /** Whether the destination is saved at first */
  defaultSaved?: boolean
  /** Called with the new state when the heart button is toggled */
  onSavedChange?: (saved: boolean) => void
  /** Called when the main button is clicked */
  onOpen?: () => void
}

/** The picture is the card; text sits on a scrim at the bottom. */
export function DestinationCard({
  picture,
  name,
  region,
  price,
  action = '看行程',
  defaultSaved = false,
  onSavedChange,
  onOpen,
  size = 't',
  className,
  ...props
}: DestinationCardProps) {
  const [saved, setSaved] = React.useState(defaultSaved)

  return (
    <Tile size={size} tone="ink" data-slot="destination-card" className={cn('justify-between border-0 p-5', className)} {...props}>
      <img src={picture} alt="" className="absolute inset-0 size-full object-cover" />
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-glaze-ink via-glaze-ink/60 to-transparent" />
      <Button
        size="icon"
        variant="dark-surface"
        aria-label={saved ? '取消收藏' : '收藏'}
        aria-pressed={saved}
        className="relative ms-auto bg-glaze-ink/45 hover:bg-glaze-ink/60"
        onClick={() => {
          setSaved(!saved)
          onSavedChange?.(!saved)
        }}
      >
        <HeartIcon size={18} weight={saved ? 'fill' : 'bold'} />
      </Button>
      <div className="relative flex flex-col gap-4">
        <div className="flex flex-col">
          {region && <span className="text-sm">{region}</span>}
          <span className="font-glaze-display text-4xl font-semibold tracking-tight">{name}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          {price && (
            <span className="text-base font-semibold tabular-nums">
              {price}
              <span className="ms-1 text-xs font-normal">起</span>
            </span>
          )}
          <Button className="bg-glaze-n0 text-glaze-n900 hover:bg-glaze-n50" onClick={onOpen}>
            {action}
          </Button>
        </div>
      </div>
    </Tile>
  )
}
