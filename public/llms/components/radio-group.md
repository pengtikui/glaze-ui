# RadioGroup

> Group of mutually exclusive radio options.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/radio-group
```

- **Registry JSON**: `/r/radio-group.json`
- **Import Path**: `@/components/ui/radio-group`
- **Exports**: `RadioGroup`
- **Base UI Primitive**: `@base-ui/react/radio-group` ([Base UI Docs](https://base-ui.com/react/components/radio-group))
- **NPM Dependencies**: `@base-ui/react`, `cn`

## When to Use & Alternatives

- 2–6 mutually exclusive form options that should remain visible with optional descriptions

| Alternative | When to Choose It Instead |
| --- | --- |
| [Select](/llms/components/select.md) | More than 6 options that should collapse into a dropdown |
| [SegmentedControl](/llms/components/segmented-control.md) | Compact instant switching in toolbars or card headers |
| [CheckboxGroup](/llms/components/checkbox-group.md) | Allowing multiple options to be checked at once |
| [Questionnaire](/llms/components/questionnaire.md) | Several questions in a row, shown one at a time |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `↑ / ↓ / ← / →` | Move between radio options in the group |
| `Space` | Select the focused option |

## API Reference

### RadioGroup

Extends: `React.ComponentProps<typeof BaseRadioGroup>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the entire group is disabled |

## Source Code

```tsx
import * as React from 'react'
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group'
import { cn } from 'cn'

/** Radio group containing Radios. */
export function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof BaseRadioGroup>) {
  return (
    <BaseRadioGroup
      data-slot="radio-group"
      className={cn('flex flex-col gap-2.5', className)}
      {...props}
    />
  )
}
```
