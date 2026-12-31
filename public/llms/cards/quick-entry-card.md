# QuickEntryCard

> Quick Entry (S8) — Icon or platform badge · title · count badge · arrow

- Install: `npx shadcn@latest add @glaze/quick-entry-card`
- Import: `import { QuickEntryCard } from '@/components/cards/quick-entry-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: controls
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/quick-entry-card.json

## Usage

```tsx
import FileTextIcon from 'kubai-icons-react/icons/file-text'
import { QuickEntryCard } from '@/components/cards/quick-entry-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <QuickEntryCard
      tone="lilac"
      title="API docs"
      subtitle="42 endpoints · Updated yesterday"
      icon={<FileTextIcon />}
      onClick={() => toast({ title: 'Opened API docs', status: 'info' })}
    />
  )
}
```

## Props

### QuickEntryCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Entry title |
| `subtitle?` | `string` | — | Subtitle, domain or account handle |
| `badge?` | `string` | — | Optional data pill at the bottom, e.g. `128K likes` / `4.6K Stars` |
| `platform?` | `SocialPlatformId` | — | Optional social platform preset (shows the brand badge and corner watermark when passed) |
| `icon?` | `React.ReactNode` | — | Custom icon: a Kubai icon component or an element |

## Built from

- UI components: [feature-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/social`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`
