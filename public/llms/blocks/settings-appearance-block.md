# SettingsAppearanceBlock

> Appearance Settings — Theme, accent color, density, and font size.

- Theme thumbnails follow the accent and density
- Nine accent colors
- Fires on every change so settings apply at once

- Install: `npx shadcn@latest add @glaze/settings-appearance-block`
- Import: `import { SettingsAppearanceBlock } from '@/components/blocks/settings-appearance-block'`
- Category: settings
- Preview route on the docs site: `/view/blocks/settings-appearance-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/settings-appearance-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { SettingsAppearanceBlock } from '@/components/blocks/settings-appearance-block'

export function Example() {
  return <SettingsAppearanceBlock />
}
```

## Props

### SettingsAppearanceBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'defaultValue' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Appearance'` | Heading of the card |
| `value?` | `AppearanceSettings` | — | Current settings; pass it together with onValueChange to control them |
| `defaultValue?` | `AppearanceSettings` | `DEFAULT_SETTINGS` | Settings at first when the block manages them itself |
| `languages?` | `{ value: string; label: string }[]` | `DEFAULT_LANGUAGES` | Languages offered in the language select |
| `onValueChange?` | `(value: AppearanceSettings, eventDetails: SettingsAppearanceBlockChangeEventDetails) => void` | — | Called with the next settings on every change; apply them to the app here |

### Types

**`AppearanceSettings`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `theme` | `AppearanceTheme` | Yes | Light, dark, or whatever the system uses |
| `accent` | `PastelHue` | Yes | Accent color of controls |
| `density` | `'compact' \| 'default' \| 'relaxed'` | Yes | Spacing between rows and controls |
| `fontSize` | `number` | Yes | Body font size in px |
| `language` | `string` | Yes | `value` of an entry in `languages` |
| `reduceMotion` | `boolean` | Yes | Whether animations are kept to a minimum |

- `SettingsAppearanceBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'drag' \| 'keyboard'>`
- `AppearanceTheme` = `'light' \| 'dark' \| 'system'`

## Built from

- UI components: [color-swatch](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/color-swatch.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [slider](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/slider.md), [switch](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/switch.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `cn`
