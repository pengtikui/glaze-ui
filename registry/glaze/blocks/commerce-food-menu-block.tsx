import * as React from 'react'
import { MinusIcon, PlusIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import CoffeeIcon from 'kubai-icons-react/icons/coffee'
import CupSodaIcon from 'kubai-icons-react/icons/cup-soda'
import NoodlesIcon from 'kubai-icons-react/icons/noodles'
import PancakeIcon from 'kubai-icons-react/icons/pancake'
import RiceBowlIcon from 'kubai-icons-react/icons/rice-bowl'
import TeapotIcon from 'kubai-icons-react/icons/teapot'
import { Button } from '@/components/ui/button'
import { CountBadge } from '@/components/ui/count-badge'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { HueTag } from '@/components/ui/hue-tag'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import type { Hue } from '@/lib/tokens'

export interface CommerceFoodMenuBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Restaurant name */
  title?: string
  /** Table number or pickup method */
  subtitle?: string
  /** Menu categories, each with its dishes */
  categories?: FoodCategory[]
  /** Quantity by dish ID; pass it together with onCartChange to control the cart */
  cart?: Record<string, number>
  /** Quantity by dish ID the cart starts with when the block manages it itself */
  defaultCart?: Record<string, number>
  /** Called with the next quantities when a dish is added or removed, or the order is placed */
  onCartChange?: (cart: Record<string, number>, eventDetails: CommerceFoodMenuBlockChangeEventDetails) => void
  /** Currency symbol before every price */
  currency?: string
  /** Called with the quantities when the order is placed */
  onOrder?: (cart: Record<string, number>, total: number) => void
}

export type CommerceFoodMenuBlockChangeEventDetails = ChangeEventDetails<'item-press'>

export interface FoodCategory {
  id: string
  /** Name on the category tab */
  label: string
  dishes: FoodDish[]
}

export interface FoodDish {
  id: string
  name: string
  /** Main ingredients */
  note?: string
  price: number
  /** Short label such as a bestseller mark */
  tag?: string
  /** Icon element drawn in the dish thumbnail */
  icon: React.ReactNode
  /** Background color of the thumbnail */
  hue: Hue
  /** Dims the dish and hides its stepper */
  soldOut?: boolean
}

const DEFAULT_CATEGORIES: FoodCategory[] = [
  {
    id: 'staple',
    label: '主食',
    dishes: [
      { id: 'beef-noodles', name: '清汤牛肉面', note: '牛腱、白萝卜、香菜', price: 32, tag: '招牌', icon: <NoodlesIcon />, hue: 'peach' },
      { id: 'rice', name: '菌菇拌饭', note: '杏鲍菇、溏心蛋', price: 28, icon: <RiceBowlIcon />, hue: 'lemon' },
      { id: 'pancake', name: '葱油饼', note: '两张', price: 12, icon: <PancakeIcon />, hue: 'coral' },
    ],
  },
  {
    id: 'drink',
    label: '饮品',
    dishes: [
      { id: 'tea', name: '桂花乌龙', note: '热，一壶', price: 26, icon: <TeapotIcon />, hue: 'mint' },
      { id: 'soda', name: '青柠气泡水', note: '少冰', price: 16, icon: <CupSodaIcon />, hue: 'aqua' },
      { id: 'coffee', name: '燕麦拿铁', note: '热', price: 24, icon: <CoffeeIcon />, hue: 'peach', soldOut: true },
    ],
  },
]

export function CommerceFoodMenuBlock({
  title = '江南小馆',
  subtitle = '堂食 · 12 号桌',
  categories = DEFAULT_CATEGORIES,
  cart: cartProp,
  defaultCart = { 'beef-noodles': 1, soda: 2 },
  onCartChange,
  currency = '¥',
  onOrder,
  className,
  ...props
}: CommerceFoodMenuBlockProps) {
  const toast = useToast()
  const [cart, setCart] = useControllableState<Record<string, number>, CommerceFoodMenuBlockChangeEventDetails>(
    cartProp,
    defaultCart,
    onCartChange,
  )
  const [active, setActive] = React.useState(categories[0]?.id)

  const dishes = categories.flatMap((category) => category.dishes)
  const ordered = dishes.filter((dish) => cart[dish.id])
  const total = ordered.reduce((sum, dish) => sum + dish.price * cart[dish.id]!, 0)
  const categoryId = React.useId()
  const category = categories.find((item) => item.id === active) ?? categories[0]!

  const change = (id: string, step: number, event: React.MouseEvent) =>
    setCart({ ...cart, [id]: Math.max(0, (cart[id] ?? 0) + step) }, createChangeEventDetails('item-press', event))

  const stepper = (dish: FoodDish) => {
    const count = cart[dish.id] ?? 0
    return (
      <div className="flex shrink-0 items-center gap-1">
        {count > 0 && (
          <>
            <Button size="icon" variant="secondary" className="size-8" aria-label={`减少 ${dish.name}`} onClick={(event) => change(dish.id, -1, event)}>
              <MinusIcon size={14} />
            </Button>
            <span className="w-6 text-center text-sm font-semibold tabular-nums">{count}</span>
          </>
        )}
        <Button size="icon" className="size-8" aria-label={`增加 ${dish.name}`} onClick={(event) => change(dish.id, 1, event)}>
          <PlusIcon size={14} />
        </Button>
      </div>
    )
  }

  return (
    <section
      data-slot="commerce-food-menu-block"
      className={cn('grid grid-cols-1 items-start gap-4 lg:grid-cols-3', className)}
      {...props}
    >
      <Tile className="min-w-0 gap-5 p-6 lg:col-span-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="m-0 text-lg font-semibold">{title}</h2>
          <span className="text-sm text-glaze-n600">{subtitle}</span>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="flex shrink-0 gap-1 sm:w-28 sm:flex-col" role="tablist" aria-label="分类">
            {categories.map((item) => {
              const count = item.dishes.reduce((sum, dish) => sum + (cart[dish.id] ?? 0), 0)
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`${categoryId}-${item.id}`}
                  aria-controls={categoryId}
                  tabIndex={item.id === category.id ? 0 : -1}
                  onKeyDown={(event) => {
                    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
                    if (!step && event.key !== 'Home' && event.key !== 'End') return
                    event.preventDefault()
                    const index = event.key === 'Home' ? 0 : event.key === 'End' ? categories.length - 1
                      : (categories.indexOf(item) + (step ?? 0) + categories.length) % categories.length
                    const next = categories[index]!
                    setActive(next.id)
                    document.getElementById(`${categoryId}-${next.id}`)?.focus()
                  }}
                  aria-selected={item.id === category.id}
                  onClick={() => setActive(item.id)}
                  className={cn(
                    'glaze-hit-area flex h-10 cursor-pointer items-center justify-between gap-2 rounded-control px-3.5 text-sm font-medium text-glaze-n600 outline-none hover:bg-glaze-n25 focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                    item.id === category.id && 'bg-glaze-n25 text-glaze-n900',
                  )}
                >
                  {item.label}
                  {count > 0 && <CountBadge count={count} />}
                </button>
              )
            })}
          </div>
          <div role="tabpanel" id={categoryId} aria-labelledby={`${categoryId}-${category.id}`} className="min-w-0 flex-1">
            <ul className="m-0 flex min-w-0 flex-1 list-none flex-col gap-4 p-0">
              {category.dishes.map((dish) => (
                <li key={dish.id} className="flex items-center gap-3 sm:gap-4">
                  <FeatureIcon hue={dish.hue} className="size-14 rounded-inner sm:size-18">{dish.icon}</FeatureIcon>
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="flex flex-wrap items-center gap-x-2">
                      <span className="text-base font-semibold">{dish.name}</span>
                      {dish.tag && (
                        <HueTag hue="coral" size="xs">
                          {dish.tag}
                        </HueTag>
                      )}
                    </span>
                    {dish.note && <span className="truncate text-sm text-glaze-n600">{dish.note}</span>}
                    <span className="text-sm font-semibold tabular-nums">
                      {currency}
                      {dish.price}
                    </span>
                  </div>
                  {dish.soldOut ? <span className="text-sm text-glaze-n600">售罄</span> : stepper(dish)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Tile>

      <Tile className="min-w-0 gap-4 p-6">
        <h2 className="m-0 text-lg font-semibold">已点</h2>
        {ordered.length === 0 ? (
          <div className="grid h-32 place-items-center text-sm text-glaze-n600">还没有点菜</div>
        ) : (
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {ordered.map((dish) => (
              <li key={dish.id} className="flex items-center justify-between gap-3">
                <span className="flex min-w-0 flex-col">
                  <span className="truncate text-sm font-medium">{dish.name}</span>
                  <span className="text-sm text-glaze-n600 tabular-nums">
                    {currency}
                    {dish.price * cart[dish.id]!}
                  </span>
                </span>
                {stepper(dish)}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-2 flex items-center justify-between gap-3">
          <span className="font-glaze-display text-2xl font-semibold tracking-tight tabular-nums">
            {currency}
            {total}
          </span>
          <Button
            disabled={total === 0}
            onClick={(event) => {
              onOrder?.(cart, total)
              if (!onOrder) toast({ title: '已下单', description: `${currency}${total}`, status: 'normal' })
              setCart({}, createChangeEventDetails('item-press', event))
            }}
          >
            下单
          </Button>
        </div>
      </Tile>
    </section>
  )
}
