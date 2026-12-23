# Checkbox

> Checkbox control with indeterminate state support.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/checkbox
```

- **Registry JSON**: `/r/checkbox.json`
- **Import Path**: `@/components/ui/checkbox`
- **Exports**: `Checkbox`, `CheckboxIndicator`
- **Base UI Primitive**: `@base-ui/react/checkbox` ([Base UI Docs](https://base-ui.com/react/components/checkbox))
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/style`

## When to Use & Alternatives

- Single form opt-ins (accept terms) or multi-row selection in tables and lists
- Parent-child hierarchies requiring an indeterminate state

| Alternative | When to Choose It Instead |
| --- | --- |
| [Switch](/llms/components/switch.md) | System settings that take effect immediately |
| [CheckboxGroup](/llms/components/checkbox-group.md) | Related multi-select options with shared state and select-all syncing |
| [RadioGroup](/llms/components/radio-group.md) | Choosing exactly one option from a set |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Space` | Toggle checked / unchecked state |

## API Reference

### Checkbox

Extends: `React.ComponentProps<typeof BaseCheckbox.Root>`

Inherits standard Base UI / HTML element props.

### CheckboxIndicator

Extends: `React.ComponentProps<typeof BaseCheckbox.Indicator>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-checked` | Present when checked |
| `data-unchecked` | Present when unchecked |
| `data-indeterminate` | Present when indeterminate |
| `data-disabled` | Present when disabled |

## Source Code

```tsx
import * as React from 'react'
import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox'
import { Check, Minus } from '@phosphor-icons/react'
import { cn } from 'cn'

/** The checkbox itself; compose the text label with an outer `<label>` or Field. Renders the default check icon when children is omitted. */
export function Checkbox({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseCheckbox.Root>) {
  return (
    <BaseCheckbox.Root
      data-slot="checkbox"
      className={cn(
        'glaze-hit-area [--glaze-hit-size:32px] relative box-border inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-md border-[1.5px] p-0 outline-none',
        'transition-[transform,background-color,border-color,color] duration-150 ease-[cubic-bezier(0.2,0,0,1)] active:[transform:scale(0.97)]',
        'border-glaze-n400 bg-glaze-n0 hover:border-glaze-n600',
        'data-checked:border-glaze-n900 data-checked:bg-glaze-inverse data-checked:text-glaze-on-inverse',
        'data-indeterminate:border-glaze-accent-500 data-indeterminate:bg-glaze-accent-500 data-indeterminate:text-glaze-on-accent',
        'focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-offset-2',
        'data-disabled:pointer-events-none data-disabled:opacity-45',
        className,
      )}
      {...props}
    >
      {children ?? <CheckboxIndicator />}
    </BaseCheckbox.Root>
  )
}

/** Check icon. Shows a dash when indeterminate; pass children to use your own icon. */
export function CheckboxIndicator({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseCheckbox.Indicator>) {
  return (
    <BaseCheckbox.Indicator
      data-slot="checkbox-indicator"
      className={cn(
        'pointer-events-none absolute inset-0 flex items-center justify-center transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.2,0,0,1)] data-ending-style:[transform:scale(0.65)] data-ending-style:opacity-0 data-starting-style:[transform:scale(0.65)] data-starting-style:opacity-0',
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <Check size={12} weight="bold" className="in-data-indeterminate:hidden" />
          <Minus size={12} weight="bold" className="hidden in-data-indeterminate:block" />
        </>
      )}
    </BaseCheckbox.Indicator>
  )
}
```
