import * as React from 'react'
import { addDays } from 'date-fns'
import {
  DatePicker,
  DatePickerCalendar,
  DatePickerClear,
  DatePickerContent,
  DatePickerPreset,
  DatePickerPresets,
  DatePickerTrigger,
  DatePickerValue,
  DateRangePicker,
  type DateRange,
} from '@/components/ui/date-picker'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function DatePickerSingleDemo() {
  const [date, setDate] = React.useState<Date | null>(new Date(2026, 10, 18))
  return (
    <DatePicker value={date} onValueChange={setDate}>
      <DatePickerTrigger className="w-56">
        <DatePickerValue placeholder="选择发布日期" />
      </DatePickerTrigger>
      <DatePickerContent>
        <DatePickerCalendar />
        <DatePickerPresets>
          <DatePickerPreset value={new Date(2026, 10, 18)}>今天</DatePickerPreset>
          <DatePickerPreset value={addDays(new Date(2026, 10, 18), 7)}>一周后</DatePickerPreset>
          <DatePickerClear className="ml-auto" />
        </DatePickerPresets>
      </DatePickerContent>
    </DatePicker>
  )
}

function DateRangePickerDemo() {
  const [range, setRange] = React.useState<DateRange | null>({
    from: new Date(2026, 10, 10),
    to: new Date(2026, 10, 24),
  })
  const anchor = new Date(2026, 10, 29)
  return (
    <DateRangePicker value={range} onValueChange={setRange}>
      <DatePickerTrigger className="w-72">
        <DatePickerValue placeholder="选择统计区间" />
      </DatePickerTrigger>
      <DatePickerContent>
        <DatePickerCalendar />
        <DatePickerPresets>
          <DatePickerPreset value={{ from: addDays(anchor, -6), to: anchor }}>近 7 天</DatePickerPreset>
          <DatePickerPreset value={{ from: addDays(anchor, -29), to: anchor }}>近 30 天</DatePickerPreset>
          <DatePickerClear className="ml-auto" />
        </DatePickerPresets>
      </DatePickerContent>
    </DateRangePicker>
  )
}

function DatePickerInlineDemo() {
  const [date, setDate] = React.useState<Date | null>(new Date(2026, 10, 18))
  return (
    <DatePicker value={date} onValueChange={setDate}>
      <div className="flex flex-col items-center gap-3">
        <DatePickerCalendar surface="card" size="md" />
        <div className="flex h-7 items-center gap-1 text-sm">
          <DatePickerValue />
          <DatePickerClear />
        </div>
      </div>
    </DatePicker>
  )
}

function DatePickerConstraintsDemo() {
  const [date, setDate] = React.useState<Date | null>(new Date(2026, 10, 20))
  return (
    <DatePicker
      value={date}
      onValueChange={setDate}
      format="yyyy年MM月dd日"
      closeOnSelect={false}
    >
      <DatePickerTrigger className="w-60">
        <DatePickerValue placeholder="选择排期日期" />
      </DatePickerTrigger>
      <DatePickerContent>
        <DatePickerCalendar
          numberOfMonths={2}
          showOutsideDays={false}
          disabled={{ before: new Date(2026, 10, 15) }}
        />
        <DatePickerPresets>
          <DatePickerPreset value={new Date(2026, 10, 18)}>今天</DatePickerPreset>
          <DatePickerPreset value={addDays(new Date(2026, 10, 18), 14)}>两周后</DatePickerPreset>
          <DatePickerClear className="ml-auto" />
        </DatePickerPresets>
      </DatePickerContent>
    </DatePicker>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <DatePickerSingleDemo />,
    code: `import * as React from 'react'
import {
  DatePicker,
  DatePickerCalendar,
  DatePickerClear,
  DatePickerContent,
  DatePickerPreset,
  DatePickerPresets,
  DatePickerTrigger,
  DatePickerValue,
} from '@/components/ui/date-picker'

export function Example() {
  const [date, setDate] = React.useState<Date | null>(new Date())
  return (
    <DatePicker value={date} onValueChange={setDate}>
      <DatePickerTrigger className="w-56">
        <DatePickerValue placeholder="选择发布日期" />
      </DatePickerTrigger>
      <DatePickerContent>
        <DatePickerCalendar />
        <DatePickerPresets>
          <DatePickerPreset value={new Date()}>今天</DatePickerPreset>
          <DatePickerClear className="ml-auto" />
        </DatePickerPresets>
      </DatePickerContent>
    </DatePicker>
  )
}`,
  },
  examples: [
    {
      id: 'date-range',
      title: '日期区间与预设',
      render: () => <DateRangePickerDemo />,
      code: `import * as React from 'react'
import { addDays } from 'date-fns'
import {
  DatePickerCalendar,
  DatePickerClear,
  DatePickerContent,
  DatePickerPreset,
  DatePickerPresets,
  DatePickerTrigger,
  DatePickerValue,
  DateRangePicker,
  type DateRange,
} from '@/components/ui/date-picker'

export function Example() {
  const [range, setRange] = React.useState<DateRange | null>(null)
  const today = new Date()
  return (
    <DateRangePicker value={range} onValueChange={setRange}>
      <DatePickerTrigger className="w-72">
        <DatePickerValue placeholder="选择统计区间" />
      </DatePickerTrigger>
      <DatePickerContent>
        <DatePickerCalendar />
        <DatePickerPresets>
          <DatePickerPreset value={{ from: addDays(today, -6), to: today }}>近 7 天</DatePickerPreset>
          <DatePickerPreset value={{ from: addDays(today, -29), to: today }}>近 30 天</DatePickerPreset>
          <DatePickerClear className="ml-auto" />
        </DatePickerPresets>
      </DatePickerContent>
    </DateRangePicker>
  )
}`,
    },
    {
      id: 'inline',
      title: '放在页面上',
      description: '不写 DatePickerContent，日历就一直显示；其余部件可以放在任意位置。',
      surface: 'canvas',
      minHeight: 460,
      render: () => <DatePickerInlineDemo />,
      code: `import * as React from 'react'
import {
  DatePicker,
  DatePickerCalendar,
  DatePickerClear,
  DatePickerValue,
} from '@/components/ui/date-picker'

export function Example() {
  const [date, setDate] = React.useState<Date | null>(new Date(2026, 10, 18))
  return (
    <DatePicker value={date} onValueChange={setDate}>
      <div className="flex flex-col items-center gap-3">
        <DatePickerCalendar surface="card" size="md" />
        <div className="flex h-7 items-center gap-1 text-sm">
          <DatePickerValue />
          <DatePickerClear />
        </div>
      </div>
    </DatePicker>
  )
}`,
    },
    {
      id: 'format-and-constraints',
      title: '双月面板、自定义格式与禁用日期',
      description: 'format 设定显示格式，closeOnSelect={false} 选后不关闭；Calendar 的 props 都能写在 DatePickerCalendar 上。',
      render: () => <DatePickerConstraintsDemo />,
      code: `import * as React from 'react'
import { addDays } from 'date-fns'
import {
  DatePicker,
  DatePickerCalendar,
  DatePickerClear,
  DatePickerContent,
  DatePickerPreset,
  DatePickerPresets,
  DatePickerTrigger,
  DatePickerValue,
} from '@/components/ui/date-picker'

export function Example() {
  const [date, setDate] = React.useState<Date | null>(new Date(2026, 10, 20))
  return (
    <DatePicker
      value={date}
      onValueChange={setDate}
      format="yyyy年MM月dd日"
      closeOnSelect={false}
    >
      <DatePickerTrigger className="w-60">
        <DatePickerValue placeholder="选择排期日期" />
      </DatePickerTrigger>
      <DatePickerContent>
        <DatePickerCalendar
          numberOfMonths={2}
          showOutsideDays={false}
          disabled={{ before: new Date(2026, 10, 15) }}
        />
        <DatePickerPresets>
          <DatePickerPreset value={new Date(2026, 10, 18)}>今天</DatePickerPreset>
          <DatePickerPreset value={addDays(new Date(2026, 10, 18), 14)}>两周后</DatePickerPreset>
          <DatePickerClear className="ml-auto" />
        </DatePickerPresets>
      </DatePickerContent>
    </DatePicker>
  )
}`,
    },
    {
      id: 'surfaces-sizes-disabled',
      title: '底面、尺寸与禁用',
      description: 'DatePickerTrigger 支持 surface="white"、size="sm" / "md"；disabled 禁用整组选择器。',
      surface: 'canvas',
      minHeight: 150,
      render: () => (
        <div className="flex flex-wrap items-center gap-3">
          <DatePicker defaultValue={new Date(2026, 10, 18)}>
            <DatePickerTrigger surface="white" size="sm" className="w-48">
              <DatePickerValue />
            </DatePickerTrigger>
            <DatePickerContent>
              <DatePickerCalendar />
            </DatePickerContent>
          </DatePicker>
          <DatePicker defaultValue={new Date(2026, 10, 18)} disabled>
            <DatePickerTrigger surface="white" size="md" className="w-52">
              <DatePickerValue />
            </DatePickerTrigger>
            <DatePickerContent>
              <DatePickerCalendar />
            </DatePickerContent>
          </DatePicker>
        </div>
      ),
      code: `import {
  DatePicker,
  DatePickerCalendar,
  DatePickerContent,
  DatePickerTrigger,
  DatePickerValue,
} from '@/components/ui/date-picker'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <DatePicker defaultValue={new Date(2026, 10, 18)}>
        <DatePickerTrigger surface="white" size="sm" className="w-48">
          <DatePickerValue />
        </DatePickerTrigger>
        <DatePickerContent>
          <DatePickerCalendar />
        </DatePickerContent>
      </DatePicker>
      <DatePicker defaultValue={new Date(2026, 10, 18)} disabled>
        <DatePickerTrigger surface="white" size="md" className="w-52">
          <DatePickerValue />
        </DatePickerTrigger>
        <DatePickerContent>
          <DatePickerCalendar />
        </DatePickerContent>
      </DatePicker>
    </div>
  )
}`,
    },
  ],
}

export default demo
