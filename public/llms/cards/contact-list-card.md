# ContactListCard

> Contacts (T9) — Avatars · roles · online status dots

- Install: `npx shadcn@latest add @glaze/contact-list-card`
- Import: `import { ContactListCard } from '@/components/cards/contact-list-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px; `t` 1 × 2, min height 416px (default)
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/contact-list-card.json

## Usage

```tsx
import { ContactListCard } from '@/components/cards/contact-list-card'

export function Example() {
  return (
    <ContactListCard
      tone="white"
      title="On call"
      contacts={[
        { name: 'Ryan Walsh', role: 'Primary', initials: 'R', hue: 'sky', status: 'normal' },
        { name: 'Sara Quinn', role: 'Database', initials: 'N', hue: 'mint', status: 'normal' },
        { name: 'Gavin Hall', role: 'Network', initials: 'G', hue: 'peach', status: 'info' },
        { name: 'Nora Hayes', role: 'Security', initials: 'N', hue: 'lilac', status: 'disabled' },
      ]}
    />
  )
}
```

## Props

### ContactListCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the list |
| `contacts` | `{ name: string; role: string; initials: string; hue: Hue; status: Status }[]` | — | People listed top to bottom, each with an avatar and a status dot |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [status-dot](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-dot.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
