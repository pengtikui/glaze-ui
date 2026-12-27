import * as React from 'react'
import { ArrowCounterClockwiseIcon, BagIcon, CheckIcon, ForkKnifeIcon, MinusIcon, PlusIcon, TrashIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import AvocadoIcon from 'kubai-icons-react/icons/avocado'
import CakeIcon from 'kubai-icons-react/icons/cake'
import CoffeeIcon from 'kubai-icons-react/icons/coffee'
import CroissantIcon from 'kubai-icons-react/icons/croissant'
import CupSodaIcon from 'kubai-icons-react/icons/cup-soda'
import DonutIcon from 'kubai-icons-react/icons/donut'
import FishIcon from 'kubai-icons-react/icons/fish'
import IceCreamIcon from 'kubai-icons-react/icons/ice-cream'
import LeafIcon from 'kubai-icons-react/icons/leaf'
import NoodlesIcon from 'kubai-icons-react/icons/noodles'
import PuddingIcon from 'kubai-icons-react/icons/pudding'
import SandwichIcon from 'kubai-icons-react/icons/sandwich'
import SoupIcon from 'kubai-icons-react/icons/soup'
import TeapotIcon from 'kubai-icons-react/icons/teapot'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { Drawer, DrawerBody, DrawerContent, DrawerFooter, DrawerHeader, DrawerTitle } from '@/components/ui/drawer'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { SCENES } from '@/lib/scenes'
import { HUE_PALETTES, type PastelHue } from '@/lib/tokens'

type CategoryId = 'noodles' | 'light' | 'drinks' | 'sweets'
type Service = 'here' | 'togo'

interface Food {
  id: string
  category: CategoryId
  name: string
  note: string
  price: number
  hue: PastelHue
  icon: React.ReactNode
  /** Shown edge to edge; dishes without a photo use their icon */
  photo?: string
  soldOut?: boolean
}

interface OrderLine {
  key: string
  food: Food
  size: string
  extras: string[]
  quantity: number
}

const CATEGORIES: { id: CategoryId; label: string; hue: PastelHue; icon: React.ReactNode }[] = [
  { id: 'noodles', label: '面', hue: 'coral', icon: <NoodlesIcon /> },
  { id: 'light', label: '轻食', hue: 'mint', icon: <LeafIcon /> },
  { id: 'drinks', label: '饮品', hue: 'peach', icon: <CoffeeIcon /> },
  { id: 'sweets', label: '甜品', hue: 'rose', icon: <CakeIcon /> },
]

const FOODS: Food[] = [
  { id: 'beef', category: 'noodles', name: '红烧牛腩面', note: '牛腩炖四小时', price: 38, hue: 'coral', icon: <NoodlesIcon />, photo: SCENES.noodles },
  { id: 'fish', category: 'noodles', name: '酸菜鱼面', note: '酸辣', price: 36, hue: 'lemon', icon: <FishIcon /> },
  { id: 'broth', category: 'noodles', name: '菌菇汤面', note: '素食', price: 28, hue: 'peach', icon: <SoupIcon /> },
  { id: 'salad', category: 'light', name: '溏心蛋沙拉', note: '320 千卡', price: 32, hue: 'mint', icon: <LeafIcon />, photo: SCENES.dish },
  { id: 'avocado', category: 'light', name: '牛油果碗', note: '410 千卡', price: 35, hue: 'lemon', icon: <AvocadoIcon /> },
  { id: 'sandwich', category: 'light', name: '烤鸡三明治', note: '460 千卡', price: 29, hue: 'peach', icon: <SandwichIcon /> },
  { id: 'latte', category: 'drinks', name: '燕麦拿铁', note: '热 / 冰', price: 24, hue: 'peach', icon: <CoffeeIcon />, photo: SCENES.coffee },
  { id: 'tea', category: 'drinks', name: '桂花乌龙', note: '一壶', price: 22, hue: 'lemon', icon: <TeapotIcon /> },
  { id: 'soda', category: 'drinks', name: '杨梅气泡水', note: '冰', price: 18, hue: 'rose', icon: <CupSodaIcon /> },
  { id: 'cake', category: 'sweets', name: '草莓蛋糕', note: '每天现做', price: 26, hue: 'rose', icon: <CakeIcon />, photo: SCENES.cake },
  { id: 'pudding', category: 'sweets', name: '焦糖布丁', note: '冷藏', price: 16, hue: 'lemon', icon: <PuddingIcon /> },
  { id: 'icecream', category: 'sweets', name: '开心果冰淇淋', note: '单球', price: 15, hue: 'mint', icon: <IceCreamIcon /> },
  { id: 'croissant', category: 'sweets', name: '黄油可颂', note: '下午 4 点再出炉', price: 14, hue: 'peach', icon: <CroissantIcon />, soldOut: true },
  { id: 'donut', category: 'sweets', name: '肉桂甜甜圈', note: '两个', price: 18, hue: 'coral', icon: <DonutIcon /> },
]

const SIZES = [
  { label: '小份', extra: -4 },
  { label: '标准', extra: 0 },
  { label: '大份', extra: 6 },
]

const EXTRAS: Record<CategoryId, { label: string; price: number }[]> = {
  noodles: [
    { label: '加面', price: 4 },
    { label: '溏心蛋', price: 5 },
    { label: '双份牛腩', price: 14 },
    { label: '不要香菜', price: 0 },
  ],
  light: [
    { label: '鸡胸肉', price: 9 },
    { label: '牛油果', price: 8 },
    { label: '酱汁分开', price: 0 },
    { label: '餐具一份', price: 0 },
  ],
  drinks: [
    { label: '加冰', price: 0 },
    { label: '少糖', price: 0 },
    { label: '浓缩一份', price: 5 },
    { label: '自带杯', price: -3 },
  ],
  sweets: [
    { label: '加热', price: 0 },
    { label: '香草冰淇淋', price: 9 },
    { label: '蜡烛', price: 2 },
    { label: '两把叉子', price: 0 },
  ],
}

const RESET_SECONDS = 15
const money = (value: number) => `¥${value}`

function unitPrice(food: Food, size: string, extras: string[]) {
  const sizeExtra = SIZES.find((item) => item.label === size)?.extra ?? 0
  return EXTRAS[food.category]
    .filter((item) => extras.includes(item.label))
    .reduce((sum, item) => sum + item.price, food.price + sizeExtra)
}

const lineTotal = (line: OrderLine) => unitPrice(line.food, line.size, line.extras) * line.quantity

/** Whole tile in the dish's color; dishes with a photo take two columns */
function FoodTile({ food, count, onPick }: { food: Food; count: number; onPick: () => void }) {
  return (
    <button
      type="button"
      disabled={food.soldOut}
      onClick={onPick}
      className={cn(
        'group relative flex min-h-60 cursor-pointer flex-col justify-end overflow-hidden rounded-tile text-start outline-none focus-visible:ring-4 focus-visible:ring-glaze-accent-500 disabled:cursor-not-allowed disabled:opacity-50',
        food.photo && 'min-h-80 sm:col-span-2',
      )}
      style={{ backgroundColor: HUE_PALETTES[food.hue][100], color: HUE_PALETTES[food.hue][900] }}
    >
      {food.photo ? (
        <img
          src={food.photo}
          alt=""
          className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
        />
      ) : (
        <FeatureIcon hue={food.hue} surface="none" className="absolute -top-2 -end-4 size-44" aria-hidden>
          {food.icon}
        </FeatureIcon>
      )}
      <span
        className={cn(
          'relative flex items-end justify-between gap-3 p-5',
          food.photo && 'glaze-on-dark m-3 rounded-inner bg-glaze-ink/80 px-5 py-4 text-glaze-n0',
        )}
      >
        <span className="flex min-w-0 flex-col">
          <span className="text-sm opacity-80">{food.soldOut ? '售完' : food.note}</span>
          <span className="font-glaze-display text-2xl font-semibold tracking-tight">{food.name}</span>
        </span>
        <span className="text-3xl font-bold tracking-tight">{money(food.price)}</span>
      </span>
      {count > 0 && (
        <span className="absolute top-4 start-4 flex size-12 items-center justify-center rounded-full bg-glaze-inverse text-xl font-semibold text-glaze-on-inverse">
          {count}
        </span>
      )}
    </button>
  )
}

function Stepper({ value, label, onChange }: { value: number; label: string; onChange: (value: number) => void }) {
  return (
    <span className="flex shrink-0 items-center gap-1">
      <Button size="icon" variant="secondary" className="size-14" aria-label={`减少${label}`} onClick={() => onChange(value - 1)}>
        <MinusIcon size={22} weight="bold" />
      </Button>
      <span className="w-10 text-center text-2xl font-semibold" aria-live="polite">
        {value}
      </span>
      <Button size="icon" variant="secondary" className="size-14" aria-label={`增加${label}`} onClick={() => onChange(value + 1)}>
        <PlusIcon size={22} weight="bold" />
      </Button>
    </span>
  )
}

/** Touch kiosk: attract screen, menu framed by a dark rail and order strip, then a big order number */
export function KioskOrderPage() {
  const [screen, setScreen] = React.useState<'start' | 'menu' | 'done'>('start')
  const [service, setService] = React.useState<Service>('here')
  const [category, setCategory] = React.useState<CategoryId>('noodles')
  const [lines, setLines] = React.useState<OrderLine[]>([])
  const [food, setFood] = React.useState<Food | null>(null)
  const [customizing, setCustomizing] = React.useState(false)
  const [size, setSize] = React.useState(SIZES[1]!.label)
  const [extras, setExtras] = React.useState<string[]>([])
  const [quantity, setQuantity] = React.useState(1)
  const [reviewOpen, setReviewOpen] = React.useState(false)
  const [orderNo, setOrderNo] = React.useState(27)
  const [seconds, setSeconds] = React.useState(RESET_SECONDS)

  const count = lines.reduce((sum, line) => sum + line.quantity, 0)
  const total = lines.reduce((sum, line) => sum + lineTotal(line), 0)

  const start = (next: Service) => {
    setService(next)
    setScreen('menu')
  }

  const restart = React.useCallback(() => {
    setLines([])
    setCategory('noodles')
    setReviewOpen(false)
    setScreen('start')
  }, [])

  // The finish screen hands the kiosk over to the next guest by itself
  React.useEffect(() => {
    if (screen !== 'done') return
    if (seconds === 0) {
      restart()
      return
    }
    const timer = window.setTimeout(() => setSeconds((value) => value - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [screen, seconds, restart])

  const customize = (next: Food) => {
    setFood(next)
    setSize(SIZES[1]!.label)
    setExtras([])
    setQuantity(1)
    setCustomizing(true)
  }

  const addToOrder = () => {
    if (!food) return
    const key = [food.id, size, ...[...extras].sort()].join('|')
    setLines((current) =>
      current.some((line) => line.key === key)
        ? current.map((line) => (line.key === key ? { ...line, quantity: line.quantity + quantity } : line))
        : [...current, { key, food, size, extras, quantity }],
    )
    setCustomizing(false)
  }

  const changeLine = (key: string, next: number) => {
    const rest = lines
      .map((line) => (line.key === key ? { ...line, quantity: next } : line))
      .filter((line) => line.quantity > 0)
    setLines(rest)
    if (rest.length === 0) setReviewOpen(false)
  }

  const pay = () => {
    setReviewOpen(false)
    setOrderNo((value) => value + 1)
    setSeconds(RESET_SECONDS)
    setScreen('done')
  }

  if (screen === 'start') {
    return (
      <main className="glaze-accent-peach grid min-h-svh grid-cols-1 grid-rows-[minmax(16rem,1fr)_auto] bg-glaze-coral-100 text-glaze-coral-900 lg:grid-cols-[1.1fr_1fr] lg:grid-rows-1">
        <div className="grid min-h-0 grid-cols-2 grid-rows-2 contain-size">
          {[SCENES.noodles, SCENES.coffee, SCENES.cake, SCENES.dish].map((photo) => (
            <img key={photo} src={photo} alt="" className="size-full min-h-0 object-cover" />
          ))}
        </div>
        <div className="flex flex-col justify-between gap-12 p-6 sm:p-12">
          <span className="text-2xl font-semibold">小满食堂</span>
          <h1 className="m-0 font-glaze-display text-6xl font-semibold tracking-tight sm:text-7xl xl:text-8xl">
            今天
            <br />
            吃点什么
          </h1>
          <div className="grid grid-cols-2 gap-4">
            {(
              [
                { id: 'here', label: '堂食', icon: ForkKnifeIcon },
                { id: 'togo', label: '外带', icon: BagIcon },
              ] as const
            ).map(({ id, label, icon: Icon }) => (
              <Button
                key={id}
                onClick={() => start(id)}
                className="h-40 flex-col rounded-tile text-3xl font-semibold"
              >
                <Icon size={44} />
                {label}
              </Button>
            ))}
          </div>
        </div>
      </main>
    )
  }

  if (screen === 'done') {
    return (
      <main className="glaze-accent-peach flex min-h-svh flex-col items-center justify-between gap-10 bg-glaze-lemon-300 p-6 text-center text-glaze-lemon-900 sm:p-12">
        <span className="text-2xl font-semibold">{service === 'here' ? '堂食 · 叫号后到 2 号窗口' : '外带 · 叫号后到取餐架'}</span>
        <div className="flex flex-col items-center gap-2" role="status">
          <h1 className="m-0 text-3xl font-semibold">取餐号</h1>
          <span className="font-glaze-display text-9xl font-bold tracking-tight">A{String(orderNo).padStart(3, '0')}</span>
          <span className="text-2xl">约 8 分钟</span>
        </div>
        <Button onClick={restart} className="h-16 px-10 text-xl">
          完成 · {seconds} 秒
        </Button>
      </main>
    )
  }

  const visible = FOODS.filter((item) => item.category === category)
  const current = CATEGORIES.find((item) => item.id === category)!

  return (
    <div className="glaze-accent-peach flex h-svh flex-col bg-glaze-ink text-glaze-n900">
      <div className="flex min-h-0 flex-1">
        <nav aria-label="分类" className="glaze-on-dark flex w-20 shrink-0 flex-col gap-2 overflow-y-auto p-2 text-glaze-n0 sm:w-36 sm:p-3">
          {CATEGORIES.map((item) => {
            const active = item.id === category
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'true' : undefined}
                onClick={() => setCategory(item.id)}
                className={cn(
                  'flex min-h-24 shrink-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-tile text-base font-semibold outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-300 sm:min-h-32 sm:text-xl',
                  !active && 'hover:bg-glaze-n0/10',
                )}
                style={active ? { backgroundColor: HUE_PALETTES[item.hue][100], color: HUE_PALETTES[item.hue][900] } : undefined}
              >
                <FeatureIcon hue={item.hue} surface="none" onTone={active ? item.hue : 'ink'} className="size-10 sm:size-14">
                  {item.icon}
                </FeatureIcon>
                {item.label}
              </button>
            )
          })}
          <Button variant="dark-surface" className="mt-auto h-16 flex-col gap-1 rounded-inner px-2 text-xs" onClick={restart}>
            <ArrowCounterClockwiseIcon size={20} />
            重来
          </Button>
        </nav>

        <main className="min-w-0 flex-1 overflow-y-auto rounded-s-tile bg-glaze-peach-50 p-4 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight sm:text-5xl">{current.label}</h1>
            <Button
              variant="soft"
              className="h-14 px-6 text-lg"
              onClick={() => setService(service === 'here' ? 'togo' : 'here')}
            >
              {service === 'here' ? <ForkKnifeIcon size={22} /> : <BagIcon size={22} />}
              {service === 'here' ? '堂食' : '外带'}
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((item) => (
              <FoodTile
                key={item.id}
                food={item}
                count={lines.filter((line) => line.food.id === item.id).reduce((sum, line) => sum + line.quantity, 0)}
                onPick={() => customize(item)}
              />
            ))}
          </div>
        </main>
      </div>

      <footer className="glaze-on-dark flex shrink-0 items-center gap-3 p-3 text-glaze-n0 sm:gap-5 sm:p-4">
        <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto max-sm:hidden">
          {lines.length === 0 && <span className="py-5 ps-2 text-lg text-glaze-n400">还没有点餐</span>}
          {lines.map((line) => (
            <button
              key={line.key}
              type="button"
              onClick={() => setReviewOpen(true)}
              className="flex h-16 shrink-0 cursor-pointer items-center gap-3 rounded-inner px-4 outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-300"
              style={{ backgroundColor: HUE_PALETTES[line.food.hue][100], color: HUE_PALETTES[line.food.hue][900] }}
            >
              <span className="text-2xl font-semibold">{line.quantity}</span>
              <span className="flex flex-col text-start">
                <span className="text-base font-semibold">{line.food.name}</span>
                <span className="text-sm">{line.size}</span>
              </span>
            </button>
          ))}
        </div>
        <span className="flex flex-col max-sm:flex-1">
          <span className="text-sm text-glaze-n400">{count} 份</span>
          <span className="text-3xl font-bold tracking-tight">{money(total)}</span>
        </span>
        <Button
          disabled={count === 0}
          onClick={() => setReviewOpen(true)}
          className="h-16 bg-glaze-accent-300 px-8 text-xl font-semibold text-glaze-accent-900 hover:bg-glaze-accent-100 sm:px-12"
        >
          下单
        </Button>
      </footer>

      <Dialog open={customizing} onOpenChange={setCustomizing}>
        <DialogContent className="max-w-3xl overflow-hidden p-0">
          {food && (
            <>
              <div
                className="flex h-40 items-end justify-between overflow-hidden p-6"
                style={{ backgroundColor: HUE_PALETTES[food.hue][100], color: HUE_PALETTES[food.hue][900] }}
              >
                <DialogTitle className="text-3xl tracking-tight text-current sm:text-4xl">{food.name}</DialogTitle>
                <FeatureIcon hue={food.hue} surface="none" className="size-32 sm:me-12" aria-hidden>
                  {food.icon}
                </FeatureIcon>
              </div>
              <div className="flex flex-col gap-4 p-4 sm:p-6">
                <div role="group" aria-label="份量" className="grid grid-cols-3 gap-3">
                  {SIZES.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      aria-pressed={size === item.label}
                      onClick={() => setSize(item.label)}
                      className="flex h-24 cursor-pointer flex-col items-center justify-center rounded-inner bg-glaze-n25 text-xl font-semibold outline-none focus-visible:ring-4 focus-visible:ring-glaze-accent-500 aria-pressed:bg-glaze-inverse aria-pressed:text-glaze-on-inverse"
                    >
                      {item.label}
                      <span className="text-base font-normal">{money(food.price + item.extra)}</span>
                    </button>
                  ))}
                </div>
                <div role="group" aria-label="加料" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {EXTRAS[food.category].map((item) => {
                    const on = extras.includes(item.label)
                    return (
                      <button
                        key={item.label}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setExtras(on ? extras.filter((label) => label !== item.label) : [...extras, item.label])}
                        className="flex h-16 cursor-pointer items-center gap-3 rounded-inner bg-glaze-n25 px-5 text-start text-lg font-medium outline-none focus-visible:ring-4 focus-visible:ring-glaze-accent-500 aria-pressed:bg-glaze-accent-100 aria-pressed:text-glaze-accent-900"
                      >
                        <span className="flex-1">{item.label}</span>
                        {item.price !== 0 && <span>{item.price > 0 ? `+${money(item.price)}` : `-${money(-item.price)}`}</span>}
                        {on && <CheckIcon size={22} weight="bold" aria-hidden />}
                      </button>
                    )
                  })}
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Stepper value={quantity} label={food.name} onChange={(next) => setQuantity(Math.max(1, next))} />
                  <Button className="h-16 min-w-52 flex-1 text-xl font-semibold" onClick={addToOrder}>
                    加入 {money(unitPrice(food, size, extras) * quantity)}
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Drawer open={reviewOpen} onOpenChange={setReviewOpen}>
        <DrawerContent className="sm:w-140">
          <DrawerHeader>
            <DrawerTitle className="text-3xl tracking-tight">
              {service === 'here' ? '堂食' : '外带'} · {count} 份
            </DrawerTitle>
          </DrawerHeader>
          <DrawerBody className="flex flex-col gap-3">
            {lines.map((line) => (
              <div key={line.key} className="flex flex-wrap items-center justify-between gap-3 rounded-inner bg-glaze-n25 p-4">
                <span className="flex min-w-0 flex-col">
                  <span className="text-xl font-semibold">{line.food.name}</span>
                  <span className="text-base text-glaze-n600">{[line.size, ...line.extras].join(' · ')}</span>
                  <span className="text-lg font-medium">{money(lineTotal(line))}</span>
                </span>
                {line.quantity > 1 ? (
                  <Stepper value={line.quantity} label={line.food.name} onChange={(next) => changeLine(line.key, next)} />
                ) : (
                  <span className="flex items-center gap-1">
                    <Button size="icon" variant="danger" className="size-14" aria-label={`删除${line.food.name}`} onClick={() => changeLine(line.key, 0)}>
                      <TrashIcon size={22} />
                    </Button>
                    <span className="w-10 text-center text-2xl font-semibold">1</span>
                    <Button size="icon" variant="secondary" className="size-14" aria-label={`增加${line.food.name}`} onClick={() => changeLine(line.key, 2)}>
                      <PlusIcon size={22} weight="bold" />
                    </Button>
                  </span>
                )}
              </div>
            ))}
          </DrawerBody>
          <DrawerFooter>
            <Button className="h-16 w-full text-xl font-semibold" onClick={pay}>
              扫码支付 {money(total)}
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  )
}
