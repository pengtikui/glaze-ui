# CheckboxGroup

> Group of checkboxes with select-all support.

- Install: `npx shadcn@latest add @glaze/checkbox-group`
- Import from: `@/components/ui/checkbox-group`
- Exports: `CheckboxGroup`
- Built on: `@base-ui/react/checkbox-group` ([Base UI docs](https://base-ui.com/react/components/checkbox-group.md))
- npm dependencies: `@base-ui/react`, `cn`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/checkbox-group.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/checkbox-group-demo.json

## Usage

```tsx
import * as React from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { CheckboxGroup } from '@/components/ui/checkbox-group'

export function Example() {
  const [value, setValue] = React.useState(['auto', 'alerts'])
  return (
    <CheckboxGroup value={value} onValueChange={setValue}>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox value="auto" />
        Automatic security updates
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox value="alerts" />
        Anomaly alerts
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox value="digest" />
        Weekly summary email
      </label>
    </CheckboxGroup>
  )
}
```

## Examples

### Select all

Pass allValues to CheckboxGroup and add parent to the master checkbox.

```tsx
import * as React from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { CheckboxGroup } from '@/components/ui/checkbox-group'

const ALL = ['read', 'write', 'deploy', 'audit']

export function Example() {
  const [selected, setSelected] = React.useState(['read', 'write'])
  return (
    <CheckboxGroup value={selected} onValueChange={setSelected} allValues={ALL}>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox parent />
        All permissions
      </label>
      <div className="ml-6 flex flex-col gap-2">
        {[
          { value: 'read', label: 'View only' },
          { value: 'write', label: 'Edit config' },
          { value: 'deploy', label: 'Deploy to production' },
          { value: 'audit', label: 'Audit logs' },
        ].map((item) => (
          <label key={item.value} className="flex items-center gap-2.5 text-sm font-medium">
            <Checkbox value={item.value} />
            {item.label}
          </label>
        ))}
      </div>
    </CheckboxGroup>
  )
}
```

### Disabled group

```tsx
import { Checkbox } from '@/components/ui/checkbox'
import { CheckboxGroup } from '@/components/ui/checkbox-group'
import { FieldLegend, FieldSet } from '@/components/ui/fieldset'

export function Example() {
  return (
    <FieldSet>
      <FieldLegend>Compliance</FieldLegend>
      <CheckboxGroup defaultValue={['tls']} disabled>
        <label className="flex items-center gap-2.5 text-sm font-medium">
          <Checkbox value="tls" />
          Enforce TLS 1.3
        </label>
        <label className="flex items-center gap-2.5 text-sm font-medium">
          <Checkbox value="public" />
          Allow anonymous access
        </label>
      </CheckboxGroup>
    </FieldSet>
  )
}
```

## When to Use & Alternatives

- Multiple simultaneously selectable preferences, permissions, or filters with select-all / indeterminate support

| Alternative | When to Choose It Instead |
| --- | --- |
| [RadioGroup](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/radio-group.md) | Mutually exclusive choices where only one can be selected |
| [Combobox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/combobox.md) | More than 8 options needing search filtering or tag chips |

## API Reference

### CheckboxGroup

Also takes the props of [Base UI CheckboxGroup](https://base-ui.com/react/components/checkbox-group.md).

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the entire group is disabled |
