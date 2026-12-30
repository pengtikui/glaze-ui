import * as React from 'react'
import CloudIcon from 'kubai-icons-react/icons/cloud'
import CloudRainIcon from 'kubai-icons-react/icons/cloud-rain'
import CloudsIcon from 'kubai-icons-react/icons/clouds'
import SunIcon from 'kubai-icons-react/icons/sun'
import { BarChart } from '@/components/ui/bar-chart'
import { Button } from '@/components/ui/button'
import { CopyButton } from '@/components/ui/copy-button'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { KeyValueItem, KeyValueLabel, KeyValueList, KeyValueValue } from '@/components/ui/key-value-list'
import { Meter } from '@/components/ui/meter'
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@/components/ui/popover'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Tile } from '@/components/ui/tile'
import { TREND_HUES } from '@/lib/tokens'

interface Day {
  /** Highest temperature */
  high: number
  sky: string
  /** Sales of each shop, in the order of SHOPS */
  shops: [number, number, number, number]
  /** Pieces sold, in the order of BREADS */
  sold: [number, number, number, number, number]
  /** Pieces baked; only the days with a brief need it */
  baked?: [number, number, number, number, number]
}

interface Brief {
  /** Sentences; `[[total]]` stands for a figure that opens its chart */
  headline: string
  shops: string
  breads: string
  weather: string
  next: string
  /** What was decided that day; the latest day has open questions instead */
  decided: string[]
}

interface Question {
  id: string
  text: string
  options: { label: string; outcome: string; /** Change in the sales expected today */ effect: number }[]
}

interface Figure {
  text: string
  title: string
  rows: { name: string; value: number; before?: number; current?: boolean }[]
  money: boolean
  facts: [label: string, value: string][]
}

const SHOPS = ['湖滨店', '文三店', '城西店', '滨江店']
const BREADS = [
  { name: '可颂', price: 16 },
  { name: '吐司', price: 28 },
  { name: '贝果', price: 14 },
  { name: '蛋挞', price: 8 },
  { name: '史多伦', price: 98 },
]

/** Two weeks, December 4 to 17. The second week has briefs, the first is there to compare. */
const DAYS: Day[] = [
  { sky: '晴', high: 11, shops: [9820, 7640, 6210, 8350], sold: [412, 186, 148, 264, 0] },
  { sky: '晴', high: 13, shops: [13480, 8120, 9760, 7020], sold: [520, 228, 132, 356, 0] },
  { sky: '晴', high: 14, shops: [14210, 7890, 10340, 6680], sold: [538, 240, 126, 372, 0] },
  { sky: '阴', high: 9, shops: [8140, 7210, 5480, 8020], sold: [386, 172, 156, 238, 0] },
  { sky: '多云', high: 8, shops: [8060, 7380, 5390, 8240], sold: [392, 176, 160, 232, 0] },
  { sky: '多云', high: 9, shops: [8420, 7460, 5620, 8410], sold: [398, 180, 162, 240, 0] },
  { sky: '晴', high: 10, shops: [8610, 7520, 5710, 8560], sold: [404, 182, 164, 246, 0] },
  { sky: '晴', high: 12, shops: [10240, 7810, 6480, 8890], sold: [436, 190, 166, 258, 62], baked: [440, 200, 180, 270, 80] },
  { sky: '晴', high: 14, shops: [14620, 8260, 10480, 7180], sold: [560, 236, 140, 380, 118], baked: [560, 250, 160, 380, 120] },
  { sky: '雨', high: 7, shops: [10860, 6740, 8120, 5430], sold: [438, 206, 108, 290, 84], baked: [540, 240, 140, 370, 130] },
  { sky: '雨', high: 4, shops: [7020, 6480, 4760, 7690], sold: [342, 160, 150, 196, 58], baked: [400, 180, 170, 240, 90] },
  { sky: '多云', high: 5, shops: [7680, 3120, 5310, 8480], sold: [318, 142, 134, 182, 66], baked: [400, 180, 170, 240, 80] },
  { sky: '阴', high: 6, shops: [8540, 7390, 5740, 8930], sold: [408, 178, 164, 236, 82], baked: [420, 190, 170, 250, 90] },
  { sky: '晴', high: 9, shops: [9760, 7680, 5590, 9620], sold: [452, 188, 170, 262, 104], baked: [452, 200, 180, 280, 110] },
]
const FIRST_BRIEF = 7
const LATEST = DAYS.length - 1

const BRIEFS: Brief[] = [
  {
    headline: '周五卖了 [[total]]，比上周五多 [[diff]]。史多伦第一天上架，就卖了 [[bread4]]。',
    shops: '湖滨店最多，[[shop0]]。滨江店 [[shop3]]，下班那两个小时卖得最快。',
    breads: '可颂卖了 [[bread0]]，只剩 4 个。收摊时剩下的面包值 [[left]]。',
    weather: '晴，最高 12 度。周末还会更暖和。',
    next: '周六人多，湖滨店早上六点开炉。',
    decided: ['史多伦周六多烤 40 个。'],
  },
  {
    headline: '周六卖了 [[total]]，比上周六多 [[diff]]，是这一周最好的一天。',
    shops: '湖滨店一家就卖了 [[shop0]]，晒太阳的人从早上排到下午。城西店也不错，[[shop2]]。滨江店周末没人上班，只有 [[shop3]]。',
    breads: '可颂 [[bread0]]，蛋挞 [[bread3]]，都卖完了。史多伦上架第二天，卖了 [[bread4]]。剩下的面包只值 [[left]]。',
    weather: '晴，最高 14 度，湖滨店的外摆坐满了。',
    next: '周日中午可能下雨，外摆先别摆满。',
    decided: ['湖滨店周末的外摆加四张桌子。'],
  },
  {
    headline: '周日卖了 [[total]]，比上周日少 [[diff]]。中午开始下雨，湖边没什么人。',
    shops: '湖滨店少得最多，只有 [[shop0]]。城西店 [[shop2]]，带孩子的客人没来。',
    breads: '剩下的面包值 [[left]]，是这一周最多的，光史多伦就剩了 46 个。可颂卖了 [[bread0]]，也剩了一百多个。',
    weather: '周六还有 14 度，周日只有 7 度。预报说雨要下到周一晚上。',
    next: '周一继续下雨，城西店只排两个人。',
    decided: ['周一的面包少烤两成。'],
  },
  {
    headline: '周一卖了 [[total]]，比上周一少 [[diff]]。雨下了一整天。',
    shops: '四家店都比上周一少。城西店最冷清，[[shop2]]。滨江店靠写字楼撑着，还有 [[shop3]]。',
    breads: '蛋挞只卖了 [[bread3]]，比上周一少 42 个。贝果几乎没受影响，[[bread2]]。剩下的面包值 [[left]]。',
    weather: '最高只有 4 度。加上周日，两个雨天一共少卖了 [[rain]]。',
    next: '周二转多云，按平时的量烤。',
    decided: ['雨天外卖满 ¥40 免配送，先试到周三。'],
  },
  {
    headline: '周二只卖了 [[total]]，比上周二少 [[diff]]。文三店的烤箱上午十一点坏了。',
    shops: '文三店停烤以后只卖了 [[shop1]]，少掉的几乎都在这里。另外三家和上周二差不多，滨江店 [[shop3]]，还多了一点。',
    breads: '可颂卖了 [[bread0]]，剩下 82 个，大半是早上送去文三店的。剩下的面包值 [[left]]。',
    weather: '多云，最高 5 度。天冷，蛋挞也卖得慢，[[bread3]]。',
    next: '修好之前，湖滨店每天多烤 60 个可颂送过去。',
    decided: ['请了师傅周三一早来修，费用 ¥860。', '没卖完的可颂送去了社区食堂。'],
  },
  {
    headline: '周三卖了 [[total]]，比上周三多 [[diff]]。文三店的烤箱修好了。',
    shops: '文三店回到 [[shop1]]，前一天只有 [[before1]]。滨江店最好，[[shop3]]。湖滨店 [[shop0]]。',
    breads: '贝果卖了 [[bread2]]，写字楼的早餐单多了。史多伦 [[bread4]]，比前一天多 16 个。剩下的面包值 [[left]]。',
    weather: '阴，最高 6 度。连着四天没出太阳，热饮比上周多卖三成。',
    next: '周四放晴，湖滨店下午加一个人。',
    decided: ['文三店的烤箱续了一年保修。'],
  },
  {
    headline: '周四卖了 [[total]]，比上周四多 [[diff]]。天一放晴，下午的客人就回来了。',
    shops: '湖滨店卖得最多，[[shop0]]。滨江店紧跟着，[[shop3]]。只有城西店比上周四少，[[shop2]]。',
    breads: '可颂卖了 [[bread0]]，一个没剩，下午两点四十就空了。史多伦卖了 [[bread4]]，离圣诞越近走得越快。剩下的面包值 [[left]]。',
    weather: '晴，最高 9 度。周日和周一那两个雨天一共少卖了 [[rain]]，周四补回来一些。',
    next: '今天大约能卖 [[forecast]]。湖滨店有 60 份茶歇，十点前送到。下周二是冬至，去年那天下午三点以后就没什么客人了。',
    decided: [],
  },
]

const QUESTIONS: Question[] = [
  {
    id: 'croissant',
    text: '滨江店的可颂连着三天下午三点前卖完。今天多烤吗？',
    options: [
      { label: '多烤 40 个', outcome: '滨江店今天多烤 40 个可颂，卖完能多收 ¥640。', effect: 640 },
      { label: '照旧', outcome: '滨江店的可颂今天照旧，卖完为止。', effect: 0 },
    ],
  },
  {
    id: 'close',
    text: '城西店工作日晚上七点以后几乎没人。今天早点关门吗？',
    options: [
      { label: '七点关门', outcome: '城西店今天七点关门，少卖 ¥180 左右，省一个晚班。', effect: -180 },
      { label: '开到九点', outcome: '城西店今天照常开到九点。', effect: 0 },
    ],
  },
  {
    id: 'butter',
    text: '做史多伦的黄油只够用到周日。现在订吗？',
    options: [
      { label: '订 30 公斤', outcome: '订 30 公斤黄油，周六到货，史多伦能卖到平安夜。', effect: 0 },
      { label: '先不订', outcome: '黄油先不订，史多伦卖到周日为止。', effect: 0 },
    ],
  },
]
/** Expected sales before any decision: last Friday plus this week's growth */
const FORECAST = 34_200

const LOCALE = 'zh-CN'
const dateOf = (index: number) => new Date(2026, 11, 4 + index)
const dateLabel = (index: number) => dateOf(index).toLocaleDateString(LOCALE, { month: 'long', day: 'numeric' })
const weekday = (index: number) => dateOf(index).toLocaleDateString(LOCALE, { weekday: 'short' })
const shortDate = (index: number) => dateOf(index).toLocaleDateString(LOCALE, { month: 'numeric', day: 'numeric' })
const money = (value: number) => `¥${Math.round(value).toLocaleString('en-US')}`
const pieces = (value: number) => `${value} 个`
const signed = (value: number) => `${value < 0 ? '−' : '+'}${money(Math.abs(value))}`
const sum = (values: readonly number[]) => values.reduce((total, value) => total + value, 0)
const TOTALS = DAYS.map((day) => sum(day.shops))
const LEFTOVERS = DAYS.map((day) => day.baked && day.baked.map((baked, index) => (baked - day.sold[index]!) * BREADS[index]!.price))

/** Every number in the text, with the chart behind it. */
function getFigure(id: string, day: number, forecast: number): Figure {
  const daily = (values: number[], current: (index: number) => boolean = (index) => index === day) =>
    values.map((value, index) => ({ name: shortDate(index), value, current: current(index) }))
  const index = Number(id.at(-1))

  if (id.startsWith('shop') || id.startsWith('before')) {
    const at = id.startsWith('before') ? day - 1 : day
    const values = DAYS.map((item) => item.shops[index]!)
    return {
      text: money(values[at]!),
      title: `${SHOPS[index]}每天的销售额`,
      rows: daily(values, (item) => item === at),
      money: true,
      facts: [['比上周同一天', signed(values[at]! - values[at - 7]!)], ['占四家店', `${Math.round((values[at]! / TOTALS[at]!) * 100)}%`]],
    }
  }
  if (id.startsWith('bread')) {
    const values = DAYS.map((item) => item.sold[index]!)
    const baked = DAYS[day]!.baked![index]!
    return {
      text: pieces(values[day]!),
      title: `${BREADS[index]!.name}每天卖出`,
      rows: daily(values),
      money: false,
      facts: [['烤了', pieces(baked)], ['剩下', pieces(baked - values[day]!)], ['单价', money(BREADS[index]!.price)]],
    }
  }
  switch (id) {
    case 'left':
      return {
        text: money(sum(LEFTOVERS[day]!)),
        title: '剩下的面包值多少',
        rows: BREADS.map((bread, item) => ({ name: bread.name, value: LEFTOVERS[day]![item]!, current: LEFTOVERS[day]![item] === Math.max(...LEFTOVERS[day]!) })),
        money: true,
        facts: BREADS.map((bread, item) => [bread.name, pieces(DAYS[day]!.baked![item]! - DAYS[day]!.sold[item]!)]),
      }
    case 'diff':
      return {
        text: money(Math.abs(TOTALS[day]! - TOTALS[day - 7]!)),
        title: '这一周和上一周',
        rows: TOTALS.slice(FIRST_BRIEF).map((value, item) => ({ name: weekday(item), value, before: TOTALS[item]! })),
        money: true,
        facts: SHOPS.map((shop, item) => [shop, signed(DAYS[day]!.shops[item]! - DAYS[day - 7]!.shops[item]!)]),
      }
    case 'rain': {
      const wet = DAYS.flatMap((item, at) => (item.sky === '雨' ? [at] : []))
      return {
        text: money(sum(wet.map((at) => TOTALS[at - 7]! - TOTALS[at]!))),
        title: '下雨那两天的销售额',
        rows: daily(TOTALS, (at) => wet.includes(at)),
        money: true,
        facts: wet.map((at) => [`${weekday(at)}，最高 ${DAYS[at]!.high} 度`, signed(TOTALS[at]! - TOTALS[at - 7]!)]),
      }
    }
    case 'forecast':
      return {
        text: money(forecast),
        title: '最近三个周五',
        rows: [0, 7, 14].map((at) => ({ name: shortDate(at), value: at === 14 ? forecast : TOTALS[at]!, current: at === 14 })),
        money: true,
        facts: [['比上周五', signed(forecast - TOTALS[7]!)], ['你的决定', signed(forecast - FORECAST)]],
      }
    default:
      return {
        text: money(TOTALS[day]!),
        title: '四家店每天的销售额',
        rows: daily(TOTALS),
        money: true,
        facts: SHOPS.map((shop, item) => [shop, money(DAYS[day]!.shops[item]!)]),
      }
  }
}

const TOKEN = /\[\[(\w+)\]\]/

const SKY_ICONS: Record<string, React.ComponentType> = { 晴: SunIcon, 多云: CloudIcon, 阴: CloudsIcon, 雨: CloudRainIcon }

/** A number in a sentence; press it for the chart behind it. */
function FigureButton({ figure }: { figure: Figure }) {
  const compares = figure.rows.some((row) => row.before !== undefined)
  const format = (value: number | string) => (figure.money ? money(Number(value)) : pieces(Number(value)))
  return (
    <Popover>
      <PopoverTrigger className="glaze-focus cursor-pointer rounded-thumb font-semibold whitespace-nowrap text-glaze-accent-700 underline decoration-glaze-accent-300 decoration-2 underline-offset-4 hover:decoration-glaze-accent-500 data-popup-open:decoration-glaze-accent-500">
        {figure.text}
      </PopoverTrigger>
      <PopoverContent className="w-88 max-w-[calc(100vw-2rem)]">
        <PopoverTitle>{figure.title}</PopoverTitle>
        <BarChart
          data={figure.rows}
          xKey="name"
          series={
            compares
              ? [
                  { dataKey: 'before', label: '上一周', color: 'var(--glaze-n150)' },
                  { dataKey: 'value', label: '这一周', hue: 'accent' },
                ]
              : [{ dataKey: 'value', label: figure.title, hue: 'accent' }]
          }
          highlightKey={compares ? undefined : 'current'}
          valueFormatter={format}
          className="h-40"
        />
        <KeyValueList>
          {figure.facts.map(([label, value]) => (
            <KeyValueItem key={label}>
              <KeyValueLabel>{label}</KeyValueLabel>
              <KeyValueValue><bdi dir="ltr">{value}</bdi></KeyValueValue>
            </KeyValueItem>
          ))}
        </KeyValueList>
      </PopoverContent>
    </Popover>
  )
}

/** Yesterday's business of a four-shop bakery in a few sentences; every number opens its chart. */
export function MorningBriefPage() {
  const [day, setDay] = React.useState(LATEST)
  const [answers, setAnswers] = React.useState<Record<string, number>>({})

  const brief = BRIEFS[day - FIRST_BRIEF]!
  const { shops, sold, baked, sky, high } = DAYS[day]!
  const latest = day === LATEST
  const forecast = FORECAST + sum(QUESTIONS.map((question) => question.options[answers[question.id] ?? -1]?.effect ?? 0))
  const change = TOTALS[day]! - TOTALS[day - 7]!
  const SkyIcon = SKY_ICONS[sky]!

  const prose = (text: string) =>
    text.split(TOKEN).map((part, index) => (index % 2 ? <FigureButton key={`${day}-${index}`} figure={getFigure(part, day, forecast)} /> : part))

  const decisions = latest
    ? QUESTIONS.map((question) => question.options[answers[question.id] ?? -1]?.outcome ?? question.text)
    : brief.decided
  const nextTitle = latest ? '今天要留意' : '第二天要留意'
  const plain = () =>
    [`${dateLabel(day)} ${weekday(day)}`, brief.headline, brief.shops, brief.breads, brief.weather, ...decisions, brief.next]
      .join('\n')
      .replace(new RegExp(TOKEN, 'g'), (_, id: string) => getFigure(id, day, forecast).text)

  return (
    <main data-slot="morning-brief" className="glaze-accent-peach min-h-dvh bg-glaze-canvas text-glaze-n900">
      <div className="mx-auto flex max-w-312 flex-col gap-6 px-5 py-6 sm:px-6 sm:py-10">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight">麦禾面包早报</h1>
            <p className="m-0 mt-1 text-sm text-glaze-n600" aria-live="polite">{`${dateLabel(day)} ${weekday(day)}`}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <SegmentedControl
              aria-label="最近七天"
              className="max-sm:[&_[data-slot=segmented-control-item]]:px-2"
              value={String(day)}
              onValueChange={(value) => setDay(Number(value))}
              options={BRIEFS.map((_, index) => ({ value: String(FIRST_BRIEF + index), label: weekday(FIRST_BRIEF + index) }))}
            />
            <CopyButton value={plain} size="md" variant="primary">
              {(status) => (status === 'copied' ? '已复制' : status === 'failed' ? '没复制上' : '复制全文')}
            </CopyButton>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-6">
          <Tile render={<section aria-label="销售额" />} className="min-h-0 min-w-0 justify-start gap-6 lg:col-span-4">
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
              <div className="flex flex-col gap-1">
                <span className="text-sm font-medium text-glaze-n700">销售额</span>
                <span className="flex flex-wrap items-baseline gap-x-3">
                  <span className="font-glaze-display text-5xl font-bold tracking-tight">{money(TOTALS[day]!)}</span>
                  <bdi dir="ltr" className="text-sm font-medium" style={{ color: TREND_HUES[change < 0 ? 'down' : 'up'][700] }}>{signed(change)}</bdi>
                </span>
              </div>
              <div className="flex items-center gap-4 text-xs text-glaze-n600">
                <span className="flex items-center gap-1.5"><span aria-hidden className="size-2 rounded-full bg-glaze-accent-500" />这一周</span>
                <span className="flex items-center gap-1.5"><span aria-hidden className="size-2 rounded-full bg-glaze-n150" />上一周</span>
              </div>
            </div>
            <p className="m-0 text-lg leading-8 text-pretty">{prose(brief.headline)}</p>
            <BarChart
              data={TOTALS.slice(FIRST_BRIEF).map((value, index) => ({ name: weekday(index), value, before: TOTALS[index]! }))}
              xKey="name"
              series={[
                { dataKey: 'before', label: '上一周', color: 'var(--glaze-n150)' },
                { dataKey: 'value', label: '这一周', hue: 'accent' },
              ]}
              highlightIndex={day - FIRST_BRIEF}
              valueFormatter={(value) => money(Number(value))}
              className="mt-auto h-56"
            />
          </Tile>

          <Tile tone="accent" render={<section aria-label="决定" />} className="min-h-0 min-w-0 justify-start gap-4 lg:col-span-2">
            <h2 className="m-0 text-lg font-semibold">{latest ? '需要你决定' : '决定了'}</h2>
            <ul className="m-0 flex list-none flex-col gap-2 p-0" aria-live="polite">
              {latest
                ? QUESTIONS.map((question) => {
                    const answer = question.options[answers[question.id] ?? -1]
                    return (
                      <li key={question.id} className="flex flex-col gap-3 rounded-inner bg-glaze-n0 p-4 text-sm text-glaze-n900">
                        {answer?.outcome ?? question.text}
                        <span className="flex flex-wrap gap-2">
                          {answer ? (
                            <Button variant="secondary" size="sm" onClick={() => setAnswers(({ [question.id]: _, ...rest }) => rest)}>改主意</Button>
                          ) : (
                            question.options.map((option, index) => (
                              <Button key={option.label} variant={index ? 'secondary' : 'soft'} size="sm" onClick={() => setAnswers({ ...answers, [question.id]: index })}>
                                {option.label}
                              </Button>
                            ))
                          )}
                        </span>
                      </li>
                    )
                  })
                : brief.decided.map((text) => <li key={text} className="rounded-inner bg-glaze-n0 p-4 text-sm text-glaze-n900">{text}</li>)}
            </ul>
          </Tile>

          <Tile render={<section aria-label="门店" />} className="min-h-0 min-w-0 justify-start gap-5 lg:col-span-2">
            <h2 className="m-0 text-lg font-semibold">门店</h2>
            <ul className="m-0 flex list-none flex-col gap-4 p-0">
              {SHOPS.map((shop, index) => (
                <li key={shop} className="flex flex-col gap-2 text-sm">
                  <span className="flex items-baseline justify-between gap-3 font-medium">
                    {shop}
                    <span>{money(shops[index]!)}</span>
                  </span>
                  <Meter value={shops[index]!} max={Math.max(...shops)} hue="accent" aria-label={shop} />
                </li>
              ))}
            </ul>
            <p className="m-0 text-sm leading-6 text-pretty">{prose(brief.shops)}</p>
          </Tile>

          <Tile render={<section aria-label="面包" />} className="min-h-0 min-w-0 justify-start gap-5 lg:col-span-2">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="m-0 text-lg font-semibold">面包</h2>
              <span className="flex items-center gap-3 text-xs text-glaze-n600">
                <span className="flex items-center gap-1.5"><span aria-hidden className="size-2 rounded-full bg-glaze-accent-500" />卖出</span>
                <span className="flex items-center gap-1.5"><span aria-hidden className="size-2 rounded-full bg-glaze-n150" />剩下</span>
              </span>
            </div>
            <BarChart
              data={BREADS.map((bread, index) => ({ name: bread.name, sold: sold[index]!, left: baked![index]! - sold[index]! }))}
              xKey="name"
              orientation="horizontal"
              stacked
              showGrid={false}
              showXAxis={false}
              showYAxis
              barSize={14}
              series={[
                { dataKey: 'sold', label: '卖出', hue: 'accent' },
                { dataKey: 'left', label: '剩下', color: 'var(--glaze-n150)' },
              ]}
              valueFormatter={(value) => pieces(Number(value))}
              className="h-48"
            />
            <p className="m-0 text-sm leading-6 text-pretty">{prose(brief.breads)}</p>
          </Tile>

          <div className="flex min-w-0 flex-col gap-4 lg:col-span-2">
            <Tile tone="sky" render={<section aria-label="天气" />} className="min-h-0 flex-1 gap-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <h2 className="m-0 text-lg font-semibold">天气</h2>
                  <span className="font-glaze-display text-4xl font-bold tracking-tight">{high}°</span>
                </div>
                <FeatureIcon hue="sky" size="xl"><SkyIcon /></FeatureIcon>
              </div>
              <p className="m-0 text-sm leading-6 text-pretty">{prose(brief.weather)}</p>
            </Tile>
            <Tile tone="lemon" render={<section aria-label={nextTitle} />} className="min-h-0 flex-1 justify-start gap-3">
              <h2 className="m-0 text-lg font-semibold">{nextTitle}</h2>
              <p className="m-0 text-sm leading-6 text-pretty">{prose(brief.next)}</p>
            </Tile>
          </div>
        </div>
      </div>
    </main>
  )
}
