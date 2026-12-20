# RadioGroup (单选框组)

> 一组单选项。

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

- 2–6 个互斥表单选项，希望全部平铺可见并可附带说明

| Alternative | When to Choose It Instead |
| --- | --- |
| [Select (下拉选择)](/llms/components/select.md) | 选项超过 6 个，需要收进下拉列表节省空间 |
| [SegmentedControl (分段选择)](/llms/components/segmented-control.md) | 工具栏或卡片头部的紧凑即时切换 |
| [CheckboxGroup (复选框组)](/llms/components/checkbox-group.md) | 允许同时勾选多项 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `↑ / ↓ / ← / →` | 在组内切换单选项 |
| `Space` | 选中当前聚焦项 |

## API Reference

### RadioGroup

Extends: `React.ComponentProps<typeof BaseRadioGroup>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-disabled` | 整组禁用状态 |

## Source Code

```tsx
import * as React from 'react'
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group'
import { cn } from 'cn'

/** 单选框组，里面放 Radio。 */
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
