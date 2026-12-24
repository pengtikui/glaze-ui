# LifeClinicBookingBlock

> Clinic Booking — Book a doctor by department, day, and time.

- Every opening in one table
- Find a doctor by name
- Visit number after booking

- Install: `npx shadcn@latest add @glaze/life-clinic-booking-block`
- Import: `import { LifeClinicBookingBlock } from '@/components/blocks/life-clinic-booking-block'`
- Category: life
- Preview route on the docs site: `/view/blocks/life-clinic-booking-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/life-clinic-booking-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { LifeClinicBookingBlock } from '@/components/blocks/life-clinic-booking-block'

export function Example() {
  return <LifeClinicBookingBlock />
}
```

## Props

### LifeClinicBookingBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'onSubmit'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `departments?` | `ClinicDepartment[]` | `DEFAULT_DEPARTMENTS` | Departments listed on the left |
| `doctors?` | `ClinicDoctor[]` | `DEFAULT_DOCTORS` | Doctors with their openings by day and time |
| `days?` | `{ label: string; date: string }[]` | `DEFAULT_DAYS` | Days offered, usually a week |
| `times?` | `string[]` | `DEFAULT_TIMES` | Start times, the columns of the table |
| `currency?` | `string` | `'$'` | Currency symbol before the fee |
| `onBook?` | `(booking: { doctorId: string; day: number; time: string }) => void` | — | Called when a booking is confirmed |
| `onCancelBooking?` | `(booking: { doctorId: string; day: number; time: string }) => void` | — | Called when a confirmed booking is canceled |

### Types

**`ClinicDepartment`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | ID that doctors point to |
| `name` | `string` | Yes | Department name |
| `icon` | `React.ReactNode` | Yes | Icon shown before the name |

**`ClinicDoctor`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique ID of the doctor |
| `name` | `string` | Yes | Display name; its first character is the avatar text |
| `title` | `string` | Yes | Job title |
| `focus` | `string` | Yes | What the doctor treats most |
| `departmentId` | `string` | Yes | ID of the department the doctor belongs to |
| `fee` | `number` | Yes | Registration fee |
| `hue` | `Hue` | Yes | Avatar color |
| `openings` | `(number \| null)[][]` | Yes | Places left by day, then by time; 0 is full, null is off duty |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [combobox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/combobox.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [listbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/listbox.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`
