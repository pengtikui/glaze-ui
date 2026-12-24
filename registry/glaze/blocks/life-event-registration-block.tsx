import * as React from 'react'
import { CalendarBlankIcon, CalendarPlusIcon, CheckCircleIcon, MapPinIcon, MinusIcon, PlusIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import MicVocalIcon from 'kubai-icons-react/icons/mic-vocal'
import { Avatar, AvatarFallback, AvatarGroup } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Tile } from '@/components/ui/tile'
import type { Hue } from '@/lib/tokens'

export interface LifeEventRegistrationBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Event name */
  title?: string
  /** Formatted date and time */
  date?: string
  /** Venue and city */
  location?: string
  /** Kubai icon drawn in the banner */
  icon?: React.ReactNode
  /** Sessions of the event in order; each needs its own time */
  agenda?: EventAgendaItem[]
  /** Ticket types on sale; the first one starts with a quantity of 1 */
  tickets?: EventTicketType[]
  /** People who are going */
  attendees?: { name: string; hue: Hue }[]
  /** Number of people registered, shown next to the avatars */
  attendeeCount?: number
  /** Currency symbol before every price */
  currency?: string
  /** Text shown instead of the price of a free ticket */
  freeLabel?: string
  /** Called with the quantity per ticket id and the total price when registering */
  onRegister?: (quantities: Record<string, number>, total: number) => void
  /** Called when the calendar button is pressed after registering */
  onAddToCalendar?: () => void
}

export interface EventAgendaItem {
  /** Formatted start time */
  time: string
  /** Session name */
  title: string
  /** Speaker or host */
  speaker?: string
}

export interface EventTicketType {
  /** Unique ticket type id, the key in the quantities passed to onRegister */
  id: string
  /** Ticket name */
  name: string
  /** Price of one ticket; 0 shows freeLabel */
  price: number
  /** Tickets left */
  remaining: number
}

const DEFAULT_AGENDA: EventAgendaItem[] = [
  { time: '14:00', title: '签到' },
  { time: '14:30', title: '旧厂房改造的三个转折', speaker: '建筑师 · 祝珩' },
  { time: '15:20', title: '小城书店怎么活下来', speaker: '店主 · 温以宁' },
  { time: '16:10', title: '圆桌：谁在使用公共空间', speaker: '四位嘉宾' },
  { time: '17:00', title: '自由交流' },
]

const DEFAULT_TICKETS: EventTicketType[] = [
  { id: 'standard', name: '普通票', price: 68, remaining: 42 },
  { id: 'student', name: '学生票', price: 0, remaining: 6 },
  { id: 'dinner', name: '含晚餐', price: 198, remaining: 0 },
]

const DEFAULT_ATTENDEES: { name: string; hue: Hue }[] = [
  { name: '白鹭', hue: 'sky' },
  { name: '江听雨', hue: 'peach' },
  { name: '郁青', hue: 'mint' },
  { name: '宋知遥', hue: 'lilac' },
]

export function LifeEventRegistrationBlock({
  title = '城市更新分享会',
  date = '10 月 25 日 周日 14:00–17:30',
  location = '上海 · 杨浦滨江 3 号仓库',
  icon = <MicVocalIcon />,
  agenda = DEFAULT_AGENDA,
  tickets = DEFAULT_TICKETS,
  attendees = DEFAULT_ATTENDEES,
  attendeeCount = 158,
  currency = '¥',
  freeLabel = '免费',
  onRegister,
  onAddToCalendar,
  className,
  ...props
}: LifeEventRegistrationBlockProps) {
  const [quantities, setQuantities] = React.useState<Record<string, number>>(() => ({
    [tickets[0]?.id ?? '']: 1,
  }))
  const [registered, setRegistered] = React.useState(false)
  const count = tickets.reduce((sum, ticket) => sum + (quantities[ticket.id] ?? 0), 0)
  const total = tickets.reduce((sum, ticket) => sum + (quantities[ticket.id] ?? 0) * ticket.price, 0)

  const change = (ticket: EventTicketType, step: number) =>
    setQuantities((current) => ({
      ...current,
      [ticket.id]: Math.min(ticket.remaining, Math.max(0, (current[ticket.id] ?? 0) + step)),
    }))

  return (
    <section
      data-slot="life-event-registration-block"
      className={cn('grid grid-cols-1 items-start gap-4 lg:grid-cols-3', className)}
      {...props}
    >
      <Tile className="min-w-0 gap-6 p-3 lg:col-span-2">
        <div className="flex min-h-52 flex-wrap items-end justify-between gap-6 rounded-inner bg-glaze-peach-100 p-6 text-glaze-peach-900">
          <div className="flex min-w-0 flex-col gap-3">
            <h3 className="m-0 font-glaze-display text-3xl font-semibold">{title}</h3>
            <span className="flex flex-col gap-1.5 text-base text-glaze-peach-700">
              <span className="flex items-center gap-2">
                <CalendarBlankIcon size={18} aria-hidden />
                {date}
              </span>
              <span className="flex items-center gap-2">
                <MapPinIcon size={18} aria-hidden />
                {location}
              </span>
            </span>
          </div>
          <FeatureIcon hue="peach" surface="none" className="size-28">{icon}</FeatureIcon>
        </div>
        <ol className="m-0 flex list-none flex-col px-3 pb-2">
          {agenda.map((item) => (
            <li key={item.time} className="grid grid-cols-[4rem_1fr] gap-4 border-b border-glaze-n50 py-3.5 last:border-0">
              <span className="text-base text-glaze-n600 tabular-nums">{item.time}</span>
              <span className="flex min-w-0 flex-col">
                <span className="text-base font-semibold">{item.title}</span>
                {item.speaker && <span className="text-sm text-glaze-n600">{item.speaker}</span>}
              </span>
            </li>
          ))}
        </ol>
      </Tile>

      <Tile className="min-w-0 gap-5 p-6">
        {registered ? (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <CheckCircleIcon size={56} weight="duotone" className="text-glaze-mint-500" aria-hidden />
            <span className="flex flex-col gap-1">
              <span className="text-lg font-semibold">报名成功</span>
              <span className="text-sm text-glaze-n600">{count} 张票</span>
            </span>
            <span className="flex gap-2.5">
              <Button variant="secondary" onClick={() => setRegistered(false)}>
                修改
              </Button>
              <Button onClick={onAddToCalendar}>
                <CalendarPlusIcon size={16} />
                加到日历
              </Button>
            </span>
          </div>
        ) : (
          <>
            <h3 className="m-0 text-lg font-semibold">门票</h3>
            {tickets.map((ticket) => {
              const quantity = quantities[ticket.id] ?? 0
              const soldOut = ticket.remaining === 0
              return (
                <div key={ticket.id} className={cn('flex items-center justify-between gap-3', soldOut && 'opacity-45')}>
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate text-base font-semibold">{ticket.name}</span>
                    <span className="text-sm text-glaze-n600 tabular-nums">
                      {ticket.price === 0 ? freeLabel : `${currency}${ticket.price}`}
                      {!soldOut && ticket.remaining <= 10 && ` · 剩 ${ticket.remaining} 张`}
                    </span>
                  </span>
                  {soldOut ? (
                    <span className="text-sm">售罄</span>
                  ) : (
                    <span className="flex items-center gap-1">
                      <Button size="icon" variant="secondary" className="size-8" aria-label={`减少${ticket.name}`} disabled={quantity === 0} onClick={() => change(ticket, -1)}>
                        <MinusIcon size={14} />
                      </Button>
                      <span className="w-7 text-center text-base font-semibold tabular-nums">{quantity}</span>
                      <Button size="icon" variant="secondary" className="size-8" aria-label={`增加${ticket.name}`} disabled={quantity === ticket.remaining} onClick={() => change(ticket, 1)}>
                        <PlusIcon size={14} />
                      </Button>
                    </span>
                  )}
                </div>
              )
            })}
            <Button
              disabled={count === 0}
              onClick={() => {
                setRegistered(true)
                onRegister?.(quantities, total)
              }}
            >
              报名 {total > 0 && `${currency}${total}`}
            </Button>
          </>
        )}
        <div className="flex items-center gap-3 text-sm text-glaze-n600">
          <AvatarGroup>
            {attendees.map((person) => (
              <Avatar key={person.name} hue={person.hue} size="sm">
                <AvatarFallback>{person.name.slice(0, 1)}</AvatarFallback>
              </Avatar>
            ))}
          </AvatarGroup>
          {attendeeCount} 人已报名
        </div>
      </Tile>
    </section>
  )
}
