# FieldSet

> Grouped form fields with a shared legend.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/fieldset
```

- **Registry JSON**: `/r/fieldset.json`
- **Import Path**: `@/components/ui/fieldset`
- **Exports**: `FieldSet`, `FieldLegend`
- **Base UI Primitive**: `@base-ui/react/fieldset` ([Base UI Docs](https://base-ui.com/react/components/fieldset))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/style`

## API Reference

### FieldSet

Extends: `React.ComponentProps<typeof BaseFieldset.Root>`

Inherits standard Base UI / HTML element props.

### FieldLegend

Extends: `React.ComponentProps<typeof BaseFieldset.Legend>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the fieldset is disabled |

### CSS Variables

- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { Fieldset as BaseFieldset } from '@base-ui/react/fieldset'
import { cn } from 'cn'

export function FieldSet({ className, ...props }: React.ComponentProps<typeof BaseFieldset.Root>) {
  return (
    <BaseFieldset.Root
      data-slot="field-set"
      className={cn('flex w-full flex-col gap-4 rounded-inner bg-glaze-n25 p-5', className)}
      {...props}
    />
  )
}

export function FieldLegend({
  className,
  ...props
}: React.ComponentProps<typeof BaseFieldset.Legend>) {
  return (
    <BaseFieldset.Legend
      data-slot="field-legend"
      className={cn('text-base font-semibold text-glaze-n900', className)}
      {...props}
    />
  )
}
```
