# NumberField (数字输入框)

> 带加减按钮的数字输入框，可设范围和单位。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/number-field
```

- **Registry JSON**: `/r/number-field.json`
- **Import Path**: `@/components/ui/number-field`
- **Exports**: `NumberField`, `NumberFieldRoot`, `NumberFieldScrubArea`, `NumberFieldLabel`, `NumberFieldGroup`, `NumberFieldInput`, `NumberFieldUnit`, `NumberFieldDecrement`, `NumberFieldIncrement`
- **Base UI Primitive**: `@base-ui/react/number-field` ([Base UI Docs](https://base-ui.com/react/components/number-field))
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`

## When to Use & Alternatives

- 数量、配额、阈值或金额等有步长与边界约束的数值输入
- 需要键盘上下键微调、加减按钮或指针拖动调值（ScrubArea）

| Alternative | When to Choose It Instead |
| --- | --- |
| [Slider (滑块)](/llms/components/slider.md) | 关注相对区间拖动，不要求逐位精确输入 |
| [Input (输入框)](/llms/components/input.md) | 手机号、邮编、卡号等只是数字字符的文本 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `↑ / ↓` | 按步长增减数值 |
| `PageUp / PageDown` | 按大步长快速增减 |
| `Home / End` | 跳到最小值 / 最大值 |

## API Reference

### NumberField

Extends: `Omit<React.ComponentProps<typeof BaseNumberField.Root>, 'className'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label?` | `React.ReactNode` | — | 输入框上方的标签，按住左右拖动可调数值 |
| `unit?` | `React.ReactNode` | — | 数值后面的单位 |
| `surface?` | `'soft' \| 'white'` | `'soft'` | 底色：soft 放在白卡上，white 放在页面背景上 |
| `className?` | `string` | — | 加在加减按钮所在的胶囊上 |

### NumberFieldRoot

Extends: `React.ComponentProps<typeof BaseNumberField.Root>`

Inherits standard Base UI / HTML element props.

### NumberFieldScrubArea

Extends: `React.ComponentProps<typeof BaseNumberField.ScrubArea>`

Inherits standard Base UI / HTML element props.

### NumberFieldLabel

Extends: `React.ComponentProps<'label'>`

Inherits standard Base UI / HTML element props.

### NumberFieldGroup

Extends: `React.ComponentProps<typeof BaseNumberField.Group>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface?` | `'soft' \| 'white'` | `'soft'` | 底色：soft 放在白卡上，white 放在页面背景上 |

### NumberFieldInput

Extends: `React.ComponentProps<typeof BaseNumberField.Input>`

Inherits standard Base UI / HTML element props.

### NumberFieldUnit

Extends: `React.ComponentProps<'span'>`

Inherits standard Base UI / HTML element props.

### NumberFieldDecrement

Extends: `React.ComponentProps<typeof BaseNumberField.Decrement>`

Inherits standard Base UI / HTML element props.

### NumberFieldIncrement

Extends: `React.ComponentProps<typeof BaseNumberField.Increment>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-disabled` | 禁用态 |
| `data-scrubbing` | 正在通过指针拖动调节数值 |

## Source Code

```tsx
import * as React from 'react'
import { NumberField as BaseNumberField } from '@base-ui/react/number-field'
import { Minus, Plus } from '@phosphor-icons/react'
import { cn } from 'cn'
import { CONTROL_SOFT, CONTROL_WHITE, PILL_CONTROL, PRESS_CLASS } from '@/lib/motion'

export interface NumberFieldProps
  extends Omit<React.ComponentProps<typeof BaseNumberField.Root>, 'className'> {
  /** 输入框上方的标签，按住左右拖动可调数值 */
  label?: React.ReactNode
  /** 数值后面的单位 */
  unit?: React.ReactNode
  /** 底色：soft 放在白卡上，white 放在页面背景上 */
  surface?: 'soft' | 'white'
  /** 加在加减按钮所在的胶囊上 */
  className?: string
}

/** 常用结构；需要改动按钮或排布时用 NumberFieldRoot、NumberFieldGroup 等部件组合。 */
export function NumberField({
  label,
  unit,
  surface = 'soft',
  className,
  id: idProp,
  ...props
}: NumberFieldProps) {
  const generatedId = React.useId()
  const id = idProp ?? generatedId
  return (
    <NumberFieldRoot id={id} {...props}>
      {label != null && (
        <NumberFieldScrubArea>
          <NumberFieldLabel htmlFor={id}>{label}</NumberFieldLabel>
        </NumberFieldScrubArea>
      )}
      <NumberFieldGroup surface={surface} className={className}>
        <NumberFieldDecrement />
        <div className="flex min-w-0 flex-1 items-center justify-center gap-1 px-2.5">
          <NumberFieldInput />
          {unit != null && <NumberFieldUnit>{unit}</NumberFieldUnit>}
        </div>
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberFieldRoot>
  )
}

export function NumberFieldRoot({
  className,
  ...props
}: React.ComponentProps<typeof BaseNumberField.Root>) {
  return (
    <BaseNumberField.Root
      data-slot="number-field"
      className={cn('flex flex-col gap-1.5', className)}
      {...props}
    />
  )
}

export function NumberFieldScrubArea({
  className,
  ...props
}: React.ComponentProps<typeof BaseNumberField.ScrubArea>) {
  return (
    <BaseNumberField.ScrubArea
      data-slot="number-field-scrub-area"
      className={cn('cursor-ew-resize select-none', className)}
      {...props}
    />
  )
}

export function NumberFieldLabel({ className, ...props }: React.ComponentProps<'label'>) {
  return (
    <label
      data-slot="number-field-label"
      className={cn('text-[14px] font-semibold text-glaze-n900', className)}
      {...props}
    />
  )
}

export interface NumberFieldGroupProps extends React.ComponentProps<typeof BaseNumberField.Group> {
  /** 底色：soft 放在白卡上，white 放在页面背景上 */
  surface?: 'soft' | 'white'
}

export function NumberFieldGroup({ surface = 'soft', className, ...props }: NumberFieldGroupProps) {
  return (
    <BaseNumberField.Group
      data-slot="number-field-group"
      className={cn(
        'inline-flex h-11 items-center p-1',
        PILL_CONTROL,
        surface === 'white' ? CONTROL_WHITE : CONTROL_SOFT,
        className,
      )}
      {...props}
    />
  )
}

export function NumberFieldInput({
  className,
  ...props
}: React.ComponentProps<typeof BaseNumberField.Input>) {
  return (
    <BaseNumberField.Input
      data-slot="number-field-input"
      className={cn(
        'w-full max-w-20 min-w-10 bg-transparent text-center font-glaze-display text-[15px] font-bold text-glaze-n900 tabular-nums outline-none',
        className,
      )}
      {...props}
    />
  )
}

export function NumberFieldUnit({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="number-field-unit"
      className={cn('shrink-0 text-[12px] font-medium text-glaze-n600', className)}
      {...props}
    />
  )
}

const STEP_BUTTON =
  'inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-glaze-raised text-glaze-n900 shadow-glaze-subtle hover:bg-glaze-n50 disabled:opacity-40'

export function NumberFieldDecrement({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseNumberField.Decrement>) {
  return (
    <BaseNumberField.Decrement
      data-slot="number-field-decrement"
      className={cn(STEP_BUTTON, PRESS_CLASS, className)}
      {...props}
    >
      {children ?? <Minus size={14} weight="bold" />}
    </BaseNumberField.Decrement>
  )
}

export function NumberFieldIncrement({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseNumberField.Increment>) {
  return (
    <BaseNumberField.Increment
      data-slot="number-field-increment"
      className={cn(STEP_BUTTON, PRESS_CLASS, className)}
      {...props}
    >
      {children ?? <Plus size={14} weight="bold" />}
    </BaseNumberField.Increment>
  )
}
```
