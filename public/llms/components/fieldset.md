# FieldSet

> Grouped form fields with a shared legend.

- Install: `npx shadcn@latest add @glaze/fieldset`
- Import from: `@/components/ui/fieldset`
- Exports: `FieldSet`, `FieldLegend`
- Built on: `@base-ui/react/fieldset` ([Base UI docs](https://base-ui.com/react/components/fieldset.md))
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/fieldset.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/fieldset-demo.json

## Usage

```tsx
import { FieldLegend, FieldSet } from '@/components/ui/fieldset'
import { Switch } from '@/components/ui/switch'

export function Example() {
  return (
    <FieldSet>
      <FieldLegend>Notifications</FieldLegend>
      <label className="flex items-center justify-between">
        <span>Webhook alerts</span>
        <Switch defaultChecked hue="accent" />
      </label>
      <label className="flex items-center justify-between">
        <span>Daily email digest</span>
        <Switch hue="accent" />
      </label>
    </FieldSet>
  )
}
```

## Examples

### Field group

```tsx
import { Field, FieldLabel } from '@/components/ui/field'
import { FieldLegend, FieldSet } from '@/components/ui/fieldset'
import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <FieldSet>
      <FieldLegend>TLS certificate</FieldLegend>
      <Field name="cn">
        <FieldLabel>Primary domain</FieldLabel>
        <Input surface="white" defaultValue="shop.example.com" />
      </Field>
      <Field name="email">
        <FieldLabel>Renewal reminder email</FieldLabel>
        <Input surface="white" type="email" defaultValue="ops@example.com" />
      </Field>
    </FieldSet>
  )
}
```

### Disabled group

```tsx
import { Field, FieldLabel } from '@/components/ui/field'
import { FieldLegend, FieldSet } from '@/components/ui/fieldset'
import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <FieldSet disabled>
      <FieldLegend>Enterprise features (not enabled)</FieldLegend>
      <Field name="ip">
        <FieldLabel>Static egress IP</FieldLabel>
        <Input surface="white" defaultValue="103.24.18.9" />
      </Field>
    </FieldSet>
  )
}
```

## API Reference

### FieldSet

Also takes the props of [Base UI Fieldset.Root](https://base-ui.com/react/components/fieldset.md).

### FieldLegend

Also takes the props of [Base UI Fieldset.Legend](https://base-ui.com/react/components/fieldset.md).

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the fieldset is disabled |

### CSS Variables

- `--radius-inner`
