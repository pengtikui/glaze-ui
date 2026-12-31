# RouteOptionsCard

> Route Options (T51) — Start and end · legs of each option · fare · go

- Install: `npx shadcn@latest add @glaze/route-options-card`
- Import: `import { RouteOptionsCard } from '@/components/cards/route-options-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: travel
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/route-options-card.json

## Usage

```tsx
import { RouteOptionsCard } from '@/components/cards/route-options-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <RouteOptionsCard
      from="Office"
      to="Union Station"
      routes={[
        {
          id: 'metro',
          arriveAt: '18:14',
          cost: '$5',
          legs: [
            { kind: 'walk', minutes: 6 },
            { kind: 'metro', minutes: 31, name: 'Line 10' },
            { kind: 'walk', minutes: 5 },
          ],
        },
        { id: 'car', arriveAt: '18:27', cost: '$58', legs: [{ kind: 'car', minutes: 55, name: 'I-280' }] },
        {
          id: 'bus',
          arriveAt: '18:36',
          cost: '$2',
          legs: [
            { kind: 'bike', minutes: 9 },
            { kind: 'bus', minutes: 48, name: '71' },
            { kind: 'walk', minutes: 7 },
          ],
        },
      ]}
      onStart={(route) => toast({ title: `Navigating, arrive ${route.arriveAt}`, status: 'normal' })}
    />
  )
}
```

## Props

### RouteOptionsCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `from` | `string` | — | Where the trip starts |
| `to` | `string` | — | Where it ends |
| `routes` | `RouteOption[]` | — | Ways to get there |
| `defaultRoute?` | `string` | — | Id of the route selected at first; the fastest one by default |
| `onStart?` | `(route: RouteOption) => void` | — | Called with the selected route when the go button is clicked |

### Types

**`RouteOption`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `arriveAt` | `string` | Yes | Arrival time |
| `cost` | `string` | No | Fare or fuel cost |
| `legs` | `RouteLeg[]` | Yes | Parts of the trip in order |

**`RouteLeg`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `kind` | `RouteLegKind` | Yes | — |
| `minutes` | `number` | Yes | — |
| `name` | `string` | No | Line number or road |

- `RouteLegKind` = `'walk' \| 'metro' \| 'bus' \| 'car' \| 'bike'`

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
