# Field

> Composes a label, control, description, and validation message.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/field
```

- **Registry JSON**: `/r/field.json`
- **Import Path**: `@/components/ui/field`
- **Exports**: `Field`, `FieldLabel`, `FieldDescription`, `FieldError`, `FieldControl`, `FieldGroup`, `FieldContent`, `FieldSeparator`
- **Base UI Primitive**: `@base-ui/react/field` ([Base UI Docs](https://base-ui.com/react/components/field))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/style`

## API Reference

### Field

Extends: `React.ComponentProps<typeof BaseField.Root>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation?` | `'vertical' \| 'horizontal'` | `'vertical'` | Layout: vertical puts the label on top, horizontal puts label and control on one row (checkboxes, switches) |

### FieldLabel

Extends: `React.ComponentProps<typeof BaseField.Label>`

Inherits standard Base UI / HTML element props.

### FieldDescription

Extends: `React.ComponentProps<typeof BaseField.Description>`

Inherits standard Base UI / HTML element props.

### FieldError

Extends: `React.ComponentProps<typeof BaseField.Error>`

Inherits standard Base UI / HTML element props.

### FieldControl

Extends: `React.ComponentProps<typeof BaseField.Control>`

Inherits standard Base UI / HTML element props.

### FieldGroup

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### FieldContent

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### FieldSeparator

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-invalid` | Present when field validation fails |
| `data-valid` | Present when field validation passes |
| `data-dirty` | Present when the field value has changed |
| `data-touched` | Present when the field has been blurred |

## Source Code

```tsx
import * as React from 'react'
import { Field as BaseField } from '@base-ui/react/field'
import { cn } from 'cn'

export interface FieldProps extends React.ComponentProps<typeof BaseField.Root> {
  /** Layout: vertical puts the label on top, horizontal puts label and control on one row (checkboxes, switches) */
  orientation?: 'vertical' | 'horizontal'
}

export function Field({ orientation = 'vertical', className, ...props }: FieldProps) {
  return (
    <BaseField.Root
      data-slot="field"
      data-orientation={orientation}
      className={cn(
        'flex w-full gap-1.5',
        orientation === 'horizontal' ? 'flex-row items-center gap-3' : 'flex-col',
        className,
      )}
      {...props}
    />
  )
}

export function FieldLabel({ className, ...props }: React.ComponentProps<typeof BaseField.Label>) {
  return (
    <BaseField.Label
      data-slot="field-label"
      className={cn('text-[14px] font-semibold text-glaze-n900', className)}
      {...props}
    />
  )
}

export function FieldDescription({
  className,
  ...props
}: React.ComponentProps<typeof BaseField.Description>) {
  return (
    <BaseField.Description
      data-slot="field-description"
      className={cn('text-[12px] text-glaze-n600', className)}
      {...props}
    />
  )
}

export function FieldError({ className, ...props }: React.ComponentProps<typeof BaseField.Error>) {
  return (
    <BaseField.Error
      data-slot="field-error"
      className={cn('text-[12px] font-medium text-glaze-coral-700', className)}
      {...props}
    />
  )
}

/** Unstyled native input wired to Field validation and accessibility; for a styled one, use Glaze's Input directly. */
export function FieldControl(props: React.ComponentProps<typeof BaseField.Control>) {
  return <BaseField.Control data-slot="field-control" {...props} />
}

/** A vertical stack of Fields. */
export function FieldGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="field-group"
      className={cn('flex w-full flex-col gap-4', className)}
      {...props}
    />
  )
}

/** Column holding the label and description in a horizontal Field. */
export function FieldContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="field-content"
      className={cn('flex min-w-0 flex-1 flex-col gap-0.5', className)}
      {...props}
    />
  )
}

export function FieldSeparator({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="field-separator"
      role="separator"
      className={cn('h-px w-full bg-glaze-n150', className)}
      {...props}
    />
  )
}
```
