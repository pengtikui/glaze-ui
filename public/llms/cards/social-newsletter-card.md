# SocialNewsletterCard

> Newsletter Signup (W32) — Reader avatars · latest issue · pill email input and subscribe button

- Install: `npx shadcn@latest add @glaze/social-newsletter-card`
- Import: `import { SocialNewsletterCard } from '@/components/cards/social-newsletter-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: social
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/social-newsletter-card.json

## Usage

```tsx
import { SocialNewsletterCard } from '@/components/cards/social-newsletter-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <SocialNewsletterCard
      platform="substack"
      title="Design Engineering Weekly"
      description="Sent last Friday"
      subscribers="18.4K readers"
      cadence="Fridays · Free"
      latestIssue="Issue 86"
      readerAvatars={[
        { label: 'A', hue: 'periwinkle' },
        { label: 'M', hue: 'rose' },
        { label: 'J', hue: 'mint' },
      ]}
      tone="sky"
      onSubscribe={(email) => toast({ title: 'Subscribed', description: `Welcome email sent to ${email}`, status: 'normal' })}
    />
  )
}
```

## Props

### SocialNewsletterCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `platform?` | `SocialPlatformId` | `'newsletter'` | Platform preset (default newsletter; also substack / wechat-mp / medium / rss) |
| `title` | `string` | — | Newsletter or column title |
| `description?` | `string` | — | Short intro |
| `subscribers` | `string` | — | Subscriber count text, e.g. 18.4K readers |
| `cadence?` | `string` | — | Publishing frequency, e.g. Every Friday; omit to hide it |
| `latestIssue?` | `string` | — | Latest issue tag, e.g. Issue 42; omit to hide it; not shown in `s` |
| `readerAvatars?` | `{ label: string; hue: Hue; src?: string }[]` | `[]` | Subscriber avatars; omit to hide them; not shown in `s` |
| `placeholder?` | `string` | `'Email address'` | Input placeholder |
| `submitLabel?` | `string` | `'Subscribe'` | Button text |
| `onSubscribe?` | `(email: string) => void` | — | Called when an email is submitted |
| `tone?` | `TileTone` | `'sky'` | Card tone |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/motion`, `@glaze/social`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
