import * as React from 'react'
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
import type { ComponentDemoGroup } from '@/docs/examples/types'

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

const demo: ComponentDemoGroup = {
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
}

export default demo
