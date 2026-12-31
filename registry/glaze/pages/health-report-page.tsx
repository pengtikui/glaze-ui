import * as React from 'react'
import { ArrowDownRightIcon, ArrowUpRightIcon, CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react'
import { BloodPressureCard } from '@/components/cards/blood-pressure-card'
import { HabitTrackerCard } from '@/components/cards/habit-tracker-card'
import { NutritionCard } from '@/components/cards/nutrition-card'
import { RunSplitsCard } from '@/components/cards/run-splits-card'
import { BarChart } from '@/components/ui/bar-chart'
import { Button } from '@/components/ui/button'
import { Grid } from '@/components/ui/grid'
import { LineChart } from '@/components/ui/line-chart'
import { ProgressRing } from '@/components/ui/progress'
import { Tile } from '@/components/ui/tile'
import { cn } from 'cn'

const DAYS = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
const SLEEP_GOAL = 8
const STEP_GOAL = 8000

interface Week {
  label: string
  score: number
  parts: { label: string; value: number }[]
  steps: number[]
  /** Hours of deep, REM and light sleep per night */
  sleep: [number, number, number][]
  restingHeart: number[]
  /** Minutes of exercise per day */
  exercise: number[]
  pressure: { systolic: number; diastolic: number; pulse: number; measuredAt: string }
  run: { title: string; subtitle: string; distance: number; time: string; pace: string; splits: { pace: number; heartRate: number }[] }
  calories: number
  habits: { water: boolean[]; early: boolean[]; stretch: boolean[] }
}

const WEEKS: Week[] = [
  {
    label: '11 月 16 日 – 22 日',
    score: 74,
    parts: [
      { label: '睡眠', value: 68 },
      { label: '活动', value: 79 },
      { label: '恢复', value: 75 },
    ],
    steps: [6120, 8240, 5380, 9010, 7460, 11280, 4920],
    sleep: [[1.1, 1.4, 4.1], [1.3, 1.5, 4.0], [0.9, 1.2, 3.8], [1.4, 1.6, 4.2], [1.0, 1.3, 3.6], [1.6, 1.9, 4.6], [1.5, 1.7, 4.5]],
    restingHeart: [63, 62, 64, 62, 63, 61, 62],
    exercise: [0, 32, 0, 45, 0, 58, 20],
    pressure: { systolic: 124, diastolic: 82, pulse: 66, measuredAt: '11 月 22 日 07:40' },
    run: {
      title: '滨江夜跑',
      subtitle: '11 月 21 日 19:10',
      distance: 5.2,
      time: '30:42',
      pace: `5'54"`,
      splits: [{ pace: 368, heartRate: 142 }, { pace: 356, heartRate: 151 }, { pace: 349, heartRate: 156 }, { pace: 352, heartRate: 159 }, { pace: 345, heartRate: 163 }],
    },
    calories: 2140,
    habits: {
      water: [true, false, true, true, false, true, false],
      early: [false, true, false, true, false, false, true],
      stretch: [true, true, false, false, true, false, false],
    },
  },
  {
    label: '11 月 23 日 – 29 日',
    score: 82,
    parts: [
      { label: '睡眠', value: 80 },
      { label: '活动', value: 86 },
      { label: '恢复', value: 79 },
    ],
    steps: [8420, 9160, 7340, 10280, 8010, 12640, 6890],
    sleep: [[1.5, 1.7, 4.3], [1.4, 1.6, 4.4], [1.2, 1.4, 4.0], [1.6, 1.8, 4.5], [1.3, 1.5, 4.1], [1.8, 2.0, 4.9], [1.7, 1.9, 4.6]],
    restingHeart: [62, 61, 61, 60, 60, 59, 59],
    exercise: [28, 40, 0, 52, 24, 66, 30],
    pressure: { systolic: 118, diastolic: 76, pulse: 61, measuredAt: '11 月 29 日 07:35' },
    run: {
      title: '西溪湿地晨跑',
      subtitle: '11 月 28 日 06:50',
      distance: 6.0,
      time: '34:06',
      pace: `5'41"`,
      splits: [{ pace: 356, heartRate: 138 }, { pace: 344, heartRate: 147 }, { pace: 339, heartRate: 152 }, { pace: 341, heartRate: 155 }, { pace: 336, heartRate: 158 }, { pace: 330, heartRate: 164 }],
    },
    calories: 1980,
    habits: {
      water: [true, true, true, false, true, true, true],
      early: [true, true, false, true, true, false, true],
      stretch: [true, false, true, true, false, true, true],
    },
  },
]

const average = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length
const sum = (values: number[]) => values.reduce((total, value) => total + value, 0)
const sleepHours = (week: Week) => average(week.sleep.map((night) => sum(night)))
const formatHours = (hours: number) => {
  const minutes = Math.round(hours * 60)
  return `${Math.floor(minutes / 60)} 小时 ${minutes % 60} 分`
}

/** Change from last week, empty without one; `better` tells which direction is an improvement. */
function Change({ value, better = 'up', children }: { value: number | undefined; better?: 'up' | 'down'; children: React.ReactNode }) {
  if (value === undefined) return null
  if (value === 0) return <span className="text-sm text-glaze-n600">与上周持平</span>
  const good = value > 0 === (better === 'up')
  const Icon = value > 0 ? ArrowUpRightIcon : ArrowDownRightIcon
  return (
    <span className={cn('flex items-center gap-1 text-sm', good ? 'text-glaze-mint-700' : 'text-glaze-peach-700')}>
      <Icon size={14} weight="bold" aria-hidden />
      {children}
    </span>
  )
}

export function HealthReportPage() {
  const [index, setIndex] = React.useState(WEEKS.length - 1)
  const week = WEEKS[index]!
  const previous = WEEKS[index - 1]
  const steps = Math.round(average(week.steps))
  const heart = Math.round(average(week.restingHeart))
  const exercise = sum(week.exercise)
  const stepsChange = previous ? steps - Math.round(average(previous.steps)) : undefined
  const heartChange = previous ? heart - Math.round(average(previous.restingHeart)) : undefined
  const exerciseChange = previous ? exercise - sum(previous.exercise) : undefined
  const sleepChange = previous ? Math.round((sleepHours(week) - sleepHours(previous)) * 60) : undefined

  return (
    <div className="glaze-accent-rose flex flex-col gap-6 text-glaze-n900">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight">健康周报</h1>
        <div className="flex items-center gap-1 rounded-full bg-glaze-n0 p-1">
          <Button size="icon" variant="ghost" className="size-9" aria-label="上一周" disabled={index === 0} onClick={() => setIndex(index - 1)}>
            <CaretLeftIcon className="rtl:-scale-x-100" size={16} weight="bold" />
          </Button>
          <span className="min-w-40 text-center text-sm font-medium tabular-nums">{week.label}</span>
          <Button
            size="icon"
            variant="ghost"
            className="size-9"
            aria-label="下一周"
            disabled={index === WEEKS.length - 1}
            onClick={() => setIndex(index + 1)}
          >
            <CaretRightIcon className="rtl:-scale-x-100" size={16} weight="bold" />
          </Button>
        </div>
      </header>

      <Grid>
        <Tile tone="accent" size="t" className="items-center gap-6">
          <span className="self-start text-base font-semibold">综合得分</span>
          <ProgressRing value={week.score} size={168} strokeWidth={14} aria-label="综合得分">
            <span className="font-glaze-display text-5xl font-semibold tracking-tight tabular-nums">{week.score}</span>
          </ProgressRing>
          <dl className="m-0 grid w-full grid-cols-3 gap-2 text-center">
            {week.parts.map((part) => (
              <div key={part.label} className="flex flex-col">
                <dt className="text-sm text-(--tile-soft)">{part.label}</dt>
                <dd className="m-0 text-xl font-semibold tabular-nums">{part.value}</dd>
              </div>
            ))}
          </dl>
        </Tile>

        <Tile size="w" className="gap-5">
          <div className="flex items-start justify-between gap-4">
            <span className="flex flex-col gap-1">
              <span className="text-base font-semibold">步数</span>
              <span className="flex flex-wrap items-center gap-x-3">
                <Change value={stepsChange}>{Math.abs(stepsChange ?? 0).toLocaleString('en-US')} 步</Change>
                <span className="text-sm text-glaze-n600">目标 {STEP_GOAL.toLocaleString('en-US')}</span>
              </span>
            </span>
            <span className="font-glaze-display text-3xl font-semibold tracking-tight tabular-nums">
              {steps.toLocaleString('en-US')}
            </span>
          </div>
          <BarChart
            className="h-32"
            data={week.steps.map((value, i) => ({ day: DAYS[i], value, reached: value >= STEP_GOAL }))}
            xKey="day"
            series={[{ dataKey: 'value', label: '步数', hue: 'accent' }]}
            highlightKey="reached"
            showYAxis={false}
            referenceLine={{ value: STEP_GOAL }}
          />
        </Tile>

        <Tile className="gap-3">
          <span className="text-base font-semibold">静息心率</span>
          <LineChart
            className="h-16"
            data={week.restingHeart.map((value, i) => ({ day: DAYS[i], value }))}
            xKey="day"
            series={[{ dataKey: 'value', label: '心率', hue: 'accent' }]}
            showXAxis={false}
            showYAxis={false}
            showGrid={false}
            yDomain={['dataMin', 'dataMax']}
          />
          <span className="flex items-end justify-between gap-2">
            <span className="font-glaze-display text-3xl font-semibold tracking-tight tabular-nums">
              {heart}
              <span className="ms-1 font-sans text-sm font-normal text-glaze-n600">次/分</span>
            </span>
            <Change value={heartChange} better="down">
              {Math.abs(heartChange ?? 0)}
            </Change>
          </span>
        </Tile>

        <Tile size="w" className="gap-5">
          <div className="flex items-start justify-between gap-4">
            <span className="flex flex-col gap-1">
              <span className="text-base font-semibold">睡眠</span>
              <span className="flex flex-wrap items-center gap-x-3">
                <Change value={sleepChange}>{Math.abs(sleepChange ?? 0)} 分钟</Change>
                <span className="text-sm text-glaze-n600">目标 {SLEEP_GOAL} 小时</span>
              </span>
            </span>
            <span className="font-glaze-display text-2xl font-semibold tracking-tight tabular-nums">
              {formatHours(sleepHours(week))}
            </span>
          </div>
          <BarChart
            className="h-44"
            data={week.sleep.map(([deep, rem, light], i) => ({ day: DAYS[i], deep, rem, light }))}
            xKey="day"
            stacked
            series={[
              { dataKey: 'deep', label: '深睡', color: 'var(--glaze-accent-700)' },
              { dataKey: 'rem', label: '快速眼动', color: 'var(--glaze-accent-500)' },
              { dataKey: 'light', label: '浅睡', color: 'var(--glaze-accent-300)' },
            ]}
            showYAxis={false}
            showLegend
            referenceLine={{ value: SLEEP_GOAL }}
            valueFormatter={(value) => `${value} 小时`}
          />
        </Tile>

        <Tile className="gap-3">
          <span className="text-base font-semibold">运动</span>
          <BarChart
            className="min-h-24 flex-1"
            data={week.exercise.map((value, i) => ({ day: DAYS[i]!.slice(1), value }))}
            xKey="day"
            series={[{ dataKey: 'value', label: '运动', hue: 'accent' }]}
            showYAxis={false}
            showGrid={false}
            valueFormatter={(value) => `${value} 分钟`}
          />
          <span className="flex items-end justify-between gap-2">
            <span className="font-glaze-display text-3xl font-semibold tracking-tight tabular-nums">
              {exercise}
              <span className="ms-1 font-sans text-sm font-normal text-glaze-n600">分钟</span>
            </span>
            <Change value={exerciseChange}>{Math.abs(exerciseChange ?? 0)}</Change>
          </span>
        </Tile>

        <RunSplitsCard
          key={`run-${index}`}
          size="l"
          title={week.run.title}
          subtitle={week.run.subtitle}
          distance={week.run.distance}
          stats={[
            { label: '用时', value: week.run.time },
            { label: '配速', value: week.run.pace },
            { label: '平均心率', value: String(Math.round(average(week.run.splits.map((split) => split.heartRate)))) },
          ]}
          splits={week.run.splits}
        />
        <NutritionCard
          title="日均热量"
          calories={week.calories}
          goal={2100}
          nutrients={[
            { label: '蛋白质', value: 92, goal: 110, hue: 'rose' },
            { label: '碳水', value: 226, goal: 250, hue: 'lemon' },
            { label: '脂肪', value: 61, goal: 70, hue: 'sky' },
          ]}
          meals={[
            { name: '早餐', items: '燕麦、鸡蛋、黑咖啡', calories: 420 },
            { name: '午餐', items: '牛肉饭、西兰花', calories: 780 },
            { name: '晚餐', items: '三文鱼、藜麦沙拉', calories: 640 },
          ]}
        />
        <BloodPressureCard {...week.pressure} />
        <HabitTrackerCard
          key={`habits-${index}`}
          tone="white"
          className="row-auto min-h-50"
          title="习惯"
          habits={[
            { name: '喝水 2L', hue: 'accent', days: week.habits.water },
            { name: '23 点前睡', hue: 'accent', days: week.habits.early },
            { name: '拉伸', hue: 'accent', days: week.habits.stretch },
          ]}
        />
      </Grid>
    </div>
  )
}
