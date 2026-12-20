import * as React from 'react'
import { format } from 'date-fns'
import { CalendarPlus, Clock, MapPin, Users } from '@phosphor-icons/react'
import {
  CalendarBookingBlock,
  type CalendarBookingPayload,
} from '@/components/blocks/calendar-booking-block'
import { ScheduleAssignBlock } from '@/components/blocks/schedule-assign-block'
import { WorkspaceRoadmapBlock } from '@/components/blocks/workspace-roadmap-block'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer'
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
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

type PlannerMode = 'schedule' | 'booking' | 'shifts' | 'roadmap'

interface ScheduleEvent {
  id: string
  day: number // 0=Mon..4=Fri
  time: string
  duration: string
  title: string
  calendar: 'design' | 'eng' | 'customer'
  hue: Hue
  location: string
  attendees: string[]
}

const INITIAL_EVENTS: ScheduleEvent[] = [
  { id: 'e1', day: 0, time: '10:00', duration: '45m', title: '10 月版本复盘', calendar: 'design', hue: 'periwinkle', location: '会议室 A · 飞书视频', attendees: ['林', '陈', '许'] },
  { id: 'e2', day: 0, time: '15:00', duration: '60m', title: '华东客户方案演示', calendar: 'customer', hue: 'mint', location: '线上会议室', attendees: ['周', '林'] },
  { id: 'e3', day: 1, time: '11:00', duration: '30m', title: '列表性能优化同步', calendar: 'eng', hue: 'sky', location: '技术讨论区', attendees: ['陈', '陆'] },
  { id: 'e4', day: 2, time: '14:00', duration: '90m', title: '新手引导交互评审', calendar: 'design', hue: 'lilac', location: 'Design Lab', attendees: ['林', '许', '陈'] },
  { id: 'e5', day: 3, time: '10:30', duration: '45m', title: 'Q4 营收分析会', calendar: 'customer', hue: 'peach', location: '大会议室 B', attendees: ['周', '许'] },
  { id: 'e6', day: 4, time: '16:00', duration: '60m', title: '周五技术分享', calendar: 'eng', hue: 'aqua', location: '大厅剧场', attendees: ['林', '陈', '周', '陆'] },
]

const WEEK_DAYS = [
  { idx: 0, label: '周一', date: '11/23' },
  { idx: 1, label: '周二', date: '11/24' },
  { idx: 2, label: '周三', date: '11/25' },
  { idx: 3, label: '周四', date: '11/26' },
  { idx: 4, label: '周五', date: '11/27' },
]

const DAY_OPTIONS = WEEK_DAYS.map((d) => ({
  value: String(d.idx),
  label: `${d.label} (${d.date})`,
}))

const CALENDAR_OPTIONS = [
  { value: 'design', label: '产品与设计评审' },
  { value: 'eng', label: '研发与架构同步' },
  { value: 'customer', label: '客户演示与商务' },
]

export function CalendarPlannerPage() {
  const toast = useToast()
  const [mode, setMode] = React.useState<PlannerMode>('schedule')
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(
    () => new Date(2026, 10, 26),
  )
  const [events, setEvents] = React.useState<ScheduleEvent[]>(INITIAL_EVENTS)
  const [enabledCals, setEnabledCals] = React.useState<Record<string, boolean>>({
    design: true,
    eng: true,
    customer: true,
  })
  const [drawerOpen, setDrawerOpen] = React.useState(false)

  const form = useForm({
    defaultValues: {
      title: '',
      day: '3',
      time: '14:30',
      calendar: 'design',
      location: '线上会议室',
    },
    onSubmit: async ({ value }) => {
      const cal = value.calendar as ScheduleEvent['calendar']
      const hue: Hue = cal === 'design' ? 'periwinkle' : cal === 'eng' ? 'sky' : 'mint'
      const next: ScheduleEvent = {
        id: `e-${Date.now()}`,
        day: Number(value.day),
        time: value.time,
        duration: '45m',
        title: value.title,
        calendar: cal,
        hue,
        location: value.location,
        attendees: ['林', '陈'],
      }
      setEvents((prev) => [...prev, next])
      setDrawerOpen(false)
      form.reset()
      toast({ title: '日程已创建', description: `${next.time} · ${next.title}`, status: 'normal' })
    },
  })

  const handleBookingConfirm = (payload: CalendarBookingPayload) => {
    const weekday = payload.date ? payload.date.getDay() : 4
    const dayIdx = weekday >= 1 && weekday <= 5 ? weekday - 1 : 3
    const guestInitial = payload.guestName.trim().slice(0, 1) || '客'
    setEvents((prev) => [
      ...prev,
      {
        id: `e-book-${Date.now()}`,
        day: dayIdx,
        time: payload.slot,
        duration: '30m',
        title: `客户预约 · ${payload.guestName}`,
        calendar: 'customer',
        hue: 'mint',
        location: '视频会议',
        attendees: ['周', guestInitial],
      },
    ])
  }

  const visibleEvents = events.filter((e) => enabledCals[e.calendar])

  return (
    <div className="min-h-screen bg-glaze-canvas text-glaze-n900">
      <div className="mx-auto flex max-w-312 flex-col gap-8 px-4 py-8 sm:px-6 sm:py-10">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="m-0 font-glaze-display text-[32px] leading-[36px] font-semibold tracking-[-0.015em] text-glaze-sky-900 sm:text-[38px] sm:leading-[46px]">
            团队日程
          </h1>

          <div className="flex flex-wrap items-center gap-3">
            <SegmentedControl
              size="sm"
              value={mode}
              onValueChange={setMode}
              options={[
                { value: 'schedule', label: '周视图' },
                { value: 'booking', label: '预约页' },
                { value: 'shifts', label: '班次排班' },
                { value: 'roadmap', label: '项目排期' },
              ]}
            />
            {mode === 'schedule' && (
              <Button variant="primary" size="sm" onClick={() => setDrawerOpen(true)}>
                <CalendarPlus size={16} weight="bold" />
                <span>新建日程</span>
              </Button>
            )}
          </div>
        </header>

        {mode === 'booking' && (
          <CalendarBookingBlock
            defaultDate={selectedDate}
            onBook={handleBookingConfirm}
          />
        )}

        {mode === 'shifts' && <ScheduleAssignBlock />}

        {mode === 'roadmap' && <WorkspaceRoadmapBlock />}

        {mode === 'schedule' && (
          <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12">
            <aside className="flex flex-col gap-4 lg:col-span-4 xl:col-span-3">
              <Tile tone="white" className="min-h-0 items-center justify-start p-4">
                <Calendar
                  mode="single"
                  surface="embedded"
                  size="sm"
                  accent="periwinkle"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  defaultMonth={selectedDate}
                />
              </Tile>

              <Tile tone="white" className="min-h-0 justify-start gap-4">
                <span className="text-[17px] leading-[24px] font-bold text-glaze-sky-900">
                  我的日历
                </span>
                <div className="flex flex-col gap-3">
                  {[
                    { key: 'design', label: '产品与设计评审', hue: 'periwinkle' as Hue },
                    { key: 'eng', label: '研发与架构同步', hue: 'sky' as Hue },
                    { key: 'customer', label: '客户演示与商务', hue: 'mint' as Hue },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between gap-2">
                      <label className="inline-flex cursor-pointer items-center gap-2.5 text-[14px] leading-[20px] font-medium text-glaze-n900 select-none">
                        <Checkbox
                          checked={enabledCals[item.key]}
                          onCheckedChange={(v) =>
                            setEnabledCals((prev) => ({ ...prev, [item.key]: v }))
                          }
                        />
                        {item.label}
                      </label>
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: HUE_PALETTES[item.hue][500] }}
                      />
                    </div>
                  ))}
                </div>
              </Tile>

              <Tile tone="sky-dark" className="min-h-0 justify-start gap-2">
                <span className="text-[12px] leading-[16px] text-(--tile-soft)">选中日期</span>
                <span className="font-glaze-display text-[22px] leading-[28px] font-semibold text-(--tile-ink)">
                  {selectedDate ? format(selectedDate, 'MM 月 dd 日') : '本周'}
                </span>
                <span className="text-[14px] leading-[20px] text-(--tile-soft)">
                  本周 {visibleEvents.length} 场会议
                </span>
              </Tile>
            </aside>

            <main className="flex flex-col lg:col-span-8 xl:col-span-9">
              <Tile tone="white" className="h-full flex-1 justify-start gap-4">
                <div className="flex items-center justify-between">
                  <h2 className="m-0 font-glaze-display text-[22px] leading-[28px] font-semibold text-glaze-sky-900">
                    2026 年 11 月第 4 周
                  </h2>
                  <StatusPill status="normal" size="sm">{`${visibleEvents.length} 项日程`}</StatusPill>
                </div>

                <div className="grid flex-1 grid-cols-1 gap-3 md:grid-cols-5">
                  {WEEK_DAYS.map((wd) => {
                    const dayEvents = visibleEvents.filter((e) => e.day === wd.idx)
                    return (
                      <div
                        key={wd.idx}
                        className="flex min-h-[460px] flex-col gap-3 rounded-inner bg-glaze-n25 p-3"
                      >
                        <div className="flex items-baseline justify-between border-b border-glaze-n100 pb-2">
                          <span className="font-glaze-display text-[14px] leading-[20px] font-semibold text-glaze-sky-900">
                            {wd.label}
                          </span>
                          <span className="font-glaze-mono text-[12px] leading-[16px] font-semibold text-glaze-n600">
                            {wd.date}
                          </span>
                        </div>

                        {dayEvents.length === 0 ? (
                          <div className="flex flex-1 items-center justify-center text-[12px] leading-[16px] text-glaze-n600">
                            无日程
                          </div>
                        ) : (
                          dayEvents.map((ev) => {
                            const pal = HUE_PALETTES[ev.hue]
                            return (
                              <div
                                key={ev.id}
                                onClick={() =>
                                  toast({
                                    title: ev.title,
                                    description: `${wd.label} ${ev.time} · ${ev.location}`,
                                    status: 'info',
                                  })
                                }
                                className="flex cursor-pointer flex-col gap-2 rounded-inner p-3 transition-transform hover:-translate-y-0.5"
                                style={{ backgroundColor: pal[100], color: pal[900] }}
                              >
                                <div className="flex items-center justify-between text-[12px] leading-[16px] font-semibold">
                                  <span className="inline-flex items-center gap-1 tabular-nums">
                                    <Clock size={14} weight="bold" />
                                    {ev.time}
                                  </span>
                                  <span>{ev.duration}</span>
                                </div>
                                <div className="text-[14px] leading-[20px] font-bold">
                                  {ev.title}
                                </div>
                                <div className="flex items-center gap-1 text-[12px] leading-[16px] opacity-80">
                                  <MapPin size={14} />
                                  <span className="truncate">{ev.location}</span>
                                </div>
                                <div className="flex items-center justify-between pt-1">
                                  <div className="flex -space-x-1.5">
                                    {ev.attendees.map((a) => (
                                      <Avatar key={a} hue={ev.hue} size="xs"><AvatarFallback>{a}</AvatarFallback></Avatar>
                                    ))}
                                  </div>
                                  <HueTag hue={ev.hue} size="sm">
                                    <Users size={14} />
                                    {ev.attendees.length}
                                  </HueTag>
                                </div>
                              </div>
                            )
                          })
                        )}
                      </div>
                    )
                  })}
                </div>
              </Tile>
            </main>
          </div>
        )}
      </div>

      <Drawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
      >
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>新建日程</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            <Form form={form} className="flex flex-col gap-4">
              <form.Field
                name="title"
                validators={{
                  onChange: ({ value }) => (!value.trim() ? '请填写主题' : undefined),
                }}
              >
                {(field) => (
                  <FormItem field={field}>
                    <FormLabel required>主题</FormLabel>
                    <FormControl>
                      <Input
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        placeholder="如：周会"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              </form.Field>

              <div className="grid grid-cols-2 gap-3">
                <form.Field name="day">
                  {(field) => (
                    <FormItem field={field}>
                      <FormLabel>日期</FormLabel>
                      <Select
                        items={DAY_OPTIONS}
                        value={field.state.value}
                        onValueChange={(v) => field.handleChange(v ?? '3')}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="请选择" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {DAY_OPTIONS.map((o) => (
                            <SelectItem key={o.value} value={o.value}>
                              {o.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                </form.Field>

                <form.Field name="time">
                  {(field) => (
                    <FormItem field={field}>
                      <FormLabel>开始时间</FormLabel>
                      <FormControl>
                        <Input
                          value={field.state.value}
                          onChange={(e) => field.handleChange(e.target.value)}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                </form.Field>
              </div>

              <form.Field name="calendar">
                {(field) => (
                  <FormItem field={field}>
                    <FormLabel>所属日历</FormLabel>
                    <Select
                      items={CALENDAR_OPTIONS}
                      value={field.state.value}
                      onValueChange={(v) => field.handleChange(v ?? 'design')}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="请选择" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {CALENDAR_OPTIONS.map((o) => (
                          <SelectItem key={o.value} value={o.value}>
                            {o.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              </form.Field>

              <form.Field name="location">
                {(field) => (
                  <FormItem field={field}>
                    <FormLabel>地点</FormLabel>
                    <FormControl>
                      <Input
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                      />
                    </FormControl>
                  </FormItem>
                )}
              </form.Field>

              <FormSubmit variant="primary" className="mt-2 w-full">
                保存
              </FormSubmit>
            </Form>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </div>
  )
}
