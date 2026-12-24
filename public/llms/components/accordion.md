# Accordion

> Stack of collapsible content panels.

- Install: `npx shadcn@latest add @glaze/accordion`
- Import from: `@/components/ui/accordion`
- Exports: `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent`
- Built on: `@base-ui/react/accordion` ([Base UI docs](https://base-ui.com/react/components/accordion.md))
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/accordion.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/accordion-demo.json

## Usage

```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

export function Example() {
  return (
    <Accordion defaultValue={['a']}>
      <AccordionItem value="a">
        <AccordionTrigger>How do I get an invoice?</AccordionTrigger>
        <AccordionContent>
          Request one from Order details after you pay. We email it within 1 business day.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>Which payment methods do you accept?</AccordionTrigger>
        <AccordionContent>
          Credit card, PayPal, and Apple Pay. Business customers can pay by bank transfer.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
```

## Examples

### Multiple expanded

```tsx
import * as React from 'react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'

export function Example() {
  const [openItems, setOpenItems] = React.useState<string[]>(['network'])
  return (
    <div className="flex flex-col gap-3">
      <Button size="sm" variant="secondary" onClick={() => setOpenItems(['network', 'storage'])}>
        Expand all
      </Button>
      <Accordion multiple value={openItems} onValueChange={(v) => setOpenItems(v as string[])}>
        <AccordionItem value="network">
          <AccordionTrigger>
            <span className="flex min-w-0 flex-col">
              Network and edge acceleration
              <span className="text-xs font-normal text-glaze-n600">Anycast BGP · TLS 1.3</span>
            </span>
          </AccordionTrigger>
          <AccordionContent>
            HTTP/3 acceleration is on for all 42 edge PoPs worldwide.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="storage">
          <AccordionTrigger>
            <span className="flex min-w-0 flex-col">
              Snapshot policy
              <span className="text-xs font-normal text-glaze-n600">Incremental every 6 hours</span>
            </span>
          </AccordionTrigger>
          <AccordionContent>
            Cross-region backups; restore in seconds.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
```

### Subtitles

```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <Accordion defaultValue={['node-1']}>
      <AccordionItem value="node-1">
        <AccordionTrigger>
          <span className="flex min-w-0 flex-col">
            Shanghai primary cluster
            <span className="text-xs font-normal text-glaze-n600">14 nodes online · 11ms latency</span>
          </span>
        </AccordionTrigger>
        <AccordionContent>
          <StatusPill status="normal" size="sm">Health check passed</StatusPill>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
```

### Disabled item

```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

export function Example() {
  return (
    <Accordion defaultValue={['basic']}>
      <AccordionItem value="basic">
        <AccordionTrigger>Basic settings</AccordionTrigger>
        <AccordionContent>Change the instance size and backup schedule anytime.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="enterprise" disabled>
        <AccordionTrigger>Compliance audit (Enterprise)</AccordionTrigger>
        <AccordionContent>Not enabled</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
```

## When to Use & Alternatives

- Uniform groups of FAQs, settings categories, or detail sections supporting single or multiple expansion

| Alternative | When to Choose It Instead |
| --- | --- |
| [Collapsible](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/collapsible.md) | A single standalone expand/collapse section |
| [Tabs](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tabs.md) | Peer sections viewed one at a time |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter / Space` | Expand or collapse the focused panel |
| `Tab / Shift + Tab` | Follow the page tab order, including controls in expanded panels |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### Accordion

Also takes the props of [Base UI Accordion.Root](https://base-ui.com/react/components/accordion.md).

### AccordionItem

Also takes the props of [Base UI Accordion.Item](https://base-ui.com/react/components/accordion.md).

### AccordionTrigger

Also takes the props of [Base UI Accordion.Trigger](https://base-ui.com/react/components/accordion.md).

### AccordionContent

Also takes the props of [Base UI Accordion.Panel](https://base-ui.com/react/components/accordion.md).

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the panel is expanded |
| `data-panel-open` | Present on the trigger when its panel is expanded |
| `data-disabled` | Present when the item is disabled |

### CSS Variables

- `--accordion-panel-height`
