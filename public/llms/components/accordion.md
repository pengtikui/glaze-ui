# Accordion

> Stack of collapsible content panels.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/accordion
```

- **Registry JSON**: `/r/accordion.json`
- **Import Path**: `@/components/ui/accordion`
- **Exports**: `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent`
- **Base UI Primitive**: `@base-ui/react/accordion` ([Base UI Docs](https://base-ui.com/react/components/accordion))
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/style`

## When to Use & Alternatives

- Uniform groups of FAQs, settings categories, or detail sections supporting single or multiple expansion

| Alternative | When to Choose It Instead |
| --- | --- |
| [Collapsible](/llms/components/collapsible.md) | A single standalone expand/collapse section |
| [Tabs](/llms/components/tabs.md) | Peer sections viewed one at a time |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter / Space` | Expand or collapse the focused panel |
| `Tab / Shift + Tab` | Follow the page tab order, including controls in expanded panels |

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### Accordion

Extends: `React.ComponentProps<typeof BaseAccordion.Root>`

Inherits standard Base UI / HTML element props.

### AccordionItem

Extends: `React.ComponentProps<typeof BaseAccordion.Item>`

Inherits standard Base UI / HTML element props.

### AccordionTrigger

Extends: `React.ComponentProps<typeof BaseAccordion.Trigger>`

Inherits standard Base UI / HTML element props.

### AccordionContent

Extends: `React.ComponentProps<typeof BaseAccordion.Panel>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-open` | Present when the panel is expanded |
| `data-panel-open` | Present on the trigger when its panel is expanded |
| `data-disabled` | Present when the item is disabled |

### CSS Variables

- `--accordion-panel-height`

## Source Code

```tsx
import * as React from 'react'
import { Accordion as BaseAccordion } from '@base-ui/react/accordion'
import { CaretDown } from '@phosphor-icons/react'
import { cn } from 'cn'

export function Accordion({ className, ...props }: React.ComponentProps<typeof BaseAccordion.Root>) {
  return (
    <BaseAccordion.Root
      data-slot="accordion"
      className={cn('flex w-full flex-col gap-2', className)}
      {...props}
    />
  )
}

export function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof BaseAccordion.Item>) {
  return (
    <BaseAccordion.Item
      data-slot="accordion-item"
      className={cn(
        'overflow-hidden rounded-inner bg-glaze-n25 transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] data-open:bg-glaze-n150',
        className,
      )}
      {...props}
    />
  )
}

/** Header row with an expand chevron on the right. */
export function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseAccordion.Trigger>) {
  return (
    <BaseAccordion.Header data-slot="accordion-header" className="flex">
      <BaseAccordion.Trigger
        data-slot="accordion-trigger"
        className={cn(
          'group flex flex-1 cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-semibold text-glaze-n900 outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-inset',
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
      </BaseAccordion.Trigger>
    </BaseAccordion.Header>
  )
}

/** Expanded content. `className` goes on the inner content, so set padding with `px-*`, `pb-*` directly. */
export function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseAccordion.Panel>) {
  return (
    <BaseAccordion.Panel
      data-slot="accordion-content"
      className="h-(--accordion-panel-height) overflow-hidden text-sm leading-relaxed text-glaze-n700 transition-[height,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0"
      {...props}
    >
      <div className={cn('px-4 pb-4', className)}>{children}</div>
    </BaseAccordion.Panel>
  )
}
```
