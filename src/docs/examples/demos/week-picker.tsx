import * as React from 'react'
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

const demo: ComponentDemoGroup = {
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
}

export default demo
