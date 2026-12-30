import * as React from 'react'
import {
  ArrowCounterClockwiseIcon,
  CaretLeftIcon,
  CaretRightIcon,
  CursorIcon,
  GridNineIcon,
  MonitorIcon,
  PauseIcon,
  PlayIcon,
  TextAaIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button, ButtonGroup } from '@/components/ui/button'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import { Toggle } from '@/components/ui/toggle'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { SCENES } from '@/lib/scenes'
import { alpha } from '@/lib/tokens'

interface Slide {
  id: string
  title: string
  /** Planned time in seconds */
  plan: number
  notes: string[]
  render: () => React.ReactNode
}

const RIDERS = [
  { label: '夜班医护', share: 28, className: 'bg-glaze-sky-100 text-glaze-sky-900' },
  { label: '餐饮', share: 24, className: 'bg-glaze-coral-100 text-glaze-coral-900' },
  { label: '保洁安保', share: 21, className: 'bg-glaze-lemon-100 text-glaze-lemon-900' },
  { label: '机场铁路', share: 15, className: 'bg-glaze-mint-100 text-glaze-mint-900' },
  { label: '其他', share: 12, className: 'bg-glaze-n100 text-glaze-n900' },
]

/** Average wait at a stop, in minutes, by the hour after midnight */
const WAITS = [18, 26, 42, 45, 38, 15]

const LINES = [
  { name: 'N1', color: 'var(--glaze-coral-500)', d: 'M-4 24H40L66 50H164', x: 14, y: 24 },
  { name: 'N2', color: 'var(--glaze-periwinkle-500)', d: 'M96 -4V50L62 84V94', x: 96, y: 10 },
  { name: 'N3', color: 'var(--glaze-mint-700)', d: 'M-4 70H76L96 50L142 4V-4', x: 14, y: 70 },
  { name: 'N4', color: 'var(--glaze-peach-500)', d: 'M96 50L122 76H164', x: 144, y: 76 },
  { name: 'N5', color: 'var(--glaze-lilac-500)', d: 'M96 50V94', x: 96, y: 82 },
  { name: 'N6', color: 'var(--glaze-aqua-500)', d: 'M96 50L118 28H164', x: 144, y: 28 },
]

const PLANS = [
  { number: '1', text: '两点到五点，加开 12 班车', className: 'bg-glaze-coral-100 text-glaze-coral-900' },
  { number: '2', text: '六条夜线在火车站同时发车', className: 'bg-glaze-lemon-100 text-glaze-lemon-900' },
  { number: '3', text: '先给最暗的 40 个站牌装灯', className: 'bg-glaze-sky-100 text-glaze-sky-900' },
]

/** Every size inside a slide is in cqw, so a slide looks the same at any width */
const SLIDES: Slide[] = [
  {
    id: 'cover',
    title: '夜里的公交车',
    plan: 30,
    notes: ['先别说话，等灯暗下来。', '大家好，我是沈渡。过去半年我坐了四十个晚上的夜班公交，今天讲讲车上的人。'],
    render: () => (
      <div className="glaze-on-dark absolute inset-0 bg-glaze-ink text-glaze-n0">
        <svg aria-hidden viewBox="0 0 160 90" className="absolute inset-0 size-full">
          <circle cx="132" cy="22" r="10" fill="var(--glaze-lemon-300)" />
          <circle cx="137" cy="19" r="9" fill="var(--glaze-ink)" />
          <path d="M0 82H160V90H0Z" fill="var(--glaze-n800)" />
          <rect x="82" y="54" width="62" height="25" rx="4" fill="var(--glaze-sky-300)" />
          {[87, 98, 109, 120].map((x) => <rect key={x} x={x} y="59" width="9" height="8" rx="1" fill="var(--glaze-lemon-300)" />)}
          <path d="M132 59H140Q144 59 144 63V70H132Z" fill="var(--glaze-lemon-100)" />
          <circle cx="95" cy="79" r="5" fill="var(--glaze-n900)" stroke="var(--glaze-n300)" strokeWidth="1.5" />
          <circle cx="130" cy="79" r="5" fill="var(--glaze-n900)" stroke="var(--glaze-n300)" strokeWidth="1.5" />
        </svg>
        <div className="absolute start-[7cqw] top-[9cqw] flex max-w-[62cqw] flex-col gap-[2cqw]">
          <span className="text-[9cqw] leading-none font-bold tracking-tight">夜里的公交车</span>
          <span className="text-[3cqw] leading-tight text-glaze-n300">零点到五点，谁还在路上</span>
        </div>
        <span className="absolute start-[7cqw] bottom-[8cqw] text-[2.4cqw] leading-none">沈渡</span>
      </div>
    ),
  },
  {
    id: 'riders',
    title: '每晚 11,400 人',
    plan: 60,
    notes: ['一万一千四百人，比一个小镇还多。', '每个点是一百人。停两秒，让大家看完这些点。', '他们大多每天都坐，不是偶尔晚归。'],
    render: () => (
      <div className="absolute inset-0 flex flex-col justify-between bg-glaze-lemon-100 p-[7cqw] text-glaze-lemon-900">
        <div className="flex flex-col gap-[1.5cqw]">
          <span className="text-[19cqw] leading-none font-bold tracking-tight">11,400</span>
          <span className="text-[3.6cqw] leading-tight">每晚坐夜班公交的人</span>
        </div>
        <div aria-hidden className="grid grid-cols-38 gap-[0.7cqw]">
          {Array.from({ length: 114 }, (_, index) => <span key={index} className="aspect-square rounded-full bg-glaze-lemon-500" />)}
        </div>
      </div>
    ),
  },
  {
    id: 'who',
    title: '他们是谁',
    plan: 120,
    notes: ['最多的是医护，超过四分之一。', '其次是餐饮，后厨收工通常在一点以后。', '保洁和安保是反方向的：别人下班，他们上班。', '这里可以讲老周的故事，他在机场开摆渡车。'],
    render: () => (
      <div className="absolute inset-0 flex flex-col bg-glaze-n25 text-glaze-n900">
        <span className="px-[5cqw] py-[5cqw] text-[5.4cqw] leading-none font-semibold tracking-tight">他们在城市睡着时上班</span>
        <div className="flex min-h-0 flex-1 gap-[1cqw] px-[5cqw] pb-[5cqw]">
          {RIDERS.map((group) => (
            <div key={group.label} className={cn('flex min-w-0 flex-col justify-between rounded-[1.4cqw] p-[1.6cqw]', group.className)} style={{ width: `${group.share}%` }}>
              <span className="text-[2.2cqw] leading-tight">{group.label}</span>
              <span className="text-[5cqw] leading-none font-bold tracking-tight">{group.share}<span className="text-[2.4cqw]">%</span></span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'quote',
    title: '护士的话',
    plan: 60,
    notes: ['念出来，慢一点。', '她叫苏禾，急诊科，两点下班。打车要六十块，她一个月有十二个夜班。'],
    render: () => (
      <div className="glaze-on-dark absolute inset-0 text-glaze-n0">
        <img src={SCENES.city} alt="" className="size-full object-cover" />
        <div className="absolute inset-0" style={{ backgroundColor: alpha('var(--glaze-ink)', 62) }} />
        <div className="absolute inset-0 flex flex-col justify-end gap-[3cqw] p-[7cqw]">
          <span className="max-w-[78cqw] text-[6.4cqw] leading-tight font-semibold tracking-tight">“我下班的时候，地铁已经停了三个小时。”</span>
          <span className="text-[2.6cqw] leading-none">苏禾，急诊科护士</span>
        </div>
      </div>
    ),
  },
  {
    id: 'map',
    title: '六条夜线',
    plan: 120,
    notes: ['全城只有六条夜线，都经过火车站。', '问题不在线路少，在于彼此对不上：N3 到站时，N1 刚走四分钟。', '用激光笔指一下火车站，再沿着 N1 往东。', '换乘的人平均要多等二十五分钟。'],
    render: () => (
      <div className="absolute inset-0 bg-glaze-sky-100 text-glaze-n900">
        <svg aria-hidden viewBox="0 0 160 90" className="absolute inset-0 size-full">
          <path d="M-6 52C30 40 40 66 72 64S120 88 166 58" fill="none" stroke="var(--glaze-sky-300)" strokeWidth="9" />
          {LINES.map((line) => <path key={line.name} d={line.d} fill="none" stroke={line.color} strokeWidth="2" strokeLinejoin="round" />)}
          {LINES.map((line) => (
            <g key={line.name}>
              <rect x={line.x - 5} y={line.y - 3} width="10" height="6" rx="3" fill="var(--glaze-n900)" />
              <text x={line.x} y={line.y + 1.2} textAnchor="middle" fontSize="3.4" fontWeight="600" fill="var(--glaze-n0)">{line.name}</text>
            </g>
          ))}
          <circle cx="96" cy="50" r="5" fill="var(--glaze-n0)" stroke="var(--glaze-n900)" strokeWidth="2" />
        </svg>
        <span className="absolute start-[6cqw] top-[5cqw] text-[5.4cqw] leading-none font-semibold tracking-tight">六条夜线，一个路口</span>
        <span className="absolute top-[34cqw] left-[65cqw] rounded-full bg-glaze-n0 px-[1.4cqw] py-[0.8cqw] text-[2.4cqw] leading-none font-medium">火车站</span>
      </div>
    ),
  },
  {
    id: 'wait',
    title: '等一班车',
    plan: 120,
    notes: ['竖着是分钟，横着是钟点。', '两点到四点最难熬，平均四十二分钟。', '冬天，在没有灯的站牌下，四十二分钟很长。'],
    render: () => (
      <div className="absolute inset-0 flex flex-col gap-[3cqw] bg-glaze-n25 px-[6cqw] py-[5cqw] text-glaze-n900">
        <span className="text-[5.4cqw] leading-none font-semibold tracking-tight">两点以后，等一班车要四十分钟</span>
        <div className="flex min-h-0 flex-1 items-end gap-[2cqw]">
          {WAITS.map((minutes, hour) => (
            <div key={hour} className="flex h-full flex-1 flex-col justify-end gap-[1cqw] text-center">
              <span className={cn('text-[3.6cqw] leading-none font-bold', minutes < 38 && 'text-glaze-n600')}>{minutes}</span>
              <div className={cn('rounded-t-[1cqw]', minutes < 38 ? 'bg-glaze-n150' : 'bg-glaze-coral-500')} style={{ height: `${(minutes / 45) * 72}%` }} />
              <span className="text-[2.2cqw] leading-none text-glaze-n600">{hour} 点</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'plan',
    title: '三件事',
    plan: 150,
    notes: ['三件事，按花钱从多到少排。', '加班车最贵，一年大约三百八十万。', '同时发车几乎不花钱，只要改时刻表，下个月就能试。', '站牌的灯可以用太阳能，不用挖路。'],
    render: () => (
      <div className="absolute inset-0 grid grid-cols-3 gap-[1.6cqw] bg-glaze-n25 p-[4cqw]">
        {PLANS.map((item) => (
          <div key={item.number} className={cn('flex flex-col justify-between rounded-[1.8cqw] p-[3cqw]', item.className)}>
            <span className="text-[17cqw] leading-none font-bold tracking-tight">{item.number}</span>
            <span className="text-[3.8cqw] leading-tight font-semibold text-balance">{item.text}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'end',
    title: '结尾',
    plan: 60,
    notes: ['说完最后一句就停下，不要补充。', '谢谢大家。提问时间十分钟。'],
    render: () => (
      <div className="absolute inset-0 flex flex-col justify-center gap-[4cqw] bg-glaze-periwinkle-100 p-[8cqw] text-glaze-periwinkle-900">
        <span className="text-[8cqw] leading-tight font-bold tracking-tight">让最晚下班的人，<br />也能坐车回家</span>
        <svg aria-hidden viewBox="0 0 160 6" className="w-full">
          <path d="M0 3H160" stroke="currentColor" strokeWidth="1" strokeDasharray="6 4" />
          <rect x="112" width="14" height="6" rx="1.5" fill="currentColor" />
        </svg>
      </div>
    ),
  },
]

const TOTAL = SLIDES.reduce((sum, slide) => sum + slide.plan, 0)
/** Five minutes in, on slide 5 */
const SO_FAR = [34, 71, 138, 55, 6, 0, 0, 0]
const NOTE_SIZES = ['text-lg', 'text-xl', 'text-2xl', 'text-3xl']

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0)
const duration = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

function SlideFrame({ slide, className, children, ...props }: React.ComponentProps<'div'> & { slide: Slide }) {
  return (
    <div className={cn('@container relative aspect-video w-full overflow-hidden rounded-inner bg-glaze-n25 select-none', className)} {...props}>
      {slide.render()}
      {children}
    </div>
  )
}

function IconToggle({ label, shortcut, ...props }: React.ComponentProps<typeof Toggle> & { label: string; shortcut: string }) {
  return (
    <Tooltip>
      <TooltipTrigger render={<Toggle aria-label={label} className="glaze-hit-area size-10 px-0" {...props} />} />
      <TooltipContent>{label} {shortcut}</TooltipContent>
    </Tooltip>
  )
}

/** The speaker's own screen: current and next slide, notes to read from, and how the talk runs against its plan. */
export function PresenterViewPage() {
  const [index, setIndex] = React.useState(4)
  const [spent, setSpent] = React.useState(SO_FAR)
  const [running, setRunning] = React.useState(true)
  const [black, setBlack] = React.useState(false)
  const [laser, setLaser] = React.useState(false)
  const [dot, setDot] = React.useState<{ x: number; y: number } | null>(null)
  const [overview, setOverview] = React.useState(false)
  const [noteSize, setNoteSize] = React.useState(1)
  const [now, setNow] = React.useState<Date | null>(null)
  const notesRef = React.useRef<HTMLDivElement>(null)

  const slide = SLIDES[index]!
  const next = SLIDES[index + 1]
  const elapsed = sum(spent)
  const planned = sum(SLIDES.slice(0, index).map((item) => item.plan)) + Math.min(spent[index]!, slide.plan)
  const late = elapsed - planned
  // Slides still to come keep their planned time, so the lower bar ends where the talk is heading
  const lengths = SLIDES.map((item, position) => (position > index ? item.plan : position === index ? Math.max(spent[position]!, item.plan) : spent[position]!))
  const scale = Math.max(TOTAL, sum(lengths))

  React.useEffect(() => {
    setNow(new Date())
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  React.useEffect(() => {
    if (!running) return
    const timer = window.setInterval(
      () => setSpent((values) => values.map((value, position) => (position === index ? value + 1 : value))),
      1000,
    )
    return () => window.clearInterval(timer)
  }, [running, index])

  const go = (to: number) => {
    setIndex(Math.min(SLIDES.length - 1, Math.max(0, to)))
    setBlack(false)
    setOverview(false)
    notesRef.current?.scrollTo({ top: 0 })
  }

  const reset = () => {
    setSpent(SLIDES.map(() => 0))
    setRunning(false)
    go(0)
  }

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return
    const key = event.key.toLowerCase()
    const onButton = (event.target as HTMLElement).closest('button')
    if (key === 'arrowright' || key === 'pagedown') go(index + 1)
    else if (key === 'arrowleft' || key === 'pageup') go(index - 1)
    else if (key === ' ' && !onButton) go(index + 1)
    else if (key === 'b') setBlack(!black)
    else if (key === 'g') setOverview(!overview)
    else if (key === 'l') setLaser(!laser)
    else if (key === 'escape') {
      setOverview(false)
      setBlack(false)
    } else return
    event.preventDefault()
  }

  const keyRef = React.useRef(handleKeyDown)
  React.useEffect(() => {
    keyRef.current = handleKeyDown
  })
  React.useEffect(() => {
    const listen = (event: KeyboardEvent) => keyRef.current(event)
    window.addEventListener('keydown', listen)
    return () => window.removeEventListener('keydown', listen)
  }, [])

  const pager = (
    <div className="flex items-center gap-1">
      <Button variant="secondary" size="icon" aria-label="上一页" disabled={index === 0} onClick={() => go(index - 1)}><CaretLeftIcon size={18} weight="bold" className="rtl:-scale-x-100" /></Button>
      <span className="min-w-12 text-center text-sm font-medium">{index + 1} / {SLIDES.length}</span>
      <Button size="icon" aria-label="往后翻" disabled={!next} onClick={() => go(index + 1)}><CaretRightIcon size={18} weight="bold" className="rtl:-scale-x-100" /></Button>
    </div>
  )

  return (
    <main data-slot="presenter-view" className="glaze-accent-sky min-h-dvh bg-glaze-canvas px-5 py-6 text-glaze-n900 sm:px-8">
      <div className="mx-auto flex w-full max-w-312 flex-col gap-4">
        <header className="flex min-h-10 flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="flex min-w-0 items-baseline gap-3">
            <h1 className="m-0 truncate font-glaze-display text-2xl font-semibold tracking-tight">夜里的公交车</h1>
            <time className="text-sm text-glaze-n600">
              {now ? `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}` : '--:--'}
            </time>
          </div>
          {overview && <Button variant="secondary" onClick={() => setOverview(false)}>回到当前页</Button>}
        </header>

        {overview ? (
          <ol aria-label="全部幻灯片" className="m-0 grid list-none grid-cols-1 gap-4 p-0 min-[360px]:grid-cols-2 lg:grid-cols-4">
            {SLIDES.map((item, position) => (
              <li key={item.id} className="flex">
                <Tile
                  interactive
                  tone={position === index ? 'accent' : 'white'}
                  render={<button type="button" aria-current={position === index ? 'page' : undefined} onClick={() => go(position)} />}
                  className="min-h-0 w-full justify-start gap-3 p-3 text-start"
                >
                  <SlideFrame slide={item} aria-hidden />
                  <span className="flex justify-between gap-2 px-1 text-sm font-medium">
                    <span className="truncate">{position + 1} · {item.title}</span>
                    <span className="font-normal text-(--tile-soft)">{duration(item.plan)}</span>
                  </span>
                </Tile>
              </li>
            ))}
          </ol>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
            <Tile render={<section aria-label="当前页" />} className="min-h-0 min-w-0 justify-start gap-4 p-4 sm:col-span-2 lg:col-span-8">
              <SlideFrame slide={slide} role="group" aria-label={`${index + 1} · ${slide.title}`}>
                {laser && dot && !black && (
                  <span
                    aria-hidden
                    className="absolute size-4 -translate-1/2 rounded-full bg-glaze-coral-500"
                    style={{ left: `${dot.x}%`, top: `${dot.y}%`, boxShadow: `0 0 0 6px ${alpha('var(--glaze-coral-500)', 35)}` }}
                  />
                )}
                {black && <span className="glaze-on-dark absolute inset-0 flex items-center justify-center bg-glaze-ink text-lg font-semibold text-glaze-n300">观众看到的是黑屏</span>}
                <button
                  type="button"
                  aria-label={black ? '恢复画面' : '下一页'}
                  onClick={() => (black ? setBlack(false) : go(index + 1))}
                  onPointerMove={(event) => {
                    const box = event.currentTarget.getBoundingClientRect()
                    setDot({ x: ((event.clientX - box.left) / box.width) * 100, y: ((event.clientY - box.top) / box.height) * 100 })
                  }}
                  onPointerLeave={() => setDot(null)}
                  className={cn('absolute inset-0 rounded-inner outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-inset', laser && !black ? 'cursor-none' : 'cursor-pointer')}
                />
              </SlideFrame>
              <div className="flex flex-wrap items-center justify-between gap-3">
                {pager}
                <div className="flex gap-2">
                  <IconToggle label="激光笔" shortcut="L" pressed={laser} onPressedChange={setLaser}><CursorIcon size={18} weight="fill" /></IconToggle>
                  <IconToggle label="黑屏" shortcut="B" pressed={black} onPressedChange={setBlack}><MonitorIcon size={18} weight="fill" /></IconToggle>
                  <IconToggle label="全部幻灯片" shortcut="G" pressed={overview} onPressedChange={setOverview}><GridNineIcon size={18} weight="fill" /></IconToggle>
                </div>
              </div>
            </Tile>

            <div className="flex min-w-0 flex-col gap-4 lg:col-span-4">
              <Tile tone="accent" render={<section aria-label="计时" />} className="min-h-0 flex-row flex-wrap items-center gap-3">
                <div className="flex items-baseline gap-2">
                  <span role="timer" className="font-glaze-display text-5xl font-bold tracking-tight">{duration(elapsed)}</span>
                  <span className="text-sm text-(--tile-soft)">/ {duration(TOTAL)}</span>
                </div>
                <div className="flex gap-2">
                  <Button size="icon" aria-label={running ? '暂停计时' : '开始计时'} onClick={() => setRunning(!running)}>
                    {running ? <PauseIcon size={18} weight="fill" /> : <PlayIcon size={18} weight="fill" />}
                  </Button>
                  <Button variant="secondary" size="icon" className="bg-glaze-n0" aria-label="从头开始" onClick={reset}><ArrowCounterClockwiseIcon size={18} /></Button>
                </div>
              </Tile>

              <Tile render={<section aria-label="备注" />} className="min-h-72 flex-1 justify-start gap-4">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="m-0 truncate text-lg font-semibold">{slide.title}</h2>
                  <ButtonGroup aria-label="备注字号">
                    <Button variant="secondary" size="sm" className="w-10 px-0" aria-label="缩小备注" disabled={noteSize === 0} onClick={() => setNoteSize(noteSize - 1)}><TextAaIcon size={14} /></Button>
                    <Button variant="secondary" size="sm" className="w-10 px-0" aria-label="放大备注" disabled={noteSize === NOTE_SIZES.length - 1} onClick={() => setNoteSize(noteSize + 1)}><TextAaIcon size={20} /></Button>
                  </ButtonGroup>
                </div>
                <div className="relative flex-1 max-lg:contents">
                  <div
                    ref={notesRef}
                    tabIndex={0}
                    aria-label="备注正文"
                    role="group"
                    className={cn('glaze-focus flex flex-col gap-[0.8em] overflow-y-auto rounded-inner lg:absolute lg:-inset-2 lg:p-2', NOTE_SIZES[noteSize])}
                  >
                    {slide.notes.map((note) => <p key={note} className="m-0 text-pretty">{note}</p>)}
                  </div>
                </div>
              </Tile>
            </div>

            <Tile render={<section aria-label="下一页预览" />} className="min-h-0 min-w-0 justify-start gap-3 p-4 max-sm:hidden lg:col-span-3">
              <h2 className="m-0 truncate text-sm font-medium text-glaze-n700">{next ? `下一页 · ${next.title}` : '下一页'}</h2>
              {next ? <SlideFrame slide={next} /> : <div className="flex aspect-video items-center justify-center rounded-inner bg-glaze-n25 text-sm text-glaze-n600">最后一页</div>}
            </Tile>

            <Tile render={<section aria-label="进度" />} className="min-h-0 min-w-0 justify-start gap-6 sm:col-span-2 lg:col-span-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="m-0 text-lg font-semibold">进度</h2>
                <StatusPill status={late > 15 ? 'warning' : 'normal'}>
                  {late > 0 ? `比计划慢 ${duration(late)}` : late < 0 ? `比计划快 ${duration(-late)}` : '和计划一致'}
                </StatusPill>
              </div>
              <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-3 text-sm text-glaze-n600">
                <span>计划</span>
                <div className="flex h-12 sm:h-16">
                  {SLIDES.map((item, position) => (
                    <div key={item.id} className="h-full min-w-0 pe-1" style={{ width: `${(item.plan / scale) * 100}%` }}>
                      <button
                        type="button"
                        aria-current={position === index ? 'page' : undefined}
                        onClick={() => go(position)}
                        className="glaze-focus glaze-hit-area flex size-full cursor-pointer flex-col items-center justify-center rounded-item bg-glaze-n50 text-2xs font-medium sm:text-sm text-glaze-n700 transition-colors [--glaze-hit-size:0px] hover:bg-glaze-n100 aria-[current=page]:bg-glaze-accent-100 aria-[current=page]:text-glaze-accent-700"
                      >
                        {position + 1}
                        <span className="sr-only"> · {item.title}，</span>
                        <span className="text-2xs font-normal max-sm:hidden">{duration(item.plan)}</span>
                      </button>
                    </div>
                  ))}
                </div>
                <span>实际</span>
                <div aria-hidden className="flex h-3">
                  {SLIDES.map((item, position) => (
                    <span key={item.id} className="h-full min-w-0 pe-1" style={{ width: `${(lengths[position]! / scale) * 100}%` }}>
                      <span className="block size-full overflow-hidden rounded-full bg-glaze-track">
                        <span
                          className={cn('block h-full rounded-full', spent[position]! > item.plan ? 'bg-glaze-peach-500' : 'bg-glaze-accent-500')}
                          style={{ width: `${lengths[position] ? Math.min(100, (spent[position]! / lengths[position]!) * 100) : 0}%` }}
                        />
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            </Tile>
          </div>
        )}
      </div>
    </main>
  )
}
