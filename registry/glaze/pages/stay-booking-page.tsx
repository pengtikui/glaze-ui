import * as React from 'react'
import { differenceInCalendarDays } from 'date-fns'
import { HeartIcon, MapPinIcon, MinusIcon, PlusIcon, StarIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import BathIcon from 'kubai-icons-react/icons/bath'
import BicycleIcon from 'kubai-icons-react/icons/bicycle'
import CookingPotIcon from 'kubai-icons-react/icons/cooking-pot'
import FireplaceIcon from 'kubai-icons-react/icons/fireplace'
import PawIcon from 'kubai-icons-react/icons/paw'
import WifiIcon from 'kubai-icons-react/icons/wifi'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import {
  DatePickerCalendar,
  DatePickerContent,
  DatePickerTrigger,
  DatePickerValue,
  DateRangePicker,
  type DateRange,
} from '@/components/ui/date-picker'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Lightbox, LightboxTrigger } from '@/components/ui/lightbox'
import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'
import { Rating } from '@/components/ui/rating'
import { useToast } from '@/components/ui/toast'
import { SCENES } from '@/lib/scenes'
import type { Hue } from '@/lib/tokens'

const PHOTOS = [
  { src: SCENES.cabin, alt: '木屋正面', caption: '木屋和门前的台阶' },
  { src: SCENES.room, alt: '客厅里的扶手椅', caption: '客厅，早上有太阳' },
  { src: SCENES.forest, alt: '晨雾里的松林', caption: '推开后门就是松林' },
  { src: SCENES.lake, alt: '湖面上的帆船', caption: '走路八分钟到湖边' },
  { src: SCENES.night, focus: 'object-bottom', alt: '星空下的帐篷', caption: '夏天可以在院子里搭帐篷' },
]

const AMENITIES: { label: string; detail: string; hue: Hue; icon: React.ReactNode }[] = [
  { label: '壁炉', detail: '木柴已备好', hue: 'coral', icon: <FireplaceIcon /> },
  { label: '厨房', detail: '锅具、油盐齐全', hue: 'lemon', icon: <CookingPotIcon /> },
  { label: '浴缸', detail: '主卧独享', hue: 'sky', icon: <BathIcon /> },
  { label: '自行车', detail: '4 辆，免费骑', hue: 'mint', icon: <BicycleIcon /> },
  { label: 'Wi-Fi', detail: '300 Mbps', hue: 'aqua', icon: <WifiIcon /> },
  { label: '可带宠物', detail: '最多 2 只', hue: 'peach', icon: <PawIcon /> },
]

const ROOMS = [
  { id: 'loft', name: '阁楼房', detail: '1 张双人床 · 18 m²', guests: 2, price: 480, photo: SCENES.loft },
  { id: 'garden', name: '庭院房', detail: '2 张单人床 · 24 m²', guests: 3, price: 560, photo: SCENES.twin },
  { id: 'whole', name: '整栋木屋', detail: '3 间卧室 · 96 m²', guests: 6, price: 1380, photo: SCENES.cabin },
]

const PLACES = [
  { id: 'lake', name: '湖边码头', walk: 8, x: 76, y: 30 },
  { id: 'bakery', name: '面包房', walk: 5, x: 30, y: 62 },
  { id: 'station', name: '公交站', walk: 12, x: 14, y: 26 },
  { id: 'market', name: '周日市集', walk: 15, x: 66, y: 80 },
]

const REVIEWS = [
  { name: '乔安', hue: 'coral', tone: 'bg-glaze-lemon-100 text-glaze-lemon-900', stay: '11 月住了 3 晚', text: '早上被鸟叫醒，下楼时房东已经把炉子生好了。' },
  { name: '简宁', hue: 'sky', tone: 'bg-glaze-aqua-100 text-glaze-aqua-900', stay: '10 月住了 2 晚', text: '带着狗去的，院子够它跑一整天。' },
  { name: '马骁', hue: 'mint', tone: 'bg-glaze-lemon-100 text-glaze-lemon-900', stay: '9 月住了 5 晚', text: '厨房比家里的还好用，我们一次都没出去吃。' },
  { name: '温絮', hue: 'lilac', tone: 'bg-glaze-aqua-100 text-glaze-aqua-900', stay: '8 月住了 4 晚', text: '骑车到湖边很近，记得带驱蚊水。' },
] satisfies { name: string; hue: Hue; tone: string; stay: string; text: string }[]

const CLEANING_FEE = 120
const LONG_STAY_NIGHTS = 5
const money = (amount: number) => `¥${amount.toLocaleString('en-US')}`

export function StayBookingPage() {
  const toast = useToast()
  const [range, setRange] = React.useState<DateRange | null>({ from: new Date(2027, 2, 12), to: new Date(2027, 2, 15) })
  const [roomId, setRoomId] = React.useState('garden')
  const [guests, setGuests] = React.useState(2)
  const [placeId, setPlaceId] = React.useState('lake')
  const [saved, setSaved] = React.useState(false)
  const [booked, setBooked] = React.useState(false)
  const panelRef = React.useRef<HTMLElement>(null)

  const room = ROOMS.find((item) => item.id === roomId)!
  const place = PLACES.find((item) => item.id === placeId)!
  const nights = range?.from && range.to ? Math.max(0, differenceInCalendarDays(range.to, range.from)) : 0
  const base = room.price * nights
  const discount = nights >= LONG_STAY_NIGHTS ? Math.round(base * 0.1) : 0
  const total = nights > 0 ? base - discount + CLEANING_FEE : 0

  const chooseRoom = (id: string) => {
    setRoomId(id)
    setBooked(false)
    setGuests((current) => Math.min(current, ROOMS.find((item) => item.id === id)!.guests))
  }

  const book = () => {
    setBooked(true)
    toast({ title: '预订成功', description: `${room.name} · ${nights} 晚`, status: 'normal' })
  }

  return (
    <main className="glaze-accent-aqua min-h-screen bg-glaze-mint-50 text-glaze-n900">
      <Lightbox loop>
        <div className="grid h-[56svh] min-h-80 grid-cols-2 grid-rows-[2fr_1fr] gap-1.5 md:grid-cols-4 md:grid-rows-2">
          {PHOTOS.map((photo, index) => (
            <LightboxTrigger
              key={photo.alt}
              href={photo.src}
              caption={photo.caption}
              className={cn(
                'size-full rounded-none focus-visible:ring-inset focus-visible:ring-offset-0',
                index === 0 && 'col-span-2 md:row-span-2',
                index > 2 && 'hidden md:block',
              )}
            >
              <img src={photo.src} alt={photo.alt} className={cn('size-full object-cover transition-[scale] duration-300 hover:scale-[1.02] motion-reduce:transition-none', photo.focus)} />
            </LightboxTrigger>
          ))}
        </div>
      </Lightbox>

      <div className="mx-auto grid max-w-312 gap-x-16 gap-y-12 px-4 py-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_23rem]">
        <header className="flex flex-col gap-4 lg:col-start-1">
          <div className="flex items-start justify-between gap-4">
            <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">松林边的木屋</h1>
            <Button
              size="icon"
              variant="soft"
              aria-label="收藏"
              aria-pressed={saved}
              onClick={() => {
                setSaved(!saved)
                toast({ title: saved ? '已取消收藏' : '已收藏', status: 'normal' })
              }}
            >
              <HeartIcon size={20} weight={saved ? 'fill' : 'regular'} />
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-base text-glaze-n700">
            <span className="flex items-center gap-1.5">
              <MapPinIcon size={18} aria-hidden />
              安吉 · 山川乡
            </span>
            <span className="flex items-center gap-1.5">
              <StarIcon size={18} weight="fill" className="text-glaze-lemon-500" aria-hidden />
              4.9 · 128 条评价
            </span>
          </div>
        </header>

        <aside ref={panelRef} aria-label="预订" className="min-w-0 scroll-mt-4 lg:col-start-2 lg:row-span-5 lg:row-start-1">
          <div className="glaze-on-dark flex flex-col gap-5 rounded-tile bg-glaze-aqua-dark p-6 text-glaze-n0 lg:sticky lg:top-6">
            <span className="flex items-baseline gap-1.5">
              <span className="font-glaze-display text-4xl font-bold tracking-tight">{money(room.price)}</span>
              <span className="text-sm text-glaze-aqua-300">/ 晚</span>
            </span>

            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium">入住和退房</span>
              <DateRangePicker
                value={range}
                onValueChange={(value) => {
                  setRange(value)
                  setBooked(false)
                }}
                accent="aqua"
              >
                <DatePickerTrigger surface="white" className="w-full" aria-label="入住和退房日期">
                  <DatePickerValue />
                </DatePickerTrigger>
                <DatePickerContent align="end">
                  <DatePickerCalendar disabled={{ before: new Date(2027, 2, 1) }} />
                </DatePickerContent>
              </DateRangePicker>
            </div>

            <div className="flex items-center justify-between">
              <span className="flex flex-col">
                <span className="text-sm font-medium">人数</span>
                <span className="text-xs text-glaze-aqua-300">最多 {room.guests} 人</span>
              </span>
              <span className="flex items-center gap-2">
                <Button size="icon" variant="dark-surface" aria-label="减少一人" disabled={guests === 1} onClick={() => setGuests(guests - 1)}>
                  <MinusIcon size={16} />
                </Button>
                <span className="w-8 text-center text-xl font-semibold tabular-nums" aria-live="polite">
                  {guests}
                </span>
                <Button size="icon" variant="dark-surface" aria-label="增加一人" disabled={guests === room.guests} onClick={() => setGuests(guests + 1)}>
                  <PlusIcon size={16} />
                </Button>
              </span>
            </div>

            {nights > 0 ? (
              <dl className="m-0 flex flex-col gap-2 border-t border-glaze-n0/20 pt-5 text-sm [&_dd]:m-0 [&_dd]:tabular-nums [&>div]:flex [&>div]:justify-between">
                <div>
                  <dt>
                    {room.name} × {nights} 晚
                  </dt>
                  <dd>{money(base)}</dd>
                </div>
                {discount > 0 && (
                  <div className="text-glaze-aqua-300">
                    <dt>连住优惠</dt>
                    <dd>-{money(discount)}</dd>
                  </div>
                )}
                <div>
                  <dt>清洁费</dt>
                  <dd>{money(CLEANING_FEE)}</dd>
                </div>
                <div className="mt-2 items-baseline text-xl font-semibold">
                  <dt>合计</dt>
                  <dd>{money(total)}</dd>
                </div>
              </dl>
            ) : (
              <p className="m-0 border-t border-glaze-n0/20 pt-5 text-sm text-glaze-aqua-300">选好退房日期后显示总价</p>
            )}

            <Button size="lg" disabled={nights === 0 || booked} onClick={book} className="bg-glaze-lemon-300 text-glaze-lemon-900 hover:bg-glaze-lemon-100">
              {booked ? '已预订' : '预订'}
            </Button>
            <span className="text-center text-xs text-glaze-aqua-300">入住前 3 天可免费取消</span>
          </div>
        </aside>

        <section className="grid grid-cols-2 gap-x-4 gap-y-8 border-y border-glaze-mint-300 py-10 sm:grid-cols-3">
          {AMENITIES.map((item) => (
            <div key={item.label} className="flex items-center gap-3 max-sm:flex-col max-sm:items-start">
              <FeatureIcon hue={item.hue} surface="none" className="size-14 shrink-0">
                {item.icon}
              </FeatureIcon>
              <span className="flex flex-col">
                <span className="text-lg font-semibold">{item.label}</span>
                <span className="text-sm text-glaze-n600">{item.detail}</span>
              </span>
            </div>
          ))}
        </section>

        <section className="flex min-w-0 flex-col gap-5">
          <h2 id="stay-rooms" className="m-0 text-2xl font-semibold tracking-tight">
            选择房间
          </h2>
          <RadioGroup aria-labelledby="stay-rooms" value={roomId} onValueChange={(value) => chooseRoom(String(value))} className="flex flex-col gap-3">
            {ROOMS.map((item) => (
              <label
                key={item.id}
                className={cn(
                  'grid cursor-pointer grid-cols-[6rem_minmax(0,1fr)_auto] items-center gap-4 overflow-hidden rounded-tile pe-5 transition-colors sm:grid-cols-[11rem_minmax(0,1fr)_auto]',
                  item.id === roomId ? 'bg-glaze-aqua-300 text-glaze-aqua-900' : 'bg-glaze-n0 hover:bg-glaze-aqua-50',
                )}
              >
                <img src={item.photo} alt="" className={cn('h-28 w-full object-cover', item.id === 'loft' && 'object-bottom')} />
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-lg font-semibold">{item.name}</span>
                  <span className="text-sm">{item.detail}</span>
                  <span className="text-base font-semibold tabular-nums sm:hidden">{money(item.price)}</span>
                </span>
                <span className="flex items-center gap-4">
                  <span className="hidden text-xl font-semibold tabular-nums sm:inline">{money(item.price)}</span>
                  <Radio value={item.id} />
                </span>
              </label>
            ))}
          </RadioGroup>
        </section>

        <section className="flex min-w-0 flex-col gap-5">
          <h2 className="m-0 text-2xl font-semibold tracking-tight">周边</h2>
          <div className="relative aspect-4/3 overflow-hidden rounded-tile sm:aspect-2/1">
            <svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden="true">
              <rect width="800" height="400" fill="var(--glaze-mint-100)" />
              <path d="M520 0C500 90 600 150 690 140S800 180 800 180V0Z" fill="var(--glaze-sky-300)" />
              <path d="M545 0C540 70 620 118 700 112S800 140 800 140V0Z" fill="var(--glaze-sky-100)" />
              <path d="M0 250C120 220 180 280 300 262S420 180 520 210S700 330 800 300" fill="none" stroke="var(--glaze-n0)" strokeWidth="20" />
              <path d="M112 0C130 90 90 170 170 254M520 210C560 170 560 120 610 118M420 226C400 300 460 350 440 400M528 214C540 300 520 320 560 400" fill="none" stroke="var(--glaze-n0)" strokeWidth="10" />
              {[[40, 60], [200, 70], [260, 130], [330, 60], [400, 110], [340, 330], [80, 340], [250, 350], [640, 230], [720, 230], [620, 370], [740, 370], [470, 60]].map(([x, y]) => (
                <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
                  <path d="M0-34L18 0H-18Z" fill="var(--glaze-mint-500)" />
                  <path d="M0-18L22 20H-22Z" fill="var(--glaze-mint-500)" />
                  <rect x="-3" y="20" width="6" height="9" fill="var(--glaze-peach-700)" />
                </g>
              ))}
            </svg>
            <span className="absolute top-1/2 left-1/2 flex h-10 -translate-1/2 items-center rounded-full bg-glaze-inverse px-4 text-sm font-semibold text-glaze-on-inverse">木屋</span>
            {PLACES.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-label={item.name}
                aria-pressed={item.id === placeId}
                onClick={() => setPlaceId(item.id)}
                style={{ left: `${item.x}%`, top: `${item.y}%` }}
                className={cn(
                  'glaze-hit-area absolute flex size-9 -translate-1/2 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-offset-2',
                  item.id === placeId ? 'bg-glaze-coral-700 text-glaze-on-inverse' : 'bg-glaze-n0 text-glaze-n900',
                )}
              >
                <MapPinIcon size={18} weight="fill" aria-hidden />
              </button>
            ))}
            <span className="absolute bottom-4 left-4 rounded-full bg-glaze-n0 px-4 py-2 text-sm font-medium" aria-live="polite">
              {place.name} · 步行 {place.walk} 分钟
            </span>
          </div>
        </section>

        <Carousel aria-label="评价" opts={{ align: 'start' }} className="min-w-0 gap-5">
          <div className="flex items-center justify-between">
            <h2 className="m-0 text-2xl font-semibold tracking-tight">住过的人说</h2>
            <span className="flex gap-2">
              <CarouselPrevious variant="soft" />
              <CarouselNext variant="soft" />
            </span>
          </div>
          <CarouselContent>
            {REVIEWS.map((review) => (
              <CarouselItem key={review.name} className="basis-5/6 sm:basis-1/2">
                <figure className={cn('m-0 flex h-full min-h-60 flex-col justify-between gap-6 rounded-tile p-6', review.tone)}>
                  <blockquote className="m-0 text-xl font-semibold text-balance">{review.text}</blockquote>
                  <figcaption className="flex items-center gap-3">
                    <Avatar hue={review.hue}>
                      <AvatarFallback>{review.name.slice(0, 1)}</AvatarFallback>
                    </Avatar>
                    <span className="flex flex-1 flex-col">
                      <span className="text-sm font-semibold">{review.name}</span>
                      <span className="text-xs">{review.stay}</span>
                    </span>
                    <Rating readOnly value={5} size="sm" aria-label="5 分" />
                  </figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>

      <div className="sticky bottom-0 z-20 flex items-center justify-between gap-4 bg-glaze-n0 px-4 py-3 lg:hidden">
        <span className="flex flex-col">
          <span className="text-xl font-semibold tabular-nums">{money(total || room.price)}</span>
          <span className="text-xs text-glaze-n600">{nights > 0 ? `${nights} 晚合计` : '每晚'}</span>
        </span>
        <Button onClick={() => panelRef.current?.scrollIntoView({ block: 'start' })}>看日期</Button>
      </div>
    </main>
  )
}
