# TripItineraryCard

> Trip Itinerary (L37) — Trip and dates · one tab per day · times, places, and transport

- Install: `npx shadcn@latest add @glaze/trip-itinerary-card`
- Import: `import { TripItineraryCard } from '@/components/cards/trip-itinerary-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default)
- Domain: travel
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/trip-itinerary-card.json

## Usage

```tsx
import { AirplaneTiltIcon, BedIcon, ForkKnifeIcon, MapPinIcon, PersonSimpleWalkIcon, TrainIcon } from '@phosphor-icons/react'
import { TripItineraryCard } from '@/components/cards/trip-itinerary-card'

export function Example() {
  return (
    <TripItineraryCard
      title="Three days in Kyoto"
      subtitle="Nov 20–22 · 2 travelers"
      days={[
        {
          label: 'Fri',
          stops: [
            { time: '09:20', title: 'Pudong → Kansai', detail: 'MU515 · T1 Gate 24', icon: <AirplaneTiltIcon size={20} weight="fill" />, hue: 'sky' },
            { time: '14:10', title: 'Haruka Express', detail: 'Kansai Airport → Kyoto · Car 5, 12A', icon: <TrainIcon size={20} weight="fill" />, hue: 'lilac' },
            { time: '15:40', title: 'Check in at Shijo Machiya', detail: 'Shimogyo · self check-in', icon: <BedIcon size={20} weight="fill" />, hue: 'peach' },
            { time: '18:30', title: 'Dinner at Nishiki Market', detail: 'Table for 2 booked', icon: <ForkKnifeIcon size={20} weight="fill" />, hue: 'coral' },
            { time: '20:30', title: 'Walk along the Kamo River', detail: '12 min back to the house', icon: <PersonSimpleWalkIcon size={20} weight="fill" />, hue: 'aqua' },
          ],
        },
        {
          label: 'Sat',
          stops: [
            { time: '08:00', title: 'Kiyomizu-dera', detail: 'Quiet in the morning', icon: <MapPinIcon size={20} weight="fill" />, hue: 'mint' },
            { time: '11:30', title: 'Stroll on Ninenzaka', icon: <PersonSimpleWalkIcon size={20} weight="fill" />, hue: 'aqua' },
            { time: '17:00', title: 'Autumn leaves at Tofuku-ji', detail: 'Closes 18:30', icon: <MapPinIcon size={20} weight="fill" />, hue: 'coral' },
          ],
        },
        {
          label: 'Sun',
          stops: [
            { time: '09:30', title: 'Arashiyama bamboo grove', icon: <MapPinIcon size={20} weight="fill" />, hue: 'mint' },
            { time: '13:00', title: 'Check out and pick up bags', icon: <BedIcon size={20} weight="fill" />, hue: 'peach' },
            { time: '18:45', title: 'Kansai → Pudong', detail: 'MU516 · arrive 2 hours early', icon: <AirplaneTiltIcon size={20} weight="fill" />, hue: 'sky' },
          ],
        },
      ]}
    />
  )
}
```

## Props

### TripItineraryCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Trip name |
| `subtitle?` | `string` | — | Dates and number of travelers |
| `days` | `TripDay[]` | — | Days of the trip, one tab each |

### Types

**`TripDay`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | Short label on the tab, such as `Fri` |
| `stops` | `TripStop[]` | Yes | — |

**`TripStop`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `time` | `string` | Yes | — |
| `title` | `string` | Yes | — |
| `detail` | `string` | No | Address, booking or other detail |
| `icon` | `React.ReactNode` | Yes | — |
| `hue` | `Hue` | No | — |

## Built from

- UI components: [item-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/item-icon.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
- npm: `cn`
