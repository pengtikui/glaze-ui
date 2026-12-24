import * as React from 'react'
import { BellSimpleIcon, CheckIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { InputGroup, InputGroupInput } from '@/components/ui/input'
import { StatusDot } from '@/components/ui/status-dot'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDescription,
  TimelineDot,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from '@/components/ui/timeline'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import type { Status } from '@/lib/tokens'

export interface OpsStatusPageBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Overall status line; written from the services when omitted */
  title?: string
  /** Services with their current status and daily history */
  services?: StatusPageService[]
  /** Recent incidents with their updates, newest first */
  incidents?: StatusPageIncident[]
  /** Called with the email address when the subscribe form is submitted */
  onSubscribe?: (email: string) => void
}

export interface StatusPageService {
  id: string
  name: string
  status: Status
  /** Text shown in the status pill */
  statusLabel: string
  /** Uptime over the shown days, in percent */
  uptime: number
  /** One entry per day, oldest first */
  days: StatusPageDay[]
}

export interface StatusPageDay {
  /** Formatted date */
  date: string
  status: Status
  /** What happened that day */
  note?: string
}

export interface StatusPageIncident {
  id: string
  title: string
  /** Formatted date */
  date: string
  resolved: boolean
  /** Progress notes, newest first; `time` is unique within an incident */
  updates: { status: Status; label: string; detail: string; time: string }[]
}

const DAY_CLASSES: Record<Status, string> = {
  normal: 'bg-glaze-mint-500',
  info: 'bg-glaze-sky-500',
  warning: 'bg-glaze-lemon-500',
  error: 'bg-glaze-coral-500',
  disabled: 'bg-glaze-n100',
}

/** 60 sample days ending on October 16 with the given incident days (days ago) */
function sampleDays(incidents: Record<number, [Status, string]>): StatusPageDay[] {
  return Array.from({ length: 60 }, (_, index) => {
    const daysAgo = 59 - index
    const date = new Date(2026, 9, 16 - daysAgo)
    const incident = incidents[daysAgo]
    return {
      date: `${date.getMonth() + 1}/${date.getDate()}`,
      status: incident?.[0] ?? 'normal',
      note: incident?.[1],
    }
  })
}

const DEFAULT_SERVICES: StatusPageService[] = [
  { id: 'web', name: '网站', status: 'normal', statusLabel: '正常', uptime: 99.98, days: sampleDays({ 21: ['warning', '加载缓慢 14 分钟'] }) },
  { id: 'api', name: '开放接口', status: 'warning', statusLabel: '延迟偏高', uptime: 99.91, days: sampleDays({ 0: ['warning', '延迟偏高'], 33: ['error', '中断 22 分钟'] }) },
  { id: 'pay', name: '支付', status: 'normal', statusLabel: '正常', uptime: 99.99, days: sampleDays({ 47: ['warning', '部分银行超时'] }) },
  { id: 'push', name: '消息推送', status: 'normal', statusLabel: '正常', uptime: 99.95, days: sampleDays({ 12: ['error', '中断 9 分钟'], 13: ['warning', '推送延迟'] }) },
]

const DEFAULT_INCIDENTS: StatusPageIncident[] = [
  {
    id: 'i1',
    title: '开放接口延迟偏高',
    date: '10 月 16 日',
    resolved: false,
    updates: [
      { status: 'warning', label: '已定位', detail: '华东节点连接池占满，正在扩容。', time: '14:32' },
      { status: 'error', label: '调查中', detail: '约 6% 的请求超过 2 秒。', time: '14:18' },
    ],
  },
  {
    id: 'i2',
    title: '消息推送中断',
    date: '10 月 4 日',
    resolved: true,
    updates: [
      { status: 'normal', label: '已恢复', detail: '积压的 18 万条消息已全部送达。', time: '03:21' },
      { status: 'error', label: '调查中', detail: '推送网关证书过期。', time: '03:12' },
    ],
  },
]

export function OpsStatusPageBlock({
  title,
  services = DEFAULT_SERVICES,
  incidents = DEFAULT_INCIDENTS,
  onSubscribe,
  className,
  ...props
}: OpsStatusPageBlockProps) {
  const [email, setEmail] = React.useState('')
  const [subscribed, setSubscribed] = React.useState(false)
  const affected = services.filter((service) => service.status !== 'normal')
  const overall: Status = affected.some((service) => service.status === 'error')
    ? 'error'
    : affected.length > 0
      ? 'warning'
      : 'normal'

  return (
    <section data-slot="ops-status-page-block" className={cn('flex flex-col gap-4', className)} {...props}>
      <Tile
        tone={overall === 'normal' ? 'mint' : overall === 'warning' ? 'lemon' : 'coral'}
        className="min-h-0 flex-row flex-wrap items-center justify-between gap-4 p-6"
      >
        <span className="flex items-center gap-3">
          <StatusDot status={overall} size="lg" mode={overall === 'normal' ? 'static' : 'ripple'} />
          <h3 className="m-0 text-xl font-semibold">
            {title ?? (affected.length > 0 ? `${affected.length} 项服务受影响` : '全部服务正常')}
          </h3>
        </span>
        {subscribed ? (
          <span className="flex h-10 items-center gap-2 text-sm font-medium">
            <CheckIcon size={16} weight="bold" />
            已订阅 {email}
          </span>
        ) : (
          <form
            className="flex w-full gap-2 sm:w-auto"
            onSubmit={(event) => {
              event.preventDefault()
              setSubscribed(true)
              onSubscribe?.(email)
            }}
          >
            <InputGroup surface="white" className="min-w-0 flex-1 sm:w-56">
              <InputGroupInput
                type="email"
                required
                aria-label="邮箱"
                placeholder="you@company.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </InputGroup>
            <Button type="submit">
              <BellSimpleIcon size={16} />
              订阅
            </Button>
          </form>
        )}
      </Tile>

      <Tile className="gap-6 p-6">
        {services.map((service) => (
          <div key={service.id} className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-base font-semibold">{service.name}</span>
              <StatusPill status={service.status} size="sm">
                {service.statusLabel}
              </StatusPill>
            </div>
            <div className="flex h-8 gap-px sm:gap-0.5">
              {service.days.map((day, index) => (
                <Tooltip key={day.date}>
                  <TooltipTrigger
                    render={
                      <span
                        className={cn(
                          'min-w-0 flex-1 rounded-full transition-opacity hover:opacity-60',
                          DAY_CLASSES[day.status],
                          index < service.days.length - 30 && 'hidden sm:block',
                        )}
                      />
                    }
                  />
                  <TooltipContent>
                    {day.date} · {day.note ?? '正常'}
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
            <div className="flex justify-between text-xs text-glaze-n600 tabular-nums">
              <span>{service.days[0]?.date}</span>
              <span>{service.uptime}%</span>
              <span>今天</span>
            </div>
          </div>
        ))}
      </Tile>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {incidents.map((incident) => (
          <Tile key={incident.id} className="min-w-0 gap-5 p-6">
            <div className="flex items-start justify-between gap-3">
              <span className="flex min-w-0 flex-col">
                <span className="text-lg font-semibold">{incident.title}</span>
                <span className="text-sm text-glaze-n600">{incident.date}</span>
              </span>
              <StatusPill status={incident.resolved ? 'normal' : 'warning'} size="sm">
                {incident.resolved ? '已恢复' : '处理中'}
              </StatusPill>
            </div>
            <Timeline>
              {incident.updates.map((update) => (
                <TimelineItem key={update.time} status={update.status}>
                  <TimelineConnector />
                  <TimelineDot />
                  <TimelineContent>
                    <TimelineTitle>{update.label}</TimelineTitle>
                    <TimelineDescription>{update.detail}</TimelineDescription>
                    <TimelineTime>{update.time}</TimelineTime>
                  </TimelineContent>
                </TimelineItem>
              ))}
            </Timeline>
          </Tile>
        ))}
      </div>
    </section>
  )
}
