# RadioGroup

> Group of mutually exclusive radio options.

- Install: `npx shadcn@latest add @glaze/radio-group`
- Import from: `@/components/ui/radio-group`
- Exports: `RadioGroup`
- Built on: `@base-ui/react/radio-group` ([Base UI docs](https://base-ui.com/react/components/radio-group.md))
- npm dependencies: `@base-ui/react`, `cn`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/radio-group.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/radio-group-demo.json

## Usage

```tsx
import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'

export function Example() {
  return (
    <RadioGroup defaultValue="balanced">
      <label className="flex items-start gap-2.5">
        <Radio value="eco" />
        <span className="flex flex-col gap-0.5">
          <span className="text-sm font-medium">Power saver</span>
          <span className="text-xs text-glaze-n600">Syncs less often</span>
        </span>
      </label>
      <label className="flex items-start gap-2.5">
        <Radio value="balanced" />
        <span className="flex flex-col gap-0.5">
          <span className="text-sm font-medium">Balanced</span>
          <span className="text-xs text-glaze-n600">Balances performance and power</span>
        </span>
      </label>
    </RadioGroup>
  )
}
```

## Examples

### Card style

```tsx
import * as React from 'react'
import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'

export function Example() {
  const [plan, setPlan] = React.useState('pro')
  return (
    <RadioGroup value={plan} onValueChange={(v) => setPlan(String(v))}>
      {[
        { value: 'starter', label: 'Starter', description: '3 edge nodes' },
        { value: 'pro', label: 'Pro', description: 'Unlimited nodes, off-site backup' },
      ].map((item) => (
        <label
          key={item.value}
          className="flex items-start gap-2.5 rounded-inner bg-glaze-n25 px-4 py-3 has-data-checked:ring-2 has-data-checked:ring-glaze-accent-500"
        >
          <Radio value={item.value} />
          <span className="flex flex-col gap-0.5">
            <span className="text-sm font-medium">{item.label}</span>
            <span className="text-xs text-glaze-n600">{item.description}</span>
          </span>
        </label>
      ))}
    </RadioGroup>
  )
}
```

### With fieldset

```tsx
import { FieldLegend, FieldSet } from '@/components/ui/fieldset'
import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'

export function Example() {
  return (
    <FieldSet>
      <FieldLegend>Update channel</FieldLegend>
      <RadioGroup defaultValue="stable" name="channel">
        <label className="flex items-center gap-2.5 text-sm font-medium">
          <Radio value="stable" />
          Stable
        </label>
        <label className="flex items-center gap-2.5 text-sm font-medium">
          <Radio value="canary" />
          Beta
        </label>
      </RadioGroup>
    </FieldSet>
  )
}
```

### Disabled and horizontal

```tsx
import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'

export function Example() {
  return (
    <RadioGroup defaultValue="cn-sh" disabled className="flex-row gap-5">
      <label className="flex items-center gap-2 text-sm font-medium">
        <Radio value="cn-sh" />
        China East (Shanghai)
      </label>
      <label className="flex items-center gap-2 text-sm font-medium">
        <Radio value="cn-bj" />
        China North (Beijing)
      </label>
    </RadioGroup>
  )
}
```

## When to Use & Alternatives

- 2–6 mutually exclusive form options that should remain visible with optional descriptions

| Alternative | When to Choose It Instead |
| --- | --- |
| [Select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md) | More than 6 options that should collapse into a dropdown |
| [SegmentedControl](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md) | Compact instant switching in toolbars or card headers |
| [CheckboxGroup](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/checkbox-group.md) | Allowing multiple options to be checked at once |
| [Questionnaire](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/questionnaire.md) | Several questions in a row, shown one at a time |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `↑ / ↓ / ← / →` | Move between radio options in the group |
| `Space` | Select the focused option |

## API Reference

### RadioGroup

Also takes the props of [Base UI RadioGroup](https://base-ui.com/react/components/radio-group.md).

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-disabled` | Present when the entire group is disabled |
