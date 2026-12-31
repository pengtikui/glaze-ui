# CameraFeedCard

> Camera Feed (L42) — Live picture · pan and tilt pad · zoom

- Install: `npx shadcn@latest add @glaze/camera-feed-card`
- For the example photos, run `npx shadcn@latest add @glaze/scenes` or use your own image URLs.
- Import: `import { CameraFeedCard } from '@/components/cards/camera-feed-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px; `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default)
- Domain: life
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/camera-feed-card.json

## Usage

```tsx
import { CameraFeedCard } from '@/components/cards/camera-feed-card'
import { SCENES } from '@/lib/scenes'

export function Example() {
  return <CameraFeedCard name="Front door" picture={SCENES.cabin} timestamp="2026-12-24 17:42:08" />
}
```

## Props

### CameraFeedCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md). Narrowed as `Omit<CardTileProps<'w' \| 't' \| 'l'>, 'tone'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Camera name |
| `picture` | `string` | — | Current picture |
| `timestamp` | `string` | — | Clock burned into the picture |
| `onViewChange?` | `(view: CameraView) => void` | — | Called with the new view after every move |

### Types

**`CameraView`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `pan` | `number` | Yes | Left and right, -100 to 100 |
| `tilt` | `number` | Yes | Up and down, -100 to 100 |
| `zoom` | `number` | Yes | 1 to 4 |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [status-dot](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-dot.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
