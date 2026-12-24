import * as React from 'react'
import {
  BedIcon,
  BicycleIcon,
  CameraIcon,
  CoffeeIcon,
  CopyIcon,
  DropIcon,
  ForkKnifeIcon,
  MountainsIcon,
  PlusIcon,
  TrainIcon,
  XIcon,
  type Icon,
} from '@phosphor-icons/react'
import { BudgetMeterCard } from '@/components/cards/budget-meter-card'
import { ChecklistCard } from '@/components/cards/checklist-card'
import { FlightRouteCard } from '@/components/cards/flight-route-card'
import { HotelStayCard } from '@/components/cards/hotel-stay-card'
import { Avatar, AvatarFallback, AvatarGroup } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { CopyButton } from '@/components/ui/copy-button'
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
import { Grid } from '@/components/ui/grid'
import { Input } from '@/components/ui/input'
import { ItemIcon } from '@/components/ui/item-icon'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Tile } from '@/components/ui/tile'
import { TimeField } from '@/components/ui/time-field'
import { useToast } from '@/components/ui/toast'
import type { Hue } from '@/lib/tokens'

type StopType = 'transit' | 'food' | 'sight' | 'stay'

const STOP_TYPES: Record<StopType, { label: string; icon: Icon; hue: Hue }> = {
  sight: { label: '游玩', icon: MountainsIcon, hue: 'mint' },
  food: { label: '吃饭', icon: ForkKnifeIcon, hue: 'peach' },
  transit: { label: '交通', icon: TrainIcon, hue: 'sky' },
  stay: { label: '住宿', icon: BedIcon, hue: 'lilac' },
}

interface Stop {
  id: string
  time: string
  title: string
  detail?: string
  type: StopType
  icon?: Icon
}

interface Day {
  id: string
  label: string
  weather: string
  rain: string
  stops: Stop[]
}

const DAYS: Day[] = [
  {
    id: 'd1',
    label: '12/10 周四',
    weather: '6–17°',
    rain: '0%',
    stops: [
      { id: '1', time: '12:35', title: '大理站', detail: 'D8662 · 二等座 4 人', type: 'transit' },
      { id: '2', time: '14:00', title: '段公子白族菜', detail: '酸辣鱼、乳扇', type: 'food' },
      { id: '3', time: '16:30', title: '古城南门', detail: '日落前拍合影', type: 'sight', icon: CameraIcon },
      { id: '4', time: '18:30', title: '海东民宿', detail: '办理入住', type: 'stay' },
    ],
  },
  {
    id: 'd2',
    label: '12/11 周五',
    weather: '5–18°',
    rain: '0%',
    stops: [
      { id: '5', time: '08:30', title: '洱海生态廊道', detail: '租车点：龙龛码头', type: 'sight', icon: BicycleIcon },
      { id: '6', time: '12:00', title: '喜洲粑粑', detail: '四方街东口', type: 'food' },
      { id: '7', time: '14:30', title: '喜洲麦田咖啡', detail: '已订靠窗 4 位', type: 'food', icon: CoffeeIcon },
    ],
  },
  {
    id: 'd3',
    label: '12/12 周六',
    weather: '3–14°',
    rain: '30%',
    stops: [
      { id: '8', time: '09:00', title: '苍山感通索道', detail: '票号 4 张', type: 'sight' },
      { id: '9', time: '13:00', title: '寂照庵素斋', detail: '自助，11:00–13:30', type: 'food' },
      { id: '10', time: '19:00', title: '人民路夜市', type: 'food' },
    ],
  },
  {
    id: 'd4',
    label: '12/13 周日',
    weather: '6–16°',
    rain: '10%',
    stops: [
      { id: '11', time: '10:00', title: '床单厂艺术区', detail: '周日市集', type: 'sight', icon: CameraIcon },
      { id: '12', time: '14:20', title: '大理凤仪机场', detail: 'MU5722 · 提前 90 分钟', type: 'transit' },
    ],
  },
]

const TRAVELERS: { initials: string; hue: Hue }[] = [
  { initials: '周', hue: 'peach' },
  { initials: '沈', hue: 'sky' },
  { initials: '林', hue: 'mint' },
  { initials: '贺', hue: 'lilac' },
]

export function TripPlannerPage() {
  const toast = useToast()
  const [days, setDays] = React.useState(DAYS)
  /** Day the new stop is added to; the dialog is open while set */
  const [addingTo, setAddingTo] = React.useState<string | null>(null)
  const [title, setTitle] = React.useState('')
  const [time, setTime] = React.useState('10:00')
  const [type, setType] = React.useState<StopType>('sight')

  const openAdd = (dayId: string) => {
    setTitle('')
    setTime('10:00')
    setType('sight')
    setAddingTo(dayId)
  }

  const addStop = (event: React.SubmitEvent) => {
    event.preventDefault()
    if (!title.trim()) return
    const stop: Stop = { id: `s${Date.now()}`, time, title: title.trim(), type }
    setDays((prev) =>
      prev.map((day) =>
        day.id === addingTo
          ? { ...day, stops: [...day.stops, stop].sort((a, b) => a.time.localeCompare(b.time)) }
          : day,
      ),
    )
    setAddingTo(null)
  }

  const removeStop = (dayId: string, stopId: string) =>
    setDays((prev) =>
      prev.map((day) => (day.id === dayId ? { ...day, stops: day.stops.filter((stop) => stop.id !== stopId) } : day)),
    )

  const shareText = () =>
    days
      .map((day) => [day.label, ...day.stops.map((stop) => `${stop.time} ${stop.title}`)].join('\n'))
      .join('\n\n')

  return (
    <div className="glaze-accent-mint flex flex-col gap-8 text-glaze-n900">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight">大理四天</h1>
          <span className="text-base text-glaze-n600">12 月 10 日 – 13 日</span>
        </div>
        <div className="flex items-center gap-3">
          <AvatarGroup>
            {TRAVELERS.map((traveler) => (
              <Avatar key={traveler.initials} hue={traveler.hue}>
                <AvatarFallback>{traveler.initials}</AvatarFallback>
              </Avatar>
            ))}
          </AvatarGroup>
          <CopyButton size="md" variant="primary" value={shareText}>
            <CopyIcon size={14} weight="bold" />
            复制行程
          </CopyButton>
        </div>
      </header>

      <div className="-mx-4 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 xl:mx-0 xl:grid xl:grid-cols-4 xl:overflow-visible xl:px-0 xl:pb-0">
        {days.map((day) => (
          <Tile key={day.id} className="min-h-0 w-72 shrink-0 snap-start justify-start gap-5 p-5 xl:w-auto">
            <div className="flex items-center justify-between gap-2">
              <h2 className="m-0 text-lg font-semibold">{day.label}</h2>
              <span className="flex items-center gap-2 text-sm text-glaze-n600 tabular-nums">
                {day.weather}
                {day.rain !== '0%' && (
                  <span className="flex items-center gap-0.5 text-glaze-sky-700">
                    <DropIcon size={14} weight="fill" aria-label="降水" />
                    {day.rain}
                  </span>
                )}
              </span>
            </div>
            <ol className="m-0 flex flex-1 list-none flex-col gap-1 p-0">
              {day.stops.map((stop) => {
                const meta = STOP_TYPES[stop.type]
                const StopIcon = stop.icon ?? meta.icon
                return (
                  <li key={stop.id} className="group/stop relative -mx-2 flex items-start gap-3 rounded-control p-2 hover:bg-glaze-n25">
                    <ItemIcon hue={meta.hue}>
                      <StopIcon weight="duotone" aria-label={meta.label} />
                    </ItemIcon>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="text-xs text-glaze-n600 tabular-nums">{stop.time}</span>
                      <span className="truncate text-base font-medium">{stop.title}</span>
                      {stop.detail && <span className="truncate text-sm text-glaze-n600">{stop.detail}</span>}
                    </span>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="absolute top-1 right-1 size-8 opacity-0 group-hover/stop:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100"
                      aria-label={`删除${stop.title}`}
                      onClick={() => removeStop(day.id, stop.id)}
                    >
                      <XIcon size={14} />
                    </Button>
                  </li>
                )
              })}
            </ol>
            <Button variant="secondary" size="sm" onClick={() => openAdd(day.id)}>
              <PlusIcon size={14} weight="bold" />
              添加
            </Button>
          </Tile>
        ))}
      </div>

      <Grid>
        <HotelStayCard
          size="w"
          hotel="海东临海民宿"
          address="大理市海东镇文笔村 27 号"
          room="海景双床房 × 2"
          checkIn={{ date: '12 月 10 日 周四', time: '15:00' }}
          checkOut={{ date: '12 月 13 日 周日', time: '12:00' }}
          nights={3}
          onNavigate={() => toast({ title: '地址已复制', status: 'normal' })}
          onCall={() => toast({ title: '正在呼叫 0872-248 6612', status: 'info' })}
        />
        <FlightRouteCard
          size="w"
          flightNo="MU5722"
          fromCode="DLU"
          fromCity="大理"
          toCode="HGH"
          toCity="杭州"
          departTime="15:50"
          arriveTime="19:05"
          gate="B4"
        />
        <BudgetMeterCard
          size="w"
          label="四人预算"
          spent={8460}
          budget={12000}
          categories={[
            { name: '交通', amount: '¥4,320', hue: 'sky' },
            { name: '住宿', amount: '¥2,940', hue: 'lilac' },
            { name: '吃饭', amount: '¥780', hue: 'peach' },
            { name: '门票', amount: '¥420', hue: 'mint' },
          ]}
        />
        <ChecklistCard
          size="w"
          title="行李"
          items={[
            { id: 'id', label: '身份证', checked: true },
            { id: 'sun', label: '防晒霜、墨镜', checked: true },
            { id: 'coat', label: '厚外套（早晚 5°）' },
            { id: 'medicine', label: '晕车药' },
            { id: 'power', label: '充电宝' },
          ]}
        />
      </Grid>

      <Dialog open={addingTo !== null} onOpenChange={(open) => !open && setAddingTo(null)}>
        <DialogContent className="glaze-accent-mint">
          <DialogHeader>
            <DialogTitle>添加行程</DialogTitle>
          </DialogHeader>
          <form onSubmit={addStop}>
            <DialogBody className="flex flex-col gap-5">
              <SegmentedControl<StopType>
                className="self-start"
                value={type}
                onValueChange={setType}
                options={(Object.keys(STOP_TYPES) as StopType[]).map((value) => ({ value, label: STOP_TYPES[value].label }))}
              />
              <Field>
                <FieldLabel>地点</FieldLabel>
                <Input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="如：双廊古镇" autoFocus />
              </Field>
              <Field>
                <FieldLabel>时间</FieldLabel>
                <TimeField value={time} onValueChange={(value) => value && setTime(value)} />
              </Field>
            </DialogBody>
            <DialogFooter>
              <DialogClose render={<Button variant="secondary">取消</Button>} />
              <Button type="submit" disabled={!title.trim()}>
                添加
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
