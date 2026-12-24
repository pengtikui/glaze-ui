# Globe

> Dotted globe to spin, with places and routes marked on it.

- Install: `npx shadcn@latest add @glaze/globe`
- Import from: `@/components/ui/globe`
- Exports: `Globe`, `GlobeMarker`, `GlobeArc`, `GlobeLabel`
- npm dependencies: `cn`, `cobe`
- Registry dependencies: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/globe.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/globe-demo.json

## Usage

```tsx
import { Globe, GlobeLabel, GlobeMarker } from '@/components/ui/globe'

const OFFICES = [
  { id: 'shanghai', name: 'Shanghai', location: [31.23, 121.47] as [number, number] },
  { id: 'singapore', name: 'Singapore', location: [1.35, 103.82] as [number, number] },
  { id: 'dubai', name: 'Dubai', location: [25.2, 55.27] as [number, number] },
  { id: 'berlin', name: 'Berlin', location: [52.52, 13.4] as [number, number] },
]

export function Example() {
  return (
    <Globe aria-label="Our four offices" className="max-w-sm">
      {OFFICES.map((office) => (
        <GlobeMarker key={office.id} location={office.location}>
          <GlobeLabel>{office.name}</GlobeLabel>
        </GlobeMarker>
      ))}
    </Globe>
  )
}
```

## Examples

### Turn to a place

A new location turns the globe there and stops the spinning.

```tsx
import * as React from 'react'
import { Globe, GlobeLabel, GlobeMarker, type GlobeLocation } from '@/components/ui/globe'
import { SegmentedControl } from '@/components/ui/segmented-control'

const CITIES: Record<string, GlobeLocation> = {
  Beijing: [39.9, 116.4],
  Tokyo: [35.68, 139.69],
  Sydney: [-33.87, 151.21],
  London: [51.51, -0.13],
}

export function Example() {
  const [city, setCity] = React.useState('Beijing')

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <SegmentedControl
        aria-label="City"
        options={Object.keys(CITIES).map((name) => ({ value: name, label: name }))}
        value={city}
        onValueChange={setCity}
      />
      <Globe
        location={CITIES[city]}
        aria-label={`Location of ${city}`}
        className="max-w-80"
      >
        <GlobeMarker location={CITIES[city]} size={0.05}>
          <GlobeLabel>{city}</GlobeLabel>
        </GlobeMarker>
      </Globe>
    </div>
  )
}
```

### Routes

```tsx
import * as React from 'react'
import { Globe, GlobeArc, GlobeMarker, type GlobeLocation } from '@/components/ui/globe'

const HUB: GlobeLocation = [22.3, 113.92]
const ROUTES: { id: string; to: GlobeLocation }[] = [
  { id: 'tokyo', to: [35.55, 139.78] },
  { id: 'sydney', to: [-33.95, 151.18] },
  { id: 'dubai', to: [25.25, 55.36] },
  { id: 'frankfurt', to: [50.03, 8.57] },
]

export function Example() {
  return (
    <Globe
      hue="aqua"
      defaultLocation={[15, 105]}
      autoRotate={false}
      aria-label="Four routes from Hong Kong"
      className="max-w-sm"
    >
      <GlobeMarker location={HUB} size={0.05} />
      {ROUTES.map(({ id, to }) => (
        <React.Fragment key={id}>
          <GlobeArc from={HUB} to={to} />
          <GlobeMarker location={to} />
        </React.Fragment>
      ))}
    </Globe>
  )
}
```

## When to Use & Alternatives

- Showing offices, data centers, or users around the world
- Drawing routes between two places

| Alternative | When to Choose It Instead |
| --- | --- |
| [BarChart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md) | Comparing exact numbers by region |
| [TopologyCanvas](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/topology-canvas.md) | Showing how systems connect |

## Keyboard & Reduced Motion

- **Reduced Motion**: It does not spin by itself and jumps to a new place

## API Reference

### Globe

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `location?` | `GlobeLocation \| null` | `null` | Place to turn to; the globe glides there when it changes and stops spinning |
| `defaultLocation?` | `GlobeLocation` | `[25, 105]` | Place facing the viewer at first |
| `autoRotate?` | `boolean` | `true` | Spins slowly while nobody is dragging |
| `rotationSpeed?` | `number` | `8` | Degrees per second when spinning |
| `interactive?` | `boolean` | `true` | Turns when dragged |
| `hue?` | `Hue` | `'accent'` | Color of the land, dots and lines |
| `aria-label?` | `string` | — | Describes the globe for screen readers |

### GlobeMarker

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `location` | `GlobeLocation` | — | Where the dot sits |
| `size?` | `number` | `0.03` | Dot size relative to the globe |
| `hue?` | `Hue` | — | Color of the dot; the globe's `hue` when omitted |

### GlobeArc

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `from` | `GlobeLocation` | — | Start of the line as `[latitude, longitude]` |
| `to` | `GlobeLocation` | — | End of the line as `[latitude, longitude]` |
| `hue?` | `Hue` | — | Color of the line; the globe's `hue` when omitted |

### GlobeLabel

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### Types

**`MarkerEntry`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `location` | `GlobeLocation` | Yes | — |
| `size` | `number` | Yes | — |
| `hue` | `Hue` | No | — |
| `element` | `HTMLElement \| null` | Yes | Follows the place on the surface |

**`ArcEntry`**

| Field | Type | Required |
| --- | --- | --- |
| `from` | `GlobeLocation` | Yes |
| `to` | `GlobeLocation` | Yes |
| `hue` | `Hue` | No |

**`GlobeContextValue`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `addMarker` | `(marker: MarkerEntry) => () => void` | Yes | Both return a function that takes the entry off the globe |
| `addArc` | `(arc: ArcEntry) => () => void` | Yes | — |

- `GlobeLocation` = `[latitude: number, longitude: number]` — Latitude and longitude in degrees
