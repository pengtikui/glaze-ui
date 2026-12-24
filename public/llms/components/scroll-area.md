# ScrollArea

> Scrollable container with custom-styled scrollbars.

- Install: `npx shadcn@latest add @glaze/scroll-area`
- Import from: `@/components/ui/scroll-area`
- Exports: `ScrollArea`, `ScrollBar`
- Built on: `@base-ui/react/scroll-area` ([Base UI docs](https://base-ui.com/react/components/scroll-area.md))
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/scroll-area.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/scroll-area-demo.json

## Usage

```tsx
import { ScrollArea } from '@/components/ui/scroll-area'

export function Example() {
  return (
    <ScrollArea className="h-44 rounded-inner bg-glaze-n25 p-4">
      <div className="flex flex-col gap-2.5">
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} className="rounded-control bg-glaze-n0 px-3.5 py-2.5 text-sm">
            Cluster event #{i + 1}
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}
```

## Examples

### Horizontal scrolling

Set w-max on the inner container and include a horizontal ScrollBar in children.

```tsx
import { HueTag } from '@/components/ui/hue-tag'
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'

export function Example() {
  return (
    <ScrollArea className="w-full max-w-lg rounded-inner bg-glaze-n25 p-4">
      <div className="flex w-max gap-3">
        {(['sky', 'mint', 'peach', 'lilac', 'rose'] as const).map((hue) => (
          <div key={hue} className="h-24 w-32 shrink-0 rounded-inner bg-glaze-n0 p-3">
            <HueTag hue={hue} size="xs">{hue}</HueTag>
          </div>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}
```

### Both axes

```tsx
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'

export function Example() {
  return (
    <ScrollArea className="h-44 w-full max-w-lg rounded-inner bg-glaze-n25 p-3">
      <div className="w-[640px] rounded-inner bg-glaze-n0 p-4">
        {/* wide table content */}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}
```

## API Reference

### ScrollArea

Also takes the props of [Base UI ScrollArea.Root](https://base-ui.com/react/components/scroll-area.md).

### ScrollBar

Also takes the props of [Base UI ScrollArea.Scrollbar](https://base-ui.com/react/components/scroll-area.md).

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-hovering` | Present while the pointer hovers over the scroll area |
| `data-scrolling` | Present while actively scrolling |
