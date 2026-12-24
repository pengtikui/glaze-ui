import * as React from 'react'
import type { DateRange } from '@/components/ui/month-picker'
import {
  QuarterPicker,
  QuarterPickerCalendar,
  QuarterPickerContent,
  QuarterPickerTrigger,
  QuarterRangePicker,
} from '@/components/ui/quarter-picker'
import type { ComponentDemoGroup } from '@/docs/examples/types'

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

const demo: ComponentDemoGroup = {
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
}

export default demo
