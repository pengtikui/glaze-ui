import * as React from 'react'
import { differenceInCalendarDays, eachDayOfInterval, format, isWeekend } from 'date-fns'
import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Calendar, type DateRange } from '@/components/ui/calendar'
import { Field, FieldLabel } from '@/components/ui/field'
import { Progress } from '@/components/ui/progress'
import { StatusPill } from '@/components/ui/status-pill'
import { Textarea } from '@/components/ui/textarea'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import type { Hue, Status } from '@/lib/tokens'

export interface WorkspaceLeaveRequestBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Heading of the request form */
  title?: string
  /** Leave types with the days left in each */
  types?: LeaveType[]
  /** Earlier requests, newest first; pass it together with onHistoryChange to control the list */
  history?: LeaveRecord[]
  /** Requests the list starts with when it manages them itself */
  defaultHistory?: LeaveRecord[]
  /** Called with the next list when a submitted request is added on top */
  onHistoryChange?: (history: LeaveRecord[], eventDetails: WorkspaceLeaveRequestBlockChangeEventDetails) => void
  /** Teammates who are away; those overlapping the chosen dates are listed */
  teamLeaves?: TeamLeave[]
  /** Dates chosen at first */
  defaultRange?: DateRange
  /** Called when the request is submitted */
  onRequestSubmit?: (request: LeaveRequest) => void
}

export type WorkspaceLeaveRequestBlockChangeEventDetails = ChangeEventDetails<'item-press'>

export interface LeaveType {
  id: string
  label: string
  /** Color of the balance bar */
  hue: Hue
  /** Days left */
  remaining: number
  /** Days granted for the year */
  total: number
}

export interface LeaveRecord {
  id: string
  /** Leave type and length as shown in the list */
  label: string
  /** Formatted dates */
  dates: string
  /** Color of the approval pill */
  status: Status
  /** Text of the approval pill */
  statusLabel: string
}

export interface TeamLeave {
  name: string
  /** Avatar color */
  hue: Hue
  /** First day away */
  from: Date
  /** Last day away */
  to: Date
}

export interface LeaveRequest {
  /** ID of the chosen leave type */
  type: string
  from: Date
  to: Date
  /** Working days in the range */
  days: number
  reason: string
}

const DEFAULT_TYPES: LeaveType[] = [
  { id: 'annual', label: '年假', hue: 'periwinkle', remaining: 7, total: 12 },
  { id: 'sick', label: '病假', hue: 'mint', remaining: 4, total: 5 },
  { id: 'comp', label: '调休', hue: 'peach', remaining: 1.5, total: 3 },
]

const DEFAULT_RANGE: DateRange = { from: new Date(2026, 9, 22), to: new Date(2026, 9, 27) }

const DEFAULT_TEAM: TeamLeave[] = [
  { name: '许清禾', hue: 'mint', from: new Date(2026, 9, 21), to: new Date(2026, 9, 23) },
  { name: '陆思远', hue: 'lilac', from: new Date(2026, 9, 26), to: new Date(2026, 9, 30) },
]

const DEFAULT_HISTORY: LeaveRecord[] = [
  { id: 'h1', label: '年假 3 天', dates: '8/19 – 8/21', status: 'normal', statusLabel: '已通过' },
  { id: 'h2', label: '病假 1 天', dates: '6/11', status: 'normal', statusLabel: '已通过' },
  { id: 'h3', label: '调休 1 天', dates: '5/6', status: 'disabled', statusLabel: '已撤回' },
]

export function WorkspaceLeaveRequestBlock({
  title = '请假',
  types = DEFAULT_TYPES,
  history,
  defaultHistory = DEFAULT_HISTORY,
  onHistoryChange,
  teamLeaves = DEFAULT_TEAM,
  defaultRange = DEFAULT_RANGE,
  onRequestSubmit,
  className,
  ...props
}: WorkspaceLeaveRequestBlockProps) {
  const toast = useToast()
  const [typeId, setTypeId] = React.useState(types[0]?.id)
  const [range, setRange] = React.useState<DateRange | undefined>(defaultRange)
  const [reason, setReason] = React.useState('')
  const [records, setRecords] = useControllableState<LeaveRecord[], WorkspaceLeaveRequestBlockChangeEventDetails>(
    history,
    defaultHistory,
    onHistoryChange,
  )

  const type = types.find((item) => item.id === typeId) ?? types[0]!
  const from = range?.from
  const to = range?.to ?? from
  const days = from && to ? eachDayOfInterval({ start: from, end: to }).filter((day) => !isWeekend(day)).length : 0
  const enough = days <= type.remaining
  const overlapping = from && to ? teamLeaves.filter((leave) => leave.from <= to && leave.to >= from) : []

  const submit = (event: React.MouseEvent) => {
    if (!from || !to || days === 0) return
    const dates =
      differenceInCalendarDays(to, from) === 0
        ? format(from, 'M/d')
        : `${format(from, 'M/d')} – ${format(to, 'M/d')}`
    const added = setRecords(
      [
        { id: `new-${records.length}`, label: `${type.label} ${days} 天`, dates, status: 'info', statusLabel: '审批中' },
        ...records,
      ],
      createChangeEventDetails('item-press', event),
    )
    if (!added) return
    onRequestSubmit?.({ type: type.id, from, to, days, reason: reason.trim() })
    if (!onRequestSubmit) toast({ title: '已提交', description: `${type.label} · ${dates}`, status: 'normal' })
    setRange(undefined)
    setReason('')
  }

  return (
    <section
      data-slot="workspace-leave-request-block"
      className={cn('grid grid-cols-1 items-start gap-4 lg:grid-cols-3', className)}
      {...props}
    >
      <Tile className="min-w-0 gap-6 p-6 lg:col-span-2">
        <h3 className="m-0 text-lg font-semibold">{title}</h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3" role="radiogroup" aria-label="类型">
          {types.map((item) => (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={item.id === type.id}
              onClick={() => setTypeId(item.id)}
              className={cn(
                'flex cursor-pointer flex-col gap-3 rounded-inner bg-glaze-n25 p-4 text-start outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                item.id === type.id && 'ring-2 ring-glaze-n900 ring-inset',
              )}
            >
              <span className="flex items-baseline justify-between gap-2">
                <span className="text-sm font-medium">{item.label}</span>
                <span className="text-sm text-glaze-n600">
                  剩 <span className="text-lg font-semibold text-glaze-n900">{item.remaining}</span> 天
                </span>
              </span>
              <Progress value={item.remaining} max={item.total} hue={item.hue} size="sm" aria-label={item.label} />
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-[auto_1fr]">
          <div className="flex justify-center rounded-inner bg-glaze-n25 p-3">
            <Calendar
              mode="range"
              surface="embedded"
              size="sm"
              selected={range}
              onSelect={setRange}
              defaultMonth={defaultRange.from}
            />
          </div>
          <div className="flex min-w-0 flex-col gap-4">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-sm text-glaze-n600 tabular-nums">
                {from && to ? `${format(from, 'M/d')} – ${format(to, 'M/d')}` : '未选日期'}
              </span>
              <span className={cn('text-xl font-semibold', !enough && 'text-glaze-coral-700')}>
                {days} 天{!enough && '，余额不足'}
              </span>
            </div>
            <Field>
              <FieldLabel>事由</FieldLabel>
              <Textarea rows={3} value={reason} onChange={(event) => setReason(event.target.value)} />
            </Field>
            {overlapping.length > 0 && (
              <div className="flex flex-col gap-2.5">
                <span className="text-sm text-glaze-n600">同期休假</span>
                {overlapping.map((leave) => (
                  <span key={leave.name} className="flex items-center gap-2.5 text-sm">
                    <Avatar hue={leave.hue} size="xs">
                      <AvatarFallback>{leave.name.slice(0, 1)}</AvatarFallback>
                    </Avatar>
                    <span className="flex-1 font-medium">{leave.name}</span>
                    <span className="text-glaze-n600 tabular-nums">
                      {format(leave.from, 'M/d')} – {format(leave.to, 'M/d')}
                    </span>
                  </span>
                ))}
              </div>
            )}
            <Button className="mt-auto" disabled={days === 0 || !enough} onClick={submit}>
              提交
            </Button>
          </div>
        </div>
      </Tile>

      <Tile className="min-w-0 gap-4 p-6">
        <h3 className="m-0 text-lg font-semibold">记录</h3>
        <ul className="m-0 flex list-none flex-col divide-y divide-glaze-n50 p-0">
          {records.map((record) => (
            <li key={record.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-sm font-medium">{record.label}</span>
                <span className="text-sm text-glaze-n600 tabular-nums">{record.dates}</span>
              </span>
              <StatusPill status={record.status} size="sm">
                {record.statusLabel}
              </StatusPill>
            </li>
          ))}
        </ul>
      </Tile>
    </section>
  )
}
