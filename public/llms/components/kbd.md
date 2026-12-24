# Kbd

> A label for keys and key combinations. Bind shortcuts in your app.

- Install: `npx shadcn@latest add @glaze/kbd`
- Import from: `@/components/ui/kbd`
- Exports: `Kbd`, `KbdGroup`
- npm dependencies: `cn`
- Registry dependencies: `@glaze/style`, `@glaze/tile`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/kbd.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/kbd-demo.json

## Usage

```tsx
import { Kbd, KbdGroup } from '@/components/ui/kbd'

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd variant="raised">Shift</Kbd>
        <Kbd variant="raised">P</Kbd>
      </KbdGroup>
    </div>
  )
}
```

## Examples

### Variants and sizes

variant accepts soft, raised, or ghost; size accepts sm or md.

```tsx
import { Kbd, KbdGroup } from '@/components/ui/kbd'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <KbdGroup>
        <Kbd variant="soft" size="sm">⌘</Kbd>
        <Kbd variant="soft" size="sm">S</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd variant="raised" size="md">⌘</Kbd>
        <Kbd variant="raised" size="md">Enter</Kbd>
      </KbdGroup>
      <Kbd variant="ghost">Esc</Kbd>
    </div>
  )
}
```

### Tile adaptation

```tsx
import { Kbd, KbdGroup } from '@/components/ui/kbd'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Tile tone="ink" className="min-h-0 flex-row items-center justify-between py-4">
      <span>Command palette</span>
      <KbdGroup>
        <Kbd size="md">⌘</Kbd>
        <Kbd size="md">K</Kbd>
      </KbdGroup>
    </Tile>
  )
}
```

## API Reference

### Kbd

Also takes the props of [`<kbd>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/kbd).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `KbdVariant` | `'soft'` | Appearance: soft soft background, raised slightly raised key, ghost no background |
| `size?` | `KbdSize` | `'sm'` | Size |

### KbdGroup

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### Types

- `KbdVariant` = `'soft' \| 'raised' \| 'ghost'`
- `KbdSize` = `'sm' \| 'md'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-variant` | Visual style (soft | raised | ghost) |
| `data-size` | Size preset (sm | md) |

### CSS Variables

- `--glaze-shadow-subtle`
