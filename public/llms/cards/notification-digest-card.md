# NotificationDigestCard

> Notification Digest (W23) — Unread count · category tags · latest preview

- Install: `npx shadcn@latest add @glaze/notification-digest-card`
- Import: `import { NotificationDigestCard } from '@/components/cards/notification-digest-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default)
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/notification-digest-card.json

## Usage

```tsx
import { NotificationDigestCard } from '@/components/cards/notification-digest-card'

export function Example() {
  return (
    <NotificationDigestCard
      tone="white"
      unreadCount={7}
      categories={[
        { label: 'Comments', count: 3, hue: 'sky' },
        { label: 'PR reviews', count: 2, hue: 'periwinkle' },
        { label: 'Alerts', count: 2, hue: 'coral' },
      ]}
      latest="Zoe Miller approved your pull request #142"
    />
  )
}
```

## Props

### NotificationDigestCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Digest'` | Heading of the digest |
| `unreadCount` | `number` | — | Number of unread notifications, shown as a badge |
| `categories` | `{ label: string; count: number; hue: Hue }[]` | — | Tags with a count for each kind of notification |
| `latest` | `string` | — | Text of the most recent notification |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [count-badge](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/count-badge.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
