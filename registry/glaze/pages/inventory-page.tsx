import * as React from 'react'
import { ArrowDownIcon, ArrowUpIcon, MagnifyingGlassIcon, PlusIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { KpiStripCard } from '@/components/cards/kpi-strip-card'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Field, FieldLabel } from '@/components/ui/field'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { LineChart } from '@/components/ui/line-chart'
import { Meter } from '@/components/ui/meter'
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldUnit,
} from '@/components/ui/number-field'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { StatusPill } from '@/components/ui/status-pill'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import type { Status } from '@/lib/tokens'

interface Movement {
  id: string
  type: '入库' | '出库'
  quantity: number
  source: string
  time: string
}

interface Item {
  sku: string
  name: string
  warehouse: 'hz' | 'cd'
  stock: number
  safety: number
  capacity: number
  incoming: number
  daily: number
  movements: Movement[]
}

const WAREHOUSES = [
  { value: 'all', label: '全部仓库' },
  { value: 'hz', label: '杭州仓' },
  { value: 'cd', label: '成都仓' },
]

const ITEMS: Item[] = [
  {
    sku: 'KT-0412',
    name: '细口手冲壶 600ml',
    warehouse: 'hz',
    stock: 86,
    safety: 120,
    capacity: 480,
    incoming: 0,
    daily: 14,
    movements: [
      { id: 'm1', type: '出库', quantity: 24, source: '天猫订单 · 18 单', time: '今天 10:42' },
      { id: 'm2', type: '出库', quantity: 31, source: '门店调拨 · 静安店', time: '昨天 16:20' },
      { id: 'm3', type: '入库', quantity: 200, source: '采购单 PO-2291', time: '11 月 18 日' },
    ],
  },
  {
    sku: 'CF-1080',
    name: '云南保山日晒豆 250g',
    warehouse: 'hz',
    stock: 412,
    safety: 300,
    capacity: 1200,
    incoming: 600,
    daily: 52,
    movements: [
      { id: 'm1', type: '出库', quantity: 64, source: '小程序订单 · 41 单', time: '今天 09:15' },
      { id: 'm2', type: '入库', quantity: 300, source: '采购单 PO-2304', time: '11 月 27 日' },
    ],
  },
  {
    sku: 'GL-0027',
    name: '双层玻璃杯 350ml',
    warehouse: 'cd',
    stock: 0,
    safety: 80,
    capacity: 360,
    incoming: 160,
    daily: 9,
    movements: [
      { id: 'm1', type: '出库', quantity: 6, source: '京东订单 · 4 单', time: '昨天 20:08' },
      { id: 'm2', type: '出库', quantity: 40, source: '企业采购 · 云帆科技', time: '11 月 25 日' },
    ],
  },
  {
    sku: 'FL-0301',
    name: 'V60 滤纸 100 张',
    warehouse: 'cd',
    stock: 1840,
    safety: 500,
    capacity: 2400,
    incoming: 0,
    daily: 76,
    movements: [
      { id: 'm1', type: '入库', quantity: 1000, source: '采购单 PO-2298', time: '11 月 22 日' },
      { id: 'm2', type: '出库', quantity: 88, source: '天猫订单 · 52 单', time: '11 月 21 日' },
    ],
  },
  {
    sku: 'GR-0150',
    name: '手摇磨豆机',
    warehouse: 'hz',
    stock: 64,
    safety: 60,
    capacity: 240,
    incoming: 0,
    daily: 5,
    movements: [
      { id: 'm1', type: '出库', quantity: 7, source: '抖音订单 · 7 单', time: '今天 08:50' },
      { id: 'm2', type: '入库', quantity: 120, source: '采购单 PO-2277', time: '11 月 9 日' },
    ],
  },
  {
    sku: 'SC-0066',
    name: '电子秤 0.1g',
    warehouse: 'cd',
    stock: 208,
    safety: 90,
    capacity: 300,
    incoming: 0,
    daily: 8,
    movements: [
      { id: 'm1', type: '出库', quantity: 12, source: '小程序订单 · 11 单', time: '昨天 14:31' },
      { id: 'm2', type: '入库', quantity: 150, source: '采购单 PO-2289', time: '11 月 16 日' },
    ],
  },
]

type Level = 'out' | 'low' | 'ok'
const LEVELS: Record<Level, { label: string; status: Status }> = {
  out: { label: '缺货', status: 'error' },
  low: { label: '偏低', status: 'warning' },
  ok: { label: '充足', status: 'normal' },
}

const levelOf = (item: Item): Level => (item.stock === 0 ? 'out' : item.stock < item.safety ? 'low' : 'ok')

/** Stock over the last days, walked back from today's number with the average daily sales. */
function historyOf(item: Item) {
  const wobble = [0.2, 1.4, 0.8, 1.1, 0.6, 1.5, 0.9, 1.2]
  let stock = item.stock
  const points = wobble.map((factor, i) => {
    const point = { day: i === 0 ? '今天' : `${i} 天前`, stock }
    stock += Math.round(item.daily * factor)
    return point
  })
  return points.reverse()
}

export function InventoryPage() {
  const toast = useToast()
  const [items, setItems] = React.useState(ITEMS)
  const [warehouse, setWarehouse] = React.useState('all')
  const [level, setLevel] = React.useState<'all' | Level>('all')
  const [query, setQuery] = React.useState('')
  const [activeSku, setActiveSku] = React.useState(ITEMS[0]!.sku)
  const [orderOpen, setOrderOpen] = React.useState(false)
  const [quantity, setQuantity] = React.useState<number | null>(0)

  const active = items.find((item) => item.sku === activeSku)!
  const inWarehouse = items.filter((item) => warehouse === 'all' || item.warehouse === warehouse)
  const visible = inWarehouse.filter(
    (item) =>
      (level === 'all' || levelOf(item) === level) &&
      `${item.name}${item.sku}`.toLowerCase().includes(query.trim().toLowerCase()),
  )
  const countOf = (value: Level) => inWarehouse.filter((item) => levelOf(item) === value).length
  const daysLeft = Math.floor(active.stock / active.daily)

  const openOrder = () => {
    setQuantity(Math.max(0, active.safety * 2 - active.stock - active.incoming))
    setOrderOpen(true)
  }

  const submitOrder = (event: React.SubmitEvent) => {
    event.preventDefault()
    if (!quantity) return
    setItems((prev) =>
      prev.map((item) => (item.sku === active.sku ? { ...item, incoming: item.incoming + quantity } : item)),
    )
    setOrderOpen(false)
    toast({ title: '采购单已提交', description: `${active.name} × ${quantity}`, status: 'normal' })
  }

  return (
    <div className="glaze-accent-aqua flex flex-col gap-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight text-glaze-n900">库存</h1>
        <div className="flex w-full flex-wrap gap-2.5 sm:w-auto">
          <InputGroup surface="white" className="flex-1 sm:w-56">
            <InputGroupAddon>
              <MagnifyingGlassIcon size={16} />
            </InputGroupAddon>
            <InputGroupInput
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="名称或 SKU"
              aria-label="搜索商品"
            />
          </InputGroup>
          <Select items={WAREHOUSES} value={warehouse} onValueChange={(value) => value && setWarehouse(value)}>
            <SelectTrigger surface="white" className="w-36" aria-label="仓库">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {WAREHOUSES.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </header>

      <KpiStripCard
        size="f"
        className="min-h-0"
        metrics={[
          { label: '库存金额', value: '¥38.6 万', delta: '+4.2%', status: 'normal', sub: '较上月' },
          { label: '周转天数', value: '24 天', delta: '-3 天', status: 'normal', sub: '较上月' },
          { label: '在途', value: `${items.reduce((sum, item) => sum + item.incoming, 0)} 件`, delta: '2 单', status: 'info', sub: '本周到货' },
          { label: '缺货损失', value: '¥2,140', delta: '+¥860', status: 'warning', sub: '近 7 天' },
        ]}
      />

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
        <Tile className="min-h-0 min-w-0 justify-start gap-4 lg:col-span-2">
          <div className="max-w-full min-w-0 overflow-x-auto">
            <SegmentedControl<'all' | Level>
              size="sm"
              value={level}
              onValueChange={setLevel}
              options={[
                { value: 'all', label: '全部', badge: inWarehouse.length },
                { value: 'out', label: '缺货', badge: countOf('out') },
                { value: 'low', label: '偏低', badge: countOf('low') },
                { value: 'ok', label: '充足', badge: countOf('ok') },
              ]}
            />
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>商品</TableHead>
                <TableHead>库存</TableHead>
                <TableHead className="text-right">在途</TableHead>
                <TableHead className="text-right">日均销量</TableHead>
                <TableHead>状态</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visible.map((item) => {
                const meta = LEVELS[levelOf(item)]
                return (
                  <TableRow
                    key={item.sku}
                    data-state={item.sku === activeSku ? 'selected' : undefined}
                    className="cursor-pointer"
                    onClick={() => setActiveSku(item.sku)}
                  >
                    <TableCell>
                      <button
                        type="button"
                        className="flex cursor-pointer flex-col border-0 bg-transparent p-0 text-left text-glaze-n900 outline-none focus-visible:underline"
                      >
                        <span className="font-medium whitespace-nowrap">{item.name}</span>
                        <span className="font-glaze-mono text-xs text-glaze-n600">{item.sku}</span>
                      </button>
                    </TableCell>
                    <TableCell>
                      <span className="flex min-w-32 items-center gap-3">
                        <Meter
                          value={item.stock}
                          max={item.capacity}
                          hue={levelOf(item) === 'ok' ? 'accent' : 'coral'}
                          aria-label={`${item.name}库存`}
                          className="w-20"
                        />
                        <span className="tabular-nums">{item.stock.toLocaleString('en-US')}</span>
                      </span>
                    </TableCell>
                    <TableCell className="text-right tabular-nums">{item.incoming || '—'}</TableCell>
                    <TableCell className="text-right tabular-nums">{item.daily}</TableCell>
                    <TableCell>
                      <StatusPill status={meta.status} size="sm">
                        {meta.label}
                      </StatusPill>
                    </TableCell>
                  </TableRow>
                )
              })}
              {visible.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="py-12 text-center text-glaze-n600">
                    没有符合条件的商品
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Tile>

        <Tile className="min-w-0 justify-start gap-6 lg:sticky lg:top-6">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 flex-col">
              <h2 className="m-0 truncate text-lg font-semibold">{active.name}</h2>
              <span className="text-sm text-glaze-n600">
                {WAREHOUSES.find((item) => item.value === active.warehouse)?.label}
              </span>
            </div>
            <Button size="sm" onClick={openOrder}>
              <PlusIcon size={14} weight="bold" />
              补货
            </Button>
          </div>

          <dl className="m-0 grid grid-cols-3 gap-3">
            {[
              { label: '现有', value: active.stock },
              { label: '安全库存', value: active.safety },
              { label: '可售', value: `${daysLeft} 天` },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-0.5">
                <dt className="text-xs text-glaze-n600">{stat.label}</dt>
                <dd className="m-0 text-xl font-semibold tracking-tight tabular-nums">
                  {stat.value.toLocaleString('en-US')}
                </dd>
              </div>
            ))}
          </dl>

          <LineChart
            className="h-44"
            data={historyOf(active)}
            xKey="day"
            curve="stepAfter"
            series={[{ dataKey: 'stock', label: '库存', hue: 'accent' }]}
            bands={[{ y1: 0, y2: active.safety, label: '低于安全库存', hue: 'coral' }]}
            xAxisTicks={['7 天前', '4 天前', '今天']}
          />

          <ul className="m-0 flex list-none flex-col gap-4 p-0">
            {active.movements.map((move) => {
              const inbound = move.type === '入库'
              const Icon = inbound ? ArrowDownIcon : ArrowUpIcon
              return (
                <li key={move.id} className="flex items-center gap-3">
                  <span
                    className={cn(
                      'flex size-8 shrink-0 items-center justify-center rounded-full',
                      inbound ? 'bg-glaze-accent-100 text-glaze-accent-700' : 'bg-glaze-n50 text-glaze-n700',
                    )}
                  >
                    <Icon size={16} weight="bold" aria-label={move.type} />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-sm">{move.source}</span>
                    <span className="text-xs text-glaze-n600">{move.time}</span>
                  </span>
                  <span className="text-sm font-medium tabular-nums">
                    {inbound ? '+' : '−'}
                    {move.quantity}
                  </span>
                </li>
              )
            })}
          </ul>
        </Tile>
      </div>

      <Dialog open={orderOpen} onOpenChange={setOrderOpen}>
        <DialogContent className="glaze-accent-aqua">
          <DialogHeader>
            <DialogTitle>补货</DialogTitle>
          </DialogHeader>
          <form onSubmit={submitOrder}>
            <DialogBody className="flex flex-col gap-5">
              <div className="flex flex-col">
                <span className="font-medium">{active.name}</span>
                <span className="font-glaze-mono text-sm text-glaze-n600">{active.sku}</span>
              </div>
              <Field>
                <FieldLabel>数量</FieldLabel>
                <NumberField value={quantity} onValueChange={setQuantity} min={1} max={9999} step={10}>
                  <NumberFieldGroup>
                    <NumberFieldDecrement />
                    <NumberFieldInput />
                    <NumberFieldUnit>件</NumberFieldUnit>
                    <NumberFieldIncrement />
                  </NumberFieldGroup>
                </NumberField>
              </Field>
            </DialogBody>
            <DialogFooter>
              <DialogClose render={<Button variant="secondary">取消</Button>} />
              <Button type="submit" disabled={!quantity}>
                提交
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
