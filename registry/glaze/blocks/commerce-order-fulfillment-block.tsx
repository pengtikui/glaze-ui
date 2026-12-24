import * as React from 'react'
import {
  ArrowCounterClockwiseIcon,
  MagnifyingGlassIcon,
  MapPinIcon,
  PackageIcon,
  SlidersHorizontalIcon,
  TruckIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  OrderTrackingCard,
  type OrderTrackingStep,
} from '@/components/cards/order-tracking-card'
import PackageCheckIcon from 'kubai-icons-react/icons/package-check'
import { Barcode } from '@/components/ui/barcode'
import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer'
import {
  EmptyState,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'
import { Field, FieldLabel } from '@/components/ui/field'
import { HueTag } from '@/components/ui/hue-tag'
import { Input, InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Separator } from '@/components/ui/separator'
import { StatusPill } from '@/components/ui/status-pill'
import { Textarea } from '@/components/ui/textarea'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import type { Status } from '@/lib/tokens'

export interface CommerceOrderFulfillmentBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Block subtitle */
  subtitle?: string
  /** Orders in the list; pass it together with onOrdersChange to control the list */
  orders?: FulfillmentOrder[]
  /** Orders the list starts with when it manages them itself */
  defaultOrders?: FulfillmentOrder[]
  /** Called with the next list when an address is saved or a refund is submitted */
  onOrdersChange?: (orders: FulfillmentOrder[], eventDetails: CommerceOrderFulfillmentBlockChangeEventDetails) => void
  /** Called when an order is selected */
  onSelectOrder?: (order: FulfillmentOrder) => void
  /** Called with the order ID and the new address when a shipping address is saved */
  onSaveAddress?: (orderId: string, address: string) => void
  /** Called when a refund or after-sales request is submitted */
  onRefund?: (orderId: string, reason: string) => void
}

export type CommerceOrderFulfillmentBlockChangeEventDetails = ChangeEventDetails<'item-press'>

export type FulfillmentOrderStatus = 'pending' | 'shipping' | 'delivered' | 'aftersale'
export type FulfillmentFilterTab = 'all' | FulfillmentOrderStatus

export interface FulfillmentOrderItem {
  /** Product name */
  name: string
  /** Variant description */
  spec: string
  /** Quantity */
  qty: number
  /** Unit price (CNY) */
  price: number
}

export interface FulfillmentOrder {
  /** Unique order ID */
  id: string
  /** Tracking or order number */
  orderNo: string
  /** Customer name */
  customer: string
  /** Phone number */
  phone: string
  /** Shipping address */
  address: string
  /** Carrier */
  carrier: string
  /** Estimated delivery time */
  eta: string
  /** Order status */
  fulfillmentStatus: FulfillmentOrderStatus
  /** Order time */
  createdAt: string
  /** Amount paid (CNY) */
  amount: number
  /** Index of the current shipping step */
  currentStep: number
  /** Shipping tracking steps */
  steps: OrderTrackingStep[]
  /** Line items */
  items: FulfillmentOrderItem[]
  /** After-sales reason (shown on after-sales orders) */
  refundReason?: string
}

const STATUS_META: Record<
  FulfillmentOrderStatus,
  { label: string; status: Status }
> = {
  pending: { label: '待发货', status: 'warning' },
  shipping: { label: '运输中', status: 'info' },
  delivered: { label: '已签收', status: 'normal' },
  aftersale: { label: '售后', status: 'error' },
}

const DEFAULT_ORDERS: FulfillmentOrder[] = [
  {
    id: 'ord-9042',
    orderNo: 'SF14829042108',
    customer: '陈知微',
    phone: '139-2218-0412',
    address: '杭州市西湖区文三路 478 号华星时代广场 B 座 902',
    carrier: '顺丰特快',
    eta: '明天 14:00 前',
    fulfillmentStatus: 'shipping',
    createdAt: '今天 09:24',
    amount: 2480,
    currentStep: 2,
    steps: [
      { label: '已下单', time: '09:24' },
      { label: '已出库', time: '11:05' },
      { label: '运输中', time: '14:40' },
      { label: '已签收' },
    ],
    items: [
      { name: '人体工学机械键盘 Pro', spec: '霜白 · 静音茶轴', qty: 1, price: 1299 },
      { name: '磁吸铝合金桌面支架', spec: '太空灰', qty: 2, price: 590 },
    ],
  },
  {
    id: 'ord-9041',
    orderNo: 'JD00938174520',
    customer: '陆嘉禾',
    phone: '136-8190-5521',
    address: '北京市朝阳区望京 SOHO 塔 2 A 座 1608',
    carrier: '京东物流',
    eta: '待揽件 · 预计后天达',
    fulfillmentStatus: 'pending',
    createdAt: '今天 11:12',
    amount: 1680,
    currentStep: 0,
    steps: [
      { label: '已下单', time: '11:12' },
      { label: '待出库' },
      { label: '运输中' },
      { label: '已签收' },
    ],
    items: [
      { name: 'FIDO2 企业安全密钥套装', spec: '5 支装 · USB-C', qty: 1, price: 1680 },
    ],
  },
  {
    id: 'ord-9038',
    orderNo: 'SF14829038712',
    customer: '周若宁',
    phone: '186-0041-7730',
    address: '深圳市南山区粤海街道科技园南区高新南七道 18 号',
    carrier: '顺丰标快',
    eta: '已由本人签收',
    fulfillmentStatus: 'delivered',
    createdAt: '昨天 16:40',
    amount: 3290,
    currentStep: 3,
    steps: [
      { label: '已下单', time: '昨日 16:40' },
      { label: '已出库', time: '昨日 18:10' },
      { label: '派送中', time: '今日 08:30' },
      { label: '已签收', time: '今日 10:15' },
    ],
    items: [
      { name: '4K 雷电扩展坞 Studio', spec: '18 端口 · 140W', qty: 1, price: 2490 },
      { name: '编织雷电 4 线缆 2m', spec: '曜石黑', qty: 2, price: 400 },
    ],
  },
  {
    id: 'ord-9035',
    orderNo: 'YT88201934410',
    customer: '苏砚清',
    phone: '135-6672-1904',
    address: '成都市高新区天府大道北段 1700 号环球中心 E3 栋',
    carrier: '顺丰逆向取件',
    eta: '售后审核中',
    fulfillmentStatus: 'aftersale',
    createdAt: '12 月 18 日',
    amount: 899,
    currentStep: 1,
    steps: [
      { label: '已签收', time: '12-18' },
      { label: '售后受理', time: '12-19' },
      { label: '退货质检' },
      { label: '退款完成' },
    ],
    items: [
      { name: '便携墨水屏阅读器 7 寸', spec: '雾灰 · 32GB', qty: 1, price: 899 },
    ],
    refundReason: '外包装角部运输压痕，申请换新或原路退款',
  },
]

export function CommerceOrderFulfillmentBlock({
  title = '订单履约中心',
  subtitle,
  orders: ordersProp,
  defaultOrders = DEFAULT_ORDERS,
  onOrdersChange,
  onSelectOrder,
  onSaveAddress,
  onRefund,
  className,
  ...props
}: CommerceOrderFulfillmentBlockProps) {
  const toast = useToast()
  const [orders, setOrders] = useControllableState<FulfillmentOrder[], CommerceOrderFulfillmentBlockChangeEventDetails>(
    ordersProp,
    defaultOrders,
    onOrdersChange,
  )
  const [filterTab, setFilterTab] = React.useState<FulfillmentFilterTab>('all')
  const [query, setQuery] = React.useState('')
  const [selectedId, setSelectedId] = React.useState<string>(orders[0]?.id ?? '')
  const [drawerOpen, setDrawerOpen] = React.useState(false)
  const [addressDraft, setAddressDraft] = React.useState('')
  const [refundReason, setRefundReason] = React.useState('')

  const counts = React.useMemo(() => {
    const result: Record<FulfillmentFilterTab, number> = {
      all: orders.length,
      pending: 0,
      shipping: 0,
      delivered: 0,
      aftersale: 0,
    }
    for (const order of orders) {
      result[order.fulfillmentStatus] += 1
    }
    return result
  }, [orders])

  const filteredOrders = React.useMemo(() => {
    const trimmed = query.trim().toLowerCase()
    return orders.filter((order) => {
      if (filterTab !== 'all' && order.fulfillmentStatus !== filterTab) return false
      if (!trimmed) return true
      return (
        order.orderNo.toLowerCase().includes(trimmed) ||
        order.customer.toLowerCase().includes(trimmed) ||
        order.items.some((it) => it.name.toLowerCase().includes(trimmed))
      )
    })
  }, [orders, filterTab, query])

  const selectedOrder = React.useMemo(
    () =>
      orders.find((order) => order.id === selectedId) ??
      filteredOrders[0] ??
      orders[0],
    [orders, filteredOrders, selectedId],
  )

  const handleSelectOrder = (order: FulfillmentOrder) => {
    setSelectedId(order.id)
    onSelectOrder?.(order)
  }

  const openDetailDrawer = (order: FulfillmentOrder) => {
    setSelectedId(order.id)
    setAddressDraft(order.address)
    setRefundReason(order.refundReason ?? '')
    setDrawerOpen(true)
    onSelectOrder?.(order)
  }

  const handleSaveAddress = (event: React.MouseEvent) => {
    if (!selectedOrder || !addressDraft.trim()) return
    const saved = setOrders(
      orders.map((order) =>
        order.id === selectedOrder.id
          ? { ...order, address: addressDraft.trim() }
          : order,
      ),
      createChangeEventDetails('item-press', event),
    )
    if (!saved) return
    onSaveAddress?.(selectedOrder.id, addressDraft.trim())
    toast({
      title: '收货地址已更新',
      description: `${selectedOrder.orderNo} 已同步给承运商`,
      status: 'normal',
    })
  }

  const handleSubmitRefund = (event: React.MouseEvent) => {
    if (!selectedOrder) return
    const reason = refundReason.trim() || '买家申请原路退款'
    const submitted = setOrders(
      orders.map((order) =>
        order.id === selectedOrder.id
          ? {
              ...order,
              fulfillmentStatus: 'aftersale',
              eta: '售后审核中',
              currentStep: 1,
              refundReason: reason,
              steps: [
                { label: '已提交', time: '刚刚' },
                { label: '售后受理', time: '处理中' },
                { label: '质检核验' },
                { label: '退款完成' },
              ],
            }
          : order,
      ),
      createChangeEventDetails('item-press', event),
    )
    if (!submitted) return
    onRefund?.(selectedOrder.id, reason)
    toast({
      title: `已发起售后退款 · ${selectedOrder.orderNo}`,
      description: reason,
      status: 'warning',
    })
    setDrawerOpen(false)
  }

  return (
    <section
      data-slot="commerce-order-fulfillment-block"
      className={cn('flex w-full flex-col gap-5', className)}
      {...props}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="m-0 font-glaze-display text-xl leading-7 font-semibold text-glaze-n900">
              {title}
            </h2>
            <HueTag hue="sky" size="sm">
              共 {orders.length} 笔
            </HueTag>
          </div>
          {subtitle && (
            <p className="m-0 mt-1 text-sm leading-5 text-glaze-n600">{subtitle}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <InputGroup surface="white" size="sm" className="w-56">
            <InputGroupAddon>
              <MagnifyingGlassIcon size={15} weight="bold" />
            </InputGroupAddon>
            <InputGroupInput
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜运单号、收件人或商品"
              aria-label="搜索订单"
            />
          </InputGroup>
        </div>
      </div>

      <div className="overflow-x-auto pb-0.5">
        <SegmentedControl<FulfillmentFilterTab>
          size="sm"
          aria-label="按履约状态筛选订单"
          value={filterTab}
          onValueChange={setFilterTab}
          options={[
            { value: 'all', label: '全部', badge: counts.all },
            { value: 'pending', label: '待发货', badge: counts.pending },
            { value: 'shipping', label: '运输中', badge: counts.shipping },
            { value: 'delivered', label: '已签收', badge: counts.delivered },
            { value: 'aftersale', label: '售后', badge: counts.aftersale },
          ]}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Tile size="f" tone="white" className="justify-start gap-3 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <PackageIcon size={18} weight="duotone" className="text-glaze-periwinkle-700" />
              <span className="font-glaze-display text-base font-semibold">订单列表</span>
            </div>
            <span className="text-xs tabular-nums text-glaze-n600">
              显示 {filteredOrders.length} / {orders.length}
            </span>
          </div>

          {filteredOrders.length === 0 ? (
            <EmptyState size="sm" surface="soft">
              <EmptyStateIcon hue="sky"><PackageCheckIcon /></EmptyStateIcon>
              <EmptyStateTitle>暂无匹配订单</EmptyStateTitle>
              <EmptyStateDescription>切换上方状态标签或清空搜索关键词</EmptyStateDescription>
            </EmptyState>
          ) : (
            <div className="flex flex-col gap-2.5">
              {filteredOrders.map((order) => {
                const meta = STATUS_META[order.fulfillmentStatus]
                const isSelected = selectedOrder?.id === order.id
                const firstItem = order.items[0]
                return (
                  <div
                    key={order.id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    onClick={() => handleSelectOrder(order)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        handleSelectOrder(order)
                      }
                    }}
                    className={cn(
                      'flex cursor-pointer flex-wrap items-center justify-between gap-3 rounded-inner px-4 py-3.5 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                      isSelected
                        ? 'bg-glaze-sky-100 text-glaze-sky-900'
                        : 'bg-glaze-n25 text-glaze-n900 hover:bg-glaze-n50',
                    )}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-glaze-mono text-sm font-semibold">
                          {order.orderNo}
                        </span>
                        <StatusPill status={meta.status} size="sm">
                          {meta.label}
                        </StatusPill>
                        <span className="text-xs opacity-70">{order.createdAt}</span>
                      </div>
                      <div className="mt-1 truncate text-sm font-semibold">
                        {firstItem?.name}
                        {order.items.length > 1 ? ` 等 ${order.items.length} 件` : ''}
                      </div>
                      <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs opacity-75">
                        <span>{order.customer}</span>
                        <span>·</span>
                        <span>{order.carrier}</span>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5">
                      <span className="font-glaze-mono text-base font-semibold tabular-nums">
                        ¥{order.amount.toLocaleString()}
                      </span>
                      <Button
                        size="sm"
                        variant={isSelected ? 'primary' : 'secondary'}
                        onClick={(e) => {
                          e.stopPropagation()
                          openDetailDrawer(order)
                        }}
                      >
                        详情
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </Tile>

        <div className="flex flex-col gap-4 lg:col-span-5">
          {selectedOrder && (
            <>
              <OrderTrackingCard
                size="f"
                tone="sky"
                orderNo={selectedOrder.orderNo}
                carrier={selectedOrder.carrier}
                status={STATUS_META[selectedOrder.fulfillmentStatus].status}
                statusLabel={STATUS_META[selectedOrder.fulfillmentStatus].label}
                eta={selectedOrder.eta}
                currentStep={selectedOrder.currentStep}
                steps={selectedOrder.steps}
              />

              <Tile size="f" tone="white" className="justify-between gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-glaze-n600">
                      <MapPinIcon size={14} weight="bold" className="text-glaze-periwinkle-700" />
                      <span>收件信息</span>
                    </div>
                    <div className="mt-1 text-base font-semibold text-glaze-n900">
                      {selectedOrder.customer} · {selectedOrder.phone}
                    </div>
                    <p className="m-0 mt-1 text-sm leading-5 text-glaze-n700">
                      {selectedOrder.address}
                    </p>
                  </div>
                </div>

                {selectedOrder.refundReason && (
                  <div className="rounded-inner bg-glaze-coral-100 px-3.5 py-2.5 text-xs text-glaze-coral-700">
                    售后说明：{selectedOrder.refundReason}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => openDetailDrawer(selectedOrder)}
                  >
                    <SlidersHorizontalIcon size={14} weight="bold" />
                    <span>修改地址 / 详情</span>
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    disabled={selectedOrder.fulfillmentStatus === 'aftersale'}
                    onClick={() => openDetailDrawer(selectedOrder)}
                  >
                    <ArrowCounterClockwiseIcon size={14} weight="bold" />
                    <span>
                      {selectedOrder.fulfillmentStatus === 'aftersale' ? '售后处理中' : '发起退款'}
                    </span>
                  </Button>
                </div>
              </Tile>
            </>
          )}
        </div>
      </div>

      <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
        <DrawerContent>
          {selectedOrder && (
            <>
              <DrawerHeader>
                <div className="flex items-center gap-2">
                  <StatusPill status={STATUS_META[selectedOrder.fulfillmentStatus].status} size="sm">
                    {STATUS_META[selectedOrder.fulfillmentStatus].label}
                  </StatusPill>
                  <span className="font-glaze-mono text-xs text-glaze-n600">
                    {selectedOrder.carrier}
                  </span>
                </div>
                <DrawerTitle className="font-glaze-mono">{selectedOrder.orderNo}</DrawerTitle>
                <DrawerDescription>
                  {selectedOrder.customer} · {selectedOrder.createdAt} · 实付 ¥
                  {selectedOrder.amount.toLocaleString()}
                </DrawerDescription>
              </DrawerHeader>

              <DrawerBody className="flex flex-col gap-5">
                <Barcode value={selectedOrder.orderNo} className="w-full bg-glaze-n25" />

                <div className="flex flex-col gap-2">
                  <div className="text-sm font-semibold text-glaze-n900">商品明细</div>
                  <div className="flex flex-col gap-2">
                    {selectedOrder.items.map((item, idx) => (
                      <div
                        key={`${item.name}-${idx}`}
                        className="flex items-center justify-between gap-3 rounded-inner bg-glaze-n25 px-3.5 py-2.5"
                      >
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-glaze-n900">
                            {item.name}
                          </div>
                          <div className="text-xs text-glaze-n600">
                            {item.spec} × {item.qty}
                          </div>
                        </div>
                        <span className="shrink-0 font-glaze-mono text-sm font-semibold tabular-nums text-glaze-n900">
                          ¥{(item.price * item.qty).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-glaze-n900">
                    <TruckIcon size={15} weight="bold" className="text-glaze-sky-700" />
                    <span>变更收货地址</span>
                  </div>
                  <Field>
                    <FieldLabel>详细地址</FieldLabel>
                    <Input
                      value={addressDraft}
                      onChange={(e) => setAddressDraft(e.target.value)}
                      placeholder="输入新的收货地址"
                    />
                  </Field>
                  <div>
                    <Button size="sm" variant="secondary" onClick={handleSaveAddress}>
                      保存新地址
                    </Button>
                  </div>
                </div>

                <Separator />

                <div className="flex flex-col gap-3">
                  <div className="text-sm font-semibold text-glaze-n900">售后与退款</div>
                  <Field>
                    <FieldLabel>退款原因</FieldLabel>
                    <Textarea
                      value={refundReason}
                      onChange={(e) => setRefundReason(e.target.value)}
                      placeholder="填写退换货或退款说明（如包装破损、错发规格）"
                      className="min-h-20"
                    />
                  </Field>
                </div>
              </DrawerBody>

              <DrawerFooter>
                <DrawerClose render={<Button size="sm" variant="secondary" />}>取消</DrawerClose>
                <Button
                  size="sm"
                  variant="danger"
                  disabled={selectedOrder.fulfillmentStatus === 'aftersale'}
                  onClick={handleSubmitRefund}
                >
                  <ArrowCounterClockwiseIcon size={14} weight="bold" />
                  <span>
                    {selectedOrder.fulfillmentStatus === 'aftersale' ? '已在售后中' : '确认发起退款'}
                  </span>
                </Button>
              </DrawerFooter>
            </>
          )}
        </DrawerContent>
      </Drawer>
    </section>
  )
}
