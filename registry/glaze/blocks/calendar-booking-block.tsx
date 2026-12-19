import * as React from 'react'
import { format } from 'date-fns'
import { Clock, VideoCamera } from '@phosphor-icons/react'
import { CalendarCheckIcon } from '@/components/icons/calendar-check'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { FeatureIcon } from '@/components/ui/feature-icon'
import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmit,
  useForm,
} from '@/components/ui/form'
import { HueTag } from '@/components/ui/hue-tag'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { PRESS_CLASS } from '@/lib/motion'

const TOPIC_OPTIONS = [
  { value: 'product', label: '产品功能' },
  { value: 'pricing', label: '价格方案' },
  { value: 'migration', label: '数据迁移' },
]

const TIME_SLOTS = [
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '14:00',
  '14:30',
  '15:30',
  '16:00',
  '16:30',
  '17:00',
]

export interface CalendarBookingBlockProps {
  hostName?: string
  meetingTitle?: string
  durationLabel?: string
}

export function CalendarBookingBlock({
  hostName = '周航',
  meetingTitle = '产品演示',
  durationLabel = '30 分钟 · 视频会议',
}: CalendarBookingBlockProps) {
  const toast = useToast()
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(
    () => new Date(2026, 10, 29),
  )
  const [selectedSlot, setSelectedSlot] = React.useState<string>('14:30')
  const [confirmed, setConfirmed] = React.useState(false)

  const form = useForm({
    defaultValues: {
      guestName: '',
      guestEmail: '',
      topic: 'product',
    },
    onSubmit: async ({ value }) => {
      setConfirmed(true)
      const dateLabel = selectedDate ? format(selectedDate, 'yyyy-MM-dd') : '待定'
      toast({
        title: '预约已确认',
        description: `${dateLabel} ${selectedSlot} · 邀请已发送至 ${value.guestEmail}`,
        status: 'normal',
      })
    },
  })

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <Tile tone="white" className="min-w-0 justify-between gap-5 p-6 lg:col-span-5">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <HueTag hue="periwinkle" size="sm">
              在线预约
            </HueTag>
            <StatusPill status="normal" size="sm">本周可约</StatusPill>
          </div>
          <h3 className="m-0 font-glaze-display text-[22px] leading-[28px] font-semibold text-glaze-sky-900">
            {meetingTitle}
          </h3>
          <div className="flex flex-wrap items-center gap-3 text-[14px] leading-[20px] text-glaze-n700">
            <span className="inline-flex items-center gap-1">
              <VideoCamera size={14} weight="bold" />
              {durationLabel}
            </span>
            <span>主讲：{hostName}</span>
          </div>
        </div>

        <div className="flex justify-center rounded-inner bg-glaze-n25 p-3">
          <Calendar
            mode="single"
            surface="embedded"
            size="sm"
            accent="periwinkle"
            selected={selectedDate}
            onSelect={(d) => {
              setSelectedDate(d)
              setConfirmed(false)
            }}
            defaultMonth={selectedDate}
          />
        </div>
      </Tile>

      <Tile tone="white" className="min-w-0 justify-start gap-4 p-6 lg:col-span-3">
        <div className="flex items-center justify-between">
          <span className="text-[17px] leading-[24px] font-bold text-glaze-n900">
            选择时段
          </span>
          <span className="inline-flex items-center gap-1 text-[12px] leading-[16px] text-glaze-n600">
            <Clock size={14} />
            UTC+8
          </span>
        </div>

        <ScrollArea className="h-[340px] flex-1 pr-2">
          <div className="flex flex-col gap-2">
            {TIME_SLOTS.map((slot) => {
              const active = slot === selectedSlot
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => {
                    setSelectedSlot(slot)
                    setConfirmed(false)
                  }}
                  className={`flex h-10 w-full cursor-pointer items-center justify-between rounded-full border-0 px-4 text-[14px] leading-[20px] font-bold tabular-nums transition-colors ${PRESS_CLASS}`}
                  style={{
                    backgroundColor: active ? 'var(--glaze-sky-900)' : 'var(--glaze-n25)',
                    color: active ? 'var(--glaze-on-inverse)' : 'var(--glaze-n900)',
                  }}
                >
                  <span>{slot}</span>
                  <span className="text-[12px] leading-[16px] font-medium opacity-75">
                    {active ? '已选' : '可约'}
                  </span>
                </button>
              )
            })}
          </div>
        </ScrollArea>
      </Tile>

      <Tile tone="sky" className="min-w-0 justify-between gap-4 p-6 lg:col-span-4">
        <div>
          <span className="font-glaze-display text-[22px] leading-[28px] font-semibold text-glaze-sky-900">
            参会信息
          </span>
          <p className="m-0 mt-1 text-[14px] leading-[20px] text-glaze-sky-700">
            已选：{selectedDate ? format(selectedDate, 'yyyy 年 MM 月 dd 日') : '请选择日期'} ·{' '}
            {selectedSlot}
          </p>
        </div>

        {confirmed ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 rounded-inner glaze-glass-60 p-6 text-center">
            <FeatureIcon icon={CalendarCheckIcon} hue="mint" surface="none" size={40} />
            <div className="font-glaze-display text-[22px] leading-[28px] font-semibold text-glaze-sky-900">
              预约成功
            </div>
            <p className="m-0 text-[14px] leading-[20px] text-glaze-n700">
              会议链接已发到你的邮箱
            </p>
            <Button variant="secondary" size="sm" onClick={() => setConfirmed(false)}>
              修改时间
            </Button>
          </div>
        ) : (
          <Form form={form} className="flex flex-1 flex-col justify-between gap-3">
            <div className="flex flex-col gap-3">
              <form.Field
                name="guestName"
                validators={{
                  onChange: ({ value }) => (!value.trim() ? '请填写姓名' : undefined),
                }}
              >
                {(field) => (
                  <FormItem field={field}>
                    <FormLabel required>姓名</FormLabel>
                    <FormControl>
                      <Input
                        surface="white"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        placeholder="如：陈思远"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              </form.Field>

              <form.Field
                name="guestEmail"
                validators={{
                  onChange: ({ value }) =>
                    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '邮箱格式不正确' : undefined,
                }}
              >
                {(field) => (
                  <FormItem field={field}>
                    <FormLabel required>邮箱</FormLabel>
                    <FormControl>
                      <Input
                        surface="white"
                        type="email"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        placeholder="you@company.com"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              </form.Field>

              <form.Field name="topic">
                {(field) => (
                  <FormItem field={field}>
                    <FormLabel>咨询主题</FormLabel>
                    <Select
                      items={TOPIC_OPTIONS}
                      value={field.state.value}
                      onValueChange={(v) => field.handleChange(v ?? 'product')}
                    >
                      <FormControl>
                        <SelectTrigger surface="white">
                          <SelectValue placeholder="请选择" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {TOPIC_OPTIONS.map((o) => (
                          <SelectItem key={o.value} value={o.value}>
                            {o.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              </form.Field>
            </div>

            <FormSubmit variant="primary" className="w-full">
              确认预约
            </FormSubmit>
          </Form>
        )}
      </Tile>
    </div>
  )
}
