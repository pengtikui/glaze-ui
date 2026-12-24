# CommandPaletteBarCard

> Command Bar (F10) — Dark command trigger bar · ⌘K palette dialog

- Install: `npx shadcn@latest add @glaze/command-palette-bar-card`
- Import: `import { CommandPaletteBarCard } from '@/components/cards/command-palette-bar-card'`
- Size: `f` — full width in the 4-column `<Grid>`, min height auto
- Domain: controls
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/command-palette-bar-card.json

## Usage

```tsx
import { CommandPaletteBarCard } from '@/components/cards/command-palette-bar-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <CommandPaletteBarCard
      tone="ink"
      quickActions={[
        { label: 'New ticket', shortcut: '⌘N' },
        { label: 'Toggle theme', shortcut: '⌘T' },
        { label: 'Export report', shortcut: '⌘E' },
      ]}
      onAction={(label) => toast({ title: `Ran: ${label}`, status: 'info' })}
    />
  )
}
```

## Props

### CommandPaletteBarCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder?` | `string` | `'Search commands…'` | Placeholder of the search trigger and the palette input |
| `quickActions` | `{ label: string; shortcut: string }[]` | — | Commands shown as buttons and listed in the palette, with their shortcut text |
| `onAction?` | `(label: string) => void` | — | Called with the command label when a button or palette item is chosen |
| `tone?` | `TileTone` | `'ink'` | Card background |

## Built from

- UI components: [command](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/command.md), [kbd](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/kbd.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
