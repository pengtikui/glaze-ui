# TimeField

> Time of day typed one part at a time: hour, minute, and optional seconds.

- Install: `npx shadcn@latest add @glaze/time-field`
- Import from: `@/components/ui/time-field`
- Exports: `TimeField`, `TimeFieldSegments`, `TimeFieldSeparator`, `TimeFieldSegment`, `TimeFieldClear`
- Built on: `@base-ui/react/input` ([Base UI docs](https://base-ui.com/react/components/input.md))
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/controllable`, `@glaze/input`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/time-field.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/time-field-demo.json

## Usage

```tsx
import { ClockIcon } from '@phosphor-icons/react'
import { Field, FieldLabel } from '@/components/ui/field'
import { InputGroupAddon } from '@/components/ui/input'
import { TimeField, TimeFieldClear, TimeFieldSegments } from '@/components/ui/time-field'

export function Example() {
  return (
    <Field className="max-w-56">
      <FieldLabel>Reminder</FieldLabel>
      <TimeField defaultValue="09:30">
        <InputGroupAddon>
          <ClockIcon size={15} />
        </InputGroupAddon>
        <TimeFieldSegments />
        <TimeFieldClear />
      </TimeField>
    </Field>
  )
}
```

## Examples

### Limits

FieldError appears when the time is outside min and max. A min later than max runs past midnight.

```tsx
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { TimeField } from '@/components/ui/time-field'

export function Example() {
  return (
    <Field validationMode="onBlur" className="max-w-56">
      <FieldLabel>Arrival time</FieldLabel>
      <TimeField name="arrival" min="10:00" max="21:30" defaultValue="18:00" required />
      <FieldDescription>10:00 – 21:30</FieldDescription>
      <FieldError match="rangeUnderflow">Opens at 10:00</FieldError>
      <FieldError match="rangeOverflow">Last entry at 21:30</FieldError>
      <FieldError match="customError" />
    </Field>
  )
}
```

### 12-hour clock

locale decides the text and place of AM and PM. The value is always 24-hour.

```tsx
import { TimeField } from '@/components/ui/time-field'

export function Example() {
  return (
    <div className="flex flex-wrap gap-3">
      <TimeField aria-label="Meeting time (Chinese)" locale="zh-CN" hourCycle={12} defaultValue="15:30" className="w-40" />
      <TimeField
        aria-label="Meeting time"
        hourCycle={12}
        locale="en-US"
        defaultValue="15:30"
        className="w-40"
      />
    </div>
  )
}
```

### With seconds

```tsx
import { TimeField } from '@/components/ui/time-field'

export function Example() {
  return (
    <TimeField
      aria-label="Clip start"
      granularity="second"
      defaultValue="00:12:45"
      className="w-36"
    />
  )
}
```

### Working hours

onValueChange receives null while any part is missing.

```tsx
import * as React from 'react'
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
          <FieldLabel>Start</FieldLabel>
          <TimeField value={start} onValueChange={setStart} />
        </Field>
        <Field>
          <FieldLabel>End</FieldLabel>
          <TimeField value={end} onValueChange={setEnd} />
        </Field>
      </div>
      <span className="text-sm text-glaze-n600">
        {minutes === null ? 'No shift' : `${Math.floor(minutes / 60)} h ${minutes % 60} min in total`}
      </span>
    </div>
  )
}
```

## When to Use & Alternatives

- Opening hours, reminders, shifts, and other times of day typed on the keyboard
- The value is a 24-hour HH:mm string, and null until every part is filled

| Alternative | When to Choose It Instead |
| --- | --- |
| [DatePicker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/date-picker.md) | Picking a date or a date range |
| [Select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md) | Choosing from fixed time slots |
| [NumberField](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/number-field.md) | Entering a duration instead of a time of day |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `0–9` | Fill the current part, then move to the next one |
| `← / →` | Move to the previous or next part |
| `↑ / ↓` | Raise or lower the current part by one |
| `PageUp / PageDown` | Change the hour by 2, or minutes and seconds by 15 |
| `Home / End` | Set the lowest or highest value of the part |
| `A / P` | Set AM or PM while that part has focus |
| `Backspace` | Clear the current part, or move back when it is already empty |

## API Reference

### TimeField

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'defaultValue' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `string \| null` | — | Time as `HH:mm`, or `HH:mm:ss` with seconds; `null` while empty or incomplete |
| `defaultValue?` | `string \| null` | `null` | Initial time when uncontrolled |
| `onValueChange?` | `(value: string \| null, eventDetails: TimeFieldChangeEventDetails) => void` | — | Called with the new time, or `null` once a part is missing |
| `min?` | `string` | — | Earliest time. With `min` later than `max`, the range runs past midnight |
| `max?` | `string` | — | Latest time |
| `granularity?` | `'minute' \| 'second'` | `'minute'` | Smallest part to enter |
| `hourCycle?` | `12 \| 24` | `24` | 12-hour clock with AM / PM, or 24-hour clock; the value is always 24-hour |
| `locale?` | `string` | `'en-US'` | Decides the order of the parts and the AM / PM text |
| `name?` | `string` | — | Identifies the field when a form is submitted |
| `disabled?` | `boolean` | `false` | Disables the field |
| `readOnly?` | `boolean` | `false` | Makes the value read-only |
| `required?` | `boolean` | `false` | Requires a value before the form can be submitted |
| `surface?` | `InputSurface` | — | Background: soft on white cards, white on the page background |
| `size?` | `InputSize` | — | Height: sm 32px, md 40px |

### TimeFieldSegments

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### TimeFieldSeparator

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### TimeFieldSegment

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `part` | `TimeFieldPart` | — | Which part of the time to edit |

### TimeFieldClear

Also takes the props of [InputGroupButton](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md).

### Types

**`TimeParts`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `hour` | `number \| null` | Yes | 0–23. Stays below 12 until `period` is known |
| `minute` | `number \| null` | Yes | — |
| `second` | `number \| null` | Yes | — |
| `period` | `Period \| null` | Yes | — |

**`TimeFieldContextValue`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `parts` | `TimeParts` | Yes | — |
| `granularity` | `'minute' \| 'second'` | Yes | — |
| `hourCycle` | `12 \| 24` | Yes | — |
| `locale` | `string` | Yes | — |
| `disabled` | `boolean` | Yes | — |
| `readOnly` | `boolean` | Yes | — |
| `required` | `boolean` | Yes | — |
| `invalid` | `boolean` | Yes | — |
| `isEmpty` | `boolean` | Yes | — |
| `setParts` | `(next: TimeParts) => void` | Yes | — |
| `moveFocus` | `(from: HTMLElement, step: 1 \| -1) => void` | Yes | Moves focus to the segment before (-1) or after (1) |
| `focusFirst` | `() => void` | Yes | — |

- `TimeFieldPart` = `'hour' \| 'minute' \| 'second' \| 'period'`
- `TimeFieldChangeEventDetails` = `BaseInput.ChangeEventDetails`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-focused` | Present while any part has focus |
| `data-filled` | Present when the time is complete |
| `data-invalid` | Present when out of range, incomplete, or invalid in a Field |
| `data-disabled` | Present when disabled |
| `data-readonly` | Present when read-only |
| `data-placeholder` | Present on parts that are still empty |
