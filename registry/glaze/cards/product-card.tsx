import * as React from 'react'
import { HeartIcon, StarIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type Hue } from '@/lib/tokens'

export interface ProductCardProps extends CardTileProps<'w' | 't' | 'l'> {
  /** Name of the product */
  name: string
  /** Price with its currency */
  price: string
  /** Price before the discount */
  originalPrice?: string
  /** Average score and number of reviews */
  rating?: { score: number; count: string }
  /** Picture per color; the area behind it follows the color */
  colors: ProductColor[]
  /** Called with the selected color when the add to cart button is clicked */
  onAddToCart?: (color: ProductColor) => void
  /** Called with the new state when the favorite button is toggled */
  onFavoriteChange?: (favorite: boolean) => void
}

export interface ProductColor {
  name: string
  hue: Hue
  /** Photo or illustration of the product in this color */
  media: React.ReactNode
}

export function ProductCard({
  name,
  price,
  originalPrice,
  rating,
  colors,
  onAddToCart,
  onFavoriteChange,
  size = 't',
  tone = 'white',
  className,
  ...props
}: ProductCardProps) {
  const theme = TILE_THEMES[tone]
  const [selected, setSelected] = React.useState(0)
  const [favorite, setFavorite] = React.useState(false)
  const color = colors[selected]!

  const wide = size === 'w'

  return (
    <Tile size={size} tone={tone} data-slot="product-card" className={cn('@container', className)} {...props}>
      <div className={cn('flex flex-1 flex-col gap-4', wide && '@sm:flex-row')}>
        <div
          className={cn(
            'relative -m-3 mb-0 grid min-h-44 flex-1 place-items-center overflow-hidden rounded-inner transition-colors duration-200',
            wide && '@sm:me-2 @sm:-mb-3 @sm:w-52 @sm:flex-none',
          )}
          style={{ backgroundColor: HUE_PALETTES[color.hue][100] }}
        >
          {color.media}
          <Button
            size="icon"
            variant="ghost"
            className="absolute top-2 right-2"
            aria-label="收藏"
            aria-pressed={favorite}
            onClick={() => {
              setFavorite(!favorite)
              onFavoriteChange?.(!favorite)
            }}
          >
            <HeartIcon
              size={18}
              weight={favorite ? 'fill' : 'regular'}
              style={favorite ? { color: HUE_PALETTES.coral[500] } : undefined}
            />
          </Button>
        </div>

        <div className={cn('flex flex-col gap-4', wide && '@sm:min-w-0 @sm:flex-1 @sm:justify-between')}>
          <div className="flex flex-col gap-2">
            <div className="flex items-start justify-between gap-3">
              <span className="line-clamp-2 text-base font-semibold">{name}</span>
              {rating && (
                <span className="flex shrink-0 items-center gap-1 text-sm text-(--tile-soft)">
                  <StarIcon size={14} weight="fill" style={{ color: HUE_PALETTES.lemon[500] }} aria-hidden />
                  {rating.score} ({rating.count})
                </span>
              )}
            </div>
            <div className="flex items-center gap-2" role="radiogroup" aria-label="颜色">
              {colors.map((c, i) => (
                <button
                  key={c.name}
                  type="button"
                  role="radio"
                  aria-checked={i === selected}
                  aria-label={c.name}
                  onClick={() => setSelected(i)}
                  className={cn(
                    'glaze-hit-area size-6 cursor-pointer rounded-full border-2 border-(--tile-bg) outline-none [--glaze-hit-size:32px] focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                    i === selected && 'ring-2 ring-(--tile-ink)',
                  )}
                  style={{ backgroundColor: HUE_PALETTES[c.hue][500] }}
                />
              ))}
              <span className="ms-1 text-sm text-(--tile-soft)">{color.name}</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="flex min-w-0 items-baseline gap-1.5">
              <span className="text-xl font-semibold tracking-tight">{price}</span>
              {originalPrice && <s className="truncate text-sm text-(--tile-soft)">{originalPrice}</s>}
            </span>
            <Button variant={theme.dark ? 'dark-surface' : 'primary'} onClick={() => onAddToCart?.(color)}>
              加入购物车
            </Button>
          </div>
        </div>
      </div>
    </Tile>
  )
}
