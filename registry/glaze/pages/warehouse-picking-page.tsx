import * as React from 'react'
import { ArrowUUpLeftIcon, BarcodeIcon, CheckIcon, ProhibitIcon, XIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { motion, useReducedMotion } from 'motion/react'
import DeskLampIcon from 'kubai-icons-react/icons/desk-lamp'
import HeadphonesIcon from 'kubai-icons-react/icons/headphones'
import LightbulbIcon from 'kubai-icons-react/icons/lightbulb'
import NotebookIcon from 'kubai-icons-react/icons/notebook'
import PumpBottleIcon from 'kubai-icons-react/icons/pump-bottle'
import TapeRollIcon from 'kubai-icons-react/icons/tape-roll'
import ThermosIcon from 'kubai-icons-react/icons/thermos'
import UmbrellaIcon from 'kubai-icons-react/icons/umbrella'
import { Alert, AlertAction, AlertContent, AlertIcon, AlertTitle } from '@/components/ui/alert'
import { Barcode } from '@/components/ui/barcode'
import { Button } from '@/components/ui/button'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { KeyValueItem, KeyValueLabel, KeyValueList, KeyValueValue } from '@/components/ui/key-value-list'
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldLabel,
} from '@/components/ui/number-field'
import { Progress } from '@/components/ui/progress'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tile } from '@/components/ui/tile'

interface Pick {
  /** Aisle letter, bay, and shelf level: `A-03-2` */
  aisle: string
  bay: number
  level: number
  code: string
  name: string
  quantity: number
  /** Tote on the cart the goods go into, 1 to 4 */
  tote: number
  icon: React.ReactNode
  /** What the demo scanner reads first when a lookalike sits next to the right one */
  lookalike?: string
}

interface Result {
  quantity: number
  /** Why fewer were picked than ordered */
  reason?: string
}

type Phase = 'scan' | 'count' | 'reason'
interface Point {
  x: number
  y: number
}

const PICKS: Pick[] = [
  { aisle: 'A', bay: 3, level: 2, code: '6901234051216', name: 'LED 灯泡 9 瓦', quantity: 4, tote: 1, icon: <LightbulbIcon /> },
  { aisle: 'A', bay: 14, level: 4, code: '6901234051223', name: '保温杯 450 毫升', quantity: 1, tote: 2, icon: <ThermosIcon /> },
  { aisle: 'B', bay: 16, level: 1, code: '6901234051230', name: '洗手液 清香型', quantity: 6, tote: 1, icon: <PumpBottleIcon />, lookalike: '洗手液 无香型' },
  { aisle: 'B', bay: 4, level: 3, code: '6901234051247', name: '透明胶带 60 米', quantity: 3, tote: 3, icon: <TapeRollIcon /> },
  { aisle: 'D', bay: 7, level: 2, code: '6901234051254', name: '折叠台灯', quantity: 1, tote: 2, icon: <DeskLampIcon /> },
  { aisle: 'D', bay: 18, level: 5, code: '6901234051261', name: '晴雨伞 藏青', quantity: 2, tote: 4, icon: <UmbrellaIcon /> },
  { aisle: 'E', bay: 12, level: 1, code: '6901234051278', name: '头戴耳机 白', quantity: 1, tote: 3, icon: <HeadphonesIcon /> },
  { aisle: 'F', bay: 5, level: 3, code: '6901234051285', name: 'A5 横线本', quantity: 5, tote: 4, icon: <NotebookIcon /> },
]

const ORDER = 'W-2031'
const REASONS = ['货架空了', '有破损', '位置放错']
const TOTES = [1, 2, 3, 4]
const LEVELS = [5, 4, 3, 2, 1]
const TOTAL = PICKS.reduce((sum, pick) => sum + pick.quantity, 0)

const pad = (value: number) => String(value).padStart(2, '0')
const binOf = (pick: Pick) => `${pick.aisle}-${pad(pick.bay)}-${pick.level}`

/* Floor plan: aisles run up the page, odd bays on the left and even bays on the right, bay 1 at the front */
const AISLES = ['A', 'B', 'C', 'D', 'E', 'F']
const ROWS = 10
const FLOOR = { width: 720, height: 440, top: 30, front: 398, metre: 10 }
const START: Point = { x: 24, y: FLOOR.front }
const PACKING: Point = { x: 696, y: FLOOR.front }

const spotOf = (aisle: string, bay: number): Point => ({
  x: 84 + AISLES.indexOf(aisle) * 110,
  y: 366 - (Math.ceil(bay / 2) - 1) * 34,
})

/** Walking route between two spots: straight along one aisle, or around by whichever end is closer */
function route(from: Point, to: Point): Point[] {
  if (from.x === to.x) return [from, to]
  const by = (end: number) => Math.abs(from.y - end) + Math.abs(to.y - end)
  const end = by(FLOOR.top) < by(FLOOR.front) ? FLOOR.top : FLOOR.front
  return [from, { x: from.x, y: end }, { x: to.x, y: end }, to]
}

const STOPS: Point[] = [START, ...PICKS.map((pick) => spotOf(pick.aisle, pick.bay)), PACKING]
/** LEGS[i] leads to pick i; the last one leads to the packing table */
const LEGS = STOPS.slice(1).map((stop, index) => route(STOPS[index]!, stop))

const lengthOf = (points: Point[]) =>
  points.slice(1).reduce((sum, point, index) => sum + Math.abs(point.x - points[index]!.x) + Math.abs(point.y - points[index]!.y), 0)
const metres = (points: Point[]) => Math.round(lengthOf(points) / FLOOR.metre)
const pathOf = (points: Point[]) => points.map((point, index) => `${index ? 'L' : 'M'}${point.x} ${point.y}`).join('')

/** Aisles from above with the walking route. The marker walks the leg to the current bin. */
function RouteMap({ index }: { index: number }) {
  const reducedMotion = useReducedMotion()
  const leg = LEGS[index]!
  const total = lengthOf(leg) || 1
  const times = leg.map((_, point) => lengthOf(leg.slice(0, point + 1)) / total)
  const here = leg[leg.length - 1]!
  return (
    <svg
      viewBox={`0 0 ${FLOOR.width} ${FLOOR.height}`}
      role="img"
      aria-label={index < PICKS.length ? `路线图，下一站 ${binOf(PICKS[index]!)}` : '路线图，去打包台'}
      className="block h-auto w-full"
    >
      {AISLES.map((aisle) =>
        Array.from({ length: ROWS * 2 }, (_, bayIndex) => {
          const bay = bayIndex + 1
          const spot = spotOf(aisle, bay)
          const pickIndex = PICKS.findIndex((pick) => pick.aisle === aisle && pick.bay === bay)
          return (
            <rect
              key={`${aisle}${bay}`}
              x={bay % 2 ? spot.x - 42 : spot.x + 14}
              y={spot.y - 15}
              width="28"
              height="30"
              rx="3"
              fill={
                pickIndex === index
                  ? 'var(--glaze-accent-500)'
                  : pickIndex > index
                    ? 'var(--glaze-accent-300)'
                    : pickIndex >= 0
                      ? 'var(--glaze-n400)'
                      : 'var(--glaze-n100)'
              }
            />
          )
        }),
      )}
      {AISLES.map((aisle) => (
        <text key={aisle} x={spotOf(aisle, 1).x} y={FLOOR.height - 14} textAnchor="middle" fill="var(--glaze-n700)" className="text-lg font-semibold">
          {aisle}
        </text>
      ))}
      <path d={LEGS.slice(index + 1).map(pathOf).join('')} fill="none" stroke="var(--glaze-n600)" strokeWidth="2.5" strokeDasharray="2 8" strokeLinecap="round" />
      <path d={LEGS.slice(0, index + 1).map(pathOf).join('')} fill="none" stroke="var(--glaze-n900)" strokeWidth="3" strokeLinejoin="round" />
      <rect x={PACKING.x - 16} y={PACKING.y - 16} width="32" height="32" rx="6" fill="var(--glaze-n900)" />
      <path d={`M${PACKING.x - 7} ${PACKING.y}l5 5l9 -10`} fill="none" stroke="var(--glaze-n0)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <motion.circle
        key={index}
        r="11"
        fill="var(--glaze-accent-500)"
        stroke="var(--glaze-n900)"
        strokeWidth="4"
        initial={reducedMotion ? false : { cx: leg[0]!.x, cy: leg[0]!.y }}
        animate={reducedMotion ? { cx: here.x, cy: here.y } : { cx: leg.map((point) => point.x), cy: leg.map((point) => point.y) }}
        transition={reducedMotion ? { duration: 0 } : { duration: Math.min(2.4, 0.5 + total / 400), times, ease: 'linear' }}
      />
    </svg>
  )
}

/** A warehouse picker's order: walk to the bin, scan, confirm the count, next. */
export function WarehousePickingPage() {
  const [index, setIndex] = React.useState(0)
  const [phase, setPhase] = React.useState<Phase>('scan')
  const [count, setCount] = React.useState(0)
  const [results, setResults] = React.useState<Result[]>([])
  const [wrong, setWrong] = React.useState<string | null>(null)
  const [warned, setWarned] = React.useState(false)
  const [leftHand, setLeftHand] = React.useState(false)
  const [startedAt, setStartedAt] = React.useState(() => Date.now())
  const [seconds, setSeconds] = React.useState(0)

  const pick = PICKS[index]
  const picked = results.reduce((sum, result) => sum + result.quantity, 0)

  const read = (code: string) => {
    if (!pick || phase !== 'scan') return
    if (code === pick.code) {
      setWrong(null)
      setCount(pick.quantity)
      setPhase('count')
      return
    }
    setWrong(PICKS.find((item) => item.code === code)?.name ?? (code === 'lookalike' && pick.lookalike ? pick.lookalike : code))
  }

  // The demo camera picks up the lookalike next to the right item once
  const press = () => {
    if (pick?.lookalike && !warned) {
      setWarned(true)
      read('lookalike')
    } else if (pick) read(pick.code)
  }

  // A Bluetooth or built-in scanner types the digits and presses Enter, wherever the focus is
  const readRef = React.useRef(read)
  React.useEffect(() => {
    readRef.current = read
  })
  React.useEffect(() => {
    let digits = ''
    let last = 0
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.timeStamp - last > 300) digits = ''
      last = event.timeStamp
      if (/^\d$/.test(event.key)) digits += event.key
      else if (event.key === 'Enter' && digits.length >= 8) {
        event.preventDefault()
        readRef.current(digits)
        digits = ''
      }
    }
    window.addEventListener('keydown', onKeyDown, true)
    return () => window.removeEventListener('keydown', onKeyDown, true)
  }, [])

  const finish = (result: Result) => {
    setResults([...results.slice(0, index), result])
    setIndex(index + 1)
    setPhase('scan')
    setWrong(null)
    if (index === PICKS.length - 1) setSeconds(Math.max(1, Math.round((Date.now() - startedAt) / 1000)))
  }

  const back = () => {
    if (phase !== 'scan' || wrong) {
      setPhase(phase === 'reason' && count > 0 ? 'count' : 'scan')
      setWrong(null)
      return
    }
    setIndex(index - 1)
    setResults(results.slice(0, index - 1))
  }

  const restart = () => {
    setIndex(0)
    setResults([])
    setPhase('scan')
    setWarned(false)
    setStartedAt(Date.now())
  }

  const shorts = results.flatMap((result, resultIndex) =>
    result.reason ? [{ pick: PICKS[resultIndex]!, missing: PICKS[resultIndex]!.quantity - result.quantity, reason: result.reason }] : [],
  )

  const row = cn('flex gap-3', leftHand && 'flex-row-reverse')

  return (
    <main data-slot="warehouse-picking" className="glaze-accent-lemon min-h-dvh bg-glaze-canvas px-5 py-6 text-glaze-n900 sm:px-8 sm:py-8">
      <div className="mx-auto flex max-w-300 flex-col gap-6">
        <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <div className="flex flex-col gap-1">
            <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight">拣货单 {ORDER}</h1>
            <p className="m-0 text-sm text-glaze-n600">
              已拣 {picked} / {TOTAL} 件 · 还要走 {metres(LEGS.slice(index).flat())} 米
            </p>
          </div>
          <SegmentedControl
            aria-label="用哪只手操作"
            options={[{ value: 'left', label: '左手' }, { value: 'right', label: '右手' }]}
            value={leftHand ? 'left' : 'right'}
            onValueChange={(hand) => setLeftHand(hand === 'left')}
          />
        </header>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="flex min-w-0 flex-col gap-4 lg:col-span-5">
            <Tile tone="accent" render={<section aria-label="库位" />} className="min-h-0 justify-start gap-5">
              {pick ? (
                <div className="flex items-end justify-between gap-4">
                  <div className="flex min-w-0 flex-col gap-1">
                    <span className="text-sm font-medium">第 {index + 1} / {PICKS.length} 站</span>
                    <span dir="ltr" className="font-glaze-display text-5xl font-bold tracking-tight whitespace-nowrap sm:text-6xl">{binOf(pick)}</span>
                    <span className="text-base">第 {pick.level} 层 · 走 {metres(LEGS[index]!)} 米</span>
                  </div>
                  {/* The rack from the front */}
                  <div aria-hidden className="flex w-14 shrink-0 flex-col gap-1.5">
                    {LEVELS.map((level) => (
                      <span key={level} className={cn('h-3.5 rounded-full', level === pick.level ? 'bg-glaze-accent-700' : 'bg-(--tile-track)')} />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-1">
                  <span className="font-glaze-display text-5xl font-bold tracking-tight">拣完了</span>
                  <span className="text-base">平均每件 {(seconds / Math.max(1, picked)).toFixed(1)} 秒</span>
                </div>
              )}
              <Progress aria-label="拣货进度" value={index} max={PICKS.length} />
            </Tile>

            {pick ? (
              <Tile render={<section aria-label="这一件" />} className="min-h-0 flex-1 justify-between gap-5">
                <div className="flex items-center gap-4">
                  <FeatureIcon size="xl">{pick.icon}</FeatureIcon>
                  <div className="flex min-w-0 flex-col">
                    <h2 className="m-0 text-xl font-semibold tracking-tight">{pick.name}</h2>
                    <span className="font-glaze-mono text-sm text-glaze-n600">{pick.code}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col justify-between rounded-inner bg-glaze-n25 p-4">
                    <span className="text-sm font-medium text-glaze-n700">拿</span>
                    <span className="flex items-baseline gap-1.5">
                      <span className="font-glaze-display text-6xl font-bold tracking-tight">{pick.quantity}</span>
                      <span className="text-lg font-semibold">件</span>
                    </span>
                  </div>
                  <div className="flex flex-col gap-3 rounded-inner bg-glaze-n25 p-4">
                    <span className="text-sm font-medium text-glaze-n700">放 {pick.tote} 号箱</span>
                    {/* The cart from above */}
                    <div aria-hidden className="grid grid-cols-2 gap-1.5">
                      {TOTES.map((tote) => (
                        <span
                          key={tote}
                          className={cn(
                            'flex h-10 items-center justify-center rounded-control text-lg font-semibold',
                            tote === pick.tote ? 'bg-glaze-accent-700 text-glaze-on-inverse' : 'bg-glaze-n0 text-glaze-n600',
                          )}
                        >
                          {tote}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {wrong && (
                  <Alert status="error" variant="tinted">
                    <AlertIcon />
                    <AlertContent>
                      <AlertTitle className="text-base">扫到的是{wrong}，放回去再扫</AlertTitle>
                    </AlertContent>
                    <AlertAction>
                      <Button variant="danger" size="sm" onClick={back}>知道了</Button>
                    </AlertAction>
                  </Alert>
                )}

                <div role="group" aria-label="操作">
                  {phase === 'scan' && (
                    <div className={cn(row, 'max-sm:flex-wrap')}>
                      <Button variant="secondary" size="lg" aria-label="上一件" disabled={index === 0} onClick={back} className="size-14 p-0">
                        <ArrowUUpLeftIcon size={22} />
                      </Button>
                      <Button
                        variant="secondary"
                        size="lg"
                        className="h-14 max-sm:flex-1"
                        onClick={() => {
                          setCount(0)
                          setWrong(null)
                          setPhase('reason')
                        }}
                      >
                        <ProhibitIcon size={22} />
                        缺货
                      </Button>
                      <Button size="lg" onClick={press} className="h-14 flex-1 text-lg max-sm:basis-full">
                        <BarcodeIcon size={24} />
                        扫码
                      </Button>
                    </div>
                  )}
                  {phase === 'count' && (
                    <div className="flex flex-col gap-3">
                      <NumberField
                        value={count}
                        onValueChange={(value) => setCount(value ?? 0)}
                        min={0}
                        max={pick.quantity}
                        className={cn('flex-row items-center justify-between', leftHand && 'flex-row-reverse')}
                      >
                        <NumberFieldLabel className="text-base font-medium">实拣数量</NumberFieldLabel>
                        <NumberFieldGroup className="h-14 w-44">
                          <NumberFieldDecrement aria-label="少一件" className="size-12" />
                          <NumberFieldInput className="text-2xl" />
                          <NumberFieldIncrement aria-label="多一件" className="size-12" />
                        </NumberFieldGroup>
                      </NumberField>
                      <div className={row}>
                        <Button variant="secondary" size="lg" className="h-14" onClick={back}>
                          <BarcodeIcon size={22} />
                          重扫
                        </Button>
                        <Button
                          size="lg"
                          onClick={() => (count < pick.quantity ? setPhase('reason') : finish({ quantity: count }))}
                          className="h-14 min-w-0 flex-1 text-lg"
                        >
                          <CheckIcon size={22} weight="bold" />
                          已放好
                        </Button>
                      </div>
                    </div>
                  )}
                  {phase === 'reason' && (
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <h3 className="m-0 text-base font-semibold">少 {pick.quantity - count} 件，为什么？</h3>
                        <Button variant="ghost" size="icon" aria-label="返回" onClick={back}>
                          <XIcon size={18} />
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {REASONS.map((reason) => (
                          <Button key={reason} variant="secondary" size="lg" className="h-14" onClick={() => finish({ quantity: count, reason })}>
                            {reason}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </Tile>
            ) : (
              <Tile render={<section aria-label="交货" />} className="min-h-0 flex-1 justify-between gap-5">
                <div className="flex flex-col gap-3">
                  <h2 className="m-0 text-lg font-semibold">到打包台扫这个码交货</h2>
                  <Barcode value={ORDER} className="h-32 w-full" />
                </div>
                {shorts.length > 0 && (
                  <KeyValueList>
                    {shorts.map((item) => (
                      <KeyValueItem key={item.pick.code}>
                        <KeyValueLabel>{item.pick.name}</KeyValueLabel>
                        <KeyValueValue className="text-glaze-coral-700">少 {item.missing} · {item.reason}</KeyValueValue>
                      </KeyValueItem>
                    ))}
                  </KeyValueList>
                )}
                <Button size="lg" onClick={restart} className="h-14 text-lg">重拣这一单</Button>
              </Tile>
            )}
          </div>

          <Tile render={<section aria-label="路线" />} className="min-h-0 min-w-0 justify-start gap-4 lg:col-span-7">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="m-0 text-lg font-semibold">路线</h2>
              <span className="text-xs text-glaze-n600">共 {metres(LEGS.flat())} 米</span>
            </div>
            <div className="flex flex-1 items-center">
              <RouteMap index={index} />
            </div>
          </Tile>

          <Tile render={<section aria-label="清单" />} className="min-h-0 min-w-0 justify-start gap-4 lg:col-span-12">
            <h2 className="m-0 text-lg font-semibold">清单</h2>
            <Table className="max-sm:[&_:is(td,th)]:px-2">
              <TableHeader>
                <TableRow>
                  <TableHead>库位</TableHead>
                  <TableHead>商品</TableHead>
                  <TableHead className="max-sm:hidden">条码</TableHead>
                  <TableHead className="max-sm:hidden">箱号</TableHead>
                  <TableHead className="text-end">件数</TableHead>
                  <TableHead className="w-36 max-sm:hidden">状态</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {PICKS.map((item, itemIndex) => {
                  const result = results[itemIndex]
                  const active = itemIndex === index
                  return (
                    <TableRow key={item.code} aria-current={active ? 'step' : undefined} data-state={active ? 'selected' : undefined}>
                      <TableCell className="font-semibold whitespace-nowrap">{binOf(item)}</TableCell>
                      <TableCell>
                        {item.name}
                        {result?.reason && <span className="block text-sm text-glaze-coral-700 sm:hidden">{result.reason}</span>}
                      </TableCell>
                      <TableCell className="font-glaze-mono text-glaze-n600 max-sm:hidden">{item.code}</TableCell>
                      <TableCell className="text-glaze-n700 max-sm:hidden">{item.tote}</TableCell>
                      <TableCell className="text-end font-medium whitespace-nowrap">
                        {result ? `${result.quantity} / ${item.quantity}` : item.quantity}
                      </TableCell>
                      <TableCell className="max-sm:hidden">
                        {result ? (
                          <StatusPill size="sm" status={result.reason ? 'error' : 'normal'}>{result.reason ?? '已拣'}</StatusPill>
                        ) : (
                          active && <StatusPill size="sm" status="warning">正在拣</StatusPill>
                        )}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </Tile>
        </div>
      </div>
    </main>
  )
}
