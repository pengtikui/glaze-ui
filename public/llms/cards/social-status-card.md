# SocialStatusCard

> Social Status (S30) — Platform badge · status dot · current activity

- Install: `npx shadcn@latest add @glaze/social-status-card`
- Import: `import { SocialStatusCard } from '@/components/cards/social-status-card'`
- Size: `s` — 1 × 1 in the 4-column `<Grid>`, min height 200px
- Domain: social
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/social-status-card.json

## Usage

```tsx
import { SocialStatusCard } from '@/components/cards/social-status-card'

export function Example() {
  return (
    <SocialStatusCard
      platform="spotify"
      status="normal"
      statusLabel="Listening"
      activity="Midnight City"
      detail="M83 · Hurry Up, We're Dreaming"
      elapsed="02:18 / 04:03"
      tone="mint"
      href="https://open.spotify.com"
    />
  )
}
```

## Props

### SocialStatusCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `platform?` | `SocialPlatformId` | `'spotify'` | Social platform preset (65 major platforms available) |
| `platformName?` | `string` | — | Platform name override |
| `status?` | `Status` | `'normal'` | Semantic status: normal online / error live / info listening / warning away / disabled offline |
| `statusLabel` | `string` | — | Status pill text, e.g. Listening / Live / Coding |
| `activity` | `string` | — | Current activity title, e.g. Midnight City / Rebuilding the login page |
| `detail?` | `string` | — | Activity subtitle, e.g. M83 · Hurry Up, We're Dreaming |
| `elapsed?` | `string` | — | Duration or viewer count, e.g. 24m so far / 1.4K watching; omit to hide it |
| `icon?` | `React.ReactNode` | — | Custom icon override |
| `href?` | `string` | — | Turns the card into a link that opens in a new tab |
| `tone?` | `TileTone` | `'mint'` | Card tone |

## Built from

- UI components: [status-dot](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-dot.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/social`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
