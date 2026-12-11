# Checkbox (复选框)

> 复选框，支持半选状态。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/checkbox
```

- **Registry JSON**: `/r/checkbox.json`
- **Import Path**: `@/components/ui/checkbox`
- **Exports**: `Checkbox`, `CheckboxIndicator`
- **Base UI Primitive**: `@base-ui/react/checkbox` ([Base UI Docs](https://base-ui.com/react/components/checkbox))
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/style`

## API Reference

### Checkbox

Extends: `React.ComponentProps<typeof BaseCheckbox.Root>`

Inherits standard Base UI / HTML element props.

### CheckboxIndicator

Extends: `React.ComponentProps<typeof BaseCheckbox.Indicator>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-checked` | 已选中状态 |
| `data-unchecked` | 未选中状态 |
| `data-indeterminate` | 半选状态 |
| `data-disabled` | 禁用状态 |

## Source Code

```tsx
import * as React from 'react'
import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox'
import { Check, Minus } from '@phosphor-icons/react'
import { cn } from 'cn'

/** 复选框本体，文字标签由外层 `<label>` 或 Field 组合。不传 children 时渲染默认的勾选图标。 */
export function Checkbox({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseCheckbox.Root>) {
  return (
    <BaseCheckbox.Root
      data-slot="checkbox"
      className={cn(
        'relative box-border inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-md border-[1.5px] p-0 outline-none',
        'transition-[transform,background-color,border-color,color] duration-150 ease-[cubic-bezier(0.2,0,0,1)] active:[transform:scale(0.95)]',
        'border-glaze-n300 bg-glaze-n0 hover:border-glaze-n500',
        'data-checked:border-glaze-n900 data-checked:bg-glaze-inverse data-checked:text-glaze-on-inverse',
        'data-indeterminate:border-glaze-periwinkle-500 data-indeterminate:bg-glaze-periwinkle-500 data-indeterminate:text-glaze-on-accent',
        'focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500 focus-visible:ring-offset-2',
        'data-disabled:pointer-events-none data-disabled:opacity-45',
        className,
      )}
      {...props}
    >
      {children ?? <CheckboxIndicator />}
    </BaseCheckbox.Root>
  )
}

/** 勾选图标。半选时显示横线；传 children 可换成自己的图标。 */
export function CheckboxIndicator({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseCheckbox.Indicator>) {
  return (
    <BaseCheckbox.Indicator
      data-slot="checkbox-indicator"
      className={cn(
        'pointer-events-none absolute inset-0 flex items-center justify-center transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.2,0,0,1)] data-ending-style:[transform:scale(0.65)] data-ending-style:opacity-0 data-starting-style:[transform:scale(0.65)] data-starting-style:opacity-0',
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <Check size={12} weight="bold" className="in-data-indeterminate:hidden" />
          <Minus size={12} weight="bold" className="hidden in-data-indeterminate:block" />
        </>
      )}
    </BaseCheckbox.Indicator>
  )
}
```
