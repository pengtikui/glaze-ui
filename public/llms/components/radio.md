# Radio

> Radio option used inside a RadioGroup.

- Install: `npx shadcn@latest add @glaze/radio`
- Import from: `@/components/ui/radio`
- Exports: `Radio`, `RadioIndicator`
- Built on: `@base-ui/react/radio` ([Base UI docs](https://base-ui.com/react/components/radio-group.md))
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/radio.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/radio-demo.json

## Usage

```tsx
import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'

export function Example() {
  return (
    <RadioGroup defaultValue="balanced">
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Radio value="eco" />
        Power saver
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Radio value="balanced" />
        Balanced
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Radio value="turbo" />
        Performance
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
      <label className="flex items-start gap-2.5 rounded-inner bg-glaze-n25 px-4 py-3 hover:bg-glaze-n150 has-data-checked:bg-glaze-accent-100/65 has-data-checked:ring-2 has-data-checked:ring-glaze-accent-500 has-data-checked:ring-inset">
        <Radio value="starter" />
        <span className="flex flex-col gap-0.5">
          <span className="text-sm font-medium">Starter · Free</span>
          <span className="text-xs text-glaze-n600">3 edge nodes</span>
        </span>
      </label>
      <label className="flex items-start gap-2.5 rounded-inner bg-glaze-n25 px-4 py-3 hover:bg-glaze-n150 has-data-checked:bg-glaze-accent-100/65 has-data-checked:ring-2 has-data-checked:ring-glaze-accent-500 has-data-checked:ring-inset">
        <Radio value="pro" />
        <span className="flex flex-col gap-0.5">
          <span className="text-sm font-medium">Pro · $99 / mo</span>
          <span className="text-xs text-glaze-n600">Unlimited nodes, off-site backup</span>
        </span>
      </label>
    </RadioGroup>
  )
}
```

### Horizontal and disabled

```tsx
import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'

export function Example() {
  return (
    <RadioGroup defaultValue="monthly" className="flex-row gap-5">
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Radio value="monthly" />
        Monthly
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Radio value="yearly" />
        Yearly
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Radio value="lifetime" disabled />
        Lifetime
      </label>
    </RadioGroup>
  )
}
```

### Custom indicator

Pass RadioIndicator to customize the selected dot color or size.

```tsx
import { Radio, RadioIndicator } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'

export function Example() {
  return (
    <RadioGroup defaultValue="fast" className="flex-row gap-5">
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Radio value="fast" className="data-checked:bg-glaze-accent-500">
          <RadioIndicator className="h-2 w-2 rounded-full bg-glaze-on-accent" />
        </Radio>
        Performance
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Radio value="safe" className="data-checked:bg-glaze-accent-500">
          <RadioIndicator className="h-2 w-2 rounded-full bg-glaze-on-accent" />
        </Radio>
        Conservative
      </label>
    </RadioGroup>
  )
}
```

## API Reference

### Radio

Also takes the props of [Base UI Radio.Root](https://base-ui.com/react/components/radio-group.md).

### RadioIndicator

Also takes the props of [Base UI Radio.Indicator](https://base-ui.com/react/components/radio-group.md).

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-checked` | Present when selected |
| `data-unchecked` | Present when unselected |
| `data-disabled` | Present when disabled |
