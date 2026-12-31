# QuickSettingsCard

> Quick Settings (T11) — Multiple live Switch preference rows

- Install: `npx shadcn@latest add @glaze/quick-settings-card`
- Import: `import { QuickSettingsCard } from '@/components/cards/quick-settings-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px; `t` 1 × 2, min height 416px (default)
- Domain: controls
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/quick-settings-card.json

## Usage

```tsx
import { QuickSettingsCard } from '@/components/cards/quick-settings-card'

export function Example() {
  return (
    <QuickSettingsCard
      tone="white"
      title="Preferences"
      settings={[
        { id: '1', label: 'Auto dark mode', desc: 'After sunset', hue: 'periwinkle', defaultChecked: true },
        { id: '2', label: 'Reduce motion', desc: 'Follow system', hue: 'sky', defaultChecked: false },
        { id: '3', label: 'Send crash reports', desc: 'Anonymous diagnostics', hue: 'mint', defaultChecked: true },
        { id: '4', label: 'Beta features', desc: '2 enabled', hue: 'peach', defaultChecked: true },
      ]}
    />
  )
}
```

## Props

### QuickSettingsCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card title |
| `settings` | `QuickSettingItem[]` | — | Switch settings |
| `onCheckedChange?` | `(id: string, checked: boolean) => void` | — | Called when a switch changes |

### Types

**`QuickSettingItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique setting ID |
| `label` | `string` | Yes | Setting title |
| `desc` | `string` | No | Helper text |
| `hue` | `Hue` | Yes | Switch hue |
| `defaultChecked` | `boolean` | Yes | Whether it is on by default |

## Built from

- UI components: [switch](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/switch.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
