# Toggle

> Two-state pressable button for actions like bold, favorite, or pin.

- Install: `npx shadcn@latest add @glaze/toggle`
- Import from: `@/components/ui/toggle`
- Exports: `Toggle`
- Built on: `@base-ui/react/toggle` ([Base UI docs](https://base-ui.com/react/components/toggle.md))
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/motion`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/toggle.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/toggle-demo.json

## Usage

```tsx
import { TextBIcon, TextItalicIcon } from '@phosphor-icons/react'
import { Toggle } from '@/components/ui/toggle'

export function Example() {
  return (
    <div className="flex items-center gap-2.5">
      <Toggle defaultPressed aria-label="Bold"><TextBIcon size={16} weight="bold" /><span>Bold</span></Toggle>
      <Toggle aria-label="Italic"><TextItalicIcon size={16} weight="bold" /><span>Italic</span></Toggle>
    </div>
  )
}
```

## Examples

### Controlled

```tsx
import * as React from 'react'
import { BookmarkSimpleIcon } from '@phosphor-icons/react'
import { Toggle } from '@/components/ui/toggle'

export function Example() {
  const [saved, setSaved] = React.useState(false)
  return (
    <Toggle pressed={saved} onPressedChange={setSaved} aria-label="Save">
      <BookmarkSimpleIcon size={16} weight={saved ? 'fill' : 'regular'} />
      <span>{saved ? 'Saved' : 'Save'}</span>
    </Toggle>
  )
}
```

### Disabled states

```tsx
import { Toggle } from '@/components/ui/toggle'

export function Example() {
  return (
    <div className="flex gap-3">
      <Toggle disabled>Bold</Toggle>
      <Toggle disabled defaultPressed>Locked</Toggle>
    </div>
  )
}
```

### Sizes, icon-only, and press scale

size accepts sm or md; pass pressScale={false} to disable press scaling.

```tsx
import { BookmarkSimpleIcon, SpeakerSlashIcon } from '@phosphor-icons/react'
import { Toggle } from '@/components/ui/toggle'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <Toggle size="sm" defaultPressed><BookmarkSimpleIcon size={14} /><span>Small</span></Toggle>
      <Toggle size="md"><BookmarkSimpleIcon size={16} /><span>Default</span></Toggle>
      <Toggle size="sm" pressScale={false} aria-label="Mute" className="w-9 px-0">
        <SpeakerSlashIcon size={15} />
      </Toggle>
    </div>
  )
}
```

## When to Use & Alternatives

- Standalone two-state button inside toolbars or cards (favorite, mute, filter active)

| Alternative | When to Choose It Instead |
| --- | --- |
| [Switch](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/switch.md) | On/off sliders in settings pages |
| [ToggleGroup](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toggle-group.md) | Multiple related toggle buttons grouped together (alignment, text formatting) |
| [Button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md) | One-shot actions without a persistent pressed state |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Space / Enter` | Toggle pressed / unpressed state |

## API Reference

### Toggle

Also takes the props of [Base UI Toggle](https://base-ui.com/react/components/toggle.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `'sm' \| 'md'` | `'md'` | Height: sm 32px, md 40px |
| `pressScale?` | `boolean` | `true` | Scales down slightly when pressed |

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-pressed` | Present when the toggle is pressed |
| `data-disabled` | Present when disabled |
