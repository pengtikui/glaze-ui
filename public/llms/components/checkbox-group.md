# CheckboxGroup

> Group of checkboxes with select-all support.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/checkbox-group
```

- **Registry JSON**: `/r/checkbox-group.json`
- **Import Path**: `@/components/ui/checkbox-group`
- **Exports**: `CheckboxGroup`
- **Base UI Primitive**: `@base-ui/react/checkbox-group` ([Base UI Docs](https://base-ui.com/react/components/checkbox-group))
- **NPM Dependencies**: `@base-ui/react`, `cn`

## When to Use & Alternatives

- Multiple simultaneously selectable preferences, permissions, or filters with select-all / indeterminate support

| Alternative | When to Choose It Instead |
| --- | --- |
| [RadioGroup](/llms/components/radio-group.md) | Mutually exclusive choices where only one can be selected |
| [Combobox](/llms/components/combobox.md) | More than 8 options needing search filtering or tag chips |

## API Reference

### CheckboxGroup

Extends: `React.ComponentProps<typeof BaseCheckboxGroup>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the entire group is disabled |

## Source Code

```tsx
import * as React from 'react'
import { CheckboxGroup as BaseCheckboxGroup } from '@base-ui/react/checkbox-group'
import { cn } from 'cn'

/** Checkbox group containing Checkboxes; a Checkbox with `parent` is the select-all box. */
export function CheckboxGroup({
  className,
  ...props
}: React.ComponentProps<typeof BaseCheckboxGroup>) {
  return (
    <BaseCheckboxGroup
      data-slot="checkbox-group"
      className={cn('flex flex-col gap-2.5', className)}
      {...props}
    />
  )
}
```
