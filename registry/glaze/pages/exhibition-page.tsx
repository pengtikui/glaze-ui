import * as React from 'react'
import { ArrowLeftIcon, ArrowRightIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { KeyValueItem, KeyValueLabel, KeyValueList, KeyValueValue } from '@/components/ui/key-value-list'
import { NumberField, NumberFieldGroup, NumberFieldLabel } from '@/components/ui/number-field'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { SCENES } from '@/lib/scenes'
import { HUE_PALETTES, type PastelHue, type TileTone } from '@/lib/tokens'

interface Work {
  id: string
  title: string
  artist: string
  year: number
  medium: string
  /** Size of the real work */
  dimensions: string
  note: string
  /** Proportions, frame included */
  width: number
  height: number
  frame: 'mat' | 'thin' | 'none'
  tone: TileTone
  /** Place of its card in the room */
  span: string
  art: React.ReactNode
}

interface Room {
  id: string
  name: string
  hue: PastelHue
  intro: string
  works: Work[]
  /** Thing standing in the middle of the room */
  prop: 'bench' | 'plinth'
}

const BIG = 'lg:col-span-5 lg:row-span-2'
const TALL = 'lg:col-span-3 lg:row-span-2'
const SMALL = 'max-sm:min-h-62 lg:col-span-4'

const photo = (src: string) => <img src={src} alt="" draggable={false} className="size-full object-cover" />

const drawing = (viewBox: string, children: React.ReactNode) => (
  <svg aria-hidden viewBox={viewBox} preserveAspectRatio="xMidYMid slice" className="block size-full">
    {children}
  </svg>
)

const fill = (name: string) => `var(--glaze-${name})`

/** Sixteen quarter circles: background, shape, and the corner each one turns around */
const TURNS = [
  ['coral-500', 'lemon-100', 0], ['periwinkle-700', 'rose-300', 2], ['lemon-300', 'coral-700', 1], ['rose-300', 'periwinkle-900', 3],
  ['periwinkle-300', 'coral-500', 1], ['lemon-100', 'periwinkle-500', 0], ['coral-700', 'rose-100', 2], ['periwinkle-500', 'lemon-300', 3],
  ['lemon-300', 'periwinkle-900', 3], ['coral-300', 'coral-700', 1], ['periwinkle-900', 'periwinkle-300', 0], ['coral-500', 'lemon-300', 2],
  ['rose-100', 'coral-500', 2], ['periwinkle-700', 'lemon-100', 3], ['lemon-300', 'rose-500', 0], ['rose-300', 'periwinkle-700', 1],
] as const

/** A row of waves `period` wide, filled down to the bottom of a 200-unit canvas */
const swell = (y: number, period: number, height: number, shift: number) =>
  `M${-period + shift} ${y}${Array.from({ length: Math.ceil(400 / period) + 2 }, () => `q${period / 4} ${-height} ${period / 2} 0t${period / 2} 0`).join('')}V220H-200Z`

const ROOMS: Room[] = [
  {
    id: 'circle',
    name: '圆',
    hue: 'periwinkle',
    intro: '沈听澜二十年只画一种形状。她说，圆没有开头，所以不用着急。',
    prop: 'plinth',
    works: [
      {
        id: 'halo',
        title: '日晕',
        artist: '沈听澜',
        year: 2021,
        medium: '布面丙烯',
        dimensions: '160 × 160 cm',
        note: '五层颜料，每层等上一层干透再画。最外圈的橙色一共调了十一次。',
        width: 46,
        height: 46,
        frame: 'none',
        tone: 'lemon',
        span: BIG,
        art: drawing('0 0 200 200', (
          <>
            <rect width="200" height="200" fill={fill('peach-100')} />
            <circle cx="104" cy="108" r="86" fill={fill('peach-300')} />
            <circle cx="98" cy="114" r="66" fill={fill('coral-300')} />
            <circle cx="106" cy="120" r="46" fill={fill('coral-500')} />
            <circle cx="100" cy="126" r="26" fill={fill('coral-900')} />
          </>
        )),
      },
      {
        id: 'moons',
        title: '两个月亮',
        artist: '沈听澜',
        year: 2022,
        medium: '丝网版画',
        dimensions: '100 × 70 cm',
        note: '同一个半圆印了两遍，错开三厘米。看久了，会分不清哪一个在前。',
        width: 29,
        height: 41,
        frame: 'mat',
        tone: 'rose',
        span: TALL,
        art: drawing('0 0 140 200', (
          <>
            <rect width="140" height="200" fill={fill('periwinkle-900')} />
            <path d="M14 96A56 56 0 0 1 126 96Z" fill={fill('lemon-300')} />
            <path d="M14 104A56 56 0 0 0 126 104Z" transform="translate(12 0)" fill={fill('rose-300')} />
          </>
        )),
      },
      {
        id: 'turns',
        title: '十六次转身',
        artist: '沈听澜',
        year: 2023,
        medium: '布面油画，十六联',
        dimensions: '60 × 240 cm',
        note: '十六块画布可以任意旋转。每次展出由布展的人决定方向，这是第七种排法。',
        width: 68,
        height: 17,
        frame: 'thin',
        tone: 'white',
        span: SMALL,
        art: drawing('0 0 320 80', TURNS.map(([back, front, corner], index) => (
          <g key={index} transform={`translate(${(index % 8) * 40} ${index > 7 ? 40 : 0})`}>
            <rect width="40.5" height="40.5" fill={fill(back)} />
            <path d="M0 0H40A40 40 0 0 1 0 40Z" transform={`rotate(${corner * 90} 20 20)`} fill={fill(front)} />
          </g>
        ))),
      },
    ],
  },
  {
    id: 'water',
    name: '水面',
    hue: 'aqua',
    intro: '顾南枝住在湖边。这三件作品画的是同一片水，隔了五年。',
    prop: 'bench',
    works: [
      {
        id: 'tide',
        title: '涨潮',
        artist: '顾南枝',
        year: 2019,
        medium: '木板丙烯',
        dimensions: '120 × 200 cm',
        note: '每一道浪都用同一把刮刀，从左推到右，中途不停。',
        width: 62,
        height: 37,
        frame: 'thin',
        tone: 'peach',
        span: BIG,
        art: drawing('0 0 320 190', (
          <>
            <rect width="320" height="200" fill={fill('lemon-100')} />
            <circle cx="236" cy="52" r="24" fill={fill('coral-500')} />
            {[
              ['aqua-300', 74, 160, 26, 0], ['aqua-500', 100, 128, 22, 40], ['sky-500', 124, 150, 20, 90], ['aqua-700', 146, 110, 18, 20], ['sky-900', 168, 140, 16, 70],
            ].map(([color, y, period, height, shift]) => (
              <path key={color} d={swell(Number(y), Number(period), Number(height), Number(shift))} fill={fill(String(color))} />
            ))}
          </>
        )),
      },
      {
        id: 'buoy',
        title: '浮标',
        artist: '顾南枝',
        year: 2020,
        medium: '纸本水粉',
        dimensions: '40 × 40 cm',
        note: '全场最小的一件。请走近一点看，红点下面还有一道倒影。',
        width: 18,
        height: 18,
        frame: 'mat',
        tone: 'white',
        span: SMALL,
        art: drawing('0 0 100 100', (
          <>
            <rect width="100" height="46" fill={fill('sky-100')} />
            <rect y="46" width="100" height="54" fill={fill('aqua-500')} />
            <circle cx="62" cy="44" r="7" fill={fill('coral-500')} />
            <ellipse cx="62" cy="58" rx="6" ry="2" fill={fill('coral-300')} />
          </>
        )),
      },
      {
        id: 'pool',
        title: '午后四点的池底',
        artist: '顾南枝',
        year: 2024,
        medium: '布面油画',
        dimensions: '180 × 120 cm',
        note: '光穿过水面，在池底织成网。画家在泳池边坐了一个夏天，只为看清楚它怎么动。',
        width: 33,
        height: 49,
        frame: 'none',
        tone: 'sky',
        span: TALL,
        art: drawing('0 0 200 300', (
          <>
            <rect width="200" height="300" fill={fill('aqua-500')} />
            <rect y="190" width="200" height="110" fill={fill('aqua-700')} opacity="0.35" />
            {Array.from({ length: 9 }, (_, row) => (
              <g key={row} fill="none" stroke={fill('aqua-100')} strokeLinecap="round">
                <path d={`M-20 ${row * 38 - 10}q34 ${26 + (row % 3) * 6} 66 4t70 8t60 -10t60 6`} strokeWidth={5 - (row % 3)} />
                <path d={`M-20 ${row * 38 + 22}q30 ${-34 + (row % 2) * 8} 64 -6t58 -8t74 6t60 -4`} strokeWidth={3 + (row % 2)} />
              </g>
            ))}
          </>
        )),
      },
    ],
  },
  {
    id: 'far',
    name: '远处',
    hue: 'peach',
    intro: '周以岚的相机只带一支镜头。想拍近一点，就自己走过去。',
    prop: 'bench',
    works: [
      {
        id: 'dunes',
        title: '沙的背面',
        artist: '周以岚',
        year: 2018,
        medium: '收藏级喷墨打印',
        dimensions: '100 × 150 cm',
        note: '日落前七分钟。风正好停了，沙脊上没有一个脚印。',
        width: 57,
        height: 38,
        frame: 'mat',
        tone: 'lilac',
        span: BIG,
        art: photo(SCENES.dunes),
      },
      {
        id: 'lamp',
        title: '守灯人的下午',
        artist: '周以岚',
        year: 2020,
        medium: '收藏级喷墨打印',
        dimensions: '120 × 90 cm',
        note: '灯塔 1987 年起不再有人值守，现在由附近的小学生轮流来擦窗。',
        width: 36,
        height: 48,
        frame: 'thin',
        tone: 'sky',
        span: TALL,
        art: photo(SCENES.coast),
      },
      {
        id: 'cable',
        title: '缆车上行',
        artist: '周以岚',
        year: 2023,
        medium: '收藏级喷墨打印',
        dimensions: '60 × 90 cm',
        note: '当天最后一班。车里坐着两位下夜班的厨师。',
        width: 39,
        height: 26,
        frame: 'mat',
        tone: 'white',
        span: SMALL,
        art: photo(SCENES.snow),
      },
    ],
  },
]

const WORKS = ROOMS.flatMap((room) => room.works.map((work) => ({ ...work, hue: room.hue })))
const VISIT = [
  { label: '开放', value: '周二至周日 10:00–18:00' },
  { label: '夜场', value: '周五到 21:00' },
  { label: '地点', value: '宁波市江北区老外滩 66 号' },
]

const TICKETS = [
  { id: 'adult', name: '成人票', price: 60 },
  { id: 'student', name: '学生票', price: 30 },
]

/** The work in its frame, as large as its box allows. Its colors are pinned to the light values: a painting does not change at night. */
function Framed({ work }: { work: Work }) {
  return (
    <span className="flex size-full items-center justify-center [container-type:size]">
      <span
        className={cn(
          'light block overflow-hidden shadow-glaze-overlay',
          work.frame === 'mat' && 'bg-glaze-n0 p-[5cqmin] ring-1 ring-glaze-n300',
          work.frame === 'thin' && 'bg-glaze-n900 p-[1.2cqmin]',
        )}
        style={{
          aspectRatio: `${work.width} / ${work.height}`,
          width: `min(100cqw, ${((work.width / work.height) * 100).toFixed(2)}cqh)`,
        }}
      >
        {work.art}
      </span>
    </span>
  )
}

function RoomProp({ kind, hue }: { kind: 'bench' | 'plinth'; hue: PastelHue }) {
  if (kind === 'bench') {
    return (
      <svg aria-hidden viewBox="0 0 300 74" className="absolute end-6 bottom-6 h-10">
        <path d="M24 30H40V74H24ZM260 30H276V74H260Z" fill={fill(`${hue}-900`)} />
        <rect y="14" width="300" height="20" rx="4" fill={fill(`${hue}-500`)} />
      </svg>
    )
  }
  return (
    <svg aria-hidden viewBox="0 0 120 200" className="absolute end-6 bottom-0 h-30">
      <rect x="22" y="112" width="76" height="142" fill={fill(`${hue}-300`)} />
      <rect x="74" y="112" width="24" height="142" fill={fill(`${hue}-500`)} opacity="0.5" />
      <circle cx="60" cy="62" r="50" fill={fill('coral-500')} />
      <path d="M60 12A50 50 0 0 1 60 112A72 72 0 0 0 60 12Z" fill={fill('coral-700')} />
    </svg>
  )
}

/** An exhibition room by room. A work opens large with its notes; the arrow keys go through all of them. */
export function ExhibitionPage() {
  const toast = useToast()
  const [roomId, setRoomId] = React.useState(ROOMS[0]!.id)
  const [open, setOpen] = React.useState(false)
  // The dialog keeps its last work while it fades out
  const [shown, setShown] = React.useState(0)
  const [counts, setCounts] = React.useState<Record<string, number>>({ adult: 1, student: 0 })

  const work = WORKS[shown]!
  const people = TICKETS.reduce((sum, ticket) => sum + counts[ticket.id]!, 0)
  const total = TICKETS.reduce((sum, ticket) => sum + counts[ticket.id]! * ticket.price, 0)
  const show = (index: number) => setShown((index + WORKS.length) % WORKS.length)

  return (
    <main data-slot="exhibition" className="glaze-accent-rose min-h-dvh bg-glaze-canvas px-5 py-6 text-glaze-n900 sm:px-8 sm:py-8">
      <div className="mx-auto flex max-w-312 flex-col gap-4">
        <Tabs value={roomId} onValueChange={(next) => setRoomId(next as string)} className="gap-6">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight">慢下来的形状</h1>
            <TabsList aria-label="展厅">
              {ROOMS.map((room) => (
                <TabsTrigger key={room.id} value={room.id}>
                  {room.name}
                </TabsTrigger>
              ))}
            </TabsList>
          </header>

          {ROOMS.map((room) => (
            <TabsContent key={room.id} value={room.id} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-flow-row-dense lg:grid-cols-12 lg:grid-rows-[repeat(2,15.5rem)]">
              <Tile tone={room.hue} className="min-h-62 justify-start gap-3 lg:col-span-4">
                <h2 className="m-0 font-glaze-display text-3xl font-semibold tracking-tight">{room.name}</h2>
                <p className="m-0 max-w-72 text-sm text-pretty text-(--tile-soft)">{room.intro}</p>
                <RoomProp kind={room.prop} hue={room.hue} />
              </Tile>
              {room.works.map((item) => (
                <Tile
                  key={item.id}
                  tone={item.tone}
                  interactive
                  render={<button type="button" />}
                  onClick={() => {
                    show(WORKS.findIndex((other) => other.id === item.id))
                    setOpen(true)
                  }}
                  className={cn('min-h-80 items-stretch gap-5 text-start lg:min-h-0', item.span)}
                >
                  <span className="min-h-0 flex-1">
                    <Framed work={item} />
                  </span>
                  <span className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <span className="text-base font-semibold">{item.title}</span>
                    <span className="text-sm text-(--tile-soft)">
                      {item.artist}，{item.year}
                    </span>
                  </span>
                </Tile>
              ))}
            </TabsContent>
          ))}
        </Tabs>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          <Tile tone="white" className="min-h-62 justify-start gap-1 lg:col-span-3">
            <span className="text-sm font-medium text-(--tile-soft)">展期</span>
            <span className="text-xl font-semibold tracking-tight">2026.10.24 – 2027.02.28</span>
            <svg aria-hidden viewBox="0 0 46 60" className="light absolute end-8 bottom-0 h-38">
              <rect x="16" y="30" width="30" height="30" fill={fill('coral-500')} />
              <circle cx="16" cy="44" r="16" fill={fill('periwinkle-500')} />
              <path d="M14 30A16 16 0 0 1 46 30Z" fill={fill('lemon-300')} />
              <path d="M22 14L30 0L38 14Z" fill={fill('mint-500')} />
            </svg>
          </Tile>

          <Tile render={<section aria-label="参观" />} className="min-h-0 justify-start gap-5 lg:col-span-5">
            <h2 className="m-0 text-lg font-semibold">参观</h2>
            <KeyValueList>
              {VISIT.map((item) => (
                <KeyValueItem key={item.label} className="py-3 max-sm:flex-col max-sm:items-start max-sm:gap-0.5">
                  <KeyValueLabel>{item.label}</KeyValueLabel>
                  <KeyValueValue className="max-sm:text-start">{item.value}</KeyValueValue>
                </KeyValueItem>
              ))}
            </KeyValueList>
          </Tile>

          <Tile render={<section aria-label="门票" />} className="min-h-0 justify-start gap-4 sm:max-lg:col-span-2 lg:col-span-4">
            <h2 className="m-0 text-lg font-semibold">门票</h2>
            <div className="flex flex-col gap-2">
              {TICKETS.map((ticket) => (
                <NumberField
                  key={ticket.id}
                  value={counts[ticket.id]}
                  min={0}
                  max={9}
                  onValueChange={(value) => setCounts({ ...counts, [ticket.id]: value ?? 0 })}
                  className="flex-row items-center justify-between gap-3"
                >
                  <NumberFieldLabel>
                    {ticket.name} <span className="font-normal text-glaze-n600">¥{ticket.price}</span>
                  </NumberFieldLabel>
                  <NumberFieldGroup className="w-32" />
                </NumberField>
              ))}
            </div>
            <div className="mt-auto flex items-center justify-between gap-4">
              <span className="font-glaze-display text-3xl font-bold tracking-tight">¥{total}</span>
              <Button
                disabled={!people}
                onClick={() => {
                  toast({ title: `已订 ${people} 张票`, status: 'normal' })
                  setCounts({ adult: 0, student: 0 })
                }}
              >
                购票
              </Button>
            </div>
          </Tile>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="grid max-w-5xl overflow-hidden p-0 lg:grid-cols-[1.9fr_1fr]"
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight') show(shown + 1)
            else if (event.key === 'ArrowLeft') show(shown - 1)
          }}
        >
          <div className="h-[48vh] p-6 sm:p-12 lg:h-[72vh]" style={{ backgroundColor: HUE_PALETTES[work.hue][100] }}>
            <Framed work={work} />
          </div>
          <div className="flex flex-col gap-4 p-6 lg:justify-end">
            <div className="flex flex-col gap-1">
              <DialogTitle className="text-2xl tracking-tight">{work.title}</DialogTitle>
              <span className="text-sm text-glaze-n700">
                {work.artist}，{work.year}
              </span>
            </div>
            <DialogDescription className="text-base text-glaze-n900">{work.note}</DialogDescription>
            <span className="text-sm text-glaze-n600">
              {work.medium}
              <br />
              {work.dimensions}
            </span>
            <div className="flex items-center gap-2">
              <Button size="icon" variant="secondary" aria-label="上一件" onClick={() => show(shown - 1)}>
                <ArrowLeftIcon size={18} className="rtl:-scale-x-100" />
              </Button>
              <Button size="icon" variant="secondary" aria-label="下一件" onClick={() => show(shown + 1)}>
                <ArrowRightIcon size={18} className="rtl:-scale-x-100" />
              </Button>
              <span className="ms-2 text-sm text-glaze-n700">
                {shown + 1} / {WORKS.length}
              </span>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  )
}
