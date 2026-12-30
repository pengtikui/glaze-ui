import * as React from 'react'
import { AmbulanceIcon, BedIcon, CaretLeftIcon, CaretRightIcon, NotePencilIcon, StethoscopeIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { LineChart } from '@/components/ui/line-chart'
import { ScrollArea } from '@/components/ui/scroll-area'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack } from '@/components/ui/slider'
import { StatusPill } from '@/components/ui/status-pill'
import { Textarea } from '@/components/ui/textarea'
import { Tile } from '@/components/ui/tile'
import { Timeline, TimelineConnector, TimelineContent, TimelineDot, TimelineItem, TimelineTime, TimelineTitle } from '@/components/ui/timeline'

const DAY = 86_400_000
const START = Date.UTC(2025, 11, 18)
/** Days from START to the day the chart is read */
const TODAY = 365
const day = (iso: string) => Math.round((Date.parse(`${iso}T00:00:00Z`) - START) / DAY)

const MONTHS = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
const dateOf = (value: number) => new Date(START + value * DAY)
const shortDate = (value: number) => {
  const date = dateOf(value)
  const month = date.getUTCMonth()
  return `${month + 1}月${date.getUTCDate()}日`
}
const longDate = (value: number) => {
  const year = dateOf(value).getUTCFullYear()
  return `${year}年${shortDate(value)}`
}

type VisitKind = 'clinic' | 'emergency' | 'ward' | 'note'

interface Visit {
  id: string
  kind: VisitKind
  day: number
  /** Last day of a hospital stay */
  until?: number
  title: string
  doctor: string
  /** Paragraphs of the record, each with its heading */
  body: { heading?: string; text: string }[]
}

const KINDS: Record<VisitKind, { label: string; icon: React.ReactNode }> = {
  clinic: { label: '门诊', icon: <StethoscopeIcon size={14} weight="bold" aria-hidden /> },
  emergency: { label: '急诊', icon: <AmbulanceIcon size={14} weight="bold" aria-hidden /> },
  ward: { label: '住院', icon: <BedIcon size={14} weight="bold" aria-hidden /> },
  note: { label: '病程记录', icon: <NotePencilIcon size={14} weight="bold" aria-hidden /> },
}

const KIND_CLASSES: Record<VisitKind, string> = {
  clinic: 'bg-glaze-accent-100 text-glaze-accent-700',
  emergency: 'bg-glaze-coral-100 text-glaze-coral-700',
  ward: 'bg-glaze-coral-100 text-glaze-coral-700',
  note: 'bg-glaze-n50 text-glaze-n900',
}

const VISITS: Visit[] = [
  {
    id: 'v1', kind: 'clinic', day: day('2025-12-22'), title: '口干、多尿两个月', doctor: '程砚舟',
    body: [
      { heading: '主诉', text: '口干、多尿两个月，夜尿 3 次。自行停用二甲双胍约半年。' },
      { heading: '检查', text: '血压 156/96 mmHg，空腹血糖 10.2 mmol/L，糖化血红蛋白 8.9%。足背动脉搏动正常。' },
      { heading: '评估', text: '2 型糖尿病，血糖控制不佳；高血压 2 级。' },
      { heading: '处置', text: '恢复二甲双胍 500 mg，每日 2 次。继续氨氯地平 5 mg。两周后复查血压。' },
    ],
  },
  {
    id: 'v2', kind: 'clinic', day: day('2026-01-05'), title: '血压复查', doctor: '程砚舟',
    body: [
      { heading: '主诉', text: '口干减轻，无头晕，无胃部不适。' },
      { heading: '检查', text: '血压 152/94 mmHg，空腹血糖 9.6 mmol/L。尿微量白蛋白轻度升高。' },
      { heading: '处置', text: '二甲双胍加至 1000 mg，每日 2 次。加用缬沙坦 80 mg。' },
    ],
  },
  {
    id: 'v3', kind: 'clinic', day: day('2026-03-20'), title: '季度复诊', doctor: '程砚舟',
    body: [
      { heading: '主诉', text: '夜尿 1 次，开始每天步行 40 分钟。' },
      { heading: '检查', text: '血压 144/90 mmHg，空腹血糖 8.6 mmol/L，糖化血红蛋白 8.1%。' },
      { heading: '处置', text: '加用格列齐特缓释片 60 mg，早餐时服。已讲解低血糖的表现和处理。' },
    ],
  },
  {
    id: 'v4', kind: 'clinic', day: day('2026-05-14'), title: '血压仍偏高', doctor: '陶令仪',
    body: [
      { heading: '主诉', text: '家测血压多在 140/88 mmHg 上下，无胸闷。' },
      { heading: '检查', text: '血压 142/88 mmHg，心电图正常，血钾 4.3 mmol/L。' },
      { heading: '处置', text: '缬沙坦加至 160 mg。' },
    ],
  },
  {
    id: 'v5', kind: 'clinic', day: day('2026-06-18'), title: '季度复诊', doctor: '程砚舟',
    body: [
      { heading: '检查', text: '血压 134/84 mmHg，空腹血糖 7.4 mmol/L，糖化血红蛋白 7.4%，体重 71.8 kg。' },
      { heading: '评估', text: '血糖、血压均在下降。眼底检查未见视网膜病变。' },
      { heading: '处置', text: '用药不变。' },
    ],
  },
  {
    id: 'v6', kind: 'ward', day: day('2026-07-28'), until: day('2026-08-03'), title: '社区获得性肺炎', doctor: '柯明远',
    body: [
      { heading: '入院', text: '发热 38.9 ℃、咳嗽 3 天，右下肺斑片影。空腹血糖 9.4 mmol/L。' },
      { heading: '经过', text: '青霉素过敏，改用莫西沙星静滴 6 天，体温第 3 天恢复正常。' },
      { heading: '出院', text: '血压 138/86 mmHg，空腹血糖 7.6 mmol/L。原有用药不变。' },
    ],
  },
  {
    id: 'v7', kind: 'clinic', day: day('2026-09-17'), title: '季度复诊', doctor: '程砚舟',
    body: [
      { heading: '主诉', text: '咳嗽已好，恢复步行。' },
      { heading: '检查', text: '血压 128/80 mmHg，空腹血糖 6.6 mmol/L，糖化血红蛋白 7.1%。胸片阴影吸收。' },
      { heading: '处置', text: '用药不变。' },
    ],
  },
  {
    id: 'v8', kind: 'emergency', day: day('2026-10-08'), title: '低血糖', doctor: '苏予安',
    body: [
      { heading: '主诉', text: '早餐前散步一小时后心慌、出汗、手抖。' },
      { heading: '检查', text: '血糖 3.4 mmol/L，血压 132/78 mmHg，神志清楚。' },
      { heading: '处置', text: '口服葡萄糖 15 g，20 分钟后血糖 6.2 mmol/L。格列齐特减至 30 mg。' },
    ],
  },
  {
    id: 'v9', kind: 'clinic', day: day('2026-12-03'), title: '季度复诊', doctor: '程砚舟',
    body: [
      { heading: '主诉', text: '未再出现低血糖，早餐后再散步。' },
      { heading: '检查', text: '血压 126/76 mmHg，空腹血糖 6.3 mmol/L，糖化血红蛋白 6.8%，体重 69.4 kg。' },
      { heading: '评估', text: '各项达到控制目标。' },
      { heading: '处置', text: '用药不变，三个月后复查。' },
    ],
  },
]

interface Reading {
  day: number
  value: number
  /** Second number of a pair: diastolic pressure */
  low?: number
}

interface Lane {
  id: string
  label: string
  unit: string
  target: string
  /** Values at the bottom and the top of the chart */
  scale: [number, number]
  /** Shaded target area */
  band: [number, number]
  digits: number
  outside: (reading: Reading) => boolean
  readings: Reading[]
}

const series = (rows: [string, number, number?][]): Reading[] => rows.map(([date, value, low]) => ({ day: day(date), value, low }))

const LANES: Lane[] = [
  {
    id: 'a1c', label: '糖化血红蛋白', unit: '%', target: '< 7.0', scale: [6, 9.4], band: [6, 7], digits: 1,
    outside: (reading) => reading.value >= 7,
    readings: series([['2025-12-22', 8.9], ['2026-03-20', 8.1], ['2026-06-18', 7.4], ['2026-09-17', 7.1], ['2026-12-03', 6.8]]),
  },
  {
    id: 'glucose', label: '空腹血糖', unit: 'mmol/L', target: '4.4–7.0', scale: [2.8, 10.8], band: [4.4, 7], digits: 1,
    outside: (reading) => reading.value < 4.4 || reading.value > 7,
    readings: series([
      ['2025-12-22', 10.2], ['2026-01-05', 9.6], ['2026-01-28', 9.1], ['2026-02-22', 8.9], ['2026-03-20', 8.6], ['2026-04-16', 7.8],
      ['2026-05-14', 7.6], ['2026-06-18', 7.4], ['2026-07-10', 6.9], ['2026-07-28', 9.4], ['2026-08-03', 7.6], ['2026-08-24', 6.8],
      ['2026-09-17', 6.6], ['2026-10-08', 3.4], ['2026-10-24', 6.7], ['2026-11-12', 6.5], ['2026-12-03', 6.3],
    ]),
  },
  {
    id: 'pressure', label: '血压', unit: 'mmHg', target: '< 130/80', scale: [66, 164], band: [66, 130], digits: 0,
    outside: (reading) => reading.value >= 130 || (reading.low ?? 0) >= 80,
    readings: series([
      ['2025-12-22', 156, 96], ['2026-01-05', 152, 94], ['2026-02-02', 148, 92], ['2026-03-20', 144, 90], ['2026-04-18', 142, 90],
      ['2026-05-14', 142, 88], ['2026-06-18', 134, 84], ['2026-07-12', 130, 82], ['2026-08-03', 138, 86], ['2026-08-28', 129, 79],
      ['2026-09-17', 128, 80], ['2026-10-08', 132, 78], ['2026-11-06', 127, 78], ['2026-12-03', 126, 76],
    ]),
  },
  {
    id: 'weight', label: '体重', unit: 'kg', target: '≤ 70.0', scale: [67.5, 76], band: [67.5, 70], digits: 1,
    outside: (reading) => reading.value > 70,
    readings: series([
      ['2025-12-22', 74.6], ['2026-02-02', 73.9], ['2026-03-20', 73.1], ['2026-05-14', 72.4], ['2026-06-18', 71.8],
      ['2026-08-03', 70.3], ['2026-09-17', 70.6], ['2026-11-06', 69.9], ['2026-12-03', 69.4],
    ]),
  },
]

interface Medicine {
  name: string
  /** Each dose runs until the next one starts */
  doses: { from: number; text: string; level: 1 | 2 }[]
}

const MEDICINES: Medicine[] = [
  { name: '二甲双胍', doses: [{ from: day('2025-12-22'), text: '500 mg × 2', level: 1 }, { from: day('2026-01-05'), text: '1000 mg × 2', level: 2 }] },
  { name: '格列齐特缓释', doses: [{ from: day('2026-03-20'), text: '60 mg', level: 2 }, { from: day('2026-10-08'), text: '30 mg', level: 1 }] },
  { name: '缬沙坦', doses: [{ from: day('2026-01-05'), text: '80 mg', level: 1 }, { from: day('2026-05-14'), text: '160 mg', level: 2 }] },
  { name: '氨氯地平', doses: [{ from: -400, text: '5 mg', level: 1 }] },
  { name: '阿托伐他汀', doses: [{ from: -210, text: '20 mg', level: 1 }] },
]

const RANGES = [
  { value: '90', label: '3 个月' },
  { value: '182', label: '6 个月' },
  { value: '365', label: '1 年' },
]

type TemplateId = 'visit' | 'call' | 'lab'
const TEMPLATES: { value: TemplateId; label: string; text: string }[] = [
  { value: 'visit', label: '复诊', text: '主诉：\n检查：血压 126/76 mmHg，空腹血糖 6.3 mmol/L，体重 69.4 kg（12月3日）\n评估：' },
  { value: 'call', label: '电话随访', text: '接听人：本人\n近况：\n服药：近两周漏服 0 次\n低血糖：无' },
  { value: 'lab', label: '化验说明', text: '糖化血红蛋白 6.8%（12月3日），上次 7.1%（9月17日）。\n说明：' },
]

/** Size of a visit marker, and the room for half of one at both ends of every time axis */
const MARKER = 28
const PAD = 14

/** Every date something was recorded; the arrow keys stop here */
const RECORDED = [...new Set([...LANES.flatMap((lane) => lane.readings.map((reading) => reading.day)), TODAY])].sort((a, b) => a - b)

const latest = (lane: Lane, at: number) => lane.readings.findLast((reading) => reading.day <= at)
const doseAt = (medicine: Medicine, at: number) => medicine.doses.findLast((dose) => dose.from <= at)
const readingText = (lane: Lane, reading: Reading) =>
  reading.low === undefined ? reading.value.toFixed(lane.digits) : `${reading.value}/${reading.low}`

/** First day of every month from `from` on */
function monthStarts(from: number) {
  const first = dateOf(from)
  const days: number[] = []
  for (let index = 1; ; index += 1) {
    const value = (Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + index, 1) - START) / DAY
    if (value > TODAY) return days
    days.push(value)
  }
}
const monthLabel = (value: number) => MONTHS[dateOf(value).getUTCMonth()]!

interface MeasurementTileProps {
  lane: Lane
  /** First day on the axis */
  from: number
  /** Day under the shared cursor */
  at: number
  /** Hospital stays, shaded behind the line */
  stays: Visit[]
  onPoint: (event: React.PointerEvent<HTMLElement>) => void
}

function MeasurementTile({ lane, from, at, stays, onPoint }: MeasurementTileProps) {
  const reading = latest(lane, at)
  const outside = reading && lane.outside(reading)
  const paired = lane.readings[0]!.low !== undefined
  const months = monthStarts(from)
  return (
    <Tile render={<section aria-label={lane.label} />} className="min-h-0 min-w-0 gap-4">
      <div className="flex flex-col gap-1">
        <div className="flex h-7 items-center justify-between gap-3">
          <h2 className="m-0 text-lg font-semibold">{lane.label}</h2>
          {outside && <StatusPill status="error" size="sm">{reading.value < lane.band[0] ? '偏低' : '偏高'}</StatusPill>}
        </div>
        <p className="m-0 flex flex-wrap items-baseline gap-x-2">
          <span className="text-3xl font-bold tracking-tight">{reading ? readingText(lane, reading) : '–'}</span>
          <span className="text-sm text-glaze-n600">{lane.unit}</span>
          <span className="ms-auto text-xs text-glaze-n500">
            {!reading ? '无记录' : reading.day === at ? `目标 ${lane.target}` : `${shortDate(reading.day)}测`}
          </span>
        </p>
      </div>
      {/* The date slider reads out all four values, so the drawings stay out of the tab order */}
      <div aria-hidden className="touch-pan-y" onPointerMove={onPoint} onPointerDown={onPoint}>
        <div inert>
          <LineChart
            key={from}
            data={lane.readings}
            xKey="day"
            curve="linear"
            series={paired ? [{ dataKey: 'value', hue: 'accent' }, { dataKey: 'low', color: 'var(--glaze-accent-300)' }] : [{ dataKey: 'value', hue: 'accent' }]}
            yDomain={lane.scale}
            showTooltip={false}
            margin={{ left: PAD, right: PAD, top: 6 }}
            xAxisTicks={months.filter((_, index) => (months.length - 1 - index) % (months.length > 8 ? 2 : 1) === 0)}
            xTickFormatter={(value) => monthLabel(Number(value))}
            xAxisProps={{ type: 'number', domain: [from, TODAY], allowDataOverflow: true, padding: { left: 0, right: 0 }, interval: 0 }}
            bands={[
              { y1: lane.band[0], y2: lane.band[1], hue: 'accent' },
              ...stays.map((stay) => ({ x1: Math.max(from, stay.day), x2: stay.until, color: 'var(--glaze-n400)' })),
            ]}
            annotations={[{ x: at, color: 'var(--glaze-n900)' }]}
            markers={lane.readings.flatMap((item) => {
              const hue = lane.outside(item) ? ('coral' as const) : ('accent' as const)
              return [item.value, item.low].flatMap((y) => (y === undefined ? [] : [{ x: item.day, y, hue }]))
            })}
            className="h-36"
          />
        </div>
      </div>
    </Tile>
  )
}

/** One patient's year in cards that share a date: move it anywhere and visits, medication and results all follow. */
export function PatientChartPage() {
  const plotRef = React.useRef<HTMLDivElement>(null)
  const recordRef = React.useRef<HTMLHeadingElement>(null)
  const [width, setWidth] = React.useState(600)
  const [range, setRange] = React.useState('365')
  const [cursor, setCursor] = React.useState(day('2026-10-08'))
  const [visits, setVisits] = React.useState(VISITS)
  const [selectedId, setSelectedId] = React.useState('v8')
  const [draft, setDraft] = React.useState<string | null>(null)
  const [template, setTemplate] = React.useState<TemplateId>('visit')

  React.useLayoutEffect(() => {
    const plot = plotRef.current
    if (!plot) return
    const observer = new ResizeObserver(() => setWidth(Math.max(PAD * 4, plot.clientWidth)))
    observer.observe(plot)
    return () => observer.disconnect()
  }, [])

  const from = TODAY - Number(range)
  const at = Math.max(from, cursor)
  /** Distance from the start edge of the medication plot */
  const x = (value: number) => PAD + ((value - from) / (TODAY - from)) * (width - PAD * 2)

  // Markers that would cover each other move to a second row
  const rowEnds: number[] = []
  const markers = visits
    .filter((visit) => (visit.until ?? visit.day) >= from)
    .map((visit) => {
      const start = Math.max(PAD, x(visit.day))
      let row = rowEnds.findIndex((end) => start - end >= MARKER + 2)
      if (row < 0) row = rowEnds.length
      rowEnds[row] = start
      return { visit, start, row }
    })
  const stays = visits.filter((visit) => visit.until !== undefined && visit.until >= from)

  const months = monthStarts(from)
  const labelEvery = width / months.length < 20 ? 6 : width / months.length < 40 ? 3 : 1

  const selectedIndex = Math.max(0, visits.findIndex((visit) => visit.id === selectedId))
  const selected = visits[selectedIndex]!

  const openVisit = (visit: Visit) => {
    setSelectedId(visit.id)
    setCursor(visit.day)
    setDraft(null)
    if (visit.day < from) setRange(TODAY - visit.day <= 182 ? '182' : '365')
  }

  // Every plot has the same padding, so one handler serves them all
  const pointAt = (event: React.PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    const value = from + ((event.clientX - box.left - PAD) / (box.width - PAD * 2)) * (TODAY - from)
    setCursor(Math.round(Math.min(TODAY, Math.max(from, value))))
  }

  const moveByKey = (event: React.KeyboardEvent) => {
    const direction = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[event.key]
    if (!direction || event.shiftKey) return
    // Arrow keys jump from one record to the next; with Shift the slider keeps its own steps
    event.preventDefault()
    event.stopPropagation()
    const next = direction > 0 ? RECORDED.find((value) => value > at) : RECORDED.findLast((value) => value < at)
    if (next !== undefined) setCursor(Math.max(from, next))
  }

  const pristine = TEMPLATES.some((item) => item.text === draft)
  const pickTemplate = (value: TemplateId) => {
    const text = TEMPLATES.find((item) => item.value === value)!.text
    setTemplate(value)
    // Words already typed stay; the template goes after them
    setDraft((current) => (current && !pristine ? `${current.trimEnd()}\n\n${text}` : text))
  }

  const saveNote = () => {
    if (!draft || pristine) return
    const note: Visit = {
      id: `note-${visits.length}`,
      kind: 'note',
      day: TODAY,
      title: TEMPLATES.find((item) => item.value === template)!.label,
      doctor: '程砚舟',
      body: [{ text: draft.trim() }],
    }
    setVisits([...visits, note])
    setSelectedId(note.id)
    setCursor(TODAY)
    setDraft(null)
    requestAnimationFrame(() => recordRef.current?.focus())
  }

  const summary = LANES.map((lane) => {
    const reading = latest(lane, at)
    return reading ? `${lane.label} ${readingText(lane, reading)} ${lane.unit}` : ''
  }).filter(Boolean)

  return (
    <main data-slot="patient-chart" className="glaze-accent-aqua min-h-dvh bg-glaze-canvas px-5 py-6 text-glaze-n900 sm:px-8 sm:py-8">
      <div className="mx-auto grid max-w-312 grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Tile tone="accent" render={<header />} className="col-span-full min-h-0 flex-row flex-wrap items-center justify-start gap-x-5 gap-y-4">
          <Avatar size="lg" className="size-16 bg-glaze-n0 text-2xl font-semibold max-sm:hidden">
            <AvatarFallback>蒋</AvatarFallback>
          </Avatar>
          <div className="flex min-w-0 flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight">蒋文清</h1>
              <StatusPill status="error">青霉素过敏</StatusPill>
            </div>
            <p className="m-0 flex flex-wrap gap-x-4 gap-y-1 text-sm text-(--tile-soft)">
              <span>女 · 58 岁 · 门诊号 0284716</span>
              <span>2 型糖尿病（2019 年）</span>
              <span>高血压 2 级（2021 年）</span>
            </p>
          </div>
          <Button
            className="sm:ms-auto"
            onClick={() => {
              if (draft !== null) return
              setTemplate('visit')
              setDraft(TEMPLATES[0]!.text)
            }}
          >
            <NotePencilIcon size={16} weight="bold" />
            写病程记录
          </Button>
        </Tile>

        <Tile render={<section aria-label="就诊与用药" />} className="min-h-0 min-w-0 justify-start gap-5 md:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="m-0 text-2xl font-semibold tracking-tight">{longDate(at)}</h2>
            <SegmentedControl aria-label="时间范围" options={RANGES} value={range} onValueChange={setRange} />
          </div>

          <div className="flex">
            {/* Row names, with the dose taken on the day under the cursor */}
            <div className="flex w-24 shrink-0 flex-col sm:w-44">
              <span className="mt-12 flex items-center text-sm font-medium text-glaze-n700" style={{ height: rowEnds.length * (MARKER + 4) + 12 }}>就诊</span>
              {MEDICINES.map((medicine) => (
                <span key={medicine.name} className="flex h-9 items-center justify-between gap-2 pe-3 text-sm">
                  <span className="truncate font-medium text-glaze-n700">{medicine.name}</span>
                  <span className="shrink-0 text-xs text-glaze-n500 max-sm:hidden">{doseAt(medicine, at)?.text ?? '未用'}</span>
                </span>
              ))}
            </div>

            <div ref={plotRef} className="relative min-w-0 flex-1 touch-pan-y" onPointerMove={pointAt} onPointerDown={pointAt}>
              {stays.map((stay) => (
                <span
                  key={stay.id}
                  aria-hidden
                  className="absolute top-12 bottom-0 rounded-xs bg-glaze-n50"
                  style={{ insetInlineStart: x(Math.max(from, stay.day)), width: x(stay.until!) - x(Math.max(from, stay.day)) }}
                />
              ))}
              <div aria-hidden className="relative h-6 text-xs text-glaze-n500">
                {months.map((month, index) =>
                  (months.length - 1 - index) % labelEvery === 0 ? (
                    <span key={month} className="absolute top-0 -translate-x-1/2 whitespace-nowrap rtl:translate-x-1/2" style={{ insetInlineStart: x(month) }}>
                      {monthLabel(month)}
                    </span>
                  ) : null,
                )}
              </div>
              <div style={{ paddingInline: PAD }} onKeyDownCapture={moveByKey}>
                <Slider
                  aria-label="查看日期"
                  min={from}
                  max={TODAY}
                  largeStep={30}
                  value={at}
                  onValueChange={(next) => setCursor(Number(next))}
                >
                  <SliderControl>
                    <SliderTrack>
                      <SliderIndicator />
                      <SliderThumb aria-valuetext={[longDate(at), ...summary].join('，')} />
                    </SliderTrack>
                  </SliderControl>
                </Slider>
              </div>
              <ul aria-label="就诊" className="relative z-10 m-0 list-none p-0" style={{ height: rowEnds.length * (MARKER + 4) + 12 }}>
                {markers.map(({ visit, start, row }) => {
                  const active = visit.id === selected.id && draft === null
                  const kind = KINDS[visit.kind]
                  return (
                    <li key={visit.id}>
                      <button
                        type="button"
                        aria-label={`${shortDate(visit.day)} ${kind.label} ${visit.title}`}
                        aria-current={active || undefined}
                        title={visit.title}
                        onClick={() => openVisit(visit)}
                        className={cn(
                          'glaze-focus glaze-hit-area absolute! inline-flex -translate-x-1/2 cursor-pointer items-center justify-center rounded-full transition-colors [--glaze-hit-size:30px] rtl:translate-x-1/2',
                          active ? 'bg-glaze-inverse text-glaze-on-inverse' : KIND_CLASSES[visit.kind],
                        )}
                        style={{ insetInlineStart: start, top: 8 + row * (MARKER + 4), width: MARKER, height: MARKER }}
                      >
                        {kind.icon}
                      </button>
                    </li>
                  )
                })}
              </ul>
              {MEDICINES.map((medicine) => (
                <div key={medicine.name} aria-hidden className="relative h-9">
                  {medicine.doses.map((dose, index) => {
                    const next = medicine.doses[index + 1]
                    const start = Math.max(0, x(dose.from))
                    const end = next ? x(next.from) - 3 : width
                    if (end <= 0) return null
                    return (
                      <span
                        key={dose.text}
                        className={cn(
                          'absolute inset-y-1 flex items-center overflow-hidden rounded-item text-xs font-medium whitespace-nowrap text-glaze-accent-900',
                          dose.level === 2 ? 'bg-glaze-accent-300' : 'bg-glaze-accent-100',
                        )}
                        style={{ insetInlineStart: start, width: Math.max(2, end - start) }}
                      >
                        {end - start > dose.text.length * 7 + 26 && <span className="ps-5">{dose.text}</span>}
                      </span>
                    )
                  })}
                </div>
              ))}
              <span aria-hidden className="pointer-events-none absolute top-9 bottom-0 w-0.5 -translate-x-1/2 bg-glaze-n900 rtl:translate-x-1/2" style={{ insetInlineStart: x(at) }} />
            </div>
          </div>
        </Tile>

        <Tile render={<section aria-label="就诊记录" />} className="min-h-0 min-w-0 justify-start md:max-lg:col-span-2">
          {draft === null ? (
            <article className="flex flex-col gap-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 flex-col gap-1">
                  <h2 ref={recordRef} tabIndex={-1} className="m-0 text-lg font-semibold outline-none">{selected.title}</h2>
                  <p className="m-0 text-sm text-glaze-n600">
                    {KINDS[selected.kind].label} · {selected.doctor}
                    <br />
                    {longDate(selected.day)}
                    {selected.until !== undefined && ` – ${shortDate(selected.until)}`}
                  </p>
                </div>
                <div className="flex shrink-0 gap-1">
                  <Button variant="secondary" size="icon" aria-label="上一次就诊" disabled={selectedIndex === 0} onClick={() => openVisit(visits[selectedIndex - 1]!)}>
                    <CaretLeftIcon size={16} weight="bold" className="rtl:-scale-x-100" />
                  </Button>
                  <Button
                    variant="secondary"
                    size="icon"
                    aria-label="下一次就诊"
                    disabled={selectedIndex === visits.length - 1}
                    onClick={() => openVisit(visits[selectedIndex + 1]!)}
                  >
                    <CaretRightIcon size={16} weight="bold" className="rtl:-scale-x-100" />
                  </Button>
                </div>
              </div>
              <dl className="m-0 flex flex-col gap-2">
                {selected.body.map((part) => (
                  <div key={part.heading ?? 'text'} className="flex flex-col gap-1 rounded-inner bg-glaze-n25 px-4 py-3">
                    <dt className={cn('text-xs font-medium text-glaze-n500', !part.heading && 'sr-only')}>{part.heading ?? '记录内容'}</dt>
                    <dd className="m-0 text-sm leading-6 whitespace-pre-line">{part.text}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ) : (
            <form
              className="flex flex-1 flex-col gap-4"
              onSubmit={(event) => {
                event.preventDefault()
                saveNote()
              }}
            >
              <h2 className="m-0 text-lg font-semibold">写病程记录</h2>
              <SegmentedControl
                aria-label="模板"
                size="sm"
                options={TEMPLATES.map(({ value, label }) => ({ value, label }))}
                value={template}
                onValueChange={pickTemplate}
              />
              <Textarea
                aria-label="记录内容"
                rows={8}
                autoFocus
                onFocus={(event) => {
                  // Start typing after the first heading of the template
                  if (pristine) event.target.setSelectionRange(draft.indexOf('\n'), draft.indexOf('\n'))
                }}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                className="flex-1 leading-6"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm text-glaze-n600">程砚舟 · {shortDate(TODAY)}</span>
                <span className="flex gap-2">
                  <Button variant="ghost" onClick={() => setDraft(null)}>取消</Button>
                  <Button type="submit" disabled={pristine || !draft.trim()}>保存</Button>
                </span>
              </div>
            </form>
          )}
        </Tile>

        <div className="grid grid-cols-1 gap-4 md:col-span-2 md:grid-cols-2">
          {LANES.map((lane) => (
            <MeasurementTile key={lane.id} lane={lane} from={from} at={at} stays={stays} onPoint={pointAt} />
          ))}
        </div>

        <Tile render={<nav aria-label="全部记录" />} className="min-h-0 min-w-0 justify-start gap-4 md:max-lg:col-span-2">
          <h2 className="m-0 flex items-baseline justify-between text-lg font-semibold">
            全部记录
            <span className="text-sm font-normal text-glaze-n600">{visits.length}</span>
          </h2>
          {/* Beside the charts the list scrolls instead of making the row taller */}
          <div className="relative lg:flex-1">
            <ScrollArea className="lg:absolute! lg:inset-0">
              <Timeline>
                {visits.toReversed().map((visit) => (
                  <TimelineItem key={visit.id} className="pb-1">
                    <TimelineConnector className="top-8! start-[13px]! -bottom-1" />
                    <TimelineDot className={cn('mt-2 size-7', KIND_CLASSES[visit.kind])}>{KINDS[visit.kind].icon}</TimelineDot>
                    <TimelineContent>
                      <button
                        type="button"
                        aria-current={(visit.id === selected.id && draft === null) || undefined}
                        onClick={() => openVisit(visit)}
                        className="flex w-full cursor-pointer flex-col gap-0.5 rounded-control px-3 py-2 text-start outline-none -outline-offset-2 hover:bg-glaze-n25 focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-inset aria-[current]:bg-glaze-accent-100"
                      >
                        <TimelineTitle className="w-full">{visit.title}</TimelineTitle>
                        <TimelineTime className="text-glaze-n700">{`${longDate(visit.day)} · ${KINDS[visit.kind].label}`}</TimelineTime>
                      </button>
                    </TimelineContent>
                  </TimelineItem>
                ))}
              </Timeline>
            </ScrollArea>
          </div>
        </Tile>
      </div>
    </main>
  )
}
