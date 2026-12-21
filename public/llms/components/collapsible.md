# Collapsible

> Single expandable and collapsible content section.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/collapsible
```

- **Registry JSON**: `/r/collapsible.json`
- **Import Path**: `@/components/ui/collapsible`
- **Exports**: `Collapsible`, `CollapsibleTrigger`, `CollapsibleContent`
- **Base UI Primitive**: `@base-ui/react/collapsible` ([Base UI Docs](https://base-ui.com/react/components/collapsible))
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/style`

## When to Use & Alternatives

- Single show/hide disclosure such as "Advanced settings", "More filters", or "Show details"

| Alternative | When to Choose It Instead |
| --- | --- |
| [Accordion](/llms/components/accordion.md) | Multiple peer collapsible sections coordinated together |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter / Space` | Toggle expanded / collapsed state |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### Collapsible

Extends: `React.ComponentProps<typeof BaseCollapsible.Root>`

Inherits standard Base UI / HTML element props.

### CollapsibleTrigger

Extends: `React.ComponentProps<typeof BaseCollapsible.Trigger>`

Inherits standard Base UI / HTML element props.

### CollapsibleContent

Extends: `React.ComponentProps<typeof BaseCollapsible.Panel>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-open` | Present when expanded |
| `data-panel-open` | Present on the trigger when the panel is expanded |

### CSS Variables

- `--collapsible-panel-height`

## Source Code

```tsx
import * as React from 'react'
import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible'
import { CaretDown } from '@phosphor-icons/react'
import { cn } from 'cn'

export function Collapsible({
  className,
  ...props
}: React.ComponentProps<typeof BaseCollapsible.Root>) {
  return (
    <BaseCollapsible.Root
      data-slot="collapsible"
      className={cn('rounded-inner bg-glaze-n25 p-4', className)}
      {...props}
    />
  )
}

/** Header row with an expand chevron on the right. */
export function CollapsibleTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseCollapsible.Trigger>) {
  return (
    <BaseCollapsible.Trigger
      data-slot="collapsible-trigger"
      className={cn(
        'group flex w-full cursor-pointer items-center justify-between gap-2 text-left text-[14px] font-bold text-glaze-n900 outline-none',
        className,
      )}
      {...props}
    >
      {children}
      <CaretDown
        size={16}
        weight="bold"
        className="shrink-0 text-glaze-n500 transition-[rotate] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-panel-open:rotate-180"
      />
    </BaseCollapsible.Trigger>
  )
}

/** Expanded content. `className` goes on the inner content, so set spacing with `pt-*` directly. */
export function CollapsibleContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseCollapsible.Panel>) {
  return (
    <BaseCollapsible.Panel
      data-slot="collapsible-content"
      className="h-(--collapsible-panel-height) overflow-hidden transition-[height,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0"
      {...props}
    >
      <div className={cn('pt-3 text-[14px] leading-relaxed text-glaze-n700', className)}>
        {children}
      </div>
    </BaseCollapsible.Panel>
  )
}
```
