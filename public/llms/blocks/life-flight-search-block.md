# LifeFlightSearchBlock

> Flight Search — Route search with a list of flights.

- Swap origin and destination in one click
- Sort by price, duration, or departure
- Direct flights only

- Install: `npx shadcn@latest add @glaze/life-flight-search-block`
- Import: `import { LifeFlightSearchBlock } from '@/components/blocks/life-flight-search-block'`
- Category: life
- Preview route on the docs site: `/view/blocks/life-flight-search-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/life-flight-search-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { LifeFlightSearchBlock } from '@/components/blocks/life-flight-search-block'

export function Example() {
  return <LifeFlightSearchBlock />
}
```

## Props

### LifeFlightSearchBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `cities?` | `FlightCity[]` | `DEFAULT_CITIES` | Cities offered in the origin and destination selects |
| `flights?` | `FlightOption[]` | `DEFAULT_FLIGHTS` | Flights in the result list |
| `defaultFrom?` | `string` | `'NYC'` | City code the origin select starts with |
| `defaultTo?` | `string` | `'CHI'` | City code the destination select starts with |
| `defaultDate?` | `Date` | `new Date(2026, 9, 24)` | Departure date the date picker starts with |
| `currency?` | `string` | `'$'` | Currency symbol before every price |
| `onSearch?` | `(query: FlightQuery) => void` | — | Called with the search fields |
| `onFlightSelect?` | `(flight: FlightOption) => void` | — | Called when a flight is chosen |

### Types

**`FlightCity`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `value` | `string` | Yes | City code |
| `label` | `string` | Yes | — |

**`FlightOption`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `airline` | `string` | Yes | — |
| `number` | `string` | Yes | Flight number |
| `departTime` | `string` | Yes | — |
| `departAirport` | `string` | Yes | — |
| `arriveTime` | `string` | Yes | — |
| `arriveAirport` | `string` | Yes | — |
| `duration` | `number` | Yes | Minutes in total |
| `stop` | `string` | No | Stopover city; omit for a direct flight |
| `price` | `number` | Yes | — |
| `seatsLeft` | `number` | No | Seats left, shown when there are few |
| `checkedBag` | `boolean` | No | Whether a checked bag is included |

**`FlightQuery`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `from` | `string` | Yes | Origin city code |
| `to` | `string` | Yes | Destination city code |
| `date` | `Date \| null` | Yes | Departure date |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [checkbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/checkbox.md), [date-picker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/date-picker.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
