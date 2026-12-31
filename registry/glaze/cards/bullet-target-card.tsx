import { cn } from 'cn'
import { BulletChart, type BulletItem } from '@/components/ui/bullet-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue } from '@/lib/tokens'

export interface BulletTargetCardProps extends CardTileProps<'w' | 't' | 'f'> {
  /** Card title */
  title: string
  /** Subtitle (period or metric definition) */
  subtitle?: string
  /** Bullet chart metrics */
  items: readonly BulletItem[]
  /** Default progress bar hue */
  hue?: Hue
}

export function BulletTargetCard({
  title,
  subtitle,
  items,
  hue = 'accent',
  size = 'w',
  tone = 'white',
  className,
  ...props
}: BulletTargetCardProps) {
  const theme = TILE_THEMES[tone]

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="bullet-target-card"
      className={cn('justify-start gap-4', className)}
      {...props}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="font-glaze-display text-base font-semibold">{title}</div>
        {subtitle && (
          <div className="text-sm" style={{ color: theme.soft }}>
            {subtitle}
          </div>
        )}
      </div>

      <BulletChart items={items} hue={hue} tone={tone} className={cn(size === 't' && 'flex-1 justify-evenly')} />
    </Tile>
  )
}
