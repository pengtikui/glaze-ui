import * as React from 'react'
import { ArrowLeftIcon, ArrowRightIcon, ListChecksIcon, PauseIcon, PlayIcon, PlusIcon, XIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldLabel,
} from '@/components/ui/number-field'
import { ProgressRing } from '@/components/ui/progress'
import { Stepper, StepperContent, StepperIndicator, StepperItem, StepperSeparator, StepperTitle } from '@/components/ui/stepper'
import { Tile } from '@/components/ui/tile'
import { SCENES } from '@/lib/scenes'
import type { TileTone } from '@/lib/tokens'

interface Ingredient {
  name: string
  /** Amount for BASE_SERVINGS people */
  amount: number
  unit: string
}

interface Step {
  /** Name in the step list */
  short: string
  text: string
  note?: string
  tone: TileTone
  uses: IngredientId[]
  timer?: { name: string; minutes: number }
}

interface Timer {
  step: number
  /** Full length in seconds, including added minutes */
  total: number
  /** Seconds left while paused */
  left: number
  /** Timestamp the timer runs out at; empty while paused */
  endsAt?: number
}

const BASE_SERVINGS = 2
const MAX_SERVINGS = 6

const INGREDIENTS = {
  beef: { name: '牛腩', amount: 500, unit: '克' },
  noodles: { name: '鲜面条', amount: 300, unit: '克' },
  cucumber: { name: '黄瓜', amount: 2, unit: '根' },
  scallion: { name: '小葱', amount: 4, unit: '根' },
  ginger: { name: '姜', amount: 5, unit: '片' },
  garlic: { name: '蒜', amount: 3, unit: '瓣' },
  anise: { name: '八角', amount: 2, unit: '颗' },
  wine: { name: '料酒', amount: 2, unit: '勺' },
  soy: { name: '生抽', amount: 3, unit: '勺' },
  sugar: { name: '冰糖', amount: 10, unit: '克' },
  vinegar: { name: '香醋', amount: 2, unit: '勺' },
  sesame: { name: '香油', amount: 1, unit: '勺' },
  salt: { name: '盐', amount: 1, unit: '小勺' },
} satisfies Record<string, Ingredient>

type IngredientId = keyof typeof INGREDIENTS

const STEPS: Step[] = [
  { short: '切肉', text: '牛腩切成三厘米见方的块', note: '炖完会缩小，宁可切大一点', tone: 'coral', uses: ['beef'] },
  {
    short: '焯水',
    text: '牛腩冷水下锅，加料酒，煮开后撇掉浮沫',
    tone: 'peach',
    uses: ['wine'],
    timer: { name: '焯水', minutes: 5 },
  },
  {
    short: '炒香',
    text: '小火煎香姜片、葱白和八角，再倒进牛腩翻炒',
    note: '牛腩表面微黄就好，葱绿留着最后用',
    tone: 'lemon',
    uses: ['ginger', 'scallion', 'anise'],
  },
  {
    short: '炖',
    text: '加生抽和冰糖，倒开水没过肉两指，盖上盖子小火炖',
    tone: 'mint',
    uses: ['soy', 'sugar'],
    timer: { name: '炖牛腩', minutes: 90 },
  },
  {
    short: '腌黄瓜',
    text: '黄瓜拍裂切段，撒盐拌匀，放一边出水',
    note: '等牛腩剩二十分钟时再做',
    tone: 'rose',
    uses: ['cucumber', 'salt'],
    timer: { name: '腌黄瓜', minutes: 10 },
  },
  { short: '拌黄瓜', text: '倒掉黄瓜出的水，拌进蒜末、香醋和香油', tone: 'lemon', uses: ['garlic', 'vinegar', 'sesame'] },
  {
    short: '煮面',
    text: '另烧一锅水，水开下面，用筷子搅散',
    note: '牛腩用筷子能戳透了再下面',
    tone: 'peach',
    uses: ['noodles'],
    timer: { name: '煮面', minutes: 3 },
  },
  { short: '装碗', text: '面捞进碗里，浇上热汤，铺牛腩，撒葱花', tone: 'coral', uses: [] },
]

const pad = (value: number) => String(value).padStart(2, '0')

function clock(seconds: number) {
  const hours = Math.floor(seconds / 3600)
  const rest = `${pad(Math.floor((seconds % 3600) / 60))}:${pad(seconds % 60)}`
  return hours > 0 ? `${hours}:${rest}` : rest
}

/** Grams to the nearest five, everything else to the nearest half */
function amountFor(item: Ingredient, servings: number) {
  const exact = (item.amount * servings) / BASE_SERVINGS
  if (item.amount >= 10) return String(Math.round(exact / 5) * 5)
  const halves = Math.max(1, Math.round(exact * 2))
  return `${halves > 1 ? Math.floor(halves / 2) : ''}${halves % 2 ? '½' : ''}`
}

const secondsLeft = (timer: Timer, now: number) =>
  timer.endsAt === undefined ? timer.left : Math.max(0, Math.ceil((timer.endsAt - now) / 1000))

interface TimerTileProps {
  timer: Timer
  now: number
  /** Belongs to the step on screen */
  large?: boolean
  onToggle: () => void
  onAddMinute: () => void
  onRemove: () => void
}

/** One timer. It turns to the accent color when the time is up, until it is put away. */
function TimerTile({ timer, now, large = false, onToggle, onAddMinute, onRemove }: TimerTileProps) {
  const left = secondsLeft(timer, now)
  const done = left === 0
  const running = timer.endsAt !== undefined && !done
  const name = STEPS[timer.step]!.timer!.name
  const icon = large ? 20 : 16
  const actions = (
    <div className={cn('flex gap-2', large ? 'w-full' : 'ms-auto')}>
      <Button
        size={large ? 'lg' : 'icon'}
        onClick={done ? onRemove : onToggle}
        aria-label={done ? `${name}好了，关掉` : `${running ? '暂停' : '继续'}${name}`}
        className={cn(large && 'h-14 flex-1 px-0')}
      >
        {done ? <XIcon size={icon} weight="bold" /> : running ? <PauseIcon size={icon} weight="fill" /> : <PlayIcon size={icon} weight="fill" />}
        {large && (done ? '关掉' : running ? '暂停' : '继续')}
      </Button>
      <Button
        variant="secondary"
        size={large ? 'lg' : 'icon'}
        onClick={onAddMinute}
        aria-label={`${name}加 1 分钟`}
        className={cn(large && 'h-14 flex-1 px-0')}
      >
        <PlusIcon size={icon} weight="bold" />
        {large && '1 分钟'}
      </Button>
    </div>
  )
  const time = done ? '好了' : clock(left)
  return (
    <Tile
      tone={done ? 'accent' : 'white'}
      render={<section aria-label={name} />}
      className={cn('min-h-0', large ? 'items-center gap-6' : 'flex-row items-center justify-start gap-3 p-4')}
    >
      <ProgressRing
        aria-label={name}
        getAriaValueText={() => time}
        value={done ? timer.total : left}
        max={timer.total}
        size={large ? 208 : 48}
        strokeWidth={large ? 14 : 6}
      >
        {large && (
          <span className="flex flex-col items-center">
            <span className="text-base font-medium">{name}</span>
            <span className="font-glaze-display text-4xl font-bold tracking-tight">{time}</span>
          </span>
        )}
      </ProgressRing>
      {!large && (
        <span className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-medium">{name}</span>
          <span className="text-xl font-semibold tracking-tight">{time}</span>
        </span>
      )}
      {actions}
    </Tile>
  )
}

/** Recipe to cook from: the ingredients first, then one large step at a time while the timers keep running. */
export function CookModePage() {
  const reducedMotion = useReducedMotion()
  // -1 is the cover, STEPS.length the end
  const [step, setStep] = React.useState(-1)
  const [servings, setServings] = React.useState(BASE_SERVINGS)
  const [ready, setReady] = React.useState<IngredientId[]>([])
  const [timers, setTimers] = React.useState<Timer[]>([])
  const [now, setNow] = React.useState(() => Date.now())
  const cooking = step >= 0

  const ticking = timers.some((timer) => timer.endsAt !== undefined && timer.endsAt > now)
  React.useEffect(() => {
    if (!ticking) return
    const timer = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(timer)
  }, [ticking])

  // Keeps the screen on while cooking, where the browser allows it
  React.useEffect(() => {
    if (!cooking || !('wakeLock' in navigator)) return
    let lock: WakeLockSentinel | undefined
    let left = false
    navigator.wakeLock.request('screen').then(
      (sentinel) => {
        if (left) void sentinel.release()
        else lock = sentinel
      },
      () => {},
    )
    return () => {
      left = true
      void lock?.release()
    }
  }, [cooking])

  const go = React.useCallback((next: number) => setStep(Math.min(STEPS.length, Math.max(-1, next))), [])

  React.useEffect(() => {
    if (!cooking) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') go(step + 1)
      if (event.key === 'ArrowLeft') go(step - 1)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [cooking, go, step])

  const start = (index: number) => {
    const total = STEPS[index]!.timer!.minutes * 60
    const time = Date.now()
    setNow(time)
    setTimers([...timers, { step: index, total, left: total, endsAt: time + total * 1000 }])
  }

  const change = (index: number, update: (timer: Timer, left: number, time: number) => Partial<Timer>) => {
    const time = Date.now()
    setNow(time)
    setTimers(timers.map((timer) => (timer.step === index ? { ...timer, ...update(timer, secondsLeft(timer, time), time) } : timer)))
  }

  const timerProps = (timer: Timer) => ({
    timer,
    now,
    onToggle: () =>
      change(timer.step, (item, left, time) => (item.endsAt === undefined ? { endsAt: time + left * 1000 } : { endsAt: undefined, left })),
    onAddMinute: () =>
      change(timer.step, (item, left, time) => ({
        total: left === 0 ? 60 : item.total + 60,
        left: left + 60,
        // A finished timer starts again with the added minute
        endsAt: item.endsAt === undefined ? undefined : time + (left + 60) * 1000,
      })),
    onRemove: () => setTimers(timers.filter((item) => item.step !== timer.step)),
  })

  const finished = timers.filter((timer) => secondsLeft(timer, now) === 0)
  const current = STEPS[step]
  const ownTimer = timers.find((timer) => timer.step === step)
  const otherTimers = timers.filter((timer) => timer.step !== step)
  const hasTimers = timers.length > 0 || !!current?.timer
  const ids = Object.keys(INGREDIENTS) as IngredientId[]

  return (
    <main data-slot="cook-mode" className="glaze-accent-coral min-h-dvh bg-glaze-canvas px-5 py-6 text-glaze-n900 sm:px-8 sm:py-8">
      <div className="mx-auto flex max-w-300 flex-col gap-6">
        <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <div className="flex flex-col gap-1">
            <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight">清汤牛腩面</h1>
            <p className="m-0 text-sm text-glaze-n600">配一盘拍黄瓜 · 约 2 小时</p>
          </div>
          {cooking ? (
            <Button variant="secondary" size="lg" onClick={() => go(-1)}>
              <ListChecksIcon size={20} />
              备料
            </Button>
          ) : (
            <Button size="lg" onClick={() => go(0)} className="h-12 px-6 max-sm:w-full">
              开始做
              <ArrowRightIcon size={18} weight="bold" className="rtl:-scale-x-100" />
            </Button>
          )}
        </header>

        <p role="alert" className="sr-only">{finished.map((timer) => `${STEPS[timer.step]!.timer!.name}好了`).join(' ')}</p>

        {!cooking && (
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <Tile className="min-h-72 p-0 lg:col-span-7">
                <img src={SCENES.noodles} alt="一碗铺着牛腩和葱花的汤面" className="absolute inset-0 size-full object-cover" />
              </Tile>

              <Tile render={<section aria-label="备料" />} className="min-h-0 min-w-0 justify-start gap-4 lg:col-span-5">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                  <h2 className="m-0 text-lg font-semibold whitespace-nowrap">
                    备料
                    <span className="ms-2 text-sm font-medium text-glaze-n600">{ready.length} / {ids.length}</span>
                  </h2>
                  <NumberField
                    value={servings}
                    onValueChange={(value) => setServings(value ?? BASE_SERVINGS)}
                    min={1}
                    max={MAX_SERVINGS}
                    className="flex-row items-center gap-3"
                  >
                    <NumberFieldLabel className="font-medium text-glaze-n700">几人份</NumberFieldLabel>
                    <NumberFieldGroup className="w-32">
                      <NumberFieldDecrement aria-label="减少一人" />
                      <NumberFieldInput />
                      <NumberFieldIncrement aria-label="增加一人" />
                    </NumberFieldGroup>
                  </NumberField>
                </div>
                <ul className="m-0 flex list-none flex-col gap-1 p-0">
                  {ids.map((id) => {
                    const item = INGREDIENTS[id]
                    const checked = ready.includes(id)
                    return (
                      <li key={id}>
                        <label className="flex h-11 cursor-pointer items-center gap-3 rounded-control bg-glaze-n25 px-3 text-base transition-colors hover:bg-glaze-n50">
                          <Checkbox
                            checked={checked}
                            onCheckedChange={(next) => setReady(next ? [...ready, id] : ready.filter((value) => value !== id))}
                          />
                          <span className={cn('flex-1', checked && 'text-glaze-n600 line-through')}>{item.name}</span>
                          <span className={cn('font-medium', checked && 'text-glaze-n600')}>{amountFor(item, servings)} {item.unit}</span>
                        </label>
                      </li>
                    )
                  })}
                </ul>
              </Tile>
            </div>

            <ol aria-label="步骤" className="m-0 grid list-none grid-cols-2 gap-4 p-0 lg:grid-cols-4">
              {STEPS.map((item, index) => (
                <li key={item.short} className="flex">
                  <Tile
                    tone={item.tone}
                    interactive
                    render={<button type="button" onClick={() => go(index)} />}
                    className="min-h-36 w-full gap-4 text-start"
                  >
                    <span className="flex w-full items-baseline justify-between gap-2">
                      <span className="text-3xl font-bold tracking-tight">{index + 1}</span>
                      {item.timer && <span className="text-sm">{item.timer.minutes} 分钟</span>}
                    </span>
                    <span className="text-lg font-semibold">{item.short}</span>
                  </Tile>
                </li>
              ))}
            </ol>
          </div>
        )}

        {cooking && (
          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12">
            <Tile render={<nav aria-label="步骤" />} className="min-h-0 p-6 max-lg:order-last lg:col-span-3">
              <Stepper value={step} orientation="vertical">
                {STEPS.map((item, index) => (
                  <StepperItem key={item.short} value={index} className="pb-7">
                    <StepperSeparator />
                    <button
                      type="button"
                      onClick={() => go(index)}
                      className="glaze-focus glaze-hit-area flex w-full cursor-pointer items-center gap-3.5 rounded-control text-start"
                    >
                      <StepperIndicator />
                      <StepperContent className="flex-row items-baseline justify-between gap-2 pt-0">
                        <StepperTitle className="text-base font-medium">{item.short}</StepperTitle>
                        {item.timer && <span className="text-xs text-glaze-n600">{item.timer.minutes} 分钟</span>}
                      </StepperContent>
                    </button>
                  </StepperItem>
                ))}
              </Stepper>
            </Tile>

            <div className={cn('min-w-0 lg:self-stretch', hasTimers ? 'lg:col-span-5 xl:col-span-6' : 'lg:col-span-9')}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={step}
                  aria-live="polite"
                  initial={{ opacity: 0, x: reducedMotion ? 0 : 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: reducedMotion ? 0 : -24 }}
                  transition={{ duration: 0.16 }}
                  className="flex h-full flex-col gap-4"
                >
                  {current ? (
                    <Tile tone={current.tone} render={<section aria-label={current.short} />} className="min-h-120 flex-1 gap-8 lg:min-h-130">
                      <div className="flex flex-col gap-4">
                        <span className="text-base font-medium">第 {step + 1} / {STEPS.length} 步</span>
                        <h2 className="m-0 text-3xl font-semibold tracking-tight text-pretty sm:text-4xl sm:leading-12 xl:text-5xl xl:leading-14">{current.text}</h2>
                        {current.note && <p className="m-0 text-lg sm:text-xl">{current.note}</p>}
                      </div>
                      <div className="flex flex-col gap-6">
                        {current.uses.length > 0 && (
                          <ul aria-label="这一步用到" className="m-0 flex list-none flex-wrap gap-3 p-0">
                            {current.uses.map((id) => (
                              <li key={id} className="glaze-glass-60 flex min-w-32 flex-1 flex-col gap-1 rounded-inner p-4">
                                <span className="text-base">{INGREDIENTS[id].name}</span>
                                <span className="text-3xl font-bold tracking-tight">
                                  {amountFor(INGREDIENTS[id], servings)}
                                  <span className="ms-1.5 text-base font-medium tracking-normal">{INGREDIENTS[id].unit}</span>
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                        <div className="flex gap-3">
                          <Button variant="secondary" size="lg" aria-label="上一步" onClick={() => go(step - 1)} className="size-14 bg-glaze-n0 p-0">
                            <ArrowLeftIcon size={22} weight="bold" className="rtl:-scale-x-100" />
                          </Button>
                          <Button size="lg" onClick={() => go(step + 1)} className="h-14 flex-1 text-lg">
                            {step === STEPS.length - 1 ? '做好了' : '下一步'}
                            <ArrowRightIcon size={20} weight="bold" className="rtl:-scale-x-100" />
                          </Button>
                        </div>
                      </div>
                    </Tile>
                  ) : (
                    <>
                      <Tile className="min-h-80 flex-1 p-0">
                        <img src={SCENES.noodles} alt="" className="absolute inset-0 size-full object-cover" />
                      </Tile>
                      <Tile tone="mint" className="min-h-0 gap-5 sm:flex-row sm:items-center">
                        <div className="flex flex-col gap-1">
                          <h2 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight">开饭</h2>
                          <p className="m-0 text-base">{servings} 碗面，一盘拍黄瓜</p>
                          <p className="m-0 text-sm">剩下的牛腩连汤冷藏，三天内吃完</p>
                        </div>
                        <Button
                          size="lg"
                          onClick={() => {
                            setTimers([])
                            setReady([])
                            go(-1)
                          }}
                        >
                          再做一次
                        </Button>
                      </Tile>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {hasTimers && (
              <section aria-label="计时器" className="flex min-w-0 flex-col gap-4 lg:col-span-4 xl:col-span-3">
                {ownTimer && <TimerTile large {...timerProps(ownTimer)} />}
                {!ownTimer && current?.timer && (
                  <Tile render={<section aria-label={current.timer.name} />} className="min-h-0 items-center gap-6">
                    <ProgressRing aria-label={current.timer.name} value={0} size={208} strokeWidth={14}>
                      <span className="flex flex-col items-center">
                        <span className="text-base font-medium">{current.timer.name}</span>
                        <span className="font-glaze-display text-4xl font-bold tracking-tight">{clock(current.timer.minutes * 60)}</span>
                      </span>
                    </ProgressRing>
                    <Button size="lg" onClick={() => start(step)} className="h-14 w-full text-lg">
                      <PlayIcon size={20} weight="fill" />
                      开始计时
                    </Button>
                  </Tile>
                )}
                {otherTimers.map((timer) => (
                  <TimerTile key={timer.step} {...timerProps(timer)} />
                ))}
              </section>
            )}
          </div>
        )}
      </div>
    </main>
  )
}
