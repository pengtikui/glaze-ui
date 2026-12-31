# ReleaseChangelogCard

> Release Changelog (F8) — 3-column release cards · highlight lists

- Install: `npx shadcn@latest add @glaze/release-changelog-card`
- Import: `import { ReleaseChangelogCard } from '@/components/cards/release-changelog-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px; `t` 1 × 2, min height 416px; `f` full width, min height auto (default)
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/release-changelog-card.json

## Usage

```tsx
import { ReleaseChangelogCard } from '@/components/cards/release-changelog-card'

export function Example() {
  return (
    <ReleaseChangelogCard
      tone="white"
      releases={[
        { version: 'v2.0.0', date: '11-27', hue: 'mint', title: 'Team spaces and roles', highlights: ['Role-based permissions', 'Export audit log'] },
        { version: 'v1.8.0', date: '11-15', hue: 'sky', title: 'Billing and invoices', highlights: ['Online invoicing', 'Monthly statements by email'] },
        { version: 'v1.5.0', date: '11-02', hue: 'periwinkle', title: 'Faster search', highlights: ['Full-text search', 'Keyboard shortcuts'] },
      ]}
    />
  )
}
```

## Props

### ReleaseChangelogCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `releases` | `{ version: string date: string hue: Hue title: string highlights: string[] }[]` | — | Releases, newest first; only the first three are shown |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
