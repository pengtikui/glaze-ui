# CalendarBookingBlock

> Calendar Slot Booking Block — End-to-end scheduling flow to pick a date, select a time slot, and confirm details.

- Date selection built on react-day-picker v10
- Scrollable time-slot pills with locked selection state
- Instant booking receipt upon submission

- Install: `npx shadcn@latest add @glaze/calendar-booking-block`
- Import: `import { CalendarBookingBlock } from '@/components/blocks/calendar-booking-block'`
- Category: workspace
- Preview route on the docs site: `/view/blocks/calendar-booking-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/calendar-booking-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { CalendarBookingBlock } from '@/components/blocks/calendar-booking-block'

export function Example() {
  return <CalendarBookingBlock />
}
```

## Props

### CalendarBookingBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | — | Booking card title (falls back to meetingTitle when omitted) |
| `subtitle?` | `string` | — | Subtitle (extra schedule status or location) |
| `hostName?` | `string` | `'Henry Zhou'` | Host name |
| `meetingTitle?` | `string` | `'Product demo'` | Meeting topic title |
| `durationLabel?` | `string` | `'30 min · Video call'` | Duration and meeting format label |
| `timezoneLabel?` | `string` | `'UTC+8'` | Time zone display text |
| `timeSlots?` | `string[]` | `DEFAULT_TIME_SLOTS` | Available time slots |
| `topics?` | `BookingTopicOption[]` | `DEFAULT_TOPIC_OPTIONS` | Consultation topic options |
| `defaultDate?` | `Date` | — | Booking date selected by default |
| `defaultSlot?` | `string` | `'14:30'` | Time slot selected by default |
| `onBook?` | `(payload: CalendarBookingPayload) => void` | — | Called when the booking is confirmed |

### Types

**`BookingTopicOption`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `value` | `string` | Yes | Option value |
| `label` | `string` | Yes | Option display name |

**`CalendarBookingPayload`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `date` | `Date` | No | Booking date |
| `dateLabel` | `string` | Yes | Formatted date string |
| `slot` | `string` | Yes | Booking time slot |
| `guestName` | `string` | Yes | Attendee name |
| `guestEmail` | `string` | Yes | Attendee email |
| `topic` | `string` | Yes | Consultation topic value |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [calendar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/calendar.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [form](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/form.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [scroll-area](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/scroll-area.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/motion`, `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`, `date-fns`, `kubai-icons-react`
