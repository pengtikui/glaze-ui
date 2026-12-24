import * as React from 'react'
import { BowlFoodIcon, BusIcon, ExportIcon, HouseIcon, MagnifyingGlassIcon, MoneyIcon, ShoppingBagIcon, type Icon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { ItemIcon } from '@/components/ui/item-icon'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Tile } from '@/components/ui/tile'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export interface FinanceTransactionListBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Heading above the list */
  title?: string
  /** Transactions in display order; rows with the same day share a group heading */
  transactions?: AccountTransaction[]
  /** Label, icon and color of each category, keyed by the category of a transaction */
  categories?: Record<string, TransactionCategory>
  /** Currency symbol before every amount */
  currency?: string
  /** Called with the transaction when its row is pressed */
  onTransactionSelect?: (transaction: AccountTransaction) => void
  /** Called with the visible rows; without it the export button is hidden */
  onExport?: (transactions: AccountTransaction[]) => void
}

export interface AccountTransaction {
  /** Unique transaction id */
  id: string
  /** Group heading, such as a formatted date */
  day: string
  /** Formatted time */
  time: string
  /** Merchant or payer */
  name: string
  /** Key in `categories` */
  category: string
  /** Account or card used */
  account: string
  /** Positive for income, negative for spending */
  amount: number
}

export interface TransactionCategory {
  /** Category name in the spending breakdown */
  label: string
  /** Icon in front of the rows of this category */
  icon: Icon
  /** Color of the icon and of the share in the breakdown */
  hue: Hue
}

type Direction = 'all' | 'out' | 'in'

const DIRECTIONS: { value: Direction; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'out', label: '支出' },
  { value: 'in', label: '收入' },
]

const DEFAULT_CATEGORIES: Record<string, TransactionCategory> = {
  food: { label: '餐饮', icon: BowlFoodIcon, hue: 'peach' },
  shopping: { label: '购物', icon: ShoppingBagIcon, hue: 'lilac' },
  transport: { label: '交通', icon: BusIcon, hue: 'sky' },
  home: { label: '居住', icon: HouseIcon, hue: 'aqua' },
  salary: { label: '工资', icon: MoneyIcon, hue: 'mint' },
}

const DEFAULT_TRANSACTIONS: AccountTransaction[] = [
  { id: 't1', day: '10 月 16 日', time: '12:41', name: '青禾便当', category: 'food', account: '尾号 6411', amount: -38 },
  { id: 't2', day: '10 月 16 日', time: '08:52', name: '地铁 10 号线', category: 'transport', account: '交通卡', amount: -4 },
  { id: 't3', day: '10 月 15 日', time: '21:06', name: '无印良品', category: 'shopping', account: '尾号 6411', amount: -426.5 },
  { id: 't4', day: '10 月 15 日', time: '10:00', name: '九月工资', category: 'salary', account: '尾号 0927', amount: 21800 },
  { id: 't5', day: '10 月 14 日', time: '19:33', name: '山葵割烹', category: 'food', account: '尾号 6411', amount: -312 },
  { id: 't6', day: '10 月 14 日', time: '09:00', name: '十月房租', category: 'home', account: '尾号 0927', amount: -5200 },
]

const formatAmount = (value: number) =>
  Math.abs(value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export function FinanceTransactionListBlock({
  title = '账单明细',
  transactions = DEFAULT_TRANSACTIONS,
  categories = DEFAULT_CATEGORIES,
  currency = '¥',
  onTransactionSelect,
  onExport,
  className,
  ...props
}: FinanceTransactionListBlockProps) {
  const [query, setQuery] = React.useState('')
  const [direction, setDirection] = React.useState<Direction>('all')
  const [category, setCategory] = React.useState<string | null>(null)

  const keyword = query.trim().toLowerCase()
  const visible = transactions.filter(
    (item) =>
      (direction === 'all' || (direction === 'in') === item.amount > 0) &&
      (!category || item.category === category) &&
      (!keyword || `${item.name} ${item.account}`.toLowerCase().includes(keyword)),
  )
  const days = [...new Set(visible.map((item) => item.day))]
  const spent = visible.reduce((sum, item) => (item.amount < 0 ? sum - item.amount : sum), 0)
  const earned = visible.reduce((sum, item) => (item.amount > 0 ? sum + item.amount : sum), 0)

  const spending = transactions.filter((item) => item.amount < 0)
  const spendingTotal = spending.reduce((sum, item) => sum - item.amount, 0)
  const shares = Object.entries(categories)
    .map(([id, meta]) => ({
      id,
      meta,
      amount: spending.reduce((sum, item) => (item.category === id ? sum - item.amount : sum), 0),
    }))
    .filter((item) => item.amount > 0)
    .sort((a, b) => b.amount - a.amount)

  return (
    <section
      data-slot="finance-transaction-list-block"
      className={cn('grid grid-cols-1 items-start gap-4 lg:grid-cols-3', className)}
      {...props}
    >
      <Tile className="min-w-0 gap-4 p-6 lg:col-span-2">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="m-0 mr-auto text-lg font-semibold">{title}</h3>
          <SegmentedControl size="sm" options={DIRECTIONS} value={direction} onValueChange={setDirection} aria-label="收支" />
          <InputGroup size="sm" className="w-full sm:w-44">
            <InputGroupAddon>
              <MagnifyingGlassIcon size={16} />
            </InputGroupAddon>
            <InputGroupInput
              aria-label="搜索账单"
              placeholder="商户或卡号"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </InputGroup>
          {onExport && (
            <Button size="sm" variant="secondary" onClick={() => onExport(visible)}>
              <ExportIcon size={14} />
              导出
            </Button>
          )}
        </div>

        {days.map((day) => (
          <div key={day} className="flex flex-col">
            <span className="py-2 text-sm text-glaze-n600">{day}</span>
            {visible
              .filter((item) => item.day === day)
              .map((item) => {
                const meta = categories[item.category]
                const CategoryIcon = meta?.icon ?? MoneyIcon
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onTransactionSelect?.(item)}
                    className="-mx-3 flex cursor-pointer items-center gap-3 rounded-item px-3 py-2.5 text-left outline-none hover:bg-glaze-n25 focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
                  >
                    <ItemIcon hue={meta?.hue}>
                      <CategoryIcon weight="duotone" />
                    </ItemIcon>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate text-sm font-semibold">{item.name}</span>
                      <span className="truncate text-sm text-glaze-n600">
                        {item.time} · {item.account}
                      </span>
                    </span>
                    <span
                      className={cn('text-base font-semibold tabular-nums', item.amount > 0 && 'text-glaze-mint-700')}
                    >
                      {item.amount > 0 ? '+' : '−'}
                      {formatAmount(item.amount)}
                    </span>
                  </button>
                )
              })}
          </div>
        ))}
        {days.length === 0 && (
          <div className="grid h-48 place-items-center text-sm text-glaze-n600">没有符合条件的账单</div>
        )}
      </Tile>

      <Tile className="min-w-0 gap-5 p-6">
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1">
            <span className="text-sm text-glaze-n600">支出</span>
            <span className="text-xl font-semibold tracking-tight tabular-nums">
              {currency}
              {formatAmount(spent)}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-sm text-glaze-n600">收入</span>
            <span className="text-xl font-semibold tracking-tight tabular-nums">
              {currency}
              {formatAmount(earned)}
            </span>
          </div>
        </div>
        <div className="flex h-2.5 gap-1" aria-hidden>
          {shares.map((item) => (
            <span
              key={item.id}
              className="min-w-1.5 rounded-full"
              style={{ flexGrow: item.amount / spendingTotal, backgroundColor: HUE_PALETTES[item.meta.hue][500] }}
            />
          ))}
        </div>
        <div className="flex flex-col">
          {shares.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={category === item.id}
              onClick={() => setCategory(category === item.id ? null : item.id)}
              className={cn(
                'glaze-hit-area -mx-2 flex h-10 cursor-pointer items-center gap-2.5 rounded-full px-2 text-sm outline-none transition-opacity hover:bg-glaze-n25 focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                category && category !== item.id && 'opacity-45',
              )}
            >
              <span className="size-2 rounded-full" style={{ backgroundColor: HUE_PALETTES[item.meta.hue][500] }} />
              <span className="flex-1 text-left">{item.meta.label}</span>
              <span className="text-glaze-n600 tabular-nums">
                {item.amount / spendingTotal < 0.01 ? '<1' : Math.round((item.amount / spendingTotal) * 100)}%
              </span>
              <span className="w-24 text-right font-medium tabular-nums">{formatAmount(item.amount)}</span>
            </button>
          ))}
        </div>
      </Tile>
    </section>
  )
}
