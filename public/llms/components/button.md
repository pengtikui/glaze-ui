# Button (按钮)

> 胶囊形按钮，7 种样式，支持 ButtonGroup 拼接。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/button
```

- **Registry JSON**: `/r/button.json`
- **Import Path**: `@/components/ui/button`
- **Exports**: `Button`, `ButtonGroup`
- **Base UI Primitive**: `@base-ui/react/button` ([Base UI Docs](https://base-ui.com/react/components/button))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- 触发页面动作、表单提交或打开浮层
- 相邻一组关联操作用 ButtonGroup 拼接

| Alternative | When to Choose It Instead |
| --- | --- |
| [HoldButton (长按确认按钮)](/llms/components/hold-button.md) | 高风险不可逆操作（删除生产库、重置密钥），需长按防误触 |
| [CopyButton (复制按钮)](/llms/components/copy-button.md) | 一键复制文本并带已复制反馈 |
| [Toggle (切换按钮)](/llms/components/toggle.md) | 按钮需要保持按下/抬起两种切换状态 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter / Space` | 触发按钮点击 |

- **Reduced Motion**: 系统开启减动效时自动取消过渡与脉冲动画

## API Reference

### Button

Extends: `Omit<React.ComponentProps<typeof BaseButton>, 'className'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `ButtonVariant` | `'primary'` | — |
| `size?` | `ButtonSize` | `'md'` | — |
| `hue?` | `Hue` | `'periwinkle'` | `soft` 样式的颜色 |
| `pressScale?` | `boolean` | `true` | 按下时缩小到 0.97；作为浮层触发器时自动关闭 |
| `className?` | `string` | — | — |

### ButtonGroup

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation?` | `ButtonGroupOrientation` | `'horizontal'` | 排列方向：horizontal 水平拼接（可用于分段下拉按钮），vertical 垂直堆叠 |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-variant` | 当前样式 |
| `data-size` | 当前尺寸（sm | md | lg | icon） |
| `data-disabled` | 按钮处于禁用态时添加 |
| `data-popup-open` | 当按钮作为浮层触发器且浮层打开时添加 |

### CSS Variables

- `--glaze-dur-fast`

## Source Code

```tsx
import * as React from 'react'
import { Button as BaseButton } from '@base-ui/react/button'
import { cn } from 'cn'
import type { Hue } from '@/lib/tokens'
import { PRESS_CLASS, useIsPopupTrigger } from '@/lib/motion'

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'ghost'
  | 'soft'
  | 'danger'
  | 'dark-surface'
  | 'dark-on-coral'
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon'

export interface ButtonProps
  extends Omit<React.ComponentProps<typeof BaseButton>, 'className'> {
  variant?: ButtonVariant
  size?: ButtonSize
  /** `soft` 样式的颜色 */
  hue?: Hue
  /** 按下时缩小到 0.97；作为浮层触发器时自动关闭 */
  pressScale?: boolean
  className?: string
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-8 px-3.5 text-[12px]',
  md: 'h-11 px-5 text-[14px]',
  lg: 'h-12 px-6 text-[15px]',
  icon: 'h-10 w-10 p-0',
}

const SOFT_CLASSES: Record<Hue, string> = {
  sky: 'bg-glaze-sky-100 text-glaze-sky-700',
  mint: 'bg-glaze-mint-100 text-glaze-mint-700',
  peach: 'bg-glaze-peach-100 text-glaze-peach-700',
  lilac: 'bg-glaze-lilac-100 text-glaze-lilac-700',
  rose: 'bg-glaze-rose-100 text-glaze-rose-700',
  lemon: 'bg-glaze-lemon-100 text-glaze-lemon-700',
  aqua: 'bg-glaze-aqua-100 text-glaze-aqua-700',
  periwinkle: 'bg-glaze-periwinkle-100 text-glaze-periwinkle-700',
  coral: 'bg-glaze-coral-100 text-glaze-coral-700',
}

const VARIANT_CLASSES: Record<Exclude<ButtonVariant, 'soft'>, string> = {
  primary:
    'bg-glaze-inverse text-glaze-on-inverse hover:bg-glaze-inverse-hover data-popup-open:bg-glaze-inverse-hover',
  secondary: 'bg-glaze-n50 text-glaze-n900 hover:bg-glaze-n100 data-popup-open:bg-glaze-n100',
  ghost:
    'bg-transparent text-glaze-n700 hover:bg-glaze-n50 hover:text-glaze-n900 data-popup-open:bg-glaze-n50 data-popup-open:text-glaze-n900',
  danger:
    'bg-glaze-coral-100 text-glaze-coral-700 hover:bg-glaze-coral-300/70 data-popup-open:bg-glaze-coral-300/70',
  'dark-surface':
    'glaze-on-dark bg-glaze-n0/15 text-glaze-n0 hover:bg-glaze-n0/25 data-popup-open:bg-glaze-n0/25',
  'dark-on-coral':
    'bg-glaze-coral-900 text-glaze-on-inverse hover:brightness-90 data-popup-open:brightness-90',
}

/** 图标按钮在组里不固定高度（纵向时不固定宽度），由同组按钮撑开 */
const GROUP_ICON_CLASSES: Record<ButtonGroupOrientation, string> = {
  horizontal: 'min-h-10 w-10 p-0',
  vertical: 'h-10 min-w-10 p-0',
}

const ButtonGroupContext = React.createContext<ButtonGroupOrientation | null>(null)

export function Button({
  variant = 'primary',
  size = 'md',
  hue = 'periwinkle',
  pressScale = true,
  className,
  disabled,
  ...props
}: ButtonProps) {
  const isPopupTrigger = useIsPopupTrigger()
  const groupOrientation = React.useContext(ButtonGroupContext)
  const enablePressScale = !disabled && pressScale && !isPopupTrigger

  return (
    <BaseButton
      data-slot="button"
      data-variant={variant}
      data-size={size}
      disabled={disabled}
      className={cn(
        'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap select-none outline-none',
        enablePressScale
          ? PRESS_CLASS
          : 'transition-[background-color,color,filter,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)]',
        'focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500 focus-visible:ring-offset-2',
        'data-disabled:pointer-events-none data-disabled:opacity-45',
        size === 'icon' && groupOrientation
          ? GROUP_ICON_CLASSES[groupOrientation]
          : SIZE_CLASSES[size],
        variant === 'soft'
          ? cn(SOFT_CLASSES[hue], 'hover:brightness-[0.96] data-popup-open:brightness-[0.96]')
          : VARIANT_CLASSES[variant],
        className,
      )}
      {...props}
    />
  )
}

export type ButtonGroupOrientation = 'horizontal' | 'vertical'

export interface ButtonGroupProps extends React.ComponentProps<'div'> {
  /** 排列方向：horizontal 水平拼接（可用于分段下拉按钮），vertical 垂直堆叠 */
  orientation?: ButtonGroupOrientation
}

/*
 * 组内成员 = 带 data-slot 的直接子元素，首尾用 :nth-child(1 of [data-slot]) 判断。
 * 不能用 :first-child / :last-child：浮层打开时 Base UI 会在触发器两侧插入焦点哨兵等
 * 辅助节点，触发器就不再是首尾，圆角会被整个削平。
 */
const GROUP_CLASSES: Record<ButtonGroupOrientation, string> = {
  horizontal: cn(
    'flex-row',
    '[&>[data-slot]:not(:nth-child(1_of_[data-slot]))]:rounded-l-none',
    '[&>[data-slot]:not(:nth-last-child(1_of_[data-slot]))]:rounded-r-none',
    '[&>[data-slot]:not(:nth-child(1_of_[data-slot]))]:border-l',
  ),
  vertical: cn(
    'flex-col',
    '[&>[data-slot]:not(:nth-child(1_of_[data-slot]))]:rounded-t-none',
    '[&>[data-slot]:not(:nth-last-child(1_of_[data-slot]))]:rounded-b-none',
    '[&>[data-slot]:not(:nth-child(1_of_[data-slot]))]:border-t',
  ),
}

/** 拼接一组相邻按钮；搭配 MenuTrigger 即可构成主按钮加下拉菜单的组合按钮。 */
export function ButtonGroup({
  orientation = 'horizontal',
  className,
  ...props
}: ButtonGroupProps) {
  return (
    <ButtonGroupContext.Provider value={orientation}>
      <div
        data-slot="button-group"
        data-orientation={orientation}
        role="group"
        className={cn(
          'inline-flex items-stretch',
          // 分隔线跟随按钮自身的文字色，任何样式与明暗模式下都看得见
          '[&>[data-slot]]:border-current/15',
          // 聚焦环不被相邻按钮盖住
          '[&>[data-slot]]:focus-visible:relative [&>[data-slot]]:focus-visible:z-10',
          GROUP_CLASSES[orientation],
          className,
        )}
        {...props}
      />
    </ButtonGroupContext.Provider>
  )
}
```
