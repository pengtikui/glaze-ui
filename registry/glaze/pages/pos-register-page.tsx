import * as React from 'react'
import { BackspaceIcon, BarcodeIcon, MinusIcon, PauseCircleIcon, PlusIcon, TrashIcon, UserCircleIcon } from '@phosphor-icons/react'
import BagelIcon from 'kubai-icons-react/icons/bagel'
import BreadIcon from 'kubai-icons-react/icons/bread'
import CakeIcon from 'kubai-icons-react/icons/cake'
import CoffeeIcon from 'kubai-icons-react/icons/coffee'
import CookieIcon from 'kubai-icons-react/icons/cookie'
import CroissantIcon from 'kubai-icons-react/icons/croissant'
import CupSodaIcon from 'kubai-icons-react/icons/cup-soda'
import DonutIcon from 'kubai-icons-react/icons/donut'
import MilkIcon from 'kubai-icons-react/icons/milk'
import MuffinIcon from 'kubai-icons-react/icons/muffin'
import PieIcon from 'kubai-icons-react/icons/pie'
import SandwichIcon from 'kubai-icons-react/icons/sandwich'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Dialog, DialogBody, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { PRESS_CLASS } from '@/lib/motion'
import type { Hue } from '@/lib/tokens'

type Category = 'all' | 'bread' | 'cake' | 'drink'

interface Product {
  code: string
  name: string
  price: number
  category: Exclude<Category, 'all'>
  icon: React.ReactNode
  stock: number
}

const CATEGORIES: { value: Category; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'bread', label: '面包' },
  { value: 'cake', label: '甜点' },
  { value: 'drink', label: '饮品' },
]

const CATEGORY_HUES: Record<Product['category'], Hue> = { bread: 'peach', cake: 'rose', drink: 'sky' }

const PRODUCTS: Product[] = [
  { code: '6901', name: '黄油可颂', price: 14, category: 'bread', icon: <CroissantIcon />, stock: 18 },
  { code: '6902', name: '乡村酸种', price: 32, category: 'bread', icon: <BreadIcon />, stock: 6 },
  { code: '6903', name: '芝麻贝果', price: 12, category: 'bread', icon: <BagelIcon />, stock: 21 },
  { code: '6904', name: '金枪鱼三明治', price: 26, category: 'bread', icon: <SandwichIcon />, stock: 9 },
  { code: '6911', name: '蓝莓玛芬', price: 16, category: 'cake', icon: <MuffinIcon />, stock: 12 },
  { code: '6912', name: '肉桂甜甜圈', price: 13, category: 'cake', icon: <DonutIcon />, stock: 0 },
  { code: '6913', name: '海盐曲奇', price: 9, category: 'cake', icon: <CookieIcon />, stock: 34 },
  { code: '6914', name: '巴斯克蛋糕', price: 28, category: 'cake', icon: <CakeIcon />, stock: 4 },
  { code: '6915', name: '苹果派', price: 22, category: 'cake', icon: <PieIcon />, stock: 7 },
  { code: '6921', name: '拿铁', price: 24, category: 'drink', icon: <CoffeeIcon />, stock: 99 },
  { code: '6922', name: '柠檬气泡水', price: 18, category: 'drink', icon: <CupSodaIcon />, stock: 40 },
  { code: '6923', name: '鲜牛奶', price: 12, category: 'drink', icon: <MilkIcon />, stock: 25 },
]

type Ticket = Record<string, number>

const MEMBER_RATE = 0.95
const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '00', '0', 'back']

const money = (value: number) => `¥${value.toFixed(2)}`

export function PosRegisterPage() {
  const toast = useToast()
  const [category, setCategory] = React.useState<Category>('all')
  const [query, setQuery] = React.useState('')
  const [ticket, setTicket] = React.useState<Ticket>({ '6901': 2, '6921': 1 })
  const [held, setHeld] = React.useState<Ticket | null>(null)
  const [member, setMember] = React.useState(false)
  const [cashOpen, setCashOpen] = React.useState(false)
  const [received, setReceived] = React.useState('')
  const [orderNo, setOrderNo] = React.useState(87)

  const lines = PRODUCTS.filter((product) => ticket[product.code])
  const count = lines.reduce((sum, product) => sum + ticket[product.code]!, 0)
  const subtotal = lines.reduce((sum, product) => sum + product.price * ticket[product.code]!, 0)
  const total = member ? subtotal * MEMBER_RATE : subtotal
  const change = Number(received) - total
  const visible = PRODUCTS.filter(
    (product) =>
      (category === 'all' || product.category === category) &&
      (product.name.includes(query.trim()) || product.code.includes(query.trim())),
  )

  const setQuantity = (product: Product, quantity: number) => {
    if (quantity > product.stock) {
      toast({ title: `${product.name}只剩 ${product.stock} 件`, status: 'warning' })
      return
    }
    setTicket((prev) => {
      const next = { ...prev, [product.code]: quantity }
      if (quantity <= 0) delete next[product.code]
      return next
    })
  }

  // A scanner types the code and presses Enter
  const scan = (event: React.SubmitEvent) => {
    event.preventDefault()
    const product = PRODUCTS.find((item) => item.code === query.trim()) ?? visible[0]
    if (!product || !query.trim()) return
    setQuantity(product, (ticket[product.code] ?? 0) + 1)
    setQuery('')
  }

  const finish = (method: string) => {
    toast({ title: `${method}收款 ${money(total)}`, description: `A${orderNo} · ${count} 件`, status: 'normal' })
    setTicket({})
    setMember(false)
    setCashOpen(false)
    setReceived('')
    setOrderNo(orderNo + 1)
  }

  const swapHeld = () => {
    setHeld(count ? ticket : null)
    setTicket(held ?? {})
  }

  const press = (key: string) =>
    setReceived((prev) => (key === 'back' ? prev.slice(0, -1) : (prev + key).replace(/^0+/, '').slice(0, 5)))

  return (
    <div className="glaze-accent-peach flex min-h-screen flex-col gap-4 bg-glaze-canvas p-4 text-glaze-n900 lg:h-screen lg:flex-row">
      <main className="flex min-w-0 flex-1 flex-col gap-4">
        <header className="flex flex-wrap items-center gap-3">
          <h1 className="m-0 me-auto font-glaze-display text-2xl font-semibold tracking-tight">禾木烘焙</h1>
          <span className="text-sm text-glaze-n600">2 号机 · 秦小满</span>
          <form onSubmit={scan} className="w-full sm:w-64">
            <InputGroup surface="white">
              <InputGroupAddon>
                <BarcodeIcon size={18} />
              </InputGroupAddon>
              <InputGroupInput
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="扫码或搜索"
                aria-label="扫码或搜索商品"
              />
            </InputGroup>
          </form>
        </header>

        <SegmentedControl<Category>
          className="max-w-full self-start"
          value={category}
          onValueChange={setCategory}
          options={CATEGORIES}
        />

        <div className="-m-1 grid min-h-0 flex-1 auto-rows-max grid-cols-2 gap-3 overflow-y-auto p-1 sm:grid-cols-3 xl:grid-cols-4">
          {visible.map((product) => {
            const quantity = ticket[product.code] ?? 0
            const soldOut = product.stock === 0
            return (
              <button
                key={product.code}
                type="button"
                disabled={soldOut}
                onClick={() => setQuantity(product, quantity + 1)}
                className={cn(
                  'flex min-h-40 cursor-pointer flex-col justify-between gap-4 rounded-tile border-0 bg-glaze-n0 p-4 text-start text-glaze-n900 outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500 disabled:cursor-not-allowed disabled:opacity-45',
                  PRESS_CLASS,
                )}
              >
                <span className="flex items-start justify-between">
                  <FeatureIcon hue={CATEGORY_HUES[product.category]} surface="tinted" size="xl">
                    {product.icon}
                  </FeatureIcon>
                  {quantity > 0 && (
                    <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-glaze-inverse px-2 text-sm font-medium text-glaze-on-inverse tabular-nums">
                      {quantity}
                    </span>
                  )}
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="truncate text-base font-medium">{product.name}</span>
                  <span className="flex items-baseline justify-between gap-2 text-sm text-glaze-n600">
                    <span className="tabular-nums">¥{product.price}</span>
                    {product.stock < 10 && <span>{soldOut ? '售罄' : `剩 ${product.stock}`}</span>}
                  </span>
                </span>
              </button>
            )
          })}
          {visible.length === 0 && (
            <span className="col-span-full py-16 text-center text-sm text-glaze-n600">没有找到商品</span>
          )}
        </div>
      </main>

      <Tile role="complementary" aria-label="当前订单" className="min-h-0 justify-start gap-4 lg:w-96 lg:shrink-0">
        <div className="flex items-center justify-between gap-2">
          <h2 className="m-0 text-xl font-semibold">A{orderNo}</h2>
          <span className="flex gap-1">
            <Button size="sm" variant="ghost" disabled={!count && !held} onClick={swapHeld}>
              <PauseCircleIcon size={16} />
              {held ? '取单' : '挂单'}
            </Button>
            <Button size="sm" variant="ghost" disabled={!count} onClick={() => setTicket({})}>
              <TrashIcon size={16} />
              清空
            </Button>
          </span>
        </div>

        <ul className="m-0 flex min-h-48 flex-1 list-none flex-col gap-1 overflow-y-auto p-0">
          {lines.map((product) => {
            const quantity = ticket[product.code]!
            return (
              <li key={product.code} className="flex items-center gap-3 py-2">
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-sm font-medium">{product.name}</span>
                  <span className="text-xs text-glaze-n500 tabular-nums">{money(product.price * quantity)}</span>
                </span>
                <span className="flex items-center gap-1">
                  <Button
                    size="icon"
                    variant="secondary"
                    className="size-9"
                    aria-label={`减少${product.name}`}
                    onClick={() => setQuantity(product, quantity - 1)}
                  >
                    <MinusIcon size={14} weight="bold" />
                  </Button>
                  <span className="w-8 text-center text-base font-medium tabular-nums">{quantity}</span>
                  <Button
                    size="icon"
                    variant="secondary"
                    className="size-9"
                    aria-label={`增加${product.name}`}
                    onClick={() => setQuantity(product, quantity + 1)}
                  >
                    <PlusIcon size={14} weight="bold" />
                  </Button>
                </span>
              </li>
            )
          })}
          {count === 0 && <li className="m-auto text-sm text-glaze-n600">还没有商品</li>}
        </ul>

        <Button
          variant={member ? 'soft' : 'secondary'}
          aria-pressed={member}
          className="justify-between"
          onClick={() => setMember(!member)}
        >
          <span className="flex items-center gap-2">
            <UserCircleIcon size={18} />
            {member ? '林小暖 · 会员' : '会员'}
          </span>
          {member && <span>95 折</span>}
        </Button>

        <div className="flex items-end justify-between">
          <span className="text-sm text-glaze-n600">
            {count} 件{member && subtotal > 0 && ` · 已减 ${money(subtotal - total)}`}
          </span>
          <span className="font-glaze-display text-4xl font-semibold tracking-tight tabular-nums">{money(total)}</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <Button size="lg" variant="secondary" disabled={!count} onClick={() => setCashOpen(true)}>
            现金
          </Button>
          <Button size="lg" disabled={!count} onClick={() => finish('扫码')}>
            扫码收款
          </Button>
        </div>
      </Tile>

      <Dialog open={cashOpen} onOpenChange={setCashOpen}>
        <DialogContent className="glaze-accent-peach">
          <DialogHeader>
            <DialogTitle>现金收款</DialogTitle>
          </DialogHeader>
          <DialogBody className="flex flex-col gap-5">
            <dl className="m-0 grid grid-cols-3 gap-3">
              {[
                { label: '应收', value: money(total) },
                { label: '实收', value: received ? money(Number(received)) : '—' },
                { label: '找零', value: received && change >= 0 ? money(change) : '—' },
              ].map((item) => (
                <div key={item.label} className="flex flex-col gap-1">
                  <dt className="text-sm text-glaze-n600">{item.label}</dt>
                  <dd className="m-0 text-xl font-semibold tabular-nums">{item.value}</dd>
                </div>
              ))}
            </dl>
            <div className="grid grid-cols-3 gap-2">
              {KEYS.map((key) => (
                <Button
                  key={key}
                  size="lg"
                  variant="secondary"
                  className="h-14 text-xl"
                  aria-label={key === 'back' ? '退格' : undefined}
                  onClick={() => press(key)}
                >
                  {key === 'back' ? <BackspaceIcon size={22} /> : key}
                </Button>
              ))}
            </div>
          </DialogBody>
          <DialogFooter>
            <Button size="lg" className="w-full" disabled={change < 0 || !received} onClick={() => finish('现金')}>
              完成收款
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
