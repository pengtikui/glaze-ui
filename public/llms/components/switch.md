# Switch (开关)

> 开关，可换颜色。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/switch
```

- **Registry JSON**: `/r/switch.json`
- **Import Path**: `@/components/ui/switch`
- **Exports**: `Switch`, `SwitchThumb`
- **Base UI Primitive**: `@base-ui/react/switch` ([Base UI Docs](https://base-ui.com/react/components/switch))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- 即时生效的二态设置（通知开关、暗色模式、功能启用）

| Alternative | When to Choose It Instead |
| --- | --- |
| [Checkbox (复选框)](/llms/components/checkbox.md) | 需点击「保存/提交」才生效，或用于列表多选 |
| [Toggle (切换按钮)](/llms/components/toggle.md) | 工具栏里的图标/文字状态按钮（加粗、置顶） |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Space / Enter` | 切换开关状态 |

- **Reduced Motion**: 系统开启减动效时自动取消过渡与脉冲动画

## API Reference

### Switch

Extends: `React.ComponentProps<typeof BaseSwitch.Root>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue \| 'ink'` | `'mint'` | 开启时的底色 |
| `size?` | `'sm' \| 'md'` | `'md'` | — |

### SwitchThumb

Extends: `React.ComponentProps<typeof BaseSwitch.Thumb>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-checked` | 开启状态 |
| `data-unchecked` | 关闭状态 |
| `data-disabled` | 禁用状态 |

### CSS Variables

- `--switch-active-bg`
- `--switch-thumb-on`

## Source Code

```tsx
import * as React from 'react'
import { Switch as BaseSwitch } from '@base-ui/react/switch'
import { cn } from 'cn'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export interface SwitchProps extends React.ComponentProps<typeof BaseSwitch.Root> {
  /** 开启时的底色 */
  hue?: Hue | 'ink'
  size?: 'sm' | 'md'
}

const SwitchSizeContext = React.createContext<'sm' | 'md'>('md')

/** 开关本体，文字标签由外层 `<label>` 或 Field 组合。不传 children 时渲染默认的 SwitchThumb。 */
export function Switch({
  hue = 'mint',
  size = 'md',
  className,
  style,
  children,
  ...props
}: SwitchProps) {
  const vars = {
    '--switch-active-bg': hue === 'ink' ? 'var(--glaze-inverse)' : HUE_PALETTES[hue][500],
    '--switch-thumb-on': hue === 'ink' ? 'var(--glaze-on-inverse)' : 'var(--glaze-on-accent)',
  } as React.CSSProperties

  return (
    <SwitchSizeContext.Provider value={size}>
      <BaseSwitch.Root
        data-slot="switch"
        data-size={size}
        className={cn(
          'group relative inline-flex shrink-0 cursor-pointer items-center justify-start rounded-full bg-glaze-n100 p-0.75 outline-none data-checked:bg-(--switch-active-bg)',
          'transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
          'focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500 focus-visible:ring-offset-2',
          'data-disabled:cursor-not-allowed data-disabled:opacity-45',
          size === 'sm' ? 'h-6 w-10' : 'h-7 w-12',
          className,
        )}
        style={
          typeof style === 'function'
            ? (state) => ({ ...vars, ...style(state) })
            : { ...vars, ...style }
        }
        {...props}
      >
        {children ?? <SwitchThumb />}
      </BaseSwitch.Root>
    </SwitchSizeContext.Provider>
  )
}

/** 开关里的圆形滑块，尺寸跟随 Switch 的 `size`。 */
export function SwitchThumb({
  className,
  ...props
}: React.ComponentProps<typeof BaseSwitch.Thumb>) {
  const size = React.useContext(SwitchSizeContext)
  return (
    <BaseSwitch.Thumb
      data-slot="switch-thumb"
      className={cn(
        'block rounded-full bg-glaze-on-accent shadow-glaze-knob group-data-checked:bg-(--switch-thumb-on)',
        'will-change-transform transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
        size === 'sm'
          ? 'h-4.5 w-4.5 group-data-checked:[transform:translate3d(16px,0,0)]'
          : 'h-5.5 w-5.5 group-data-checked:[transform:translate3d(20px,0,0)]',
        className,
      )}
      {...props}
    />
  )
}
```
