import * as React from 'react'
import { HeartIcon, StarIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import BackpackIcon from 'kubai-icons-react/icons/backpack'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { FeatureIcon } from '@/components/ui/feature-icon'
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/components/ui/number-field'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export interface CommerceProductDetailBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Product shown on the page */
  product?: ProductDetail
  /** Whether the product is a favorite; pass it together with onFavoriteChange to control it */
  favorite?: boolean
  /** Whether the product starts as a favorite when the block manages the state itself */
  defaultFavorite?: boolean
  /** Called with the next state when the favorite button is pressed */
  onFavoriteChange?: (favorite: boolean, eventDetails: CommerceProductDetailBlockChangeEventDetails) => void
  /** Called with the chosen color, size and quantity when the add to cart button is pressed */
  onAddToCart?: (selection: ProductSelection) => void
}

export type CommerceProductDetailBlockChangeEventDetails = ChangeEventDetails<'item-press'>

export interface ProductDetail {
  name: string
  /** Formatted price */
  price: string
  /** Formatted price before the discount */
  originalPrice?: string
  rating: number
  reviewCount: number
  colors: ProductDetailColor[]
  sizes: ProductDetailSize[]
  /** Collapsible sections below the purchase buttons */
  sections: { id: string; title: string; content: string }[]
}

export interface ProductDetailColor {
  id: string
  name: string
  hue: Hue
  /** Pictures of this color; a drawn placeholder is shown without them */
  images?: string[]
}

export interface ProductDetailSize {
  id: string
  label: string
  /** Units left; 0 disables the size */
  stock: number
}

export interface ProductSelection {
  color: ProductDetailColor
  size: ProductDetailSize
  quantity: number
}

const DEFAULT_PRODUCT: ProductDetail = {
  name: '通勤双肩包',
  price: '¥459',
  originalPrice: '¥599',
  rating: 4.7,
  reviewCount: 1286,
  colors: [
    { id: 'sky', name: '雾蓝', hue: 'sky' },
    { id: 'peach', name: '陶土', hue: 'peach' },
    { id: 'mint', name: '苔绿', hue: 'mint' },
  ],
  sizes: [
    { id: '16l', label: '16L', stock: 24 },
    { id: '20l', label: '20L', stock: 3 },
    { id: '26l', label: '26L', stock: 0 },
  ],
  sections: [
    { id: 'spec', title: '规格', content: '再生尼龙面料，自重 780g，可放 16 英寸电脑和 A4 文件。' },
    { id: 'shipping', title: '配送', content: '满 ¥99 包邮，杭州发货，江浙沪次日达。' },
    { id: 'returns', title: '退换', content: '签收后 7 天内可退换，两年内免费维修拉链和背带。' },
  ],
}

/** Drawn angles used until real pictures are passed */
const PLACEHOLDER_VIEWS = ['rotate-0', '-rotate-12', 'rotate-12 scale-125', 'scale-75']

export function CommerceProductDetailBlock({
  product = DEFAULT_PRODUCT,
  favorite: favoriteProp,
  defaultFavorite = false,
  onFavoriteChange,
  onAddToCart,
  className,
  ...props
}: CommerceProductDetailBlockProps) {
  const toast = useToast()
  const [colorId, setColorId] = React.useState(product.colors[0]?.id)
  const [sizeId, setSizeId] = React.useState(product.sizes.find((size) => size.stock > 0)?.id)
  const [quantity, setQuantity] = React.useState(1)
  const [view, setView] = React.useState(0)
  const [favorite, setFavorite] = useControllableState<boolean, CommerceProductDetailBlockChangeEventDetails>(
    favoriteProp,
    defaultFavorite,
    onFavoriteChange,
  )

  const color = product.colors.find((item) => item.id === colorId) ?? product.colors[0]!
  const size = product.sizes.find((item) => item.id === sizeId)
  const palette = HUE_PALETTES[color.hue]
  const viewCount = color.images?.length ?? PLACEHOLDER_VIEWS.length

  const renderView = (index: number, iconSize: string) =>
    color.images ? (
      <img src={color.images[index]} alt="" className="size-full object-cover" />
    ) : (
      <FeatureIcon hue={color.hue} surface="none" className={cn(iconSize, 'transition-transform duration-300', PLACEHOLDER_VIEWS[index])}>
        <BackpackIcon />
      </FeatureIcon>
    )

  const addToCart = () => {
    if (!size) return
    onAddToCart?.({ color, size, quantity })
    if (!onAddToCart) {
      toast({
        title: '已加入购物车',
        description: `${color.name} · ${size.label} × ${quantity}`,
        status: 'normal',
      })
    }
  }

  return (
    <section
      data-slot="commerce-product-detail-block"
      className={cn('grid grid-cols-1 gap-4 lg:grid-cols-2', className)}
      {...props}
    >
      <Tile className="min-w-0 gap-3 p-3">
        <div
          className="grid min-h-80 flex-1 place-items-center overflow-hidden rounded-inner transition-colors duration-200"
          style={{ backgroundColor: palette[100] }}
        >
          {renderView(Math.min(view, viewCount - 1), 'size-44')}
        </div>
        <div className="grid grid-cols-4 gap-3">
          {Array.from({ length: viewCount }, (_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`第 ${index + 1} 张图`}
              aria-pressed={index === view}
              onClick={() => setView(index)}
              className={cn(
                'grid aspect-square cursor-pointer place-items-center overflow-hidden rounded-item ring-offset-2 ring-offset-glaze-n0 outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                index === view && 'ring-2 ring-glaze-n900',
              )}
              style={{ backgroundColor: palette[100] }}
            >
              {renderView(index, 'size-12')}
            </button>
          ))}
        </div>
      </Tile>

      <Tile className="min-w-0 gap-6 p-6">
        <div className="flex flex-col gap-3">
          <div className="flex items-start justify-between gap-3">
            <h3 className="m-0 font-glaze-display text-2xl font-semibold">{product.name}</h3>
            <Button
              size="icon"
              variant="secondary"
              aria-label="收藏"
              aria-pressed={favorite}
              onClick={(event) => setFavorite(!favorite, createChangeEventDetails('item-press', event))}
            >
              <HeartIcon
                size={18}
                weight={favorite ? 'fill' : 'regular'}
                style={favorite ? { color: HUE_PALETTES.coral[500] } : undefined}
              />
            </Button>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-glaze-n600">
            <StarIcon size={14} weight="fill" style={{ color: HUE_PALETTES.lemon[500] }} aria-hidden />
            <span className="font-medium text-glaze-n900">{product.rating}</span>
            <span>{product.reviewCount.toLocaleString('en-US')} 条评价</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-glaze-display text-3xl font-semibold tracking-tight">{product.price}</span>
            {product.originalPrice && <s className="text-base text-glaze-n600">{product.originalPrice}</s>}
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <span className="text-sm text-glaze-n600">
            颜色 <span className="font-medium text-glaze-n900">{color.name}</span>
          </span>
          <div className="flex gap-3" role="radiogroup" aria-label="颜色">
            {product.colors.map((item) => (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={item.id === color.id}
                aria-label={item.name}
                onClick={() => setColorId(item.id)}
                className={cn(
                  'glaze-hit-area size-8 cursor-pointer rounded-full border-2 border-glaze-n0 outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                  item.id === color.id && 'ring-2 ring-glaze-n900',
                )}
                style={{ backgroundColor: HUE_PALETTES[item.hue][500] }}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <span className="flex justify-between text-sm text-glaze-n600">
            尺寸
            {size && size.stock <= 5 && <span className="text-glaze-coral-700">仅剩 {size.stock} 件</span>}
          </span>
          <ToggleGroup
            aria-label="尺寸"
            className="self-start"
            value={sizeId ? [sizeId] : []}
            onValueChange={(value) => value[0] && setSizeId(String(value[0]))}
          >
            {product.sizes.map((item) => (
              <ToggleGroupItem key={item.id} value={item.id} disabled={item.stock === 0} className="min-w-16">
                {item.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>

        <div className="flex gap-3">
          <NumberField
            value={quantity}
            onValueChange={(value) => setQuantity(value ?? 1)}
            min={1}
            max={size?.stock ?? 1}
            className="w-32"
          >
            <NumberFieldGroup>
              <NumberFieldDecrement />
              <NumberFieldInput aria-label="数量" />
              <NumberFieldIncrement />
            </NumberFieldGroup>
          </NumberField>
          <Button className="flex-1" disabled={!size} onClick={addToCart}>
            加入购物车
          </Button>
        </div>

        <Accordion multiple defaultValue={[product.sections[0]?.id]}>
          {product.sections.map((section) => (
            <AccordionItem key={section.id} value={section.id}>
              <AccordionTrigger>{section.title}</AccordionTrigger>
              <AccordionContent>{section.content}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Tile>
    </section>
  )
}
