import * as React from 'react'
import { BellRingingIcon, CheckCircleIcon, PackageIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { motion, useReducedMotion } from 'motion/react'
import CpuIcon from 'kubai-icons-react/icons/cpu'
import EyeIcon from 'kubai-icons-react/icons/eye'
import ForkliftIcon from 'kubai-icons-react/icons/forklift'
import PackageFeatureIcon from 'kubai-icons-react/icons/package'
import PrinterIcon from 'kubai-icons-react/icons/printer'
import RobotArmIcon from 'kubai-icons-react/icons/robot-arm'
import ScrewdriverIcon from 'kubai-icons-react/icons/screwdriver'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { RollingNumber } from '@/components/ui/rolling-number'
import { alpha, HUE_PALETTES, type PastelHue } from '@/lib/tokens'

interface Station {
  id: string
  name: string
  worker: string
  /** Seconds per piece */
  cycle: number
  icon: React.ReactNode
}

interface Call {
  station: string
  reason: string
  /** Simulated clock time of the call, in seconds since midnight */
  since: number
}

const STATIONS: Station[] = [
  { id: 'feed', name: '上料', worker: '袁朗', cycle: 24, icon: <ForkliftIcon /> },
  { id: 'smt', name: '贴装', worker: '机器人 A', cycle: 26, icon: <RobotArmIcon /> },
  { id: 'board', name: '装主板', worker: '施雨', cycle: 27, icon: <CpuIcon /> },
  { id: 'screw', name: '锁附', worker: '柏松', cycle: 28, icon: <ScrewdriverIcon /> },
  { id: 'test', name: '检测', worker: '叶之秋', cycle: 31, icon: <EyeIcon /> },
  { id: 'label', name: '贴标', worker: '乔麦', cycle: 22, icon: <PrinterIcon /> },
  { id: 'pack', name: '装箱', worker: '龚年', cycle: 25, icon: <PackageFeatureIcon /> },
]

const REASONS = ['缺料', '设备报警', '质量异常']
/** Seconds one piece may take to reach the target */
const TAKT = 28
const HOURLY_TARGET = 128
const SHIFT = { start: 8, end: 20 }
/** Pieces finished in each full hour since the shift started */
const FINISHED = [118, 131, 127, 134, 86, 122]
const CLOCK_START = 14 * 3600 + 32 * 60

const pad = (value: number) => String(value).padStart(2, '0')
const elapsed = (seconds: number) => `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`

/** A box riding the belt from its own starting point, over and over */
function BeltBox({ start, moving }: { start: number; moving: boolean }) {
  return (
    <motion.span
      aria-hidden
      className="absolute -top-7 text-glaze-peach-300 sm:-top-9"
      initial={{ left: `${start * 100}%` }}
      animate={
        moving
          ? { left: [`${start * 100}%`, '100%', '0%', `${start * 100}%`] }
          : { left: `${start * 100}%` }
      }
      transition={
        moving ? { duration: 32, ease: 'linear', times: [0, 1 - start, 1 - start, 1], repeat: Infinity } : { duration: 0 }
      }
    >
      <PackageIcon weight="fill" className="size-8 sm:size-10" />
    </motion.span>
  )
}

/** Wall display for one assembly line, sized to be read from across the workshop. Touch a station to call for help. */
export function FactoryBoardPage() {
  const reducedMotion = useReducedMotion()
  const [now, setNow] = React.useState(CLOCK_START)
  const [current, setCurrent] = React.useState(64)
  const [calls, setCalls] = React.useState<Call[]>([{ station: 'screw', reason: REASONS[0]!, since: CLOCK_START - 252 }])
  const [callCount, setCallCount] = React.useState(1)
  const stopped = calls.length > 0

  React.useEffect(() => {
    const timer = window.setInterval(() => setNow((value) => (value + 1) % 86400), 1000)
    return () => window.clearInterval(timer)
  }, [])

  // The line only finishes pieces while no station is waiting for help
  React.useEffect(() => {
    if (stopped) return
    const timer = window.setInterval(() => setCurrent((value) => value + 1), 4000)
    return () => window.clearInterval(timer)
  }, [stopped])

  const done = FINISHED.reduce((sum, value) => sum + value, current)
  const hoursPassed = now / 3600 - SHIFT.start
  const expected = Math.round(hoursPassed * HOURLY_TARGET)
  const gap = done - expected
  const remaining = Math.max(0, SHIFT.end * 3600 - now)
  const hours = Array.from({ length: SHIFT.end - SHIFT.start }, (_, index) => ({
    hour: SHIFT.start + index,
    value: index < FINISHED.length ? FINISHED[index] : index === FINISHED.length ? current : undefined,
    running: index === FINISHED.length,
  }))
  const scaleMax = Math.max(150, current)

  const toggleCall = (id: string) => {
    if (calls.some((call) => call.station === id)) {
      setCalls(calls.filter((call) => call.station !== id))
      return
    }
    setCalls([...calls, { station: id, reason: REASONS[callCount % REASONS.length]!, since: now }])
    setCallCount(callCount + 1)
  }

  const stationHue = (station: Station): PastelHue =>
    calls.some((call) => call.station === station.id) ? 'coral' : station.cycle > TAKT ? 'peach' : 'aqua'

  return (
    <main className="glaze-accent-sky glaze-on-dark flex min-h-screen flex-col bg-glaze-sky-dark text-glaze-n0">
      <header className="flex flex-wrap items-start justify-between gap-x-12 gap-y-6 px-5 pt-6 sm:px-10 sm:pt-8">
        <div className="flex flex-col">
          <h1 className="m-0 text-2xl font-semibold text-glaze-sky-300 sm:text-3xl">总装二线 · 早班</h1>
          <div className="flex flex-wrap items-end gap-x-6">
            <RollingNumber value={done} className="font-glaze-display text-8xl font-bold tracking-tight sm:text-9xl" />
            <span className="flex flex-col pb-3 sm:pb-5">
              <span className="text-xl text-glaze-sky-300 sm:text-2xl">应完成 {expected}</span>
              <span className={cn('text-4xl font-bold tracking-tight sm:text-5xl', gap < 0 ? 'text-glaze-coral-300' : 'text-glaze-mint-300')}>
                <bdi dir="ltr">{gap > 0 ? '+' : ''}{gap}</bdi>
              </span>
            </span>
          </div>
        </div>

        <dl className="m-0 flex flex-wrap gap-x-10 gap-y-4 pt-1">
          {[
            { label: '良率', value: '98.6', unit: '%' },
            { label: '节拍', value: String(TAKT), unit: '秒' },
            { label: '安全生产', value: '412', unit: '天' },
          ].map((item) => (
            <div key={item.label} className="flex flex-col-reverse justify-end">
              <dd className="m-0 text-5xl font-bold tracking-tight sm:text-6xl">
                {item.value}
                <span className="ms-1 text-2xl font-semibold tracking-normal text-glaze-sky-300">{item.unit}</span>
              </dd>
              <dt className="text-xl text-glaze-sky-300 sm:text-2xl">{item.label}</dt>
            </div>
          ))}
        </dl>

        <div className="flex flex-col sm:items-end">
          <span className="text-xl text-glaze-sky-300 sm:text-2xl">
            离交班 {Math.floor(remaining / 3600)}:{pad(Math.floor((remaining % 3600) / 60))}
          </span>
          <time className="font-glaze-display text-7xl font-bold tracking-tight sm:text-8xl">
            {pad(Math.floor(now / 3600))}:{pad(Math.floor((now % 3600) / 60))}
          </time>
        </div>
      </header>

      <section
        aria-label="产线"
        className="mt-8 flex flex-1 flex-col justify-end"
        style={{ backgroundColor: alpha('var(--glaze-n0)', 6) }}
      >
        <div role="alert" className="sr-only">
          {calls.map((call) => (
            <span key={call.station}>{STATIONS.find((station) => station.id === call.station)?.name} {call.reason} </span>
          ))}
        </div>
        <div className="flex flex-col">
          {calls.map((call) => {
            const index = STATIONS.findIndex((station) => station.id === call.station)
            return (
              <div key={call.station} className="flex flex-wrap items-center gap-x-5 gap-y-2 bg-glaze-coral-700 px-5 py-3 sm:px-10">
                <BellRingingIcon weight="fill" className="size-10 shrink-0 animate-pulse motion-reduce:animate-none" aria-hidden />
                <span className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  {index + 1} 号 {STATIONS[index]!.name} {call.reason}
                </span>
                <span role="timer" className="text-3xl font-bold tracking-tight sm:text-4xl">{elapsed(now - call.since)}</span>
                <button
                  type="button"
                  onClick={() => toggleCall(call.station)}
                  className="ms-auto h-14 cursor-pointer rounded-full bg-glaze-n0 px-8 text-xl font-semibold text-glaze-coral-900 outline-none focus-visible:ring-4 focus-visible:ring-glaze-accent-300"
                >
                  已恢复
                </button>
              </div>
            )
          })}
          {!stopped && (
            <div className="flex items-center gap-5 bg-glaze-mint-700 px-5 py-4 text-3xl font-semibold tracking-tight sm:px-10 sm:text-4xl">
              <CheckCircleIcon weight="fill" className="size-10 shrink-0" aria-hidden />
              正常生产
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-6xl pt-10 pb-8">
            <div className="grid grid-cols-7 px-6">
              {STATIONS.map((station, index) => {
                const hue = stationHue(station)
                const down = hue === 'coral'
                return (
                  <button
                    key={station.id}
                    type="button"
                    aria-pressed={down}
                    aria-label={`${index + 1} ${station.name}，${down ? '已呼叫，点击恢复' : '点击呼叫'}`}
                    onClick={() => toggleCall(station.id)}
                    className="group flex cursor-pointer flex-col items-center rounded-tile outline-none focus-visible:ring-4 focus-visible:ring-glaze-accent-300"
                  >
                    <span
                      className="relative flex size-32 items-center justify-center rounded-full"
                      style={{ backgroundColor: HUE_PALETTES[hue][300] }}
                    >
                      {down && (
                        <span
                          aria-hidden
                          className="absolute -inset-3 animate-pulse rounded-full border-4 border-glaze-coral-500 motion-reduce:animate-none"
                        />
                      )}
                      <FeatureIcon hue={hue} surface="none" onTone={hue} className="size-20">
                        {station.icon}
                      </FeatureIcon>
                      <span className="absolute -top-1 -left-1 flex size-11 items-center justify-center rounded-full bg-glaze-n0 text-xl font-semibold text-glaze-n900">
                        {index + 1}
                      </span>
                    </span>
                    {/* Leg that stands the station on the belt */}
                    <span aria-hidden className="h-16 w-3" style={{ backgroundColor: HUE_PALETTES[hue][300] }} />
                  </button>
                )
              })}
            </div>

            <div className="relative h-8 bg-glaze-ink rtl:-scale-x-100">
              <svg aria-hidden className="absolute inset-0 size-full">
                <line
                  x1="100%"
                  y1="50%"
                  x2="0"
                  y2="50%"
                  stroke="var(--glaze-n600)"
                  strokeWidth="8"
                  strokeDasharray="16 8"
                  className={!stopped && !reducedMotion ? 'animate-glaze-flow-slow [animation-direction:reverse]' : undefined}
                />
              </svg>
              {[0.06, 0.21, 0.35, 0.5, 0.64, 0.78, 0.92].map((start) => (
                <BeltBox key={start} start={start} moving={!stopped && !reducedMotion} />
              ))}
            </div>

            <div className="grid grid-cols-7 px-6 pt-4">
              {STATIONS.map((station) => (
                <span key={station.id} className="flex flex-col items-center text-center">
                  <span className="text-2xl font-semibold">{station.name}</span>
                  <span
                    className={cn('text-4xl font-bold tracking-tight', station.cycle > TAKT ? 'text-glaze-peach-300' : 'text-glaze-n0')}
                  >
                    {station.cycle}
                    <span className="ms-1 text-xl font-semibold tracking-normal">秒</span>
                  </span>
                  <span className="text-lg text-glaze-sky-300">{station.worker}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-label="每小时产量" className="bg-glaze-ink px-5 pt-6 pb-5 sm:px-10">
        <div className="mb-3 flex items-baseline justify-between gap-4 text-xl sm:text-2xl">
          <h2 className="m-0 text-xl font-semibold sm:text-2xl">每小时产量</h2>
          <span className="text-glaze-sky-300">目标 {HOURLY_TARGET}</span>
        </div>
        <div className="relative flex h-44 items-end gap-1 sm:gap-3">
          <span
            aria-hidden
            className="absolute inset-x-0 z-10 border-t-4 border-dashed border-glaze-n0/60"
            style={{ bottom: `${(HOURLY_TARGET / scaleMax) * 100}%` }}
          />
          {hours.map((item) => (
            <div key={item.hour} className="relative flex h-full flex-1 items-end">
              <div
                className="flex w-full items-end justify-center overflow-hidden rounded-t-thumb pb-1 transition-[height] duration-500 motion-reduce:transition-none"
                style={{
                  height: item.value === undefined ? 6 : `${(item.value / scaleMax) * 100}%`,
                  backgroundColor:
                    item.value === undefined
                      ? alpha('var(--glaze-n0)', 16)
                      : item.running
                        ? 'var(--glaze-n0)'
                        : item.value >= HOURLY_TARGET
                          ? 'var(--glaze-accent-300)'
                          : 'var(--glaze-peach-300)',
                }}
              >
                {item.value !== undefined && (
                  <span className="text-xs font-medium text-glaze-n900 sm:text-3xl sm:font-bold sm:tracking-tight">{item.value}</span>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="flex gap-1 pt-2 sm:gap-3">
          {hours.map((item) => (
            <span key={item.hour} className={cn('flex-1 text-center text-sm sm:text-xl', item.running ? 'font-semibold' : 'text-glaze-n400')}>
              {item.hour}
            </span>
          ))}
        </div>
      </section>
    </main>
  )
}
