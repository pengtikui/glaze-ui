# Radio (单选框)

> 单选项，和 RadioGroup 一起用。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/radio
```

- **Registry JSON**: `/r/radio.json`
- **Import Path**: `@/components/ui/radio`
- **Exports**: `Radio`, `RadioIndicator`
- **Base UI Primitive**: `@base-ui/react/radio` ([Base UI Docs](https://base-ui.com/react/components/radio))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/style`

## API Reference

### Radio

Extends: `React.ComponentProps<typeof BaseRadio.Root>`

Inherits standard Base UI / HTML element props.

### RadioIndicator

Extends: `React.ComponentProps<typeof BaseRadio.Indicator>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-checked` | 选中状态 |
| `data-unchecked` | 未选中状态 |
| `data-disabled` | 禁用状态 |

## Source Code

```tsx
import * as React from 'react'
import { Radio as BaseRadio } from '@base-ui/react/radio'
import { cn } from 'cn'

/** 单选框本体，放在 RadioGroup 里用；文字标签由外层 `<label>` 或 Field 组合。不传 children 时渲染默认圆点。 */
export function Radio({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseRadio.Root>) {
  return (
    <BaseRadio.Root
      data-slot="radio"
      className={cn(
        'relative box-border inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full border-[1.5px] p-0 outline-none',
        'transition-[transform,border-color,background-color] duration-150 ease-[cubic-bezier(0.2,0,0,1)] active:[transform:scale(0.95)]',
        'border-glaze-n300 bg-glaze-n0 hover:border-glaze-n500',
        'data-checked:border-glaze-n900 data-checked:bg-glaze-inverse',
        'focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500 focus-visible:ring-offset-2',
        'data-disabled:pointer-events-none data-disabled:opacity-45',
        className,
      )}
      {...props}
    >
      {children ?? <RadioIndicator />}
    </BaseRadio.Root>
  )
}

/** 选中时显示的圆点。 */
export function RadioIndicator({
  className,
  ...props
}: React.ComponentProps<typeof BaseRadio.Indicator>) {
  return (
    <BaseRadio.Indicator
      data-slot="radio-indicator"
      className={cn(
        'pointer-events-none h-2 w-2 rounded-full bg-glaze-on-inverse transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.2,0,0,1)] data-ending-style:[transform:scale(0.4)] data-ending-style:opacity-0 data-starting-style:[transform:scale(0.4)] data-starting-style:opacity-0',
        className,
      )}
      {...props}
    />
  )
}
```
