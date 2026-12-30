import * as React from 'react'
import {
  addDays,
  differenceInCalendarDays,
  endOfMonth,
  format,
  isSameDay,
  startOfMonth,
  startOfToday,
  subDays,
} from 'date-fns'
import { enUS, ja, zhCN } from 'date-fns/locale'
import { AirplaneTiltIcon, CalendarBlankIcon, CalendarDotsIcon, ClockIcon, SparkleIcon, XIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import {
  Calendar,
  CalendarDayButton,
  type CalendarAccent,
  type CalendarSize,
  type CalendarSurface,
  type DateRange,
} from '@/components/ui/calendar'
import {
  Form,
  FormDescription,
  FormItem,
  FormLabel,
  FormMessage,
  FormReset,
  FormSubmit,
  useForm,
} from '@/components/ui/form'
import { HueTag } from '@/components/ui/hue-tag'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { Switch } from '@/components/ui/switch'
import type { ComponentDemoGroup } from '@/docs/examples/types'

/* ============================================================================
 * 1. Hero — 基础单选日历 + date-fns 中文格式化 + 回到今天
 * ========================================================================== */
function CalendarHeroDemo() {
  const today = React.useMemo(() => startOfToday(), [])
  const [date, setDate] = React.useState<Date | undefined>(today)
  const [month, setMonth] = React.useState<Date>(today)

  return (
    <div className="flex flex-col items-center gap-4">
      <Calendar
        labels={{ labelNav: () => '单选日期 · 月份导航' }}
        mode="single"
        selected={date}
        onSelect={setDate}
        month={month}
        onMonthChange={setMonth}
        footer={
          <div className="flex items-center justify-between gap-3">
            <span dir="auto" className="font-medium text-glaze-n900">
              {date ? format(date, 'yyyy 年 M 月 d 日 · EEEE', { locale: zhCN }) : '未选择日期'}
            </span>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => {
                setDate(today)
                setMonth(today)
              }}
            >
              今天
            </Button>
          </div>
        }
      />
    </div>
  )
}

/* ============================================================================
 * 2. 双月日期范围选择（mode="range" + numberOfMonths={2}）
 * ========================================================================== */
function CalendarRangeDemo() {
  const today = React.useMemo(() => startOfToday(), [])
  const [range, setRange] = React.useState<DateRange | undefined>({
    from: addDays(today, 2),
    to: addDays(today, 11),
  })

  const nights =
    range?.from && range?.to ? differenceInCalendarDays(range.to, range.from) : 0

  return (
    <div className="flex flex-col items-center gap-4">
      <Calendar
        labels={{ labelNav: () => '选择起止日期 · 月份导航' }}
        mode="range"
        numberOfMonths={2}
        selected={range}
        onSelect={setRange}
        defaultMonth={today}
        accent="accent"
        footer={
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <HueTag size="sm">
                {range?.from
                  ? range.to
                    ? `${format(range.from, 'yyyy/MM/dd')} → ${format(range.to, 'yyyy/MM/dd')}`
                    : `${format(range.from, 'yyyy/MM/dd')} → 结束日期`
                  : '选择起止日期'}
              </HueTag>
              {nights > 0 && (
                <span className="font-glaze-mono text-xs font-medium text-glaze-accent-700">
                  共 {nights + 1} 天（{nights} 晚）
                </span>
              )}
            </div>
            <div className="flex items-center gap-1.5">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setRange(undefined)}
              >
                清除
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={() =>
                  setRange({ from: addDays(today, 2), to: addDays(today, 11) })
                }
              >
                重置
              </Button>
            </div>
          </div>
        }
      />
    </div>
  )
}

/* ============================================================================
 * 3. 快捷区间预设（date-fns 相对日期计算）
 * ========================================================================== */
function CalendarPresetsDemo() {
  const today = React.useMemo(() => startOfToday(), [])
  const presets = React.useMemo(
    () => [
      { id: 'today', label: '今天', range: { from: today, to: today } },
      { id: 'last7', label: '最近 7 天', range: { from: subDays(today, 6), to: today } },
      { id: 'last30', label: '最近 30 天', range: { from: subDays(today, 29), to: today } },
      {
        id: 'thisMonth',
        label: '本月',
        range: { from: startOfMonth(today), to: endOfMonth(today) },
      },
      { id: 'next14', label: '未来 14 天', range: { from: today, to: addDays(today, 13) } },
    ],
    [today],
  )

  const [activePreset, setActivePreset] = React.useState('last7')
  const [range, setRange] = React.useState<DateRange | undefined>(presets[1].range)
  const [month, setMonth] = React.useState<Date>(presets[1].range.from)

  const handleSelectPreset = (preset: (typeof presets)[number]) => {
    setActivePreset(preset.id)
    setRange(preset.range)
    setMonth(preset.range.from)
  }

  return (
    <div className="flex flex-col overflow-hidden rounded-tile bg-glaze-n0 md:flex-row">
      <div className="flex flex-col justify-between gap-3 bg-glaze-n25 p-4 md:w-48">
        <div>
          <div className="mb-2.5 flex items-center gap-1.5 px-2 text-xs font-medium text-glaze-n500">
            <ClockIcon size={14} weight="bold" />
            <span>快捷选择</span>
          </div>
          <div className="flex flex-row flex-wrap gap-1.5 md:flex-col">
            {presets.map((p) => {
              const active = activePreset === p.id
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSelectPreset(p)}
                  className={`cursor-pointer rounded-control border-0 px-3.5 py-2 text-start text-sm font-medium transition-colors ${
                    active
                      ? 'bg-glaze-inverse text-glaze-on-inverse'
                      : 'bg-glaze-n0 text-glaze-n700 hover:bg-glaze-n150 hover:text-glaze-n900'
                  }`}
                >
                  {p.label}
                </button>
              )
            })}
          </div>
        </div>
        <div className="rounded-inner bg-glaze-n0 p-3 text-xs leading-relaxed text-glaze-n700">
          <div className="font-medium text-glaze-n900">已选范围</div>
          <div dir="ltr" className="mt-1 font-glaze-mono text-2xs">
            {range?.from ? format(range.from, 'yyyy-MM-dd') : '—'}
            <br />→ {range?.to ? format(range.to, 'yyyy-MM-dd') : '—'}
          </div>
        </div>
      </div>

      <div className="p-4">
        <Calendar
          labels={{ labelNav: () => '快捷日期范围 · 月份导航' }}
          surface="embedded"
          accent="accent"
          mode="range"
          numberOfMonths={2}
          month={month}
          onMonthChange={setMonth}
          selected={range}
          onSelect={(next) => {
            setActivePreset('custom')
            setRange(next)
          }}
        />
      </div>
    </div>
  )
}

/* ============================================================================
 * 4. 多选日期（mode="multiple" + max={5}）
 * ========================================================================== */
function CalendarMultipleDemo() {
  const today = React.useMemo(() => startOfToday(), [])
  const [dates, setDates] = React.useState<Date[] | undefined>([
    today,
    addDays(today, 2),
    addDays(today, 5),
  ])

  const sorted = React.useMemo(
    () => [...(dates ?? [])].sort((a, b) => a.getTime() - b.getTime()),
    [dates],
  )

  return (
    <div className="flex flex-col items-center gap-4">
      <Calendar
        labels={{ labelNav: () => '选择多个日期 · 月份导航' }}
        mode="multiple"
        max={5}
        accent="accent"
        selected={dates}
        onSelect={setDates}
        footer={
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-glaze-n900">
                已选日期
              </span>
              <span className="font-glaze-mono font-medium text-glaze-accent-700">
                {sorted.length} / 5
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {sorted.length === 0 ? (
                <span className="text-xs text-glaze-n600">未选择日期</span>
              ) : (
                sorted.map((d) => (
                  <button
                    key={d.toISOString()}
                    type="button"
                    onClick={() =>
                      setDates((prev) => prev?.filter((item) => !isSameDay(item, d)))
                    }
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border-0 bg-glaze-accent-100 px-2.5 py-1 font-glaze-mono text-xs font-medium text-glaze-accent-900 transition-opacity hover:opacity-80"
                  >
                    <span>{format(d, 'MM/dd')}</span>
                    <XIcon size={11} weight="bold" />
                  </button>
                ))
              )}
            </div>
          </div>
        }
      />
    </div>
  )
}

/* ============================================================================
 * 5. 年月下拉快选（captionLayout="dropdown"）
 * ========================================================================== */
function CalendarDropdownDemo() {
  const [layout, setLayout] = React.useState<'dropdown' | 'dropdown-months' | 'dropdown-years'>(
    'dropdown',
  )
  const [date, setDate] = React.useState<Date | undefined>(new Date(1998, 7, 18))

  return (
    <div className="flex flex-col items-center gap-4">
      <SegmentedControl
        size="sm"
        value={layout}
        onValueChange={(v) =>
          setLayout(v as 'dropdown' | 'dropdown-months' | 'dropdown-years')
        }
        options={[
          { value: 'dropdown', label: '年和月' },
          { value: 'dropdown-months', label: '仅月份' },
          { value: 'dropdown-years', label: '仅年份' },
        ]}
      />
      <Calendar
        labels={{ labelNav: () => '选择月份和年份 · 月份导航' }}
        mode="single"
        captionLayout={layout}
        accent="accent"
        selected={date}
        onSelect={setDate}
        defaultMonth={date}
        startMonth={new Date(1980, 0)}
        endMonth={new Date(2035, 11)}
        footer={
          <div className="flex items-center justify-between text-xs">
            <span>出生日期</span>
            <span className="font-glaze-mono font-medium text-glaze-accent-700">
              {date ? format(date, 'yyyy-MM-dd') : '未选择'}
            </span>
          </div>
        }
      />
    </div>
  )
}

/* ============================================================================
 * 6. 弹出式日期与区间选择器（Popover + Calendar + date-fns）
 * ========================================================================== */
function CalendarPopoverPickerDemo() {
  const today = React.useMemo(() => startOfToday(), [])
  const [singleDate, setSingleDate] = React.useState<Date | undefined>(addDays(today, 3))
  const [range, setRange] = React.useState<DateRange | undefined>({
    from: addDays(today, 1),
    to: addDays(today, 6),
  })

  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <div className="flex flex-col gap-1.5">
        <span className="px-1 text-xs font-medium text-glaze-n700">发布日期</span>
        <Popover>
          <PopoverTrigger
            render={
              <Button variant="secondary" className="min-w-56 justify-between bg-glaze-n0 hover:bg-glaze-n25">
                <span className="flex items-center gap-2">
                  <CalendarBlankIcon size={16} weight="duotone" className="text-glaze-accent-700" />
                  <span dir="auto" className={singleDate ? 'text-glaze-n900' : 'text-glaze-n500'}>
                    {singleDate
                      ? format(singleDate, 'yyyy 年 M 月 d 日', { locale: zhCN })
                      : '选择发布日期'}
                  </span>
                </span>
                {singleDate && (
                  <HueTag size="xs">
                    {format(singleDate, 'EEE', { locale: zhCN })}
                  </HueTag>
                )}
              </Button>
            }
          />
          <PopoverContent align="start" className="w-auto p-3.5">
            <Calendar
              labels={{ labelNav: () => '选择日期 · 月份导航' }}
              surface="embedded"
              size="sm"
              mode="single"
              selected={singleDate}
              onSelect={setSingleDate}
            />
          </PopoverContent>
        </Popover>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="px-1 text-xs font-medium text-glaze-n700">统计区间</span>
        <Popover>
          <PopoverTrigger
            render={
              <Button variant="secondary" className="min-w-72 justify-between bg-glaze-n0 hover:bg-glaze-n25">
                <span className="flex items-center gap-2">
                  <CalendarDotsIcon size={16} weight="duotone" className="text-glaze-accent-700" />
                  <span dir="auto" className="font-glaze-mono text-sm text-glaze-n900">
                    {range?.from
                      ? range.to
                        ? `${format(range.from, 'yyyy/MM/dd')} - ${format(range.to, 'yyyy/MM/dd')}`
                        : `${format(range.from, 'yyyy/MM/dd')} - ...`
                      : '选择统计区间'}
                  </span>
                </span>
                {range?.from && range?.to && (
                  <HueTag size="xs">
                    {differenceInCalendarDays(range.to, range.from) + 1} 天
                  </HueTag>
                )}
              </Button>
            }
          />
          <PopoverContent align="start" className="w-auto p-3.5">
            <Calendar
              labels={{ labelNav: () => '选择日期范围 · 月份导航' }}
              surface="embedded"
              size="sm"
              accent="accent"
              mode="range"
              numberOfMonths={2}
              selected={range}
              onSelect={setRange}
            />
          </PopoverContent>
        </Popover>
      </div>
    </div>
  )
}

/* ============================================================================
 * 7. 禁选规则、周末屏蔽与区间跨度限制（disabled + min / max）
 * ========================================================================== */
function CalendarDisabledDemo() {
  const today = React.useMemo(() => startOfToday(), [])
  const [blockWeekends, setBlockWeekends] = React.useState(true)
  const [range, setRange] = React.useState<DateRange | undefined>(undefined)

  const disabledMatchers = React.useMemo(
    () => [
      { before: today },
      ...(blockWeekends ? [{ dayOfWeek: [0, 6] }] : []),
      addDays(today, 4),
    ],
    [today, blockWeekends],
  )

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-2 rounded-control bg-glaze-n0 px-5 py-2.5 text-sm font-medium text-glaze-n700">
        <span>禁用周末</span>
        <Switch aria-label="禁用周末" checked={blockWeekends} onCheckedChange={setBlockWeekends} hue="accent" />
      </div>

      <Calendar
        labels={{ labelNav: () => '可选日期 · 月份导航' }}
        mode="range"
        accent="accent"
        min={2}
        max={7}
        excludeDisabled
        disabled={disabledMatchers}
        selected={range}
        onSelect={setRange}
        footer={
          <div className="flex items-center justify-between text-xs">
            <span>
              {range?.from && range?.to
                ? `已预约：${format(range.from, 'MM/dd')} — ${format(range.to, 'MM/dd')}（${
                    differenceInCalendarDays(range.to, range.from) + 1
                  } 天）`
                : '选择 2–7 天'}
            </span>
            {range && (
              <Button size="sm" variant="ghost" onClick={() => setRange(undefined)}>
                重置
              </Button>
            )}
          </div>
        }
      />
    </div>
  )
}

/* ============================================================================
 * 8. 色相强调、尺寸密度与表面形态（accent + size + surface）
 * ========================================================================== */
function CalendarThemesDemo() {
  const today = React.useMemo(() => startOfToday(), [])
  const [accent, setAccent] = React.useState<CalendarAccent>('accent')
  const [size, setSize] = React.useState<CalendarSize>('md')
  const [surface, setSurface] = React.useState<CalendarSurface>('card')
  const [range, setRange] = React.useState<DateRange | undefined>({
    from: addDays(today, 1),
    to: addDays(today, 6),
  })

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="flex max-w-full flex-wrap items-center justify-center gap-2.5 rounded-overlay bg-glaze-n0 px-4 py-3">
        <div className="max-w-full overflow-x-auto">
          <SegmentedControl
            size="sm"
            value={accent}
            onValueChange={(v) => setAccent(v as CalendarAccent)}
            options={[
              { value: 'ink', label: '黑色' },
              { value: 'accent', label: '强调色' },
              { value: 'periwinkle', label: '长春花' },
              { value: 'sky', label: '天蓝' },
              { value: 'mint', label: '薄荷' },
              { value: 'aqua', label: '湖水' },
              { value: 'coral', label: '珊瑚' },
            ]}
          />
        </div>
        <SegmentedControl
          size="sm"
          value={size}
          onValueChange={(v) => setSize(v as CalendarSize)}
          options={[
            { value: 'sm', label: '小' },
            { value: 'md', label: '中' },
            { value: 'lg', label: '大' },
          ]}
        />
        <SegmentedControl
          size="sm"
          value={surface}
          onValueChange={(v) => setSurface(v as CalendarSurface)}
          options={[
            { value: 'card', label: '白底' },
            { value: 'soft', label: '灰底' },
          ]}
        />
      </div>

      <Calendar
        labels={{ labelNav: () => '日历主题 · 月份导航' }}
        mode="range"
        accent={accent}
        size={size}
        surface={surface}
        selected={range}
        onSelect={setRange}
      />
    </div>
  )
}

/* ============================================================================
 * 9. 周数显示与多语言本地化（showWeekNumber + ISOWeek + date-fns/locale）
 * ========================================================================== */
function CalendarLocaleWeekDemo() {
  const today = React.useMemo(() => startOfToday(), [])
  const [lang, setLang] = React.useState<'zh' | 'en' | 'ja'>('zh')
  const [date, setDate] = React.useState<Date | undefined>(today)

  const localeMap = { zh: zhCN, en: enUS, ja }
  const currentLocale = localeMap[lang]

  return (
    <div className="flex flex-col items-center gap-4">
      <SegmentedControl
        size="sm"
        value={lang}
        onValueChange={(v) => setLang(v as 'zh' | 'en' | 'ja')}
        options={[
          { value: 'zh', label: '简体中文' },
          { value: 'en', label: 'English' },
          { value: 'ja', label: '日本語' },
        ]}
      />

      <Calendar
        labels={{ labelNav: () => '周数和语言 · 月份导航' }}
        mode="single"
        accent="accent"
        locale={currentLocale}
        showWeekNumber
        ISOWeek
        selected={date}
        onSelect={setDate}
        footer={
          <div className="flex items-center justify-between text-xs">
            <span>第 {date ? format(date, 'I') : '--'} 周</span>
            <span dir="auto" className="font-medium text-glaze-n900">
              {date ? format(date, 'PPP', { locale: currentLocale }) : '—'}
            </span>
          </div>
        }
      />
    </div>
  )
}

/* ============================================================================
 * 10. 自定义日期单元格：日程标记 & 机酒价格日历（components.DayButton）
 * ========================================================================== */
function CalendarCustomCellsDemo() {
  const today = React.useMemo(() => startOfToday(), [])
  const [selectedEventDate, setSelectedEventDate] = React.useState<Date | undefined>(today)
  const [stayRange, setStayRange] = React.useState<DateRange | undefined>({
    from: addDays(today, 2),
    to: addDays(today, 5),
  })

  const schedules = React.useMemo(
    () => [
      {
        date: today,
        title: '季度规划评审',
        time: '14:00 - 15:00',
        status: 'info' as const,
        dot: 'var(--glaze-sky-500)',
      },
      {
        date: addDays(today, 2),
        title: 'v2.1 版本发布',
        time: '10:30 - 11:30',
        status: 'normal' as const,
        dot: 'var(--glaze-mint-500)',
      },
      {
        date: addDays(today, 5),
        title: '核心集群压测窗口',
        time: '22:00 - 23:30',
        status: 'warning' as const,
        dot: 'var(--glaze-peach-500)',
      },
    ],
    [today],
  )

  const getPrice = (d: Date) => {
    const day = d.getDate()
    const isWknd = d.getDay() === 0 || d.getDay() === 6
    if (isWknd) return 860 + (day % 3) * 40
    return day % 4 === 0 ? 520 : 620 + (day % 3) * 30
  }

  const activeDayEvents = schedules.filter(
    (s) => selectedEventDate && isSameDay(s.date, selectedEventDate),
  )

  const totalPrice = React.useMemo(() => {
    if (!stayRange?.from || !stayRange?.to) return 0
    const nights = differenceInCalendarDays(stayRange.to, stayRange.from)
    if (nights <= 0) return 0
    let sum = 0
    for (let i = 0; i < nights; i++) {
      sum += getPrice(addDays(stayRange.from, i))
    }
    return sum
  }, [stayRange])

  return (
    <div className="grid w-full grid-cols-1 gap-5 lg:grid-cols-2">
      {/* A. 日程圆点日历 */}
      <div className="flex flex-col items-center justify-between gap-3 rounded-tile bg-glaze-n0 p-5">
        <div className="flex w-full items-center justify-between">
          <span className="font-glaze-display text-base font-semibold text-glaze-n900">
            日程
          </span>
        </div>

        <Calendar
          labels={{ labelNav: () => '日程标记 · 月份导航' }}
          surface="embedded"
          mode="single"
          selected={selectedEventDate}
          onSelect={setSelectedEventDate}
          showTodayDot={false}
          components={{
            DayButton: ({ day, modifiers, children, ...btnProps }) => {
              const matched = schedules.find((s) => isSameDay(s.date, day.date))
              return (
                <CalendarDayButton
                  day={day}
                  modifiers={modifiers}
                  showTodayDot={false}
                  {...btnProps}
                >
                  <span>{children}</span>
                  {matched && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-1 h-1.5 w-1.5 rounded-full"
                      style={{
                        backgroundColor: modifiers.selected ? 'var(--glaze-on-inverse)' : matched.dot,
                      }}
                    />
                  )}
                </CalendarDayButton>
              )
            },
          }}
        />

        <div className="w-full rounded-inner bg-glaze-n25 p-3">
          {activeDayEvents.length > 0 ? (
            activeDayEvents.map((ev) => (
              <div key={ev.title} className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-semibold text-glaze-n900">{ev.title}</div>
                  <div className="font-glaze-mono text-xs text-glaze-n500">{ev.time}</div>
                </div>
                <StatusPill status={ev.status}>已安排</StatusPill>
              </div>
            ))
          ) : (
            <div className="text-center text-xs text-glaze-n600">
              {selectedEventDate ? format(selectedEventDate, 'M 月 d 日') : '当天'}没有日程
            </div>
          )}
        </div>
      </div>

      {/* B. 价格预订日历 */}
      <div className="flex flex-col items-center justify-between gap-3 rounded-tile bg-glaze-n0 p-5">
        <div className="flex w-full items-center justify-between">
          <span className="flex items-center gap-1.5 font-glaze-display text-base font-semibold text-glaze-n900">
            <SparkleIcon size={16} weight="duotone" className="text-glaze-accent-700" />
            <span>酒店价格</span>
          </span>
        </div>

        <Calendar
          labels={{ labelNav: () => '每日价格 · 月份导航' }}
          surface="embedded"
          size="lg"
          accent="accent"
          mode="range"
          selected={stayRange}
          onSelect={setStayRange}
          showTodayDot={false}
          disabled={{ before: today }}
          components={{
            DayButton: ({ day, modifiers, children, ...btnProps }) => {
              const price = getPrice(day.date)
              const isCheap = price <= 560
              const isEndpoint = modifiers.range_start || modifiers.range_end
              return (
                <CalendarDayButton
                  day={day}
                  modifiers={modifiers}
                  showTodayDot={false}
                  className="gap-0.5 rounded-inner"
                  {...btnProps}
                  aria-label={modifiers.outside || modifiers.disabled
                    ? btnProps['aria-label']
                    : `${day.date.getDate()}¥${price} · ${btnProps['aria-label']}`}
                >
                  <span className="text-sm leading-none">{children}</span>
                  {!modifiers.outside && !modifiers.disabled && (
                    <span
                      className={`font-glaze-mono text-2xs leading-none font-medium ${
                        isEndpoint
                          ? 'text-(--cal-accent-ink)/85'
                          : isCheap
                            ? 'text-glaze-accent-700'
                            : 'text-glaze-n600'
                      }`}
                    >
                      ¥{price}
                    </span>
                  )}
                </CalendarDayButton>
              )
            },
          }}
        />

        <div className="flex w-full items-center justify-between rounded-inner bg-glaze-n25 px-4 py-3 text-glaze-n900">
          <div className="text-xs">
            {stayRange?.from && stayRange?.to
              ? `${format(stayRange.from, 'M/d')} 入住 · ${differenceInCalendarDays(
                  stayRange.to,
                  stayRange.from,
                )} 晚`
              : '选择入住和离店日期'}
          </div>
          <div className="font-glaze-display text-lg font-semibold tabular-nums">
            {totalPrice > 0 ? `¥${totalPrice.toLocaleString()}` : '—'}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * 11. 搭配 TanStack Form 表单校验（Form + Popover + Calendar）
 * ========================================================================== */
function CalendarFormDemo() {
  const today = React.useMemo(() => startOfToday(), [])
  const [submitted, setSubmitted] = React.useState<{
    destination: string
    period: string
    days: number
  } | null>(null)

  const form = useForm({
    defaultValues: {
      destination: '上海 · 张江研发中心',
      tripRange: undefined as DateRange | undefined,
    },
    onSubmit: ({ value }) => {
      if (!value.tripRange?.from || !value.tripRange?.to) return
      setSubmitted({
        destination: value.destination,
        period: `${format(value.tripRange.from, 'yyyy-MM-dd')} 至 ${format(
          value.tripRange.to,
          'yyyy-MM-dd',
        )}`,
        days: differenceInCalendarDays(value.tripRange.to, value.tripRange.from) + 1,
      })
    },
  })

  return (
    <div className="w-full max-w-md rounded-tile bg-glaze-n0 p-6">
      <Form form={form} className="gap-4">
        <form.Field
          name="destination"
          validators={{
            onChange: ({ value }) =>
              value.trim().length < 2 ? '目的地至少 2 个字' : undefined,
          }}
        >
          {(field) => (
            <FormItem field={field}>
              <FormLabel required>目的地</FormLabel>
              <Input
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="例如：北京"
              />
              <FormMessage />
            </FormItem>
          )}
        </form.Field>

        <form.Field
          name="tripRange"
          validators={{
            onChange: ({ value }) => {
              if (!value?.from || !value?.to) {
                return '请选择出发和返程日期'
              }
              if (differenceInCalendarDays(value.to, value.from) > 14) {
                return '行程不能超过 15 天'
              }
              return undefined
            },
          }}
        >
          {(field) => {
            const val = field.state.value
            return (
              <FormItem field={field}>
                <FormLabel required>行程日期</FormLabel>
                <Popover>
                  <PopoverTrigger
                    render={
                      <Button
                        type="button"
                        variant="secondary"
                        className="w-full justify-between"
                      >
                        <span className="flex items-center gap-2">
                          <AirplaneTiltIcon size={16} weight="duotone" className="text-glaze-accent-700" />
                          <span dir="auto" className={val?.from ? 'text-glaze-n900' : 'text-glaze-n500'}>
                            {val?.from
                              ? val.to
                                ? `${format(val.from, 'yyyy/MM/dd')} → ${format(val.to, 'yyyy/MM/dd')}`
                                : `${format(val.from, 'yyyy/MM/dd')} → 返程日期`
                              : '选择行程日期'}
                          </span>
                        </span>
                        <CalendarBlankIcon size={15} className="text-glaze-n600" />
                      </Button>
                    }
                  />
                  <PopoverContent align="start" className="w-auto p-3.5">
                    <Calendar
                      labels={{ labelNav: () => '行程日期 · 月份导航' }}
                      surface="embedded"
                      size="sm"
                      accent="accent"
                      mode="range"
                      disabled={{ before: today }}
                      selected={val}
                      onSelect={(next) => {
                        field.handleChange(next)
                        field.handleBlur()
                      }}
                    />
                  </PopoverContent>
                </Popover>
                <FormDescription>最长 15 天</FormDescription>
                <FormMessage />
              </FormItem>
            )
          }}
        </form.Field>

        <div className="flex items-center gap-2 pt-1">
          <FormSubmit>提交</FormSubmit>
          <FormReset onClick={() => setSubmitted(null)}>重置</FormReset>
        </div>
      </Form>

      {submitted && (
        <div className="mt-4 rounded-inner bg-glaze-accent-50 p-3.5 text-sm text-glaze-accent-900">
          <div className="font-semibold">已提交：{submitted.destination}</div>
          <div className="mt-0.5 font-glaze-mono text-xs text-glaze-accent-700">
            {submitted.period} · 共 {submitted.days} 天
          </div>
        </div>
      )}
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    align: 'center',
    minHeight: 420,
    surface: 'canvas',
    render: () => <CalendarHeroDemo />,
    code: `import * as React from 'react'
import { format, startOfToday } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'

export function CalendarExample() {
  const today = startOfToday()
  const [date, setDate] = React.useState<Date | undefined>(today)
  const [month, setMonth] = React.useState<Date>(today)

  return (
    <Calendar
      labels={{ labelNav: () => '单选日期 · 月份导航' }}
      mode="single"
      selected={date}
      onSelect={setDate}
      month={month}
      onMonthChange={setMonth}
      footer={
        <div className="flex items-center justify-between gap-3">
          <span dir="auto">{date ? format(date, 'yyyy 年 M 月 d 日 · EEEE', { locale: zhCN }) : '未选择'}</span>
          <Button size="sm" variant="secondary" onClick={() => { setDate(today); setMonth(today) }}>
            今天
          </Button>
        </div>
      }
    />
  )
}`,
  },
  examples: [
    {
      id: 'date-range',
      title: '区间选择',
      align: 'center',
      surface: 'canvas',
      render: () => <CalendarRangeDemo />,
      code: `import * as React from 'react'
import { addDays, differenceInCalendarDays, format, startOfToday } from 'date-fns'
import { Calendar, type DateRange } from '@/components/ui/calendar'

export function DateRangeExample() {
  const today = startOfToday()
  const [range, setRange] = React.useState<DateRange | undefined>({
    from: addDays(today, 2),
    to: addDays(today, 11),
  })

  const days =
    range?.from && range?.to ? differenceInCalendarDays(range.to, range.from) + 1 : 0

  return (
    <Calendar
      labels={{ labelNav: () => '选择起止日期 · 月份导航' }}
      mode="range"
      numberOfMonths={2}
      accent="accent"
      selected={range}
      onSelect={setRange}
      footer={
        range?.from && range?.to
          ? \`\${format(range.from, 'yyyy/MM/dd')} → \${format(range.to, 'yyyy/MM/dd')}（共 \${days} 天）\`
          : '选择起止日期'
      }
    />
  )
}`,
    },
    {
      id: 'presets-range',
      title: '快捷预设',
      description: 'month 受控，选预设后跳到区间的起始月。',
      align: 'center',
      surface: 'canvas',
      render: () => <CalendarPresetsDemo />,
      code: `import * as React from 'react'
import { endOfMonth, startOfMonth, startOfToday, subDays } from 'date-fns'
import { Calendar, type DateRange } from '@/components/ui/calendar'

export function PresetsCalendarExample() {
  const today = startOfToday()
  const [range, setRange] = React.useState<DateRange | undefined>({
    from: subDays(today, 6),
    to: today,
  })
  const [month, setMonth] = React.useState(today)

  const applyPreset = (from: Date, to: Date) => {
    setRange({ from, to })
    setMonth(from)
  }

  return (
    <div className="flex rounded-tile bg-glaze-n0 p-4 gap-4">
      <div className="flex flex-col gap-1.5">
        <button onClick={() => applyPreset(subDays(today, 6), today)}>最近 7 天</button>
        <button onClick={() => applyPreset(subDays(today, 29), today)}>最近 30 天</button>
        <button onClick={() => applyPreset(startOfMonth(today), endOfMonth(today))}>本月</button>
      </div>
      <Calendar
        labels={{ labelNav: () => '快捷日期范围 · 月份导航' }}
        surface="embedded"
        accent="accent"
        mode="range"
        numberOfMonths={2}
        month={month}
        onMonthChange={setMonth}
        selected={range}
        onSelect={setRange}
      />
    </div>
  )
}`,
    },
    {
      id: 'multiple-dates',
      title: '多选日期',
      align: 'center',
      surface: 'canvas',
      render: () => <CalendarMultipleDemo />,
      code: `import * as React from 'react'
import { addDays, format, startOfToday } from 'date-fns'
import { Calendar } from '@/components/ui/calendar'

export function MultipleDatesExample() {
  const today = startOfToday()
  const [dates, setDates] = React.useState<Date[] | undefined>([
    today,
    addDays(today, 2),
    addDays(today, 5),
  ])

  return (
    <Calendar
      labels={{ labelNav: () => '选择多个日期 · 月份导航' }}
      mode="multiple"
      max={5}
      accent="accent"
      selected={dates}
      onSelect={setDates}
      footer={\`已选 \${dates?.length ?? 0} / 5 天：\${(dates ?? []).map((d) => format(d, 'MM/dd')).join('、')}\`}
    />
  )
}`,
    },
    {
      id: 'dropdown-navigation',
      title: '年月下拉',
      description: 'captionLayout="dropdown" 开启下拉，startMonth、endMonth 限定可选范围。',
      align: 'center',
      surface: 'canvas',
      render: () => <CalendarDropdownDemo />,
      code: `import * as React from 'react'
import { Calendar } from '@/components/ui/calendar'

export function DropdownCaptionExample() {
  const [date, setDate] = React.useState<Date | undefined>(new Date(1998, 7, 18))

  return (
    <Calendar
      labels={{ labelNav: () => '选择月份和年份 · 月份导航' }}
      mode="single"
      captionLayout="dropdown"
      accent="accent"
      selected={date}
      onSelect={setDate}
      defaultMonth={date}
      startMonth={new Date(1980, 0)}
      endMonth={new Date(2035, 11)}
    />
  )
}`,
    },
    {
      id: 'date-picker-popover',
      title: '日期选择器',
      description: 'Calendar 设 surface="embedded" 后放进 Popover。',
      align: 'center',
      surface: 'canvas',
      render: () => <CalendarPopoverPickerDemo />,
      code: `import * as React from 'react'
import { format } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import { CalendarBlankIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

export function DatePickerExample() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button variant="secondary">
            <CalendarBlankIcon size={16} />
            <span dir="auto">{date ? format(date, 'yyyy 年 M 月 d 日', { locale: zhCN }) : '选择日期'}</span>
          </Button>
        }
      />
      <PopoverContent align="start" className="w-auto p-3.5">
        <Calendar
          labels={{ labelNav: () => '选择日期 · 月份导航' }}
          surface="embedded"
          size="sm"
          mode="single"
          selected={date}
          onSelect={setDate}
        />
      </PopoverContent>
    </Popover>
  )
}`,
    },
    {
      id: 'disabled-and-constraints',
      title: '禁用日期',
      description: 'disabled 可传日期、范围或星期几；min、max 限制区间天数。',
      align: 'center',
      surface: 'canvas',
      render: () => <CalendarDisabledDemo />,
      code: `import * as React from 'react'
import { addDays, startOfToday } from 'date-fns'
import { Calendar, type DateRange } from '@/components/ui/calendar'

export function DisabledDatesExample() {
  const today = startOfToday()
  const [range, setRange] = React.useState<DateRange | undefined>()

  return (
    <Calendar
      labels={{ labelNav: () => '可选日期 · 月份导航' }}
      mode="range"
      accent="accent"
      min={2}
      max={7}
      excludeDisabled
      disabled={[
        { before: today },
        { dayOfWeek: [0, 6] },
        addDays(today, 4),
      ]}
      selected={range}
      onSelect={setRange}
    />
  )
}`,
    },
    {
      id: 'accents-and-sizes',
      title: '颜色与尺寸',
      align: 'center',
      surface: 'canvas',
      render: () => <CalendarThemesDemo />,
      code: `import { Calendar } from '@/components/ui/calendar'

export function AccentAndSizeExample() {
  return (
    <Calendar
      labels={{ labelNav: () => '日历主题 · 月份导航' }}
      mode="range"
      accent="sky"
      size="lg"
      surface="soft"
    />
  )
}`,
    },
    {
      id: 'week-numbers-and-locale',
      title: '周数与多语言',
      align: 'center',
      surface: 'canvas',
      render: () => <CalendarLocaleWeekDemo />,
      code: `import * as React from 'react'
import { enUS } from 'date-fns/locale'
import { Calendar } from '@/components/ui/calendar'

export function LocaleWeekExample() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())

  return (
    <Calendar
      labels={{ labelNav: () => '周数和语言 · 月份导航' }}
      mode="single"
      accent="accent"
      locale={enUS}
      showWeekNumber
      ISOWeek
      selected={date}
      onSelect={setDate}
    />
  )
}`,
    },
    {
      id: 'custom-day-button',
      title: '自定义单元格',
      align: 'start',
      surface: 'canvas',
      render: () => <CalendarCustomCellsDemo />,
      code: `import { Calendar, CalendarDayButton } from '@/components/ui/calendar'

export function PriceCalendarExample() {
  return (
    <Calendar
      labels={{ labelNav: () => '每日价格 · 月份导航' }}
      mode="range"
      size="lg"
      accent="accent"
      showTodayDot={false}
      components={{
        DayButton: ({ day, modifiers, children, ...props }) => (
          <CalendarDayButton
            day={day}
            modifiers={modifiers}
            showTodayDot={false}
            className="gap-0.5 rounded-inner"
            {...props}
            aria-label={modifiers.outside ? props['aria-label'] : day.date.getDate() + '¥580 · ' + props['aria-label']}
          >
            <span>{children}</span>
            {!modifiers.outside && (
              <span className="font-glaze-mono text-2xs font-medium">¥580</span>
            )}
          </CalendarDayButton>
        ),
      }}
    />
  )
}`,
    },
    {
      id: 'form-integration',
      title: '表单集成',
      description: '选完日期后调用 field.handleChange 和 field.handleBlur 触发校验。',
      align: 'center',
      surface: 'canvas',
      render: () => <CalendarFormDemo />,
      code: `import { differenceInCalendarDays, format, startOfToday } from 'date-fns'
import { Button } from '@/components/ui/button'
import { Calendar, type DateRange } from '@/components/ui/calendar'
import { Form, FormItem, FormLabel, FormMessage, FormSubmit, useForm } from '@/components/ui/form'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

export function TripFormExample() {
  const form = useForm({
    defaultValues: { tripRange: undefined as DateRange | undefined },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <Form form={form}>
      <form.Field
        name="tripRange"
        validators={{
          onChange: ({ value }) => {
            if (!value?.from || !value?.to) return '请选择出发和返程日期'
            if (differenceInCalendarDays(value.to, value.from) > 14) return '行程不能超过 15 天'
            return undefined
          },
        }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>行程日期</FormLabel>
            <Popover>
              <PopoverTrigger
                render={
                  <Button type="button" variant="secondary">
                    {field.state.value?.from && field.state.value?.to
                      ? \`\${format(field.state.value.from, 'yyyy/MM/dd')} → \${format(field.state.value.to, 'yyyy/MM/dd')}\`
                      : '选择行程日期'}
                  </Button>
                }
              />
              <PopoverContent align="start" className="w-auto p-3.5">
                <Calendar
                  labels={{ labelNav: () => '行程日期 · 月份导航' }}
                  surface="embedded"
                  size="sm"
                  mode="range"
                  disabled={{ before: startOfToday() }}
                  selected={field.state.value}
                  onSelect={(next) => {
                    field.handleChange(next)
                    field.handleBlur()
                  }}
                />
              </PopoverContent>
            </Popover>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>
      <FormSubmit>提交</FormSubmit>
    </Form>
  )
}`,
    },
    {
      id: 'nav-and-display-options',
      title: '导航排布与显示选项',
      description: 'navLayout="around" 将翻月按钮放于标题两侧；showOutsideDays={false} 隐藏邻月日期，weekStartsOn={0} 改为周日起始。',
      align: 'center',
      surface: 'canvas',
      render: () => (
        <Calendar
          labels={{ labelNav: () => '导航布局 · 月份导航' }}
          mode="single"
          accent="accent"
          navLayout="around"
          showOutsideDays={false}
          weekStartsOn={0}
          defaultMonth={new Date(2026, 10, 1)}
        />
      ),
      code: `import { Calendar } from '@/components/ui/calendar'

export function NavOptionsExample() {
  return (
    <Calendar
      labels={{ labelNav: () => '导航布局 · 月份导航' }}
      mode="single"
      accent="accent"
      navLayout="around"
      showOutsideDays={false}
      weekStartsOn={0}
    />
  )
}`,
    },
  ],
}

export default demo
