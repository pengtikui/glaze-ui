import * as React from 'react'
import { useDirection } from '@base-ui/react/direction-provider'
import {
  PlusIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { KeyValueItem, KeyValueLabel, KeyValueList, KeyValueValue } from '@/components/ui/key-value-list'
import { Meter } from '@/components/ui/meter'
import { NumberField } from '@/components/ui/number-field'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { StatusPill } from '@/components/ui/status-pill'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import type { Hue } from '@/lib/tokens'

type View = 'board' | 'desk' | 'cleaning' | 'guests'
type Stay = 'booked' | 'in' | 'out' | 'repair'
type Cleaning = 'dirty' | 'cleaning' | 'clean'

interface Booking {
  id: string
  room: string
  guest: string
  /** Column of the arrival day; negative when it is before the board starts */
  from: number
  nights: number
  stay: Stay
  people: number
  phone: string
  /** Expected arrival or departure today */
  time?: string
  note?: string
}

interface RoomType {
  name: string
  rate: number
  rooms: string[]
}

const TYPES: RoomType[] = [
  { name: '庭院', rate: 680, rooms: ['101', '102', '103', '104', '105', '106', '107', '108'] },
  { name: '山景', rate: 880, rooms: ['201', '202', '203', '204', '205', '206', '207', '208'] },
  { name: '套房', rate: 1480, rooms: ['301', '302', '303', '304'] },
  { name: '木屋', rate: 1980, rooms: ['竹屋', '松屋', '茶屋', '溪屋'] },
]
const ROOMS = TYPES.flatMap((type) => type.rooms)
const typeOf = (room: string) => TYPES.find((type) => type.rooms.includes(room))!

const DAYS = 14
/** The board starts on Monday 12 October 2026; today is Wednesday */
const TODAY = 2
const NOW = '11:40'
const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六']
const dayOf = (index: number) => new Date(2026, 9, 12 + index)
const short = (index: number) => `${dayOf(index).getMonth() + 1}/${dayOf(index).getDate()}`

const booking = (
  room: string,
  guest: string,
  from: number,
  nights: number,
  stay: Stay = 'booked',
  extra: Partial<Booking> = {},
): Booking => ({
  id: `${room}-${from}`,
  room,
  guest,
  from,
  nights,
  stay,
  people: 2,
  phone: `138 **** ${String(1000 + ((from + 3) * 977 + ROOMS.indexOf(room) * 613) % 9000)}`,
  ...extra,
})

const BOOKINGS: Booking[] = [
  booking('101', '严歌', -1, 4, 'in'),
  booking('101', '吴桐', 4, 3),
  booking('101', '贺兰', 10, 3),
  booking('102', '俞敏', 0, 2, 'in', { time: '12:00' }),
  booking('102', '蒋一帆', 2, 3, 'booked', { time: '15:00', note: '要一张加床', people: 3 }),
  booking('102', '桑榆', 7, 4),
  booking('103', '梁家宁', 1, 5, 'in', { note: '每天早上 7 点早餐' }),
  booking('103', '左丘', 8, 2),
  booking('103', '段誉铭', 11, 3),
  booking('104', '沈知夏', 2, 2, 'booked', { time: '13:30', note: '从德清站接' }),
  booking('104', '薛岚', 5, 3),
  booking('105', '热水器', 1, 4, 'repair', { people: 0, phone: '' }),
  booking('105', '陶然', 6, 4),
  booking('106', '钟灵', -1, 3, 'in', { time: '12:00' }),
  booking('106', '费扬', 4, 2),
  booking('106', '容止', 9, 5),
  booking('107', '白露', 1, 2, 'in', { people: 1 }),
  booking('107', '祝融', 4, 2),
  booking('107', '辛夷', 6, 3),
  booking('107', '宋词', 11, 2),
  booking('108', '孟川', 0, 5, 'in'),
  booking('108', '邵青', 5, 2),
  booking('108', '林鹿', 10, 3),
  booking('201', '顾南', 2, 1, 'booked', { time: '18:00', people: 1 }),
  booking('201', '江月', 3, 4),
  booking('201', '庄周', 9, 3),
  booking('202', '许知远', 1, 3, 'in'),
  booking('202', '樊星', 4, 2),
  booking('202', '于野', 7, 3),
  booking('202', '秦观', 12, 2),
  booking('203', '傅明', 0, 2, 'in', { time: '11:30', note: '已叫 12:10 的车' }),
  booking('203', '温岚', 2, 4, 'booked', { time: '16:30', note: '带一只小型犬' }),
  booking('203', '阮清', 8, 5),
  booking('204', '戴维', -1, 6, 'in'),
  booking('204', '方圆', 5, 2),
  booking('204', '柳如', 11, 3),
  booking('205', '施南', 0, 2, 'out', { time: '9:20' }),
  booking('205', '曾可', 3, 3),
  booking('205', '季风', 6, 5),
  booking('206', '罗素素', 1, 4, 'in', { people: 1 }),
  booking('206', '向晚', 6, 2),
  booking('206', '叶舟', 10, 4),
  booking('207', '程远', 2, 2, 'in', { time: '11:10' }),
  booking('207', '尹航', 4, 3),
  booking('207', '郁文', 9, 2),
  booking('208', '夏目', 0, 4, 'in'),
  booking('208', '凌霄', 4, 2),
  booking('208', '康宁', 8, 4),
  booking('301', '欧阳静', 1, 3, 'in', { people: 4 }),
  booking('301', '路遥', 4, 3),
  booking('301', '钱塘', 8, 3),
  booking('302', '楚河', 4, 3),
  booking('302', '裴然', 11, 3),
  booking('303', '黎漾', -1, 5, 'in', { people: 3 }),
  booking('303', '安然', 4, 2),
  booking('303', '古月', 7, 4),
  booking('304', '霍山', 1, 2, 'in'),
  booking('304', '展眉', 4, 3),
  booking('304', '尚可', 10, 3),
  booking('竹屋', '谢桥', 0, 4, 'in', { people: 4 }),
  booking('竹屋', '云舒', 4, 3),
  booking('竹屋', '高山', 9, 3),
  booking('松屋', '范舟', 0, 2, 'in', { time: '12:30', people: 4 }),
  booking('松屋', '苏晚', 2, 3, 'booked', { time: '17:00', note: '孩子过生日，备好蛋糕', people: 5 }),
  booking('松屋', '周亦', 5, 2),
  booking('松屋', '盛夏', 11, 3),
  booking('茶屋', '石安', 4, 2),
  booking('茶屋', '冯唐', 8, 4),
  booking('溪屋', '何夕', 1, 6, 'in', { people: 3 }),
  booking('溪屋', '田园', 8, 3),
]

const CLEANING: Record<string, Cleaning> = {
  ...Object.fromEntries(ROOMS.map((room) => [room, 'clean' as Cleaning])),
  101: 'dirty',
  102: 'dirty',
  104: 'cleaning',
  106: 'dirty',
  108: 'dirty',
  203: 'dirty',
  204: 'dirty',
  205: 'dirty',
  303: 'cleaning',
  松屋: 'dirty',
}
const NEXT_CLEANING: Record<Cleaning, Cleaning> = { dirty: 'cleaning', cleaning: 'clean', clean: 'dirty' }
const CLEANING_TEXT: Record<Cleaning, string> = { dirty: '待打扫', cleaning: '打扫中', clean: '已打扫' }
const CLEANING_CLASS: Record<Cleaning, string> = {
  dirty: 'bg-glaze-peach-100 text-glaze-peach-900',
  cleaning: 'bg-glaze-sky-300 text-glaze-sky-900',
  clean: 'bg-glaze-aqua-100 text-glaze-aqua-900',
}
const CLEANING_HUES: Record<Cleaning, Hue> = { dirty: 'peach', cleaning: 'sky', clean: 'aqua' }

const VIEWS: { value: View; label: string }[] = [
  { value: 'board', label: '房态' },
  { value: 'desk', label: '到离店' },
  { value: 'cleaning', label: '客房清洁' },
  { value: 'guests', label: '住客' },
]

const leavesToday = (item: Booking) => item.stay === 'in' && item.from + item.nights === TODAY
const barClass = (item: Booking) =>
  item.stay === 'repair'
    ? 'bg-glaze-n100 text-glaze-n700'
    : item.stay === 'out'
      ? 'bg-glaze-n50 text-glaze-n600'
      : leavesToday(item)
        ? 'bg-glaze-periwinkle-300 text-glaze-periwinkle-900'
        : item.stay === 'in'
          ? 'bg-glaze-aqua-300 text-glaze-aqua-900'
          : 'bg-glaze-sky-100 text-glaze-sky-900'
const LEGEND = [
  { label: '已入住', className: 'bg-glaze-aqua-300' },
  { label: '今天离店', className: 'bg-glaze-periwinkle-300' },
  { label: '待到店', className: 'bg-glaze-sky-100' },
  { label: '维修', className: 'bg-glaze-n100' },
]

interface Slot {
  room: string
  from: number
  nights: number
}

const clashIn = (bookings: Booking[], slot: Slot, except?: string) =>
  bookings.find(
    (item) =>
      item.id !== except && item.stay !== 'out' && item.room === slot.room && item.from < slot.from + slot.nights && slot.from < item.from + item.nights,
  )

interface Blocked {
  by: 'guest' | 'cleaning'
  text: string
}

type Panel = { type: 'detail'; id: string } | { type: 'new'; slot: Slot }

/** Front desk of a 24-room inn. Every view reads and changes the same bookings. */
export function HotelDashboardPage() {
  const toast = useToast()
  const [view, setView] = React.useState<View>('board')
  const [bookings, setBookings] = React.useState(BOOKINGS)
  const [cleaning, setCleaning] = React.useState(CLEANING)
  const [panel, setPanel] = React.useState<Panel>({ type: 'new', slot: { room: '106', from: TODAY, nights: 1 } })
  const [open, setOpen] = React.useState(false)

  const show = (next: Panel) => {
    setPanel(next)
    setOpen(true)
  }
  const change = (id: string, patch: Partial<Booking>) =>
    setBookings((all) => all.map((item) => (item.id === id ? { ...item, ...patch } : item)))
  const setRoom = (room: string, state: Cleaning) => setCleaning((all) => ({ ...all, [room]: state }))

  const move = (item: Booking, slot: Slot) => {
    const clash = clashIn(bookings, slot, item.id)
    if (clash) {
      toast({ title: `${slot.room} 在 ${short(Math.max(slot.from, clash.from))} 已被${clash.stay === 'repair' ? '维修' : ` ${clash.guest} `}占用`, status: 'warning' })
      return
    }
    change(item.id, { room: slot.room, from: slot.from })
    if (item.stay === 'in' && slot.room !== item.room) setRoom(item.room, 'dirty')
    toast({
      title: item.stay === 'in' ? `${item.guest} 搬到 ${slot.room}` : `${item.guest} 改到 ${slot.room}，${short(slot.from)} 到店`,
      status: 'normal',
      actionLabel: '撤销',
      onAction: () => {
        change(item.id, { room: item.room, from: item.from })
        setRoom(item.room, cleaning[item.room]!)
      },
    })
  }
  const checkIn = (item: Booking) => {
    change(item.id, { stay: 'in', time: NOW })
    toast({ title: `${item.guest} 已入住 ${item.room}`, status: 'normal' })
  }
  const checkOut = (item: Booking) => {
    change(item.id, { stay: 'out', nights: Math.max(1, TODAY - item.from), time: NOW })
    setRoom(item.room, 'dirty')
    toast({ title: `${item.guest} 已退房，${item.room} 待打扫`, status: 'normal' })
  }

  /** Why a guest cannot get the key yet */
  const blocked = (item: Booking): Blocked | undefined => {
    const stay = bookings.find((other) => other.id !== item.id && other.room === item.room && other.stay === 'in')
    if (stay) return { by: 'guest', text: `等 ${stay.guest} 退房` }
    return cleaning[item.room] === 'clean' ? undefined : { by: 'cleaning', text: CLEANING_TEXT[cleaning[item.room]!] }
  }

  const tonight = bookings.filter((item) => (item.stay === 'in' || item.stay === 'booked') && item.from <= TODAY && item.from + item.nights > TODAY)
  const arrivals = bookings
    .filter((item) => item.from === TODAY && item.stay !== 'repair' && item.time)
    .sort((a, b) => minutes(a.time!) - minutes(b.time!))
  const departures = bookings
    .filter((item) => leavesToday(item) || (item.stay === 'out' && item.time))
    .sort((a, b) => minutes(a.time ?? '12:00') - minutes(b.time ?? '12:00'))
  const next = arrivals.find((item) => item.stay === 'booked')
  const today = dayOf(TODAY)

  return (
    <main data-slot="hotel-dashboard" className="glaze-accent-aqua min-h-dvh bg-glaze-canvas text-glaze-n900">
      <Tabs value={view} onValueChange={(next) => setView(next as View)} className="mx-auto max-w-360 gap-6 px-5 py-6 sm:px-6 sm:py-10">
        <header className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight">竹里山房</h1>
            <Button onClick={() => show({ type: 'new', slot: firstFree(bookings) })}>
              <PlusIcon size={16} weight="bold" />
              新预订
            </Button>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <TabsList aria-label="主导航" className="max-sm:w-full">
              {VIEWS.map((item) => (
                <TabsTrigger key={item.value} value={item.value} className="max-sm:px-2">
                  {item.label}
                </TabsTrigger>
              ))}
            </TabsList>
            <span className="text-sm text-glaze-n600">
              {today.getMonth() + 1} 月 {today.getDate()} 日 周{WEEKDAYS[today.getDay()]}
            </span>
          </div>
        </header>

        <TabsContent value="board" className="grid grid-cols-1 gap-4 lg:grid-cols-4">
          <Tile tone="aqua" render={<section aria-label="今晚" />} className="min-h-0 min-w-0 gap-4">
            <h2 className="m-0 text-lg font-semibold">今晚</h2>
            <div className="flex flex-col gap-3">
              <span className="font-glaze-display text-4xl font-bold tracking-tight">
                {tonight.length} <span className="text-lg font-medium">/ {ROOMS.length} 间</span>
              </span>
              <Meter value={tonight.length} max={ROOMS.length} hue="aqua" aria-label="今晚" />
            </div>
          </Tile>
          <Tile render={<section aria-label="到店" />} className="min-h-0 min-w-0 gap-4">
            <h2 className="m-0 text-lg font-semibold">今天到店</h2>
            <DayCount done={arrivals.filter((item) => item.stay === 'in').length} total={arrivals.length} />
          </Tile>
          <Tile render={<section aria-label="离店" />} className="min-h-0 min-w-0 gap-4">
            <h2 className="m-0 text-lg font-semibold">今天离店</h2>
            <DayCount done={departures.filter((item) => item.stay === 'out').length} total={departures.length} />
          </Tile>
          <Tile tone="sky" render={<section aria-label="下一位" />} className="min-h-0 min-w-0 gap-4">
            <h2 className="m-0 text-lg font-semibold">下一位</h2>
            {next ? (
              <div className="flex items-end justify-between gap-3">
                <span className="min-w-0">
                  <span className="block truncate text-2xl font-semibold tracking-tight">{next.guest}</span>
                  <span className="block text-sm">
                    {next.time}，{next.room}
                  </span>
                </span>
                <Button size="sm" variant="secondary" aria-label={`查看 ${next.guest}`} onClick={() => show({ type: 'detail', id: next.id })}>
                  查看
                </Button>
              </div>
            ) : (
              <span className="text-sm">都到了</span>
            )}
          </Tile>
          <Board
            bookings={bookings}
            onOpen={(id) => show({ type: 'detail', id })}
            onMove={move}
            onCreate={(slot) => show({ type: 'new', slot })}
          />
        </TabsContent>

        <TabsContent value="desk" className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
          <DeskList title="到店" items={arrivals} done="in" onOpen={(id) => show({ type: 'detail', id })}>
              {(item) => {
                const reason = blocked(item)
                return (
                  <>
                    {reason?.by === 'guest' && <StatusPill size="sm" status="disabled">{reason.text}</StatusPill>}
                    {reason?.by === 'cleaning' && (
                      <Button size="sm" variant="soft" aria-label={`${item.room} ${reason.text}`} onClick={() => setRoom(item.room, NEXT_CLEANING[cleaning[item.room]!])}>
                        {reason.text}
                      </Button>
                    )}
                    <Button size="sm" disabled={!!reason} onClick={() => checkIn(item)}>
                      入住
                    </Button>
                  </>
                )
              }}
          </DeskList>
          <DeskList title="离店" items={departures} done="out" onOpen={(id) => show({ type: 'detail', id })}>
            {(item) => (
              <Button size="sm" variant="secondary" onClick={() => checkOut(item)}>
                退房
              </Button>
            )}
          </DeskList>
        </TabsContent>

        <TabsContent value="cleaning" className="grid grid-cols-1 gap-4 lg:grid-cols-4">
          <CleaningPlan bookings={bookings} cleaning={cleaning} onChange={setRoom} />
        </TabsContent>

        <TabsContent value="guests">
          <GuestList
            bookings={bookings}
            onOpen={(id) => show({ type: 'detail', id })}
            onExtend={(item) => {
              change(item.id, { nights: item.nights + 1 })
              toast({ title: `${item.guest} 续住到 ${short(item.from + item.nights + 1)}`, status: 'normal' })
            }}
          />
        </TabsContent>
      </Tabs>

      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerContent>
          {panel.type === 'new' ? (
            <NewBooking
              key={`${panel.slot.room}-${panel.slot.from}-${panel.slot.nights}`}
              slot={panel.slot}
              bookings={bookings}
              onSave={(slot, guest) => {
                setBookings([...bookings, { ...booking(slot.room, guest, slot.from, slot.nights), id: `new-${bookings.length}`, time: slot.from === TODAY ? '18:00' : undefined }])
                setOpen(false)
                toast({ title: `${guest} 订了 ${slot.room}，${short(slot.from)} 到店`, status: 'normal' })
              }}
            />
          ) : (
            <Detail
              item={bookings.find((item) => item.id === panel.id)}
              bookings={bookings}
              blocked={blocked}
              onMove={(item, room) => move(item, { room, from: item.from, nights: item.nights })}
              onCheckIn={checkIn}
              onCheckOut={checkOut}
              onRemove={(item) => {
                setOpen(false)
                setBookings(bookings.filter((other) => other.id !== item.id))
                toast({
                  title: item.stay === 'repair' ? `${item.room} 恢复可订` : `已取消 ${item.guest} 的预订`,
                  status: 'normal',
                  actionLabel: '撤销',
                  onAction: () => setBookings((all) => [...all, item]),
                })
              }}
            />
          )}
        </DrawerContent>
      </Drawer>
    </main>
  )
}

function DayCount({ done, total }: { done: number; total: number }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="font-glaze-display text-4xl font-bold tracking-tight">
        {done} <span className="text-lg font-medium text-glaze-n600">/ {total} 位</span>
      </span>
      <Meter value={done} max={total || 1} hue="accent" aria-label="已办" />
    </div>
  )
}

const minutes = (time: string) => Number(time.split(':')[0]) * 60 + Number(time.split(':')[1])
const firstFree = (bookings: Booking[]): Slot => {
  const room = ROOMS.find((item) => !clashIn(bookings, { room: item, from: TODAY, nights: 1 })) ?? ROOMS[0]!
  return { room, from: TODAY, nights: 1 }
}

interface BoardProps {
  bookings: Booking[]
  onOpen: (id: string) => void
  onMove: (item: Booking, slot: Slot) => void
  onCreate: (slot: Slot) => void
}

interface Drag {
  /** Missing while a new booking is drawn on empty nights */
  item?: Booking
  startX: number
  startY: number
  slot: Slot
  moved: boolean
}

/** Rooms by nights. A bar runs from noon of the arrival day to noon of the departure day. */
function Board({ bookings, onOpen, onMove, onCreate }: BoardProps) {
  const rtl = useDirection() === 'rtl'
  const areaRef = React.useRef<HTMLDivElement>(null)
  const [drag, setDrag] = React.useState<Drag | null>(null)
  /** Swallows the click that follows a drag */
  const draggedRef = React.useRef(false)
  const place = (slot: Slot): React.CSSProperties => ({
    top: `${(ROOMS.indexOf(slot.room) / ROOMS.length) * 100}%`,
    height: `${100 / ROOMS.length}%`,
    insetInlineStart: `${((slot.from + 0.5) / DAYS) * 100}%`,
    width: `${(slot.nights / DAYS) * 100}%`,
  })

  const locate = (event: React.PointerEvent) => {
    const rect = areaRef.current!.getBoundingClientRect()
    const x = (rtl ? rect.right - event.clientX : event.clientX - rect.left) / rect.width
    const row = Math.floor(((event.clientY - rect.top) / rect.height) * ROOMS.length)
    return { day: x * DAYS, room: ROOMS[Math.max(0, Math.min(ROOMS.length - 1, row))]! }
  }
  const start = (event: React.PointerEvent, item?: Booking) => {
    if (event.button !== 0 || (item && event.pointerType === 'touch')) return
    if (item && (item.stay === 'out' || item.stay === 'repair')) return
    const { day, room } = locate(event)
    const from = Math.floor(day)
    if (!item && (from < TODAY || clashIn(bookings, { room, from, nights: 1 }))) return
    event.currentTarget.setPointerCapture(event.pointerId)
    setDrag({ item, startX: event.clientX, startY: event.clientY, moved: false, slot: item ? { room: item.room, from: item.from, nights: item.nights } : { room, from, nights: 1 } })
  }
  const track = (event: React.PointerEvent) => {
    if (!drag) return
    const moved = drag.moved || Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) > 5
    if (!moved) return
    const { day, room } = locate(event)
    if (!drag.item) {
      const nights = Math.max(1, Math.floor(day) - drag.slot.from + 1)
      const slot = { ...drag.slot, nights }
      if (!clashIn(bookings, slot) && slot.from + nights <= DAYS) setDrag({ ...drag, moved, slot })
      return
    }
    const shift = Math.round((((event.clientX - drag.startX) * (rtl ? -1 : 1)) / areaRef.current!.clientWidth) * DAYS)
    // A guest who has arrived can change rooms, not the arrival day
    const from = drag.item.stay === 'in' ? drag.item.from : Math.max(TODAY, Math.min(DAYS - 1, drag.item.from + shift))
    setDrag({ ...drag, moved, slot: { room, from, nights: drag.item.nights } })
  }
  const finish = () => {
    if (!drag) return
    draggedRef.current = drag.moved
    setDrag(null)
    if (!drag.item) onCreate(drag.slot)
    else if (drag.moved && (drag.slot.room !== drag.item.room || drag.slot.from !== drag.item.from)) onMove(drag.item, drag.slot)
  }
  const refused = !!drag?.item && !!clashIn(bookings, drag.slot, drag.item.id)

  return (
    <Tile render={<section aria-label="房态" />} className="min-h-0 min-w-0 justify-start gap-4 lg:col-span-4">
      <ul aria-label="颜色" className="m-0 flex list-none flex-wrap gap-x-5 gap-y-1 p-0 text-sm text-glaze-n700">
        {LEGEND.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <span aria-hidden className={cn('h-2.5 w-5 rounded-full', item.className)} />
            {item.label}
          </li>
        ))}
      </ul>
      <div className="-mx-6 -mb-6 overflow-x-auto pb-6">
        <div className="grid h-220 min-w-228 grid-cols-[5rem_1fr] grid-rows-[2.75rem_1fr] select-none md:grid-cols-[8.5rem_1fr]">
          <span className="sticky start-0 top-0 z-30 bg-glaze-n0" />
          <div className="sticky top-0 z-20 grid grid-cols-14 bg-glaze-n0">
            {Array.from({ length: DAYS }, (_, index) => (
              <span
                key={index}
                aria-current={index === TODAY ? 'date' : undefined}
                className={cn(
                  'flex items-center justify-center gap-1.5 text-sm',
                  index === TODAY ? 'rounded-t-control bg-glaze-accent-100 font-semibold text-glaze-accent-900' : index < TODAY ? 'text-glaze-n600' : 'text-glaze-n900',
                )}
              >
                {dayOf(index).getDate()}
                <span className="text-xs font-normal">{WEEKDAYS[dayOf(index).getDay()]}</span>
              </span>
            ))}
          </div>

          <div className="sticky start-0 z-10 grid auto-rows-fr bg-glaze-n0">
            {ROOMS.map((room) => {
              const type = typeOf(room)
              const first = type.rooms[0] === room
              return (
                <span key={room} className={cn('flex items-center justify-between gap-2 border-t ps-6 pe-3 text-sm font-medium', first ? 'border-glaze-n150' : 'border-glaze-n50')}>
                  {room}
                  {first && <span className="font-normal text-glaze-n600 max-md:hidden">{type.name}</span>}
                </span>
              )
            })}
          </div>

          <div
            ref={areaRef}
            className="relative cursor-cell overflow-hidden"
            onPointerDown={(event) => event.target === event.currentTarget && start(event)}
            onPointerMove={track}
            onPointerUp={finish}
            onPointerCancel={() => setDrag(null)}
          >
            <div aria-hidden className="pointer-events-none absolute inset-0 grid grid-cols-14">
              {Array.from({ length: DAYS }, (_, index) => (
                <span
                  key={index}
                  className={cn(index === TODAY ? 'bg-glaze-accent-50' : [0, 6].includes(dayOf(index).getDay()) && 'bg-glaze-n25')}
                />
              ))}
            </div>
            <div aria-hidden className="pointer-events-none absolute inset-0 grid auto-rows-fr">
              {ROOMS.map((room) => (
                <span key={room} className={cn('border-t', typeOf(room).rooms[0] === room ? 'border-glaze-n150' : 'border-glaze-n50')} />
              ))}
            </div>
            {[...bookings]
              .sort((a, b) => ROOMS.indexOf(a.room) - ROOMS.indexOf(b.room) || a.from - b.from)
              .map((item) => (
                <button
                  key={item.id}
                  type="button"
                  style={place(item)}
                  onPointerDown={(event) => {
                    event.stopPropagation()
                    draggedRef.current = false
                    start(event, item)
                  }}
                  onClick={() => {
                    if (!draggedRef.current) onOpen(item.id)
                    draggedRef.current = false
                  }}
                  aria-label={`${item.room}，${item.guest}，${short(item.from)} 到 ${short(item.from + item.nights)}，${stayText(item)}`}
                  className={cn(
                    'group absolute flex cursor-pointer px-0.5 py-0.75 text-start outline-none',
                    drag?.item?.id === item.id && drag.moved && 'opacity-35',
                  )}
                >
                  <span
                    className={cn(
                      'flex min-w-0 flex-1 items-center rounded-full px-3 text-sm group-hover:brightness-95 group-focus-visible:ring-2 group-focus-visible:ring-glaze-accent-700 group-focus-visible:ring-inset',
                      barClass(item),
                    )}
                    // Keeps the name in view when the stay began before the board does
                    style={item.from < 0 ? { paddingInlineStart: `calc(${((-item.from - 0.5) / item.nights) * 100}% + 0.5rem)` } : undefined}
                  >
                    <span className="truncate">{item.guest}</span>
                  </span>
                </button>
              ))}
            {drag && (drag.moved || !drag.item) && (
              <span aria-hidden style={place(drag.slot)} className="pointer-events-none absolute z-10 flex px-0.5 py-0.75">
                <span
                  className={cn(
                    'flex min-w-0 flex-1 items-center gap-2 rounded-full px-3 text-sm font-medium shadow-glaze-overlay',
                    refused ? 'bg-glaze-coral-100 text-glaze-coral-900 ring-2 ring-glaze-coral-500' : 'bg-glaze-inverse text-glaze-on-inverse',
                  )}
                >
                  <span className="truncate">{refused ? '已占用' : (drag.item?.guest ?? `${drag.slot.nights} 晚`)}</span>
                </span>
              </span>
            )}
          </div>
        </div>
      </div>
    </Tile>
  )
}

const stayText = (item: Booking) =>
  item.stay === 'repair' ? '维修' : item.stay === 'out' ? '已离店' : leavesToday(item) ? '今天离店' : item.stay === 'in' ? '已入住' : '待到店'

interface DeskListProps {
  title: string
  items: Booking[]
  /** Stay that means nothing is left to do */
  done: Stay
  onOpen: (id: string) => void
  children: (item: Booking) => React.ReactNode
}

function DeskList({ title, items, done, onOpen, children }: DeskListProps) {
  const left = items.filter((item) => item.stay !== done).length
  return (
    <Tile render={<section aria-label={title} />} className="min-h-0 min-w-0 justify-start gap-2">
      <h2 className="m-0 flex items-baseline justify-between gap-3 text-lg font-semibold">
        {title}
        <span className="text-sm font-normal text-glaze-n600">{left ? `还有 ${left} 位` : '都办完了'}</span>
      </h2>
      <ul className="m-0 list-none divide-y divide-glaze-n50 p-0">
        {items.map((item) => {
          const finished = item.stay === done
          return (
            <li key={item.id} className="grid min-h-17 grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-3 py-3">
              <span className="text-sm text-glaze-n600">{item.time ?? '12:00'}</span>
              <button type="button" onClick={() => onOpen(item.id)} className="glaze-hit-area min-w-0 cursor-pointer rounded-item text-start glaze-focus">
                <span className={cn('block truncate text-sm font-semibold', finished && 'text-glaze-n600')}>
                  {item.guest} <span className="font-normal text-glaze-n600">{item.room}</span>
                </span>
                {item.note && <span className="block text-sm text-glaze-n700">{item.note}</span>}
              </button>
              <span className="flex items-center gap-2 max-sm:flex-col max-sm:items-end">
                {finished ? (
                  <StatusPill size="sm" status="normal">
                    已办
                  </StatusPill>
                ) : (
                  children(item)
                )}
              </span>
            </li>
          )
        })}
      </ul>
    </Tile>
  )
}

interface CleaningPlanProps {
  bookings: Booking[]
  cleaning: Record<string, Cleaning>
  onChange: (room: string, state: Cleaning) => void
}

/** Rooms by type; pressing one moves it to its next cleaning state */
function CleaningPlan({ bookings, cleaning, onChange }: CleaningPlanProps) {
  const left = ROOMS.filter((room) => cleaning[room] !== 'clean')
  const urgent = left.filter((room) => bookings.some((item) => item.room === room && item.from === TODAY && item.stay === 'booked'))
  const cell = (room: string) => {
    const state = cleaning[room]!
    const repair = bookings.some((item) => item.room === room && item.stay === 'repair')
    const guest = bookings.find((item) => item.room === room && item.stay === 'in')
    const arrival = bookings.find((item) => item.room === room && item.from === TODAY && item.stay === 'booked')
    return (
      <button
        key={room}
        type="button"
        disabled={repair}
        onClick={() => onChange(room, NEXT_CLEANING[state])}
        className={cn(
          'flex min-h-28 min-w-0 flex-col justify-between gap-2 rounded-inner p-4 text-start transition-colors glaze-focus enabled:cursor-pointer enabled:hover:brightness-97',
          repair ? 'bg-glaze-n50 text-glaze-n700' : CLEANING_CLASS[state],
        )}
      >
        <span className="text-lg font-semibold">{room}</span>
        <span className="flex flex-col text-sm">
          <span className="font-medium">{repair ? '维修' : CLEANING_TEXT[state]}</span>
          <span className="truncate">{arrival ? `${arrival.time} 到客` : guest ? guest.guest : '空房'}</span>
        </span>
      </button>
    )
  }

  return (
    <>
      <Tile tone="accent" className="min-h-0 min-w-0 gap-8 self-start">
        <p role="status" className="m-0 text-2xl font-semibold tracking-tight">
          {left.length === 0 ? '全部打扫完了' : `还有 ${left.length} 间${urgent.length ? `，${urgent.join('、')} 今天有客人到` : ''}`}
        </p>
        <div className="flex flex-col gap-4">
          {(['dirty', 'cleaning', 'clean'] as const).map((state) => {
            const count = ROOMS.filter((room) => cleaning[room] === state).length
            return (
              <div key={state} className="flex flex-col gap-1.5 text-sm">
                <span className="flex justify-between font-medium">
                  {CLEANING_TEXT[state]}
                  <span>{count}</span>
                </span>
                <Meter value={count} max={ROOMS.length} hue={CLEANING_HUES[state]} aria-label={CLEANING_TEXT[state]} />
              </div>
            )
          })}
        </div>
      </Tile>
      <Tile render={<section aria-label="客房清洁" />} className="min-h-0 min-w-0 justify-start gap-6 lg:col-span-3">
        {TYPES.map((type) => (
          <div key={type.name} className="flex flex-col gap-3">
            <h2 className="m-0 text-sm font-medium text-glaze-n700">{type.name}</h2>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{type.rooms.map(cell)}</div>
          </div>
        ))}
      </Tile>
    </>
  )
}

interface GuestListProps {
  bookings: Booking[]
  onOpen: (id: string) => void
  onExtend: (item: Booking) => void
}

function GuestList({ bookings, onOpen, onExtend }: GuestListProps) {
  const guests = bookings.filter((item) => item.stay === 'in').sort((a, b) => a.from + a.nights - (b.from + b.nights))
  return (
    <Tile render={<section aria-label="住客" />} className="min-h-0 min-w-0 justify-start gap-4">
      <h2 className="m-0 text-lg font-semibold">
        在住 {guests.reduce((sum, item) => sum + item.people, 0)} 人
      </h2>
      <Table className="max-sm:[&_:is(td,th)]:px-2">
        <TableHeader>
          <TableRow>
            <TableHead>房间</TableHead>
            <TableHead>客人</TableHead>
            <TableHead className="max-md:hidden">人数</TableHead>
            <TableHead className="max-md:hidden">电话</TableHead>
            <TableHead>离店</TableHead>
            <TableHead className="w-32">续住</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {guests.map((item) => {
            const end = item.from + item.nights
            const clash = clashIn(bookings, { room: item.room, from: end, nights: 1 }, item.id)
            return (
              <TableRow key={item.id} className="h-14">
                <TableCell className="font-medium whitespace-nowrap">{item.room}</TableCell>
                <TableCell>
                  <button type="button" onClick={() => onOpen(item.id)} className="glaze-hit-area cursor-pointer rounded-item text-start font-medium whitespace-nowrap glaze-focus">
                    {item.guest}
                  </button>
                </TableCell>
                <TableCell className="text-glaze-n700 max-md:hidden">{item.people} 人</TableCell>
                <TableCell className="text-glaze-n700 max-md:hidden">
                  <bdi dir="ltr">{item.phone}</bdi>
                </TableCell>
                <TableCell className="whitespace-nowrap text-glaze-n700">
                  {end === TODAY ? (
                    <StatusPill size="sm" status="info">
                      今天
                    </StatusPill>
                  ) : (
                    short(end)
                  )}
                </TableCell>
                <TableCell className="py-0">
                  <Button size="sm" variant="secondary" disabled={!!clash} onClick={() => onExtend(item)}>
                    {clash ? '后一晚已订' : '续住一晚'}
                  </Button>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </Tile>
  )
}

interface DetailProps {
  item: Booking | undefined
  bookings: Booking[]
  blocked: (item: Booking) => Blocked | undefined
  onMove: (item: Booking, room: string) => void
  onCheckIn: (item: Booking) => void
  onCheckOut: (item: Booking) => void
  onRemove: (item: Booking) => void
}

function Detail({ item: current, bookings, blocked, onMove, onCheckIn, onCheckOut, onRemove }: DetailProps) {
  // Still shown while the drawer slides out after the booking is removed
  const lastRef = React.useRef(current)
  if (current) lastRef.current = current
  const item = lastRef.current
  if (!item) return null
  const type = typeOf(item.room)
  const guest = item.stay !== 'repair'
  const free = ROOMS.filter((room) => room === item.room || !clashIn(bookings, { ...item, room }, item.id))
  const reason = item.stay === 'booked' && item.from === TODAY ? blocked(item) : undefined
  return (
    <>
      <DrawerHeader>
        <DrawerTitle>{item.guest}</DrawerTitle>
        <DrawerDescription>{stayText(item)}</DrawerDescription>
      </DrawerHeader>
      <DrawerBody>
        <KeyValueList className="mb-6">
          {[
            ['房间', `${item.room} ${type.name}`],
            ['日期', `${short(item.from)} – ${short(item.from + item.nights)}，${item.nights} 晚`],
            ...(guest
              ? [
                  ['人数', `${item.people} 人`],
                  ['电话', item.phone],
                  ['房费', `¥${(type.rate * item.nights).toLocaleString('zh-CN')}`],
                ]
              : []),
            ...(item.note ? [['备注', item.note]] : []),
          ].map(([label, value]) => (
            <KeyValueItem key={label}>
              <KeyValueLabel>{label}</KeyValueLabel>
              <KeyValueValue>{value}</KeyValueValue>
            </KeyValueItem>
          ))}
        </KeyValueList>
        {(item.stay === 'booked' || item.stay === 'in') && (
          <Field>
            <FieldLabel>换到</FieldLabel>
            <Select items={free.map((room) => ({ value: room, label: `${room} ${typeOf(room).name}` }))} value={item.room} onValueChange={(room) => room && room !== item.room && onMove(item, room)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {free.map((room) => (
                  <SelectItem key={room} value={room}>
                    {room} {typeOf(room).name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        )}
      </DrawerBody>
      {item.stay !== 'out' && (
        <DrawerFooter>
          {reason && <span className="me-auto text-sm text-glaze-peach-700">{reason.text}</span>}
          {item.stay === 'booked' && (
            <Button variant="danger" onClick={() => onRemove(item)}>
              取消预订
            </Button>
          )}
          {item.stay === 'repair' && <Button onClick={() => onRemove(item)}>结束维修</Button>}
          {item.stay === 'booked' && item.from === TODAY && (
            <Button disabled={!!reason} onClick={() => onCheckIn(item)}>
              入住
            </Button>
          )}
          {item.stay === 'in' && <Button onClick={() => onCheckOut(item)}>退房</Button>}
        </DrawerFooter>
      )}
    </>
  )
}

interface NewBookingProps {
  slot: Slot
  bookings: Booking[]
  onSave: (slot: Slot, guest: string) => void
}

function NewBooking({ slot: initial, bookings, onSave }: NewBookingProps) {
  const [slot, setSlot] = React.useState(initial)
  const [guest, setGuest] = React.useState('')
  const [tried, setTried] = React.useState(false)
  const clash = clashIn(bookings, slot)
  const days = Array.from({ length: DAYS - TODAY }, (_, index) => ({ value: TODAY + index, label: `${short(TODAY + index)} 周${WEEKDAYS[dayOf(TODAY + index).getDay()]}` }))
  const rooms = ROOMS.map((room) => ({ value: room, label: `${room} ${typeOf(room).name}` }))
  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    setTried(true)
    if (guest.trim() && !clash) onSave(slot, guest.trim())
  }
  return (
    <form noValidate onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
      <DrawerHeader>
        <DrawerTitle>新预订</DrawerTitle>
      </DrawerHeader>
      <DrawerBody className="flex flex-col gap-5">
        <Field invalid={tried && !guest.trim()}>
          <FieldLabel>客人</FieldLabel>
          <Input value={guest} onChange={(event) => setGuest(event.target.value)} autoComplete="off" />
          <FieldError match={tried && !guest.trim()}>填写客人姓名</FieldError>
        </Field>
        <Field>
          <FieldLabel>到店</FieldLabel>
          <Select items={days} value={slot.from} onValueChange={(from) => from !== null && setSlot({ ...slot, from })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {days.map((day) => (
                <SelectItem key={day.value} value={day.value}>
                  {day.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field>
          <FieldLabel>晚数</FieldLabel>
          <NumberField min={1} max={DAYS} value={slot.nights} onValueChange={(nights) => setSlot({ ...slot, nights: nights ?? 1 })} />
        </Field>
        <Field invalid={!!clash}>
          <FieldLabel>房间</FieldLabel>
          <Select items={rooms} value={slot.room} onValueChange={(room) => room && setSlot({ ...slot, room })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {rooms.map((room) => (
                <SelectItem key={room.value} value={room.value} disabled={!!clashIn(bookings, { ...slot, room: room.value })}>
                  {room.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldError match={!!clash}>{clash && `${short(Math.max(clash.from, slot.from))} 已被占用`}</FieldError>
        </Field>
      </DrawerBody>
      <DrawerFooter>
        <span className="me-auto text-xl font-semibold">¥{(typeOf(slot.room).rate * slot.nights).toLocaleString('zh-CN')}</span>
        <Button type="submit">保存</Button>
      </DrawerFooter>
    </form>
  )
}
