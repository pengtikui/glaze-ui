# Field

> Composes a label, control, description, and validation message.

- Install: `npx shadcn@latest add @glaze/field`
- Import from: `@/components/ui/field`
- Exports: `Field`, `FieldLabel`, `FieldDescription`, `FieldError`, `FieldControl`, `FieldGroup`, `FieldContent`, `FieldSeparator`
- Built on: `@base-ui/react/field` ([Base UI docs](https://base-ui.com/react/components/field.md))
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/field.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/field-demo.json

## Usage

```tsx
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <Field name="domain">
      <FieldLabel>Custom domain</FieldLabel>
      <Input placeholder="https://example.com" />
      <FieldDescription>Takes about 10 minutes to apply</FieldDescription>
    </Field>
  )
}
```

## Examples

### Validation errors

FieldError match corresponds to native ValidityState keys.

```tsx
import { Button } from '@/components/ui/button'
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
      <Field name="slug" validationMode="onBlur">
        <FieldLabel>Repository name</FieldLabel>
        <Input required pattern="^[a-z0-9-]+$" placeholder="e.g. order-service" />
        <FieldDescription>Lowercase letters, numbers, and hyphens only</FieldDescription>
        <FieldError match="valueMissing">Repository name is required</FieldError>
        <FieldError match="patternMismatch">Use only lowercase letters, numbers, and hyphens (-)</FieldError>
      </Field>
      <Button type="submit" size="sm">Submit</Button>
    </form>
  )
}
```

### Disabled and invalid

disabled cascades to inner controls; invalid displays FieldError immediately.

```tsx
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <Field name="org" disabled>
        <FieldLabel>Organization</FieldLabel>
        <Input defaultValue="acme-core" />
      </Field>
      <Field name="token" invalid>
        <FieldLabel>Access token</FieldLabel>
        <Input defaultValue="tok_expired_920" />
        <FieldError match={true}>This token has expired</FieldError>
      </Field>
    </div>
  )
}
```

### Horizontal layout, groups, and native controls

Group fields with FieldGroup and FieldSeparator; pair orientation="horizontal" with FieldContent for switches, and use FieldControl for native inputs.

```tsx
import {
  Field,
  FieldContent,
  FieldControl,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from '@/components/ui/field'
import { Switch } from '@/components/ui/switch'

export function Example() {
  return (
    <FieldGroup className="max-w-md">
      <Field name="alerts" orientation="horizontal" className="justify-between">
        <FieldContent>
          <FieldLabel>Anomaly alerts</FieldLabel>
          <FieldDescription>Notify when error rate exceeds 1%</FieldDescription>
        </FieldContent>
        <Switch defaultChecked hue="accent" />
      </Field>
      <FieldSeparator />
      <Field name="webhook-port">
        <FieldLabel>Listen port</FieldLabel>
        <FieldControl
          type="number"
          defaultValue={8080}
          className="h-10 rounded-full bg-glaze-n25 px-4 text-sm outline-none"
        />
      </Field>
    </FieldGroup>
  )
}
```

## API Reference

### Field

Also takes the props of [Base UI Field.Root](https://base-ui.com/react/components/field.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation?` | `'vertical' \| 'horizontal'` | `'vertical'` | Layout: vertical puts the label on top, horizontal puts label and control on one row (checkboxes, switches) |

### FieldLabel

Also takes the props of [Base UI Field.Label](https://base-ui.com/react/components/field.md).

### FieldDescription

Also takes the props of [Base UI Field.Description](https://base-ui.com/react/components/field.md).

### FieldError

Also takes the props of [Base UI Field.Error](https://base-ui.com/react/components/field.md).

### FieldControl

Also takes the props of [Base UI Field.Control](https://base-ui.com/react/components/field.md).

### FieldGroup

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### FieldContent

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### FieldSeparator

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-invalid` | Present when field validation fails |
| `data-valid` | Present when field validation passes |
| `data-dirty` | Present when the field value has changed |
| `data-touched` | Present when the field has been blurred |
