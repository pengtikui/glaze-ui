# SocialSupportCard

> Creator Support (S32) — Supporter avatars · goal progress bar · tiered tip options

- Install: `npx shadcn@latest add @glaze/social-support-card`
- Import: `import { SocialSupportCard } from '@/components/cards/social-support-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: social
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/social-support-card.json

## Usage

```tsx
import { SocialSupportCard } from '@/components/cards/social-support-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <SocialSupportCard
      platform="coffee"
      title="Buy me a coffee"
      tiers={['1 coffee', '3 coffees', '5 coffees']}
      supporters={186}
      goalPercent={78}
      recentSupporters={[
        { label: 'S', hue: 'rose' },
        { label: 'L', hue: 'sky' },
        { label: 'E', hue: 'mint' },
      ]}
      tone="peach"
      onSupport={(tier) => toast({ title: `Thanks for the ${tier}!`, status: 'normal' })}
    />
  )
}
```

## Props

### SocialSupportCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `platform?` | `SocialPlatformId` | `'coffee'` | Platform preset (default coffee; also patreon / github / wechat and more) |
| `title?` | `string` | `'Buy me a coffee'` | Title, e.g. Buy me a pour-over coffee |
| `subtitle?` | `string` | — | Secondary text |
| `tiers` | `string[]` | — | Support tiers to pick from, the first three are shown (e.g. ['1 cup', '3 cups', '5 cups'] or ['¥18', '¥50', '¥99']) |
| `supporters?` | `number` | — | Initial total supporters; omit to hide the count |
| `goalPercent?` | `number` | — | Monthly goal progress percentage (0–100); omit to hide the bar |
| `recentSupporters?` | `{ label: string; hue: Hue; src?: string }[]` | `[]` | Recent supporter avatars; omit to hide them |
| `onSupport?` | `(tier: string) => void` | — | Called when the button is submitted |
| `tone?` | `TileTone` | `'peach'` | Card tone |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/motion`, `@glaze/social`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
