import * as React from 'react'
import { ClockIcon } from '@phosphor-icons/react'
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { InputGroupAddon } from '@/components/ui/input'
import { TimeField, TimeFieldClear, TimeFieldSegments } from '@/components/ui/time-field'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function TimeFieldShiftDemo() {
  const [start, setStart] = React.useState<string | null>('09:00')
  const [end, setEnd] = React.useState<string | null>('17:30')
  const toMinutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5))
  const minutes = start && end ? (toMinutes(end) - toMinutes(start) + 1440) % 1440 : null

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="flex gap-3">
        <Field>
          <FieldLabel>上班</FieldLabel>
          <TimeField value={start} onValueChange={setStart} />
        </Field>
        <Field>
          <FieldLabel>下班</FieldLabel>
          <TimeField value={end} onValueChange={setEnd} />
        </Field>
      </div>
      <span className="text-sm text-glaze-n600">
        {minutes === null ? '未排班' : `共 ${Math.floor(minutes / 60)} 小时 ${minutes % 60} 分钟`}
      </span>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <Field className="max-w-56">
        <FieldLabel>提醒时间</FieldLabel>
        <TimeField defaultValue="09:30">
          <InputGroupAddon>
            <ClockIcon size={15} />
          </InputGroupAddon>
          <TimeFieldSegments />
          <TimeFieldClear />
        </TimeField>
      </Field>
    ),
    code: `import { ClockIcon } from '@phosphor-icons/react'
import { Field, FieldLabel } from '@/components/ui/field'
import { InputGroupAddon } from '@/components/ui/input'
import { TimeField, TimeFieldClear, TimeFieldSegments } from '@/components/ui/time-field'

export function Example() {
  return (
    <Field className="max-w-56">
      <FieldLabel>提醒时间</FieldLabel>
      <TimeField defaultValue="09:30">
        <InputGroupAddon>
          <ClockIcon size={15} />
        </InputGroupAddon>
        <TimeFieldSegments />
        <TimeFieldClear />
      </TimeField>
    </Field>
  )
}`,
  },
  examples: [
    {
      id: 'range',
      title: '限制范围',
      description: '超出 min 或 max 时显示 FieldError，min 晚于 max 表示跨过零点。',
      minHeight: 180,
      render: () => (
        <Field validationMode="onBlur" className="max-w-56">
          <FieldLabel>到店时间</FieldLabel>
          <TimeField name="arrival" min="10:00" max="21:30" defaultValue="18:00" required />
          <FieldDescription>10:00 – 21:30</FieldDescription>
          <FieldError match="rangeUnderflow">10:00 开门</FieldError>
          <FieldError match="rangeOverflow">21:30 停止接待</FieldError>
          <FieldError match="customError" />
        </Field>
      ),
      code: `import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { TimeField } from '@/components/ui/time-field'

export function Example() {
  return (
    <Field validationMode="onBlur" className="max-w-56">
      <FieldLabel>到店时间</FieldLabel>
      <TimeField name="arrival" min="10:00" max="21:30" defaultValue="18:00" required />
      <FieldDescription>10:00 – 21:30</FieldDescription>
      <FieldError match="rangeUnderflow">10:00 开门</FieldError>
      <FieldError match="rangeOverflow">21:30 停止接待</FieldError>
      <FieldError match="customError" />
    </Field>
  )
}`,
    },
    {
      id: 'hour-cycle',
      title: '12 小时制',
      description: 'locale 决定上午、下午的写法和位置，值始终是 24 小时制。',
      render: () => (
        <div className="flex flex-wrap gap-3">
          <TimeField
            aria-label="会议时间"
            hourCycle={12}
            defaultValue="15:30"
            className="w-40"
          />
          <TimeField
            aria-label="Meeting time"
            hourCycle={12}
            locale="en-US"
            defaultValue="15:30"
            className="w-40"
          />
        </div>
      ),
      code: `import { TimeField } from '@/components/ui/time-field'

export function Example() {
  return (
    <div className="flex flex-wrap gap-3">
      <TimeField aria-label="会议时间" hourCycle={12} defaultValue="15:30" className="w-40" />
      <TimeField
        aria-label="Meeting time"
        hourCycle={12}
        locale="en-US"
        defaultValue="15:30"
        className="w-40"
      />
    </div>
  )
}`,
    },
    {
      id: 'seconds',
      title: '精确到秒',
      render: () => (
        <TimeField
          aria-label="剪辑起点"
          granularity="second"
          defaultValue="00:12:45"
          className="w-36"
        />
      ),
      code: `import { TimeField } from '@/components/ui/time-field'

export function Example() {
  return (
    <TimeField
      aria-label="剪辑起点"
      granularity="second"
      defaultValue="00:12:45"
      className="w-36"
    />
  )
}`,
    },
    {
      id: 'controlled',
      title: '计算工时',
      description: '缺少任一部分时 onValueChange 收到 null。',
      render: () => <TimeFieldShiftDemo />,
      code: `import * as React from 'react'
import { Field, FieldLabel } from '@/components/ui/field'
import { TimeField } from '@/components/ui/time-field'

const toMinutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5))

export function Example() {
  const [start, setStart] = React.useState<string | null>('09:00')
  const [end, setEnd] = React.useState<string | null>('17:30')
  const minutes = start && end ? (toMinutes(end) - toMinutes(start) + 1440) % 1440 : null

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="flex gap-3">
        <Field>
          <FieldLabel>上班</FieldLabel>
          <TimeField value={start} onValueChange={setStart} />
        </Field>
        <Field>
          <FieldLabel>下班</FieldLabel>
          <TimeField value={end} onValueChange={setEnd} />
        </Field>
      </div>
      <span className="text-sm text-glaze-n600">
        {minutes === null ? '未排班' : \`共 \${Math.floor(minutes / 60)} 小时 \${minutes % 60} 分钟\`}
      </span>
    </div>
  )
}`,
    },
  ],
}

export default demo
