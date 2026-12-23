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
import {
  QuarterPicker,
  QuarterPickerCalendar,
  QuarterPickerContent,
  QuarterPickerTrigger,
  QuarterRangePicker,
} from '@/components/ui/quarter-picker'
import { SegmentedControl } from '@/components/ui/segmented-control'
import {
  WeekPicker,
  WeekPickerCalendar,
  WeekPickerClear,
  WeekPickerContent,
  WeekPickerPreset,
  WeekPickerPresets,
  WeekPickerTrigger,
  WeekPickerValue,
  WeekRangePicker,
} from '@/components/ui/week-picker'
import {
  YearPicker,
  YearPickerCalendar,
  YearPickerContent,
  YearPickerTrigger,
} from '@/components/ui/year-picker'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function WeekPickerHeroDemo() {
  return (
    <WeekPicker defaultValue={new Date(2026, 11, 21)}>
      <WeekPickerTrigger className="w-52" />
      <WeekPickerContent>
        <WeekPickerCalendar />
      </WeekPickerContent>
    </WeekPicker>
  )
}

function WeekPickerInlineDemo() {
  const [week, setWeek] = React.useState<Date | null>(new Date(2026, 11, 21))

  return (
    <WeekPicker value={week} onValueChange={setWeek}>
      <div className="flex flex-col items-center gap-3">
        <WeekPickerCalendar surface="card" size="md" />
        <WeekPickerValue className="text-sm" />
      </div>
    </WeekPicker>
  )
}

function WeekRangePickerDemo() {
  return (
    <WeekRangePicker defaultValue={{ from: new Date(2026, 10, 30), to: new Date(2026, 11, 27) }}>
      <WeekPickerTrigger className="w-80" />
      <WeekPickerContent>
        <WeekPickerCalendar />
        <WeekPickerPresets>
          <WeekPickerPreset value={{ from: new Date(2026, 11, 14), to: new Date(2026, 11, 27) }}>
            近两周
          </WeekPickerPreset>
          <WeekPickerPreset value={{ from: new Date(2026, 10, 30), to: new Date(2026, 11, 27) }}>
            近四周
          </WeekPickerPreset>
          <WeekPickerClear className="ml-auto" />
        </WeekPickerPresets>
      </WeekPickerContent>
    </WeekRangePicker>
  )
}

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

function QuarterPickerHeroDemo() {
  return (
    <QuarterPicker defaultValue={new Date(2026, 9, 1)}>
      <QuarterPickerTrigger className="w-52" />
      <QuarterPickerContent>
        <QuarterPickerCalendar />
      </QuarterPickerContent>
    </QuarterPicker>
  )
}

function QuarterRangePickerDemo() {
  const [range, setRange] = React.useState<DateRange | null>({
    from: new Date(2026, 3, 1),
    to: new Date(2026, 8, 30),
  })

  return (
    <QuarterRangePicker value={range} onValueChange={setRange} accent="aqua">
      <QuarterPickerCalendar surface="card" size="md" />
    </QuarterRangePicker>
  )
}

function YearPickerHeroDemo() {
  return (
    <YearPicker defaultValue={new Date(2026, 0, 1)}>
      <YearPickerTrigger className="w-40" />
      <YearPickerContent>
        <YearPickerCalendar />
      </YearPickerContent>
    </YearPicker>
  )
}

function YearPickerDisabledDemo() {
  return (
    <YearPicker defaultValue={new Date(2024, 0, 1)}>
      <YearPickerCalendar surface="card" size="md" disabled={{ after: new Date(2026, 11, 31) }} />
    </YearPicker>
  )
}

const UNITS = [
  { value: 'week', label: '周' },
  { value: 'month', label: '月' },
  { value: 'quarter', label: '季度' },
  { value: 'year', label: '年' },
]

function ReportPeriodDemo() {
  const [unit, setUnit] = React.useState('month')
  const [date, setDate] = React.useState<Date | null>(new Date(2026, 11, 24))
  const picker = { value: date, onValueChange: setDate }

  return (
    <div className="flex flex-col items-center gap-3">
      <SegmentedControl aria-label="时间单位" options={UNITS} value={unit} onValueChange={setUnit} />
      {unit === 'week' && (
        <WeekPicker {...picker}>
          <WeekPickerTrigger className="w-56" />
          <WeekPickerContent>
            <WeekPickerCalendar />
          </WeekPickerContent>
        </WeekPicker>
      )}
      {unit === 'month' && (
        <MonthPicker {...picker}>
          <MonthPickerTrigger className="w-56" />
          <MonthPickerContent>
            <MonthPickerCalendar />
          </MonthPickerContent>
        </MonthPicker>
      )}
      {unit === 'quarter' && (
        <QuarterPicker {...picker}>
          <QuarterPickerTrigger className="w-56" />
          <QuarterPickerContent>
            <QuarterPickerCalendar />
          </QuarterPickerContent>
        </QuarterPicker>
      )}
      {unit === 'year' && (
        <YearPicker {...picker}>
          <YearPickerTrigger className="w-56" />
          <YearPickerContent>
            <YearPickerCalendar />
          </YearPickerContent>
        </YearPicker>
      )}
    </div>
  )
}

export const DATE_PICKERS_DEMOS: Record<string, ComponentDemoGroup> = {
  'week-picker': {
    hero: {
      minHeight: 160,
      render: () => <WeekPickerHeroDemo />,
      code: `import {
  WeekPicker,
  WeekPickerCalendar,
  WeekPickerContent,
  WeekPickerTrigger,
} from '@/components/ui/week-picker'

export function Example() {
  return (
    <WeekPicker defaultValue={new Date(2026, 11, 21)}>
      <WeekPickerTrigger className="w-52" />
      <WeekPickerContent>
        <WeekPickerCalendar />
      </WeekPickerContent>
    </WeekPicker>
  )
}`,
    },
    examples: [
      {
        id: 'inline',
        title: '放在页面上',
        surface: 'canvas',
        minHeight: 460,
        render: () => <WeekPickerInlineDemo />,
        code: `import * as React from 'react'
import { WeekPicker, WeekPickerCalendar, WeekPickerValue } from '@/components/ui/week-picker'

export function Example() {
  const [week, setWeek] = React.useState<Date | null>(new Date(2026, 11, 21))

  return (
    <WeekPicker value={week} onValueChange={setWeek}>
      <div className="flex flex-col items-center gap-3">
        <WeekPickerCalendar surface="card" size="md" />
        <WeekPickerValue className="text-sm" />
      </div>
    </WeekPicker>
  )
}`,
      },
      {
        id: 'range',
        title: '选起止周',
        description: '换成 WeekRangePicker，其余部件不变。',
        minHeight: 160,
        render: () => <WeekRangePickerDemo />,
        code: `import {
  WeekPickerCalendar,
  WeekPickerClear,
  WeekPickerContent,
  WeekPickerPreset,
  WeekPickerPresets,
  WeekPickerTrigger,
  WeekRangePicker,
} from '@/components/ui/week-picker'

export function Example() {
  return (
    <WeekRangePicker defaultValue={{ from: new Date(2026, 10, 30), to: new Date(2026, 11, 27) }}>
      <WeekPickerTrigger className="w-80" />
      <WeekPickerContent>
        <WeekPickerCalendar />
        <WeekPickerPresets>
          <WeekPickerPreset value={{ from: new Date(2026, 11, 14), to: new Date(2026, 11, 27) }}>
            近两周
          </WeekPickerPreset>
          <WeekPickerPreset value={{ from: new Date(2026, 10, 30), to: new Date(2026, 11, 27) }}>
            近四周
          </WeekPickerPreset>
          <WeekPickerClear className="ml-auto" />
        </WeekPickerPresets>
      </WeekPickerContent>
    </WeekRangePicker>
  )
}`,
      },
    ],
  },
  'month-picker': {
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
  },
  'quarter-picker': {
    hero: {
      minHeight: 160,
      render: () => <QuarterPickerHeroDemo />,
      code: `import {
  QuarterPicker,
  QuarterPickerCalendar,
  QuarterPickerContent,
  QuarterPickerTrigger,
} from '@/components/ui/quarter-picker'

export function Example() {
  return (
    <QuarterPicker defaultValue={new Date(2026, 9, 1)}>
      <QuarterPickerTrigger className="w-52" />
      <QuarterPickerContent>
        <QuarterPickerCalendar />
      </QuarterPickerContent>
    </QuarterPicker>
  )
}`,
    },
    examples: [
      {
        id: 'range',
        title: '选起止季度',
        description: 'QuarterRangePicker 点两次选定起止。',
        surface: 'canvas',
        minHeight: 300,
        render: () => <QuarterRangePickerDemo />,
        code: `import * as React from 'react'
import { type DateRange, QuarterPickerCalendar, QuarterRangePicker } from '@/components/ui/quarter-picker'

export function Example() {
  const [range, setRange] = React.useState<DateRange | null>({
    from: new Date(2026, 3, 1),
    to: new Date(2026, 8, 30),
  })

  return (
    <QuarterRangePicker value={range} onValueChange={setRange} accent="aqua">
      <QuarterPickerCalendar surface="card" size="md" />
    </QuarterRangePicker>
  )
}`,
      },
    ],
  },
  'year-picker': {
    hero: {
      minHeight: 160,
      render: () => <YearPickerHeroDemo />,
      code: `import {
  YearPicker,
  YearPickerCalendar,
  YearPickerContent,
  YearPickerTrigger,
} from '@/components/ui/year-picker'

export function Example() {
  return (
    <YearPicker defaultValue={new Date(2026, 0, 1)}>
      <YearPickerTrigger className="w-40" />
      <YearPickerContent>
        <YearPickerCalendar />
      </YearPickerContent>
    </YearPicker>
  )
}`,
    },
    examples: [
      {
        id: 'disabled',
        title: '不能选的年份',
        description: 'disabled 接受日期、区间或函数，这里只能选到今年。',
        surface: 'canvas',
        minHeight: 340,
        render: () => <YearPickerDisabledDemo />,
        code: `import { YearPicker, YearPickerCalendar } from '@/components/ui/year-picker'

export function Example() {
  return (
    <YearPicker defaultValue={new Date(2024, 0, 1)}>
      <YearPickerCalendar surface="card" size="md" disabled={{ after: new Date(2026, 11, 31) }} />
    </YearPicker>
  )
}`,
      },
      {
        id: 'switch-unit',
        title: '按周、月、季度或年切换',
        description: '几个选择器共用同一个日期，切换后还停在原来的时间。',
        minHeight: 200,
        render: () => <ReportPeriodDemo />,
        code: `import * as React from 'react'
import {
  MonthPicker,
  MonthPickerCalendar,
  MonthPickerContent,
  MonthPickerTrigger,
} from '@/components/ui/month-picker'
import {
  QuarterPicker,
  QuarterPickerCalendar,
  QuarterPickerContent,
  QuarterPickerTrigger,
} from '@/components/ui/quarter-picker'
import { SegmentedControl } from '@/components/ui/segmented-control'
import {
  WeekPicker,
  WeekPickerCalendar,
  WeekPickerContent,
  WeekPickerTrigger,
} from '@/components/ui/week-picker'
import {
  YearPicker,
  YearPickerCalendar,
  YearPickerContent,
  YearPickerTrigger,
} from '@/components/ui/year-picker'

const UNITS = [
  { value: 'week', label: '周' },
  { value: 'month', label: '月' },
  { value: 'quarter', label: '季度' },
  { value: 'year', label: '年' },
]

export function Example() {
  const [unit, setUnit] = React.useState('month')
  const [date, setDate] = React.useState<Date | null>(new Date(2026, 11, 24))
  const picker = { value: date, onValueChange: setDate }

  return (
    <div className="flex flex-col items-center gap-3">
      <SegmentedControl aria-label="时间单位" options={UNITS} value={unit} onValueChange={setUnit} />
      {unit === 'week' && (
        <WeekPicker {...picker}>
          <WeekPickerTrigger className="w-56" />
          <WeekPickerContent>
            <WeekPickerCalendar />
          </WeekPickerContent>
        </WeekPicker>
      )}
      {unit === 'month' && (
        <MonthPicker {...picker}>
          <MonthPickerTrigger className="w-56" />
          <MonthPickerContent>
            <MonthPickerCalendar />
          </MonthPickerContent>
        </MonthPicker>
      )}
      {unit === 'quarter' && (
        <QuarterPicker {...picker}>
          <QuarterPickerTrigger className="w-56" />
          <QuarterPickerContent>
            <QuarterPickerCalendar />
          </QuarterPickerContent>
        </QuarterPicker>
      )}
      {unit === 'year' && (
        <YearPicker {...picker}>
          <YearPickerTrigger className="w-56" />
          <YearPickerContent>
            <YearPickerCalendar />
          </YearPickerContent>
        </YearPicker>
      )}
    </div>
  )
}`,
      },
    ],
  },
}
