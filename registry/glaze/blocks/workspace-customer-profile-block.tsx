import * as React from 'react'
import { EnvelopeSimpleIcon, NotePencilIcon, PhoneIcon, UsersThreeIcon, type Icon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import { KeyValueItem, KeyValueLabel, KeyValueList, KeyValueValue } from '@/components/ui/key-value-list'
import { SegmentedProgress } from '@/components/ui/progress'
import { Textarea } from '@/components/ui/textarea'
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
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export type WorkspaceCustomerProfileBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'none'>

export interface WorkspaceCustomerProfileBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Person shown in the profile card, with tags and contact fields */
  customer?: CustomerProfile
  /** Open deals of this customer */
  deals?: CustomerDeal[]
  /** Activities, newest first; pass it together with onActivitiesChange to control the list */
  activities?: CustomerActivity[]
  /** Activities the timeline starts with when it manages the list itself */
  defaultActivities?: CustomerActivity[]
  /** Called with the next timeline when a note is saved */
  onActivitiesChange?: (
    activities: CustomerActivity[],
    eventDetails: WorkspaceCustomerProfileBlockChangeEventDetails,
  ) => void
  /** Called when a note is saved */
  onNoteCreate?: (note: string) => void
  /** Called when the call or mail button is clicked */
  onContact?: (method: 'phone' | 'email') => void
}

export interface CustomerProfile {
  name: string
  /** Avatar color */
  hue: Hue
  /** Job title */
  role: string
  company: string
  tags: { label: string; hue: Hue }[]
  /** Contact and account details */
  fields: { label: string; value: string; copy?: boolean }[]
}

export interface CustomerDeal {
  id: string
  name: string
  /** Formatted amount */
  amount: string
  /** Name of the current stage */
  stage: string
  /** Finished stages */
  step: number
  /** Stages in the pipeline */
  steps: number
  /** Expected closing date */
  closesAt: string
}

export type CustomerActivityType = 'call' | 'email' | 'meeting' | 'note'

export interface CustomerActivity {
  id: string
  type: CustomerActivityType
  title: string
  detail?: string
  /** Formatted time */
  time: string
}

const ACTIVITY_META: Record<CustomerActivityType, { icon: Icon; hue: Hue }> = {
  call: { icon: PhoneIcon, hue: 'mint' },
  email: { icon: EnvelopeSimpleIcon, hue: 'sky' },
  meeting: { icon: UsersThreeIcon, hue: 'lilac' },
  note: { icon: NotePencilIcon, hue: 'lemon' },
}

const DEFAULT_CUSTOMER: CustomerProfile = {
  name: '顾言之',
  hue: 'aqua',
  role: '采购总监',
  company: '远岫医疗器械',
  tags: [
    { label: '重点客户', hue: 'coral' },
    { label: '华东', hue: 'sky' },
  ],
  fields: [
    { label: '电话', value: '138 0571 2046', copy: true },
    { label: '邮箱', value: 'gu@yuanxiu.example', copy: true },
    { label: '来源', value: '展会' },
    { label: '负责人', value: '林知夏' },
    { label: '累计成交', value: '¥486,000' },
  ],
}

const DEFAULT_DEALS: CustomerDeal[] = [
  { id: 'd1', name: '二期设备扩容', amount: '¥1,280,000', stage: '方案评审', step: 3, steps: 5, closesAt: '11 月 30 日' },
  { id: 'd2', name: '年度维保', amount: '¥96,000', stage: '合同审批', step: 4, steps: 5, closesAt: '10 月 28 日' },
]

const DEFAULT_ACTIVITIES: CustomerActivity[] = [
  { id: 'a1', type: 'call', title: '电话沟通 18 分钟', detail: '希望把交付提前到 12 月上旬，需要确认库存。', time: '今天 10:24' },
  { id: 'a2', type: 'email', title: '发送二期报价', detail: '对方已打开 3 次', time: '昨天 16:08' },
  { id: 'a3', type: 'meeting', title: '现场勘察', detail: '4 人参加，确认了机房承重和进场路线。', time: '10 月 9 日' },
]

export function WorkspaceCustomerProfileBlock({
  customer = DEFAULT_CUSTOMER,
  deals = DEFAULT_DEALS,
  activities: activitiesProp,
  defaultActivities = DEFAULT_ACTIVITIES,
  onActivitiesChange,
  onNoteCreate,
  onContact,
  className,
  ...props
}: WorkspaceCustomerProfileBlockProps) {
  const [items, setItems] = useControllableState<
    CustomerActivity[],
    WorkspaceCustomerProfileBlockChangeEventDetails
  >(activitiesProp, defaultActivities, onActivitiesChange)
  const [note, setNote] = React.useState('')

  const saveNote = (event: React.MouseEvent) => {
    const detail = note.trim()
    if (!detail) return
    const saved = setItems(
      [{ id: `note-${items.length}`, type: 'note', title: '跟进记录', detail, time: '刚刚' }, ...items],
      createChangeEventDetails('item-press', event),
    )
    if (!saved) return
    onNoteCreate?.(detail)
    setNote('')
  }

  return (
    <section
      data-slot="workspace-customer-profile-block"
      className={cn('grid grid-cols-1 items-start gap-4 lg:grid-cols-3', className)}
      {...props}
    >
      <Tile className="min-w-0 gap-5 p-6">
        <div className="flex items-center gap-4">
          <Avatar hue={customer.hue} size="lg">
            <AvatarFallback>{customer.name.slice(0, 1)}</AvatarFallback>
          </Avatar>
          <div className="flex min-w-0 flex-col">
            <h3 className="m-0 truncate text-lg font-semibold">{customer.name}</h3>
            <span className="truncate text-sm text-glaze-n600">
              {customer.company} · {customer.role}
            </span>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {customer.tags.map((tag) => (
            <HueTag key={tag.label} hue={tag.hue} size="sm">
              {tag.label}
            </HueTag>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <Button onClick={() => onContact?.('phone')}>
            <PhoneIcon size={16} />
            呼叫
          </Button>
          <Button variant="secondary" onClick={() => onContact?.('email')}>
            <EnvelopeSimpleIcon size={16} />
            邮件
          </Button>
        </div>
        <KeyValueList>
          {customer.fields.map((field) => (
            <KeyValueItem key={field.label}>
              <KeyValueLabel>{field.label}</KeyValueLabel>
              <KeyValueValue copyValue={field.copy ? field.value : undefined}>{field.value}</KeyValueValue>
            </KeyValueItem>
          ))}
        </KeyValueList>
      </Tile>

      <div className="flex min-w-0 flex-col gap-4 lg:col-span-2">
        <Tile className="gap-5 p-6">
          <h3 className="m-0 text-lg font-semibold">商机</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {deals.map((deal) => (
              <div key={deal.id} className="flex min-w-0 flex-col gap-3 rounded-inner bg-glaze-n25 p-4">
                <div className="flex flex-col">
                  <span className="truncate text-sm text-glaze-n600">{deal.name}</span>
                  <span className="text-xl font-semibold tracking-tight tabular-nums">{deal.amount}</span>
                </div>
                <SegmentedProgress
                  size="sm"
                  aria-label={deal.stage}
                  segments={Array.from({ length: deal.steps }, (_, index) => ({
                    value: 1,
                    color: index < deal.step ? 'var(--glaze-accent-500)' : 'var(--glaze-n100)',
                  }))}
                />
                <span className="flex justify-between gap-2 text-sm">
                  <span className="font-medium">{deal.stage}</span>
                  <span className="text-glaze-n600">{deal.closesAt}</span>
                </span>
              </div>
            ))}
          </div>
        </Tile>

        <Tile className="gap-5 p-6">
          <h3 className="m-0 text-lg font-semibold">跟进</h3>
          <div className="flex flex-col gap-2.5">
            <Textarea
              aria-label="跟进记录"
              placeholder="记一笔"
              rows={2}
              value={note}
              onChange={(event) => setNote(event.target.value)}
            />
            <Button size="sm" className="self-end" disabled={!note.trim()} onClick={saveNote}>
              保存
            </Button>
          </div>
          <Timeline>
            {items.map((activity) => {
              const meta = ACTIVITY_META[activity.type]
              return (
                <TimelineItem key={activity.id}>
                  <TimelineConnector />
                  <TimelineDot style={{ color: HUE_PALETTES[meta.hue][500] }} />
                  <TimelineContent>
                    <TimelineTitle className="flex items-center gap-1.5">
                      <meta.icon size={14} aria-hidden />
                      {activity.title}
                    </TimelineTitle>
                    {activity.detail && <TimelineDescription>{activity.detail}</TimelineDescription>}
                    <TimelineTime>{activity.time}</TimelineTime>
                  </TimelineContent>
                </TimelineItem>
              )
            })}
          </Timeline>
        </Tile>
      </div>
    </section>
  )
}
