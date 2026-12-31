# AlertBannerCard

> Alert Banner (W8) — Title · description · action button

- Install: `npx shadcn@latest add @glaze/alert-banner-card`
- Import: `import { AlertBannerCard } from '@/components/cards/alert-banner-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/alert-banner-card.json

## Usage

```tsx
import { AlertBannerCard } from '@/components/cards/alert-banner-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <AlertBannerCard
      tone="coral"
      title="Certificate expires in 7 days"
      description="api.example.com · Expires Dec 4"
      actionLabel="Renew"
      onAction={() => toast({ title: 'Renewal started', status: 'normal' })}
    />
  )
}
```

## Props

### AlertBannerCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Headline of the alert |
| `description?` | `string` | — | Detail line under the headline |
| `actionLabel` | `string` | — | Text of the action button |
| `onAction?` | `() => void` | — | Called when the action button is pressed |
| `icon?` | `React.ReactNode` | — | Icon at the start of the card; a warning triangle when omitted |
| `tone?` | `TileTone` | `'coral'` | Card background, also used to color the icon |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`, `kubai-icons-react`
