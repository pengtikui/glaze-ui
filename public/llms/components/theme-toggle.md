# ThemeToggle

> Control for switching between light, dark, and system themes.

- Install: `npx shadcn@latest add @glaze/theme-toggle`
- Import from: `@/components/ui/theme-toggle`
- Exports: `ThemeToggle`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/controllable`, `@glaze/motion`, `@glaze/style`, `@glaze/theme`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/theme-toggle.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/theme-toggle-demo.json

## Usage

```tsx
import { ThemeToggle } from '@/components/ui/theme-toggle'

export function Example() {
  return (
    <div className="flex items-center gap-5">
      <ThemeToggle />
      <ThemeToggle variant="segmented" />
    </div>
  )
}
```

## Examples

### Segmented style

```tsx
import { ThemeToggle } from '@/components/ui/theme-toggle'

export function Example() {
  return (
    <div className="flex flex-col items-center gap-4">
      <ThemeToggle variant="segmented" showLabels />
      <ThemeToggle variant="segmented" size="sm" showLabels />
    </div>
  )
}
```

### Custom control

useTheme() reads and updates the theme in sync with other toggles on the page.

```tsx
import { Button } from '@/components/ui/button'
import { StatusPill } from '@/components/ui/status-pill'
import { useTheme } from '@/lib/theme'

export function Example() {
  const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme()
  return (
    <div className="flex flex-col items-center gap-3">
      <StatusPill status="info">{`Preference ${theme} · resolved ${resolvedTheme}`}</StatusPill>
      <div className="flex items-center gap-2">
        <Button size="sm" onClick={toggleTheme}>Toggle theme</Button>
        <Button size="sm" variant="secondary" onClick={() => setTheme('system')}>
          Use system
        </Button>
      </div>
    </div>
  )
}
```

### Scoped theme

Add .dark or .light to a container to lock the theme for that section.

```tsx
import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {(['light', 'dark'] as const).map((mode) => (
        <div key={mode} className={`${mode} rounded-tile bg-glaze-canvas p-4 text-glaze-n900`}>
          <div className="rounded-inner bg-glaze-n0 p-3.5">
            <Button size="sm">Pay</Button>
            <Button size="sm" variant="soft">View</Button>
          </div>
        </div>
      ))}
    </div>
  )
}
```

### Compact size and change callback

size="sm" fits compact toolbars; onThemeChange fires when the user manually switches themes.

```tsx
import * as React from 'react'
import { ThemeToggle } from '@/components/ui/theme-toggle'

export function Example() {
  const [lastPicked, setLastPicked] = React.useState<string | null>(null)
  return (
    <div className="flex items-center gap-4">
      <ThemeToggle size="sm" onThemeChange={setLastPicked} />
      <ThemeToggle variant="segmented" size="sm" onThemeChange={setLastPicked} />
      {lastPicked && <span className="text-xs text-glaze-n600">{lastPicked}</span>}
    </div>
  )
}
```

## API Reference

### ThemeToggle

Also takes the props of [HTML attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes). Narrowed as `Omit<React.HTMLAttributes<HTMLElement>, 'onChange' \| 'defaultValue'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `'icon' \| 'segmented'` | `'icon'` | icon is a single button switching between light and dark; segmented picks light, dark or system |
| `size?` | `'sm' \| 'md'` | `'md'` | Height of the control |
| `showLabels?` | `boolean` | `false` | Shows text next to the icons in the segmented style |
| `onThemeChange?` | `(theme: ThemePreference, eventDetails: ThemeToggleChangeEventDetails) => void` | — | Called on every switch; cancel it to keep the current theme |
| `ref?` | `React.Ref<HTMLElement>` | — | Ref of the root: the button, or the radio group when segmented |

### Types

- `ThemeToggleChangeEventDetails` = `ChangeEventDetails<'none' \| 'trigger-press'>`

### CSS Variables

- `--glaze-raised`
- `--glaze-shadow-subtle`
