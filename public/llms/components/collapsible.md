# Collapsible

> Single expandable and collapsible content section.

- Install: `npx shadcn@latest add @glaze/collapsible`
- Import from: `@/components/ui/collapsible`
- Exports: `Collapsible`, `CollapsibleTrigger`, `CollapsibleContent`
- Built on: `@base-ui/react/collapsible` ([Base UI docs](https://base-ui.com/react/components/collapsible.md))
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/collapsible.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/collapsible-demo.json

## Usage

```tsx
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { HueTag } from '@/components/ui/hue-tag'

export function Example() {
  return (
    <Collapsible defaultOpen>
      <CollapsibleTrigger>
        <span className="flex items-center gap-2">
          Routing rules
          <HueTag size="xs">3 active</HueTag>
        </span>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <p>/static/* cached for 30 days, /api/* not cached, all other paths go to origin.</p>
      </CollapsibleContent>
    </Collapsible>
  )
}
```

## Examples

### Multiple panels

```tsx
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { CountBadge } from '@/components/ui/count-badge'

export function Example() {
  return (
    <div className="flex flex-col gap-2.5">
      <Collapsible>
        <CollapsibleTrigger>
          <span className="flex items-center gap-2">
            Environment variables
            <CountBadge count={4} hue="accent" />
          </span>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <code>NODE_ENV=production</code>
        </CollapsibleContent>
      </Collapsible>
      <Collapsible>
        <CollapsibleTrigger>Build artifact checksum</CollapsibleTrigger>
        <CollapsibleContent>
          <code>sha256: 9f86d081...</code>
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}
```

### Collapsible code

```tsx
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { HueTag } from '@/components/ui/hue-tag'

export function Example() {
  return (
    <Collapsible>
      <CollapsibleTrigger>
        <span className="flex items-center gap-2">
          tsconfig.json
          <HueTag tone="neutral" size="xs">JSON</HueTag>
        </span>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <pre className="rounded-inner glaze-on-dark bg-glaze-ink p-3 text-2xs text-glaze-n0">{'{ "compilerOptions": { "strict": true } }'}</pre>
      </CollapsibleContent>
    </Collapsible>
  )
}
```

### Controlled and disabled

Control expansion with open and onOpenChange; disabled prevents toggling.

```tsx
import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'

export function Example() {
  const [open, setOpen] = React.useState(false)
  return (
    <div className="flex flex-col gap-3">
      <Button size="sm" variant="secondary" onClick={() => setOpen((o) => !o)}>
        {open ? 'Collapse' : 'Expand'}
      </Button>
      <Collapsible open={open} onOpenChange={setOpen}>
        <CollapsibleTrigger>Advanced network settings</CollapsibleTrigger>
        <CollapsibleContent>MTU 1500 · Keep-Alive 60s · TLS 1.3</CollapsibleContent>
      </Collapsible>
      <Collapsible disabled>
        <CollapsibleTrigger>Security audit policy (no access)</CollapsibleTrigger>
        <CollapsibleContent>Visible to admins only</CollapsibleContent>
      </Collapsible>
    </div>
  )
}
```

## When to Use & Alternatives

- Single show/hide disclosure such as "Advanced settings", "More filters", or "Show details"

| Alternative | When to Choose It Instead |
| --- | --- |
| [Accordion](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/accordion.md) | Multiple peer collapsible sections coordinated together |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter / Space` | Toggle expanded / collapsed state |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### Collapsible

Also takes the props of [Base UI Collapsible.Root](https://base-ui.com/react/components/collapsible.md).

### CollapsibleTrigger

Also takes the props of [Base UI Collapsible.Trigger](https://base-ui.com/react/components/collapsible.md).

### CollapsibleContent

Also takes the props of [Base UI Collapsible.Panel](https://base-ui.com/react/components/collapsible.md).

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-open` | Present when expanded |
| `data-panel-open` | Present on the trigger when the panel is expanded |

### CSS Variables

- `--collapsible-panel-height`
