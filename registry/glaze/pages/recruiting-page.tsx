import * as React from 'react'
import { CalendarPlusIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { EmptyState, EmptyStateTitle } from '@/components/ui/empty-state'
import { HueTag } from '@/components/ui/hue-tag'
import { RadarChart } from '@/components/ui/radar-chart'
import { Rating } from '@/components/ui/rating'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import type { Hue } from '@/lib/tokens'

const STAGES = ['简历', '电话', '面试', '终面', 'Offer'] as const

const POSITIONS = [
  { value: 'fe', label: '前端工程师' },
  { value: 'pm', label: '产品经理' },
]

const DIMENSIONS = ['专业', '沟通', '协作', '推动', '学习']

interface Candidate {
  id: string
  position: string
  name: string
  initials: string
  hue: Hue
  stage: number
  /** Years of experience, last company and school */
  headline: string
  source: string
  applied: string
  salary: string
  city: string
  skills: string[]
  /** One score per dimension, 1–5; missing before the first interview */
  scores?: number[]
  feedback: { author: string; initials: string; hue: Hue; round: string; rating: number; text: string }[]
}

const CANDIDATES: Candidate[] = [
  {
    id: 'a',
    position: 'fe',
    name: '沈予安',
    initials: '沈',
    hue: 'sky',
    stage: 2,
    headline: '6 年 · 云帆科技 · 浙江大学',
    source: '内推',
    applied: '11 月 12 日',
    salary: '35–40K',
    city: '杭州',
    skills: ['React', 'TypeScript', '可视化', '低代码'],
    scores: [4.5, 4, 4.5, 3.5, 4],
    feedback: [
      { author: '程野', initials: '程', hue: 'mint', round: '一面', rating: 5, text: '图表引擎的取舍讲得很清楚，能说出为什么放弃 Canvas 方案。' },
      { author: '唐果', initials: '唐', hue: 'peach', round: '电话', rating: 4, text: '离职原因合理，最快两周到岗。' },
    ],
  },
  {
    id: 'b',
    position: 'fe',
    name: '梁舒',
    initials: '梁',
    hue: 'rose',
    stage: 2,
    headline: '4 年 · 青柚便利 · 华中科技大学',
    source: '招聘网站',
    applied: '11 月 16 日',
    salary: '26–30K',
    city: '上海',
    skills: ['Vue', 'Node.js', '小程序'],
    scores: [3.5, 4.5, 4, 3, 4.5],
    feedback: [
      { author: '唐果', initials: '唐', hue: 'peach', round: '电话', rating: 4, text: '表达好，做过门店收银系统，和我们的业务接近。' },
    ],
  },
  {
    id: 'c',
    position: 'fe',
    name: 'Noah Wang',
    initials: 'NW',
    hue: 'lilac',
    stage: 3,
    headline: '8 年 · 星芒科技 · 多伦多大学',
    source: '猎头',
    applied: '11 月 3 日',
    salary: '50–55K',
    city: '杭州',
    skills: ['架构', '性能优化', 'Rust', '带人'],
    scores: [5, 3.5, 4, 4.5, 4],
    feedback: [
      { author: '程野', initials: '程', hue: 'mint', round: '二面', rating: 5, text: '首屏从 4.1 秒降到 1.3 秒的过程可以复用到我们项目。' },
      { author: '闻竹青', initials: '闻', hue: 'sky', round: '一面', rating: 4, text: '基础很扎实，沟通时偏技术细节，需要引导。' },
    ],
  },
  {
    id: 'd',
    position: 'fe',
    name: '许砚秋',
    initials: '许',
    hue: 'peach',
    stage: 0,
    headline: '3 年 · 半山咖啡 · 南京理工大学',
    source: '官网',
    applied: '今天',
    salary: '22–25K',
    city: '南京',
    skills: ['React', 'CSS', '动效'],
    feedback: [],
  },
  {
    id: 'e',
    position: 'fe',
    name: '袁朗',
    initials: '袁',
    hue: 'mint',
    stage: 1,
    headline: '5 年 · 北岸健身 · 四川大学',
    source: '内推',
    applied: '11 月 24 日',
    salary: '30K',
    city: '成都',
    skills: ['React Native', 'iOS', 'TypeScript'],
    feedback: [],
  },
  {
    id: 'f',
    position: 'pm',
    name: '林知夏',
    initials: '林',
    hue: 'lemon',
    stage: 4,
    headline: '7 年 · 一间书店 · 复旦大学',
    source: '内推',
    applied: '10 月 28 日',
    salary: '38K',
    city: '上海',
    skills: ['增长', '数据分析', '会员体系'],
    scores: [4, 5, 4.5, 4.5, 4],
    feedback: [
      { author: '闻竹青', initials: '闻', hue: 'sky', round: '终面', rating: 5, text: '会员体系的案例完整，指标和动作对得上。' },
    ],
  },
  {
    id: 'g',
    position: 'pm',
    name: '邵北辰',
    initials: '邵',
    hue: 'aqua',
    stage: 1,
    headline: '3 年 · 禾木烘焙 · 武汉大学',
    source: '招聘网站',
    applied: '11 月 25 日',
    salary: '24K',
    city: '杭州',
    skills: ['供应链', 'SaaS'],
    feedback: [],
  },
]

export function RecruitingPage() {
  const toast = useToast()
  const [candidates, setCandidates] = React.useState(CANDIDATES)
  const [position, setPosition] = React.useState('fe')
  const [stage, setStage] = React.useState(2)
  const [activeId, setActiveId] = React.useState('a')

  const inPosition = candidates.filter((item) => item.position === position)
  const visible = inPosition.filter((item) => item.stage === stage)
  const active = visible.find((item) => item.id === activeId) ?? visible[0]

  const changePosition = (value: string) => {
    setPosition(value)
    const first = candidates.find((item) => item.position === value)
    if (first) setStage(first.stage)
  }

  const advance = (candidate: Candidate) => {
    if (candidate.stage === STAGES.length - 1) {
      toast({ title: 'Offer 已发送', description: candidate.name, status: 'normal' })
      return
    }
    const next = candidate.stage + 1
    setCandidates((prev) => prev.map((item) => (item.id === candidate.id ? { ...item, stage: next } : item)))
    toast({ title: `${candidate.name}进入${STAGES[next]}`, status: 'normal' })
  }

  const reject = (candidate: Candidate) => {
    setCandidates((prev) => prev.filter((item) => item.id !== candidate.id))
    toast({ title: `已淘汰${candidate.name}`, status: 'info' })
  }

  return (
    <div className="glaze-accent-lilac flex flex-col gap-6 text-glaze-n900">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight">招聘</h1>
        <Select items={POSITIONS} value={position} onValueChange={(value) => value && changePosition(value)}>
          <SelectTrigger surface="white" className="w-44" aria-label="职位">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {POSITIONS.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </header>

      <div role="tablist" aria-label="招聘阶段" className="grid grid-cols-5 gap-1.5 sm:gap-2.5">
        {STAGES.map((label, index) => {
          const selected = index === stage
          return (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setStage(index)}
              className={cn(
                'flex min-w-0 cursor-pointer flex-col gap-1 rounded-inner border-0 px-3 py-3 text-start outline-none transition-colors focus-visible:ring-2 focus-visible:ring-glaze-accent-500 sm:px-5 sm:py-4',
                selected ? 'bg-glaze-inverse text-glaze-on-inverse' : 'bg-glaze-n0 text-glaze-n900 hover:bg-glaze-n50',
              )}
            >
              <span className={cn('truncate text-xs sm:text-sm', !selected && 'text-glaze-n600')}>{label}</span>
              <span className="font-glaze-display text-2xl font-semibold tabular-nums">
                {inPosition.filter((item) => item.stage === index).length}
              </span>
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[320px_minmax(0,1fr)]">
        <ul aria-label="候选人" className="m-0 flex list-none flex-col gap-2 p-0 empty:hidden">
          {visible.map((item) => {
            const selected = item.id === active?.id
            return (
              <li key={item.id}>
                <button
                  type="button"
                  aria-current={selected || undefined}
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    'flex w-full cursor-pointer items-center gap-3 rounded-inner border-0 p-4 text-start text-glaze-n900 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                    selected ? 'bg-glaze-accent-100' : 'bg-glaze-n0 hover:bg-glaze-n50',
                  )}
                >
                  <Avatar hue={item.hue}>
                    <AvatarFallback>{item.initials}</AvatarFallback>
                  </Avatar>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-base font-semibold">{item.name}</span>
                      <span className="shrink-0 text-xs text-glaze-n600">{item.applied}</span>
                    </span>
                    <span className="truncate text-sm text-glaze-n600">{item.headline}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>

        {active ? (
          <Tile key={active.id} className="min-w-0 justify-start gap-8 sm:p-8">
            <div className="flex flex-wrap items-center gap-4">
              <Avatar size="lg" hue={active.hue}>
                <AvatarFallback>{active.initials}</AvatarFallback>
              </Avatar>
              <div className="flex min-w-0 flex-1 basis-48 flex-col">
                <h2 className="m-0 text-2xl font-semibold tracking-tight">{active.name}</h2>
                <span className="truncate text-sm text-glaze-n600">{active.headline}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" onClick={() => reject(active)}>
                  淘汰
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => toast({ title: '面试已安排', description: `${active.name} · 周四 15:00`, status: 'normal' })}
                >
                  <CalendarPlusIcon size={16} />
                  约面试
                </Button>
                <Button onClick={() => advance(active)}>
                  {active.stage === STAGES.length - 1 ? '发 Offer' : `进入${STAGES[active.stage + 1]}`}
                </Button>
              </div>
            </div>

            <dl className="m-0 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4">
              {[
                { label: '期望薪资', value: active.salary },
                { label: '城市', value: active.city },
                { label: '来源', value: active.source },
                { label: '投递', value: active.applied },
              ].map((fact) => (
                <div key={fact.label} className="flex flex-col gap-0.5">
                  <dt className="text-sm text-glaze-n600">{fact.label}</dt>
                  <dd className="m-0 text-base font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap gap-2">
              {active.skills.map((skill) => (
                <HueTag key={skill} tone="neutral" size="md">
                  {skill}
                </HueTag>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <section className="flex min-w-0 flex-col gap-4">
                <h3 className="m-0 text-lg font-semibold">评价</h3>
                {active.feedback.length === 0 && <span className="text-sm text-glaze-n600">还没有评价</span>}
                {active.feedback.map((item) => (
                  <div key={item.round} className="flex gap-3">
                    <Avatar size="sm" hue={item.hue}>
                      <AvatarFallback>{item.initials}</AvatarFallback>
                    </Avatar>
                    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                      <span className="flex items-center justify-between gap-3 text-sm">
                        <span className="font-medium">
                          {item.author} · {item.round}
                        </span>
                        <Rating readOnly size="sm" value={item.rating} />
                      </span>
                      <p className="m-0 text-sm leading-6 text-glaze-n700">{item.text}</p>
                    </div>
                  </div>
                ))}
              </section>
              {active.scores && (
                <section className="flex min-w-0 flex-col gap-4">
                  <h3 className="m-0 text-lg font-semibold">面试评分</h3>
                  <RadarChart
                    className="h-60"
                    data={DIMENSIONS.map((dimension, i) => ({ dimension, score: active.scores![i] }))}
                    angleKey="dimension"
                    domain={[0, 5]}
                    series={[{ dataKey: 'score', label: '评分', hue: 'accent' }]}
                  />
                </section>
              )}
            </div>
          </Tile>
        ) : (
          <Tile className="justify-center lg:col-span-2">
            <EmptyState>
              <EmptyStateTitle>{STAGES[stage]}阶段没有候选人</EmptyStateTitle>
            </EmptyState>
          </Tile>
        )}
      </div>
    </div>
  )
}
