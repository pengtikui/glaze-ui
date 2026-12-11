# CheckboxGroup (复选框组)

> 一组复选框，支持全选。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/checkbox-group
```

- **Registry JSON**: `/r/checkbox-group.json`
- **Import Path**: `@/components/ui/checkbox-group`
- **Exports**: `CheckboxGroup`
- **Base UI Primitive**: `@base-ui/react/checkbox-group` ([Base UI Docs](https://base-ui.com/react/components/checkbox-group))
- **NPM Dependencies**: `@base-ui/react`, `cn`

## API Reference

### CheckboxGroup

Extends: `React.ComponentProps<typeof BaseCheckboxGroup>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-disabled` | 整组禁用状态 |

## Source Code

```tsx
import * as React from 'react'
import { CheckboxGroup as BaseCheckboxGroup } from '@base-ui/react/checkbox-group'
import { cn } from 'cn'

/** 复选框组，里面放 Checkbox；带 `parent` 的 Checkbox 是全选框。 */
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
