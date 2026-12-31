# CommandLauncherCard

> Command Search (W13) — Inline fuzzy command filtering and execution

- Install: `npx shadcn@latest add @glaze/command-launcher-card`
- Import: `import { CommandLauncherCard } from '@/components/cards/command-launcher-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px
- Domain: controls
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/command-launcher-card.json

## Usage

```tsx
import { CommandLauncherCard } from '@/components/cards/command-launcher-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <CommandLauncherCard
      tone="white"
      title="Quick commands"
      items={[
        { label: 'New pipeline', shortcut: '⌘D' },
        { label: 'Switch to prod cluster', shortcut: '⌘P' },
        { label: 'Export monthly metrics', shortcut: '⌘E' },
        { label: 'Open diagnostics', shortcut: '⌘I' },
      ]}
      onSelect={(label) => toast({ title: `Ran: ${label}`, status: 'info' })}
    />
  )
}
```

## Props

### CommandLauncherCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Quick commands'` | Heading of the card |
| `placeholder?` | `string` | `'Search commands…'` | Hint shown in the empty search field |
| `items` | `CommandLauncherItem[]` | — | Commands in the list |
| `onSelect?` | `(label: string) => void` | — | Called with the command label when a command is chosen |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`CommandLauncherItem`**

| Field | Type | Required |
| --- | --- | --- |
| `label` | `string` | Yes |
| `shortcut` | `string` | No |
| `group` | `string` | No |

## Built from

- UI components: [command](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/command.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
