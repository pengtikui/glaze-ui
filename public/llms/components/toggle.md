# Toggle (切换按钮)

> 可以按下保持的按钮，如加粗、收藏、置顶。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/toggle
```

- **Registry JSON**: `/r/toggle.json`
- **Import Path**: `@/components/ui/toggle`
- **Exports**: `Toggle`
- **Base UI Primitive**: `@base-ui/react/toggle` ([Base UI Docs](https://base-ui.com/react/components/toggle))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`

## When to Use & Alternatives

- 工具栏或卡片内的独立二态切换按钮（收藏、静音、筛选启用）

| Alternative | When to Choose It Instead |
| --- | --- |
| [Switch (开关)](/llms/components/switch.md) | 设置页里的开启/关闭滑块 |
| [ToggleGroup (切换按钮组)](/llms/components/toggle-group.md) | 多个切换按钮组成一组（如对齐方式、格式开关） |
| [Button (按钮)](/llms/components/button.md) | 一次性触发动作，不需要持久按下态 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Space / Enter` | 切换按下 / 抬起状态 |

## API Reference

### Toggle

Extends: `React.ComponentProps<typeof BaseToggle>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `'sm' \| 'md'` | `'md'` | — |
| `pressScale?` | `boolean` | `true` | 按下时轻微缩小 |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-pressed` | 按钮处于激活按下态 |
| `data-disabled` | 禁用状态 |

## Source Code

```tsx
import * as React from 'react'
import { Toggle as BaseToggle } from '@base-ui/react/toggle'
import { cn } from 'cn'
import { PRESS_CLASS, useIsPopupTrigger } from '@/lib/motion'

export interface ToggleProps extends React.ComponentProps<typeof BaseToggle> {
  size?: 'sm' | 'md'
  /** 按下时轻微缩小 */
  pressScale?: boolean
}

export function Toggle({
  size = 'md',
  pressScale = true,
  className,
  disabled,
  ...props
}: ToggleProps) {
  const isPopupTrigger = useIsPopupTrigger()
  const enablePressScale = !disabled && pressScale && !isPopupTrigger

  return (
    <BaseToggle
      data-slot="toggle"
      data-size={size}
      disabled={disabled}
      className={cn(
        'inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full font-semibold whitespace-nowrap select-none outline-none',
        enablePressScale
          ? PRESS_CLASS
          : 'transition-[background-color,color] duration-150 ease-[cubic-bezier(0.2,0,0,1)]',
        'bg-glaze-n50 text-glaze-n700 hover:bg-glaze-n100 hover:text-glaze-n900',
        'data-pressed:bg-glaze-inverse data-pressed:text-glaze-on-inverse',
        'focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500 focus-visible:ring-offset-2',
        'data-disabled:pointer-events-none data-disabled:opacity-45',
        size === 'sm' ? 'h-8 px-3 text-[12px]' : 'h-10 px-4 text-[14px]',
        className,
      )}
      {...props}
    />
  )
}
```
