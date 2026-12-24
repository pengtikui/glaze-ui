import * as React from 'react'
import {
  type DateRange,
  MonthPicker,
  MonthPickerCalendar,
  MonthPickerCell,
  MonthPickerClear,
  MonthPickerContent,
  MonthPickerGrid,
  MonthPickerHeader,
  MonthPickerNext,
  MonthPickerPreset,
  MonthPickerPresets,
  MonthPickerPrevious,
  MonthPickerTitle,
  MonthPickerTrigger,
  MonthPickerValue,
  MonthRangePicker,
} from '@/components/ui/month-picker'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function MonthPickerHeroDemo() {
  return (
    <MonthPicker defaultValue={new Date(2026, 11, 1)}>
      <MonthPickerTrigger className="w-48" />
      <MonthPickerContent>
        <MonthPickerCalendar />
      </MonthPickerContent>
    </MonthPicker>
  )
}

function MonthPickerInlineDemo() {
  const [month, setMonth] = React.useState<Date | null>(new Date(2026, 11, 1))

  return (
    <MonthPicker value={month} onValueChange={setMonth}>
      <MonthPickerCalendar surface="card" size="md" />
    </MonthPicker>
  )
}

function MonthRangePickerDemo() {
  const [range, setRange] = React.useState<DateRange | null>({
    from: new Date(2026, 6, 1),
    to: new Date(2026, 11, 31),
  })

  return (
    <MonthRangePicker value={range} onValueChange={setRange}>
      <MonthPickerTrigger className="w-72">
        <MonthPickerValue placeholder="选择统计区间" />
      </MonthPickerTrigger>
      <MonthPickerContent>
        <MonthPickerCalendar />
        <MonthPickerPresets>
          <MonthPickerPreset value={{ from: new Date(2026, 9, 1), to: new Date(2026, 11, 31) }}>
            近三个月
          </MonthPickerPreset>
          <MonthPickerPreset value={{ from: new Date(2026, 0, 1), to: new Date(2026, 11, 31) }}>
            今年
          </MonthPickerPreset>
          <MonthPickerClear className="ml-auto" />
        </MonthPickerPresets>
      </MonthPickerContent>
    </MonthRangePicker>
  )
}

const BILLS = [286, 241, 263, 198, 204, 231, 342, 358, 276, 219, 247, 305]

function MonthPickerBillsDemo() {
  return (
    <MonthPicker defaultValue={new Date(2026, 11, 1)}>
      <MonthPickerCalendar surface="card" className="w-full max-w-md">
        <MonthPickerHeader>
          <span className="text-base font-semibold">电费账单</span>
          <div className="flex items-center">
            <MonthPickerPrevious />
            <MonthPickerTitle />
            <MonthPickerNext />
          </div>
        </MonthPickerHeader>
        <MonthPickerGrid columns={4}>
          {(month) => (
            <MonthPickerCell value={month} className="h-14 gap-0.5">
              {month.getMonth() + 1} 月
              <span className="text-xs font-normal opacity-70">¥{BILLS[month.getMonth()]}</span>
            </MonthPickerCell>
          )}
        </MonthPickerGrid>
      </MonthPickerCalendar>
    </MonthPicker>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    minHeight: 160,
    render: () => <MonthPickerHeroDemo />,
    code: `import {
  MonthPicker,
  MonthPickerCalendar,
  MonthPickerContent,
  MonthPickerTrigger,
} from '@/components/ui/month-picker'

export function Example() {
  return (
    <MonthPicker defaultValue={new Date(2026, 11, 1)}>
      <MonthPickerTrigger className="w-48" />
      <MonthPickerContent>
        <MonthPickerCalendar />
      </MonthPickerContent>
    </MonthPicker>
  )
}`,
  },
  examples: [
    {
      id: 'inline',
      title: '放在页面上',
      description: '不写 MonthPickerContent，日历就一直显示。',
      surface: 'canvas',
      minHeight: 340,
      render: () => <MonthPickerInlineDemo />,
      code: `import * as React from 'react'
import { MonthPicker, MonthPickerCalendar } from '@/components/ui/month-picker'

export function Example() {
  const [month, setMonth] = React.useState<Date | null>(new Date(2026, 11, 1))

  return (
    <MonthPicker value={month} onValueChange={setMonth}>
      <MonthPickerCalendar surface="card" size="md" />
    </MonthPicker>
  )
}`,
    },
    {
      id: 'range',
      title: '选起止月份',
      description: '换成 MonthRangePicker，其余部件不变。',
      minHeight: 160,
      render: () => <MonthRangePickerDemo />,
      code: `import * as React from 'react'
import {
  type DateRange,
  MonthPickerCalendar,
  MonthPickerClear,
  MonthPickerContent,
  MonthPickerPreset,
  MonthPickerPresets,
  MonthPickerTrigger,
  MonthPickerValue,
  MonthRangePicker,
} from '@/components/ui/month-picker'

export function Example() {
  const [range, setRange] = React.useState<DateRange | null>({
    from: new Date(2026, 6, 1),
    to: new Date(2026, 11, 31),
  })

  return (
    <MonthRangePicker value={range} onValueChange={setRange}>
      <MonthPickerTrigger className="w-72">
        <MonthPickerValue placeholder="选择统计区间" />
      </MonthPickerTrigger>
      <MonthPickerContent>
        <MonthPickerCalendar />
        <MonthPickerPresets>
          <MonthPickerPreset value={{ from: new Date(2026, 9, 1), to: new Date(2026, 11, 31) }}>
            近三个月
          </MonthPickerPreset>
          <MonthPickerPreset value={{ from: new Date(2026, 0, 1), to: new Date(2026, 11, 31) }}>
            今年
          </MonthPickerPreset>
          <MonthPickerClear className="ml-auto" />
        </MonthPickerPresets>
      </MonthPickerContent>
    </MonthRangePicker>
  )
}`,
    },
    {
      id: 'custom-cells',
      title: '改布局和单元格',
      description: 'MonthPickerCalendar 里放自己的部件；MonthPickerGrid 接收函数，逐月返回单元格。',
      surface: 'canvas',
      minHeight: 400,
      render: () => <MonthPickerBillsDemo />,
      code: `import {
  MonthPicker,
  MonthPickerCalendar,
  MonthPickerCell,
  MonthPickerGrid,
  MonthPickerHeader,
  MonthPickerNext,
  MonthPickerPrevious,
  MonthPickerTitle,
} from '@/components/ui/month-picker'

const BILLS = [286, 241, 263, 198, 204, 231, 342, 358, 276, 219, 247, 305]

export function Example() {
  return (
    <MonthPicker defaultValue={new Date(2026, 11, 1)}>
      <MonthPickerCalendar surface="card" className="w-full max-w-md">
        <MonthPickerHeader>
          <span className="text-base font-semibold">电费账单</span>
          <div className="flex items-center">
            <MonthPickerPrevious />
            <MonthPickerTitle />
            <MonthPickerNext />
          </div>
        </MonthPickerHeader>
        <MonthPickerGrid columns={4}>
          {(month) => (
            <MonthPickerCell value={month} className="h-14 gap-0.5">
              {month.getMonth() + 1} 月
              <span className="text-xs font-normal opacity-70">¥{BILLS[month.getMonth()]}</span>
            </MonthPickerCell>
          )}
        </MonthPickerGrid>
      </MonthPickerCalendar>
    </MonthPicker>
  )
}`,
    },
  ],
}

export default demo
