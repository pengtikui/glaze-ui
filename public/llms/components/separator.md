# Separator

> Horizontal or vertical dividing line.

- Install: `npx shadcn@latest add @glaze/separator`
- Import from: `@/components/ui/separator`
- Exports: `Separator`
- Built on: `@base-ui/react/separator` ([Base UI docs](https://base-ui.com/react/components/separator.md))
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/separator.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/separator-demo.json

## Usage

```tsx
import { Separator } from '@/components/ui/separator'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <div>Account settings</div>
      <Separator />
      <div className="flex h-6 items-center gap-3">
        <span>Profile</span>
        <Separator orientation="vertical" />
        <span>Security</span>
      </div>
    </div>
  )
}
```

## Examples

### Inside cards

```tsx
import { Separator } from '@/components/ui/separator'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Tile tone="white">
      <div className="font-semibold">Shanghai primary cluster</div>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-3 text-xs">
        <span>14 nodes</span>
        <Separator orientation="vertical" />
        <span>326 containers</span>
      </div>
    </Tile>
  )
}
```

### In action bars

```tsx
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

export function Example() {
  return (
    <div className="flex h-10 items-center gap-3 rounded-full bg-glaze-n25 px-4">
      <span>14 online</span>
      <Separator orientation="vertical" className="h-4" />
      <span>P95 18ms</span>
      <Separator orientation="vertical" className="h-4" />
      <Button size="sm" variant="soft">Refresh</Button>
    </div>
  )
}
```

## API Reference

### Separator

Also takes the props of [Base UI Separator](https://base-ui.com/react/components/separator.md).

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-orientation` | horizontal | vertical |
