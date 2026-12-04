# Checkbox (复选框)

> 支持选中、未选中与半选（indeterminate）状态，内置描述文案与按压反馈。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/checkbox
```

- **Registry JSON**: `/r/checkbox.json`
- **Import Path**: `@/components/ui/checkbox`
- **Exports**: `Checkbox`
- **Base UI Primitive**: `@base-ui/react/checkbox` ([Base UI Docs](https://base-ui.com/react/components/checkbox))
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/style`

## API Reference

### Checkbox

Extends: `Omit<React.ComponentPropsWithoutRef<typeof BaseCheckbox.Root>, 'className'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label?` | `React.ReactNode` | — | — |
| `description?` | `string` | — | — |
| `className?` | `string` | — | — |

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

export interface CheckboxProps
  extends Omit<React.ComponentPropsWithoutRef<typeof BaseCheckbox.Root>, 'className'> {
  label?: React.ReactNode
  description?: string
  className?: string
}

export function Checkbox({
  label,
  description,
  indeterminate,
  className,
  ...props
}: CheckboxProps) {
  const control = (
    <BaseCheckbox.Root
      indeterminate={indeterminate}
      className={cn(
        'relative box-border inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-md border-[1.5px] p-0 outline-none',
        'transition-[transform,background-color,border-color,color] duration-150 ease-[cubic-bezier(0.2,0,0,1)] active:[transform:scale(0.95)]',
        'border-glaze-n300 bg-glaze-n0 hover:border-glaze-n500',
        'data-checked:border-glaze-n900 data-checked:bg-glaze-inverse data-checked:text-glaze-on-inverse',
        'data-indeterminate:border-glaze-periwinkle-500 data-indeterminate:bg-glaze-periwinkle-500 data-indeterminate:text-white',
        'focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500 focus-visible:ring-offset-2',
        'data-disabled:pointer-events-none data-disabled:opacity-45',
        className,
      )}
      {...props}
    >
      <BaseCheckbox.Indicator
        render={(indicatorProps, state) => (
          <span
            {...indicatorProps}
            className="pointer-events-none absolute inset-0 flex items-center justify-center transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.2,0,0,1)] data-ending-style:[transform:scale(0.65)] data-ending-style:opacity-0 data-starting-style:[transform:scale(0.65)] data-starting-style:opacity-0"
          >
            {state.indeterminate ? (
              <Minus size={12} weight="bold" />
            ) : (
              <Check size={12} weight="bold" />
            )}
          </span>
        )}
      />
    </BaseCheckbox.Root>
  )

  if (!label) return control

  return (
    <label
      className={cn(
        'inline-flex cursor-pointer gap-2.5 select-none',
        description ? 'items-start' : 'items-center',
      )}
    >
      <span className="inline-flex h-5 shrink-0 items-center">{control}</span>
      <span className="flex flex-col gap-0.5">
        <span className="text-[14px] leading-5 font-medium text-glaze-n900">
          {label}
        </span>
        {description && (
          <span className="text-[12px] leading-4 text-glaze-n600">{description}</span>
        )}
      </span>
    </label>
  )
}
```
