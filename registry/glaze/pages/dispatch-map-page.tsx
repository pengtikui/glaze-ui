import * as React from 'react'
import { ArrowLeftIcon, ClockIcon, MinusIcon, MopedIcon, PlusIcon, StorefrontIcon, UsersThreeIcon, XIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { useReducedMotion } from 'motion/react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  FloatingPanel,
  FloatingPanelActions,
  FloatingPanelBody,
  FloatingPanelClose,
  FloatingPanelCollapse,
  FloatingPanelContent,
  FloatingPanelHandle,
  FloatingPanelHeader,
  FloatingPanelTitle,
} from '@/components/ui/floating-panel'
import { SegmentedControl, SegmentedControlItem } from '@/components/ui/segmented-control'
import { useToast } from '@/components/ui/toast'
import { HUE_PALETTES, type PastelHue } from '@/lib/tokens'

interface Point {
  x: number
  y: number
}

interface Order {
  id: string
  shop: string
  address: string
  items: string
  /** Minutes left until the promised time */
  minutes: number
  pickup: Point
  drop: Point
  status: 'waiting' | 'delivering' | 'done'
}

interface Courier {
  id: string
  name: string
  hue: PastelHue
  position: Point
  /** Points still ahead, in order */
  route: Point[]
  /** Orders on board, the current one first */
  orderIds: string[]
}

interface State {
  orders: Order[]
  couriers: Courier[]
}

type Action = { type: 'tick' } | { type: 'assign'; orderId: string; courierId: string }

const MAP = { width: 1600, height: 1000 }
/** Streets; every pickup and drop sits on a crossing, so routes always follow the streets */
const STREETS_X = [120, 320, 520, 720, 920, 1120, 1320, 1500]
const STREETS_Y = [90, 250, 410, 570, 730, 890]
/** Map units a courier covers per second */
const SPEED = 16
/** Map units per kilometre */
const KILOMETRE = 160

const at = (column: number, row: number): Point => ({ x: STREETS_X[column]!, y: STREETS_Y[row]! })
const distance = (a: Point, b: Point) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y)

/** One turn at most: stay on the current street, then take the crossing one */
function streetRoute(from: Point, to: Point): Point[] {
  const corner = STREETS_Y.includes(from.y) ? { x: to.x, y: from.y } : { x: from.x, y: to.y }
  return [corner, to].filter((point, index, all) => distance(point, index === 0 ? from : all[index - 1]!) > 0)
}

const deliveryRoute = (from: Point, order: Order) => [...streetRoute(from, order.pickup), ...streetRoute(order.pickup, order.drop)]

const routeLength = (from: Point, route: Point[]) =>
  route.reduce((sum, point, index) => sum + distance(index === 0 ? from : route[index - 1]!, point), 0)

function advance(position: Point, route: Point[], step: number): { position: Point; route: Point[] } {
  const [next, ...rest] = route
  if (!next) return { position, route }
  const length = distance(position, next)
  if (length <= step) return advance(next, rest, step - length)
  const ratio = step / length
  return {
    position: { x: position.x + (next.x - position.x) * ratio, y: position.y + (next.y - position.y) * ratio },
    route,
  }
}

const ORDERS: Order[] = [
  { id: '3081', shop: '青柠厨房', address: '昌平路 68 号 2 单元', items: '3 件', minutes: 12, pickup: at(1, 1), drop: at(3, 0), status: 'waiting' },
  { id: '3082', shop: '一碗面馆', address: '江宁路 412 弄', items: '2 件', minutes: 18, pickup: at(2, 3), drop: at(0, 4), status: 'waiting' },
  { id: '3083', shop: '北窗咖啡', address: '长寿路 155 号 9 楼', items: '6 杯', minutes: 24, pickup: at(5, 1), drop: at(7, 2), status: 'waiting' },
  { id: '3084', shop: '海盐面包房', address: '武定路 30 号', items: '1 件', minutes: 31, pickup: at(4, 4), drop: at(6, 5), status: 'waiting' },
  { id: '3085', shop: '青柠厨房', address: '康定路 8 弄 15 号', items: '4 件', minutes: 35, pickup: at(1, 1), drop: at(2, 2), status: 'waiting' },
  { id: '3078', shop: '鲜果铺', address: '余姚路 220 号', items: '5 件', minutes: 9, pickup: at(3, 2), drop: at(6, 1), status: 'delivering' },
  { id: '3079', shop: '一碗面馆', address: '新会路 96 号', items: '2 件', minutes: 14, pickup: at(2, 3), drop: at(5, 4), status: 'delivering' },
]

const COURIERS: Courier[] = [
  { id: 'guan', name: '关小满', hue: 'coral', position: at(3, 2), route: streetRoute(at(3, 2), at(6, 1)), orderIds: ['3078'] },
  { id: 'nie', name: '聂风', hue: 'periwinkle', position: at(2, 3), route: streetRoute(at(2, 3), at(5, 4)), orderIds: ['3079'] },
  { id: 'dou', name: '窦一凡', hue: 'peach', position: at(1, 3), route: [], orderIds: [] },
  { id: 'xi', name: '奚望', hue: 'lilac', position: at(6, 3), route: [], orderIds: [] },
]

function reducer(state: State, action: Action): State {
  if (action.type === 'assign') {
    const order = state.orders.find((item) => item.id === action.orderId)
    if (!order || order.status !== 'waiting') return state
    return {
      orders: state.orders.map((item) => (item === order ? { ...item, status: 'delivering' } : item)),
      couriers: state.couriers.map((courier) =>
        courier.id === action.courierId
          ? {
              ...courier,
              orderIds: [...courier.orderIds, order.id],
              route: courier.orderIds.length === 0 ? deliveryRoute(courier.position, order) : courier.route,
            }
          : courier,
      ),
    }
  }

  const delivered: string[] = []
  const couriers = state.couriers.map((courier) => {
    if (courier.orderIds.length === 0) return courier
    const moved = { ...courier, ...advance(courier.position, courier.route, SPEED) }
    if (moved.route.length > 0) return moved
    const [finished, ...rest] = moved.orderIds
    delivered.push(finished!)
    const next = state.orders.find((order) => order.id === rest[0])
    return { ...moved, orderIds: rest, route: next ? deliveryRoute(moved.position, next) : [] }
  })
  return {
    couriers,
    orders: delivered.length === 0
      ? state.orders
      : state.orders.map((order) => (delivered.includes(order.id) ? { ...order, status: 'done' } : order)),
  }
}

const toPath = (points: Point[]) => points.map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x} ${point.y}`).join('')

/** Fixed layout of the buildings between the streets */
const BUILDINGS = STREETS_X.slice(0, -1).flatMap((x, column) =>
  STREETS_Y.slice(0, -1).flatMap((y, row) => {
    const park = (column === 3 && row === 2) || (column === 5 && row === 3) || (column === 0 && row === 0)
    if (park) return []
    const width = STREETS_X[column + 1]! - x - 44
    const split = 0.35 + ((column * 7 + row * 5) % 4) * 0.1
    return [
      { x: x + 22, y: y + 22, width: width * split - 6, height: 116 },
      { x: x + 22 + width * split + 6, y: y + 22, width: width * (1 - split) - 6, height: (column + row) % 2 ? 52 : 116 },
      ...((column + row) % 2 ? [{ x: x + 22 + width * split + 6, y: y + 86, width: width * (1 - split) - 6, height: 52 }] : []),
    ]
  }),
)

const PARKS = [
  { ...at(3, 2), label: '静安公园' },
  { ...at(5, 3), label: '蝴蝶湾' },
  { ...at(0, 0), label: '体育场' },
]

/** River, parks, buildings and streets; never changes, so it renders once */
const CityMap = React.memo(function CityMap() {
  return (
    <g aria-hidden>
      <rect x={-1600} y={-1600} width={4800} height={4200} className="fill-glaze-n50" />
      {BUILDINGS.map((building) => (
        <rect key={`${building.x}-${building.y}`} {...building} rx={10} className="fill-glaze-n150" />
      ))}
      {PARKS.map((park) => (
        <g key={park.label}>
          <rect x={park.x + 18} y={park.y + 18} width={164} height={124} rx={26} className="fill-glaze-mint-300" />
          {[0, 1, 2, 3, 4].map((index) => (
            <circle key={index} cx={park.x + 48 + ((index * 53) % 116)} cy={park.y + 46 + ((index * 37) % 76)} r={13} className="fill-glaze-mint-500" />
          ))}
        </g>
      ))}
      <path
        d="M-1600 470C-600 470 -200 480 0 470C260 450 330 640 600 640S900 330 1180 330S1500 200 1700 190H3200"
        fill="none"
        strokeWidth={84}
        className="stroke-glaze-aqua-300"
      />
      {STREETS_X.map((x) => (
        <line key={x} x1={x} x2={x} y1={-1600} y2={2600} strokeWidth={22} className="stroke-glaze-n0" />
      ))}
      {STREETS_Y.map((y) => (
        <line key={y} x1={-1600} x2={3200} y1={y} y2={y} strokeWidth={22} className="stroke-glaze-n0" />
      ))}
      {PARKS.map((park) => (
        <text key={park.label} x={park.x + 100} y={park.y + 136} textAnchor="middle" fontSize={16} fontWeight={500} className="fill-glaze-mint-700">
          {park.label}
        </text>
      ))}
      <text x={350} y={556} fontSize={20} fontWeight={500} transform="rotate(32 350 556)" className="fill-glaze-aqua-700">
        苏州河
      </text>
    </g>
  )
})

type OrderFilter = Order['status']

/** Dispatch desk on a full-screen city map; everything else floats above it */
export function DispatchMapPage() {
  const reducedMotion = useReducedMotion()
  const toast = useToast()
  const [{ orders, couriers }, dispatch] = React.useReducer(reducer, { orders: ORDERS, couriers: COURIERS })
  const [filter, setFilter] = React.useState<OrderFilter>('waiting')
  const [orderId, setOrderId] = React.useState<string | null>(null)
  const [courierId, setCourierId] = React.useState<string | null>(null)
  const [couriersOpen, setCouriersOpen] = React.useState(false)
  const [view, setView] = React.useState({ x: 800, y: 560, zoom: 0.66 })
  const [dragging, setDragging] = React.useState(false)
  const stageRef = React.useRef<HTMLDivElement>(null)
  const svgRef = React.useRef<SVGSVGElement>(null)

  React.useEffect(() => {
    const wide = window.matchMedia('(min-width: 768px)').matches
    setCouriersOpen(wide)
    // A phone sees a third of the map: start where the couriers and nearest orders are
    if (!wide) setView((current) => ({ ...current, x: 500, y: 450 }))
    const timer = window.setInterval(() => dispatch({ type: 'tick' }), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const order = orders.find((item) => item.id === orderId)
  const visible = orders.filter((item) => item.status === filter)
  const count = (status: OrderFilter) => orders.filter((item) => item.status === status).length

  const candidates = order
    ? couriers
        .map((courier) => {
          const queued = courier.orderIds.length > 0
          const from = queued ? (courier.route.at(-1) ?? courier.position) : courier.position
          return {
            courier,
            queued,
            length: routeLength(courier.position, courier.route) + routeLength(from, streetRoute(from, order.pickup)),
          }
        })
        .sort((a, b) => a.length - b.length)
    : []

  const center = (point: Point, zoom = view.zoom) => setView({ x: point.x, y: point.y, zoom })

  const pickOrder = (next: Order) => {
    setOrderId(next.id)
    const courier = couriers.find((item) => item.orderIds.includes(next.id))
    setCourierId(courier?.id ?? null)
    center({ x: (next.pickup.x + next.drop.x) / 2, y: (next.pickup.y + next.drop.y) / 2 + 60 })
  }

  const assign = (courier: Courier) => {
    if (!order) return
    dispatch({ type: 'assign', orderId: order.id, courierId: courier.id })
    toast({ title: `${order.id} 已派给${courier.name}`, status: 'normal' })
    setCourierId(courier.id)
    setOrderId(null)
  }

  const zoomBy = (factor: number) =>
    setView((current) => ({ ...current, zoom: Math.min(2.4, Math.max(0.6, current.zoom * factor)) }))

  const startPan = (event: React.PointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current
    if (!svg || event.button !== 0 || (event.target as Element).closest('[role=button]')) return
    const scale = 1 / (svg.getScreenCTM()?.a ?? 1)
    const from = { x: event.clientX, y: event.clientY, view }
    svg.setPointerCapture(event.pointerId)
    setDragging(true)
    const move = (next: PointerEvent) =>
      setView({
        zoom: from.view.zoom,
        x: Math.min(MAP.width, Math.max(0, from.view.x - (next.clientX - from.x) * scale)),
        y: Math.min(MAP.height, Math.max(0, from.view.y - (next.clientY - from.y) * scale)),
      })
    const end = () => {
      svg.removeEventListener('pointermove', move)
      svg.removeEventListener('pointerup', end)
      svg.removeEventListener('pointercancel', end)
      setDragging(false)
    }
    svg.addEventListener('pointermove', move)
    svg.addEventListener('pointerup', end)
    svg.addEventListener('pointercancel', end)
  }

  const activate = (action: () => void) => ({
    role: 'button',
    tabIndex: 0,
    onClick: action,
    onKeyDown: (event: React.KeyboardEvent) => {
      if (event.key !== 'Enter' && event.key !== ' ') return
      event.preventDefault()
      action()
    },
  })

  const viewWidth = 1100 / view.zoom
  const viewHeight = 760 / view.zoom
  const shownPins = order ? [order] : orders.filter((item) => item.status === 'waiting')

  return (
    <div role="main" ref={stageRef} className="glaze-accent-aqua relative h-svh min-h-140 w-full overflow-hidden bg-glaze-n50 text-glaze-n900">
      <h1 className="sr-only">配送调度</h1>
      <svg
        ref={svgRef}
        viewBox={`${view.x - viewWidth / 2} ${view.y - viewHeight / 2} ${viewWidth} ${viewHeight}`}
        preserveAspectRatio="xMidYMid slice"
        onPointerDown={startPan}
        role="group"
        aria-label="地图"
        className={cn('absolute inset-0 size-full touch-none select-none', dragging ? 'cursor-grabbing' : 'cursor-grab')}
      >
        <CityMap />

        {couriers.map((courier) => {
          if (courier.route.length === 0) return null
          const active = courierId === courier.id
          const d = toPath([courier.position, ...courier.route])
          return (
            <g key={courier.id} aria-hidden fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={courierId && !active ? 0.35 : 1}>
              <path d={d} stroke={HUE_PALETTES[courier.hue][500]} strokeWidth={active ? 12 : 8} />
              <path
                d={d}
                stroke="var(--glaze-on-accent)"
                strokeWidth={3}
                strokeDasharray="4 20"
                className={reducedMotion ? undefined : 'animate-glaze-flow [animation-direction:reverse]'}
              />
            </g>
          )
        })}

        {order && order.status === 'waiting' && (
          <path
            aria-hidden
            d={toPath([order.pickup, ...streetRoute(order.pickup, order.drop)])}
            fill="none"
            stroke="var(--glaze-n900)"
            strokeWidth={6}
            strokeDasharray="2 14"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {shownPins.map((item) => (
          <React.Fragment key={item.id}>
            {order && (
              <g aria-hidden transform={`translate(${item.pickup.x} ${item.pickup.y})`}>
                <circle r={22} className="fill-glaze-n900" />
                <StorefrontIcon x={-12} y={-12} width={24} height={24} weight="fill" className="text-glaze-n0" />
              </g>
            )}
            <g
              {...activate(() => pickOrder(item))}
              aria-label={`${item.minutes} 分 · 订单 ${item.id}，${item.address}`}
              transform={`translate(${item.drop.x} ${item.drop.y})`}
              className="group cursor-pointer outline-none"
            >
              <path
                d="M0 0L-13 -18H-30A12 12 0 0 1 -42 -30V-44A12 12 0 0 1 -30 -56H30A12 12 0 0 1 42 -44V-30A12 12 0 0 1 30 -18H13Z"
                strokeWidth={4}
                className={cn('stroke-transparent group-focus-visible:stroke-glaze-n900', item.minutes <= 15 ? 'fill-glaze-coral-500' : 'fill-glaze-accent-700')}
              />
              <text
                y={-30}
                textAnchor="middle"
                fontSize={20}
                fontWeight={600}
                className={item.minutes <= 15 ? 'fill-glaze-on-accent' : 'fill-glaze-on-inverse'}
              >
                {item.minutes} 分
              </text>
            </g>
          </React.Fragment>
        ))}

        {couriers.map((courier) => (
          <g
            key={courier.id}
            {...activate(() => setCourierId(courierId === courier.id ? null : courier.id))}
            aria-label={courier.name}
            aria-pressed={courierId === courier.id}
            className="group cursor-pointer outline-none"
            style={{
              transform: `translate(${courier.position.x}px, ${courier.position.y}px)`,
              transition: reducedMotion ? undefined : 'transform 1s linear',
            }}
          >
            <circle r={courierId === courier.id ? 32 : 26} fill={HUE_PALETTES[courier.hue][500]} stroke="var(--glaze-n0)" strokeWidth={5} className="group-focus-visible:stroke-glaze-n900" />
            <MopedIcon x={-15} y={-15} width={30} height={30} weight="fill" className="text-glaze-on-accent" />
            {courierId === courier.id && (
              <text y={56} textAnchor="middle" fontSize={20} fontWeight={600} strokeWidth={5} paintOrder="stroke" className="fill-glaze-n900 stroke-glaze-n0">
                {courier.name}
              </text>
            )}
          </g>
        ))}
      </svg>

      <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex items-start justify-between gap-2">
        <div className="pointer-events-auto min-w-0 overflow-x-auto rounded-full bg-glaze-n0/85 p-1.5 shadow-glaze-overlay backdrop-blur">
          <SegmentedControl<OrderFilter>
            value={filter}
            onValueChange={(value) => {
              setFilter(value)
              setOrderId(null)
            }}
            aria-label="订单状态"
          >
            <SegmentedControlItem value="waiting">待派 {count('waiting')}</SegmentedControlItem>
            <SegmentedControlItem value="delivering">配送中 {count('delivering')}</SegmentedControlItem>
            <SegmentedControlItem value="done">送达 {count('done')}</SegmentedControlItem>
          </SegmentedControl>
        </div>
        {!couriersOpen && (
          <Button size="icon" variant="secondary" aria-label="骑手" className="pointer-events-auto size-12 bg-glaze-n0/85 shadow-glaze-overlay backdrop-blur" onClick={() => setCouriersOpen(true)}>
            <UsersThreeIcon size={20} />
          </Button>
        )}
      </div>

      <FloatingPanel open={couriersOpen} onOpenChange={setCouriersOpen} defaultSize={{ width: 260, height: 316 }}>
        <FloatingPanelContent
          container={stageRef}
          placement="top-right"
          minSize={{ width: 220, height: 160 }}
          className="bg-glaze-n0/85 backdrop-blur"
        >
          <FloatingPanelHeader>
            <FloatingPanelHandle />
            <FloatingPanelTitle>骑手</FloatingPanelTitle>
            <FloatingPanelActions>
              <FloatingPanelCollapse />
              <FloatingPanelClose />
            </FloatingPanelActions>
          </FloatingPanelHeader>
          <FloatingPanelBody className="flex flex-col gap-1">
            {couriers.map((courier) => (
              <button
                key={courier.id}
                type="button"
                aria-pressed={courierId === courier.id}
                onClick={() => {
                  setCourierId(courier.id)
                  center(courier.position)
                }}
                className="flex cursor-pointer items-center gap-3 rounded-control p-2 text-start outline-none hover:bg-glaze-n900/5 focus-visible:ring-2 focus-visible:ring-glaze-accent-500 aria-pressed:bg-glaze-accent-100"
              >
                <Avatar hue={courier.hue} size="sm">
                  <AvatarFallback>{courier.name.slice(0, 1)}</AvatarFallback>
                </Avatar>
                <span className="flex-1 truncate text-sm font-medium">{courier.name}</span>
                <span className="text-xs text-glaze-n700">
                  {courier.orderIds.length === 0
                    ? '空闲'
                    : `${courier.orderIds.length} 单 · ${(routeLength(courier.position, courier.route) / KILOMETRE).toFixed(1)} km`}
                </span>
              </button>
            ))}
          </FloatingPanelBody>
        </FloatingPanelContent>
      </FloatingPanel>

      <div className="absolute right-3 bottom-60 z-20 flex flex-col gap-2">
        <Button size="icon" variant="secondary" aria-label="放大" className="size-11 bg-glaze-n0/85 shadow-glaze-overlay backdrop-blur" onClick={() => zoomBy(1.25)}>
          <PlusIcon size={18} weight="bold" />
        </Button>
        <Button size="icon" variant="secondary" aria-label="缩小" className="size-11 bg-glaze-n0/85 shadow-glaze-overlay backdrop-blur" onClick={() => zoomBy(0.8)}>
          <MinusIcon size={18} weight="bold" />
        </Button>
      </div>

      <section aria-label="订单" className="absolute inset-x-0 bottom-0 z-20 rounded-t-tile bg-glaze-n0/85 pt-4 pb-5 shadow-glaze-overlay backdrop-blur">
        {order && order.status === 'waiting' ? (
          <div className="flex min-h-44 flex-col gap-3">
            <div className="flex items-center gap-3 px-4 sm:px-6">
              <Button size="icon" variant="secondary" aria-label="返回订单" onClick={() => setOrderId(null)}>
                <ArrowLeftIcon className="rtl:-scale-x-100" size={18} />
              </Button>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-lg font-semibold">{order.shop} → {order.address}</span>
                <span className="text-sm text-glaze-n700">{order.id} · {order.items} · 剩 {order.minutes} 分钟</span>
              </span>
            </div>
            <div className="flex gap-3 overflow-x-auto px-4 pb-1 sm:px-6">
              {candidates.map(({ courier, queued, length }, index) => (
                <div
                  key={courier.id}
                  className="flex w-60 shrink-0 items-center gap-3 rounded-inner p-3"
                  style={{ backgroundColor: HUE_PALETTES[courier.hue][100], color: HUE_PALETTES[courier.hue][900] }}
                >
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-base font-semibold">{courier.name}</span>
                    <span className="text-sm">
                      {(length / KILOMETRE).toFixed(1)} km{queued && ` · 手上 ${courier.orderIds.length} 单`}
                    </span>
                  </span>
                  <Button variant={index === 0 ? 'primary' : 'secondary'} className={index === 0 ? undefined : 'bg-glaze-n0'} aria-label={`派给${courier.name}`} onClick={() => assign(courier)}>
                    派单
                  </Button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex min-h-44 gap-3 overflow-x-auto px-4 pb-1 sm:px-6">
            {visible.length === 0 && (
              <span className="m-auto text-base text-glaze-n700">{filter === 'waiting' ? '全部派完了' : '还没有订单'}</span>
            )}
            {visible.map((item) => {
              const courier = couriers.find((person) => person.orderIds.includes(item.id))
              const urgent = item.status === 'waiting' && item.minutes <= 15
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => pickOrder(item)}
                  className={cn(
                    'flex w-64 shrink-0 cursor-pointer flex-col justify-between gap-3 rounded-inner p-4 text-start outline-none hover:brightness-[0.97] focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                    urgent ? 'bg-glaze-coral-100 text-glaze-coral-900' : 'bg-glaze-accent-100 text-glaze-accent-900',
                    item.id === orderId && 'ring-2 ring-glaze-accent-500',
                  )}
                >
                  <span className="flex w-full items-center justify-between gap-2">
                    <span className="text-sm">{item.id} · {item.items}</span>
                    {item.status !== 'done' && (
                      <span className="flex items-center gap-1 text-xl font-semibold tracking-tight">
                        <ClockIcon size={18} weight="bold" aria-hidden />
                        {item.minutes} 分
                      </span>
                    )}
                  </span>
                  <span className="flex w-full min-w-0 flex-col">
                    <span className="truncate text-sm">{item.shop}</span>
                    <span className="truncate text-lg font-semibold">{item.address}</span>
                  </span>
                  <span className="text-sm">
                    {item.status === 'waiting' ? '待派单' : item.status === 'done' ? '已送达' : (courier?.name ?? '')}
                  </span>
                </button>
              )
            })}
            {order && (
              <Button size="icon" variant="secondary" aria-label="取消选择" className="my-auto" onClick={() => { setOrderId(null); setCourierId(null) }}>
                <XIcon size={16} />
              </Button>
            )}
          </div>
        )}
      </section>
    </div>
  )
}
