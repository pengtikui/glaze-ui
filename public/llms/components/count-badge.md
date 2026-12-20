# CountBadge (数字角标)

> 显示数量的小徽标。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/count-badge
```

- **Registry JSON**: `/r/count-badge.json`
- **Import Path**: `@/components/ui/count-badge`
- **Exports**: `CountBadge`
- **NPM Dependencies**: `cn`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- 菜单项、标签页或消息入口旁展示未读数与条目数

| Alternative | When to Choose It Instead |
| --- | --- |
| [StatusPill (状态标签)](/llms/components/status-pill.md) | 表达状态文字而非纯数字 |
| [RollingNumber (滚动数字)](/llms/components/rolling-number.md) | 大号 KPI 数字变化时需要平滑滚动过渡 |

## API Reference

### CountBadge

Extends: `React.ComponentProps<'span'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count` | `number \| string` | — | — |
| `hue?` | `Hue \| 'ink' \| 'neutral'` | `'coral'` | 颜色；ink 为反色，neutral 为灰底 |

## Source Code

```tsx
import * as React from 'react'
import { cn } from 'cn'
import type { Hue } from '@/lib/tokens'

export interface CountBadgeProps extends React.ComponentProps<'span'> {
  count: number | string
  /** 颜色；ink 为反色，neutral 为灰底 */
  hue?: Hue | 'ink' | 'neutral'
}

const HUE_CLASSES: Record<Hue | 'ink' | 'neutral', string> = {
  ink: 'bg-glaze-inverse text-glaze-on-inverse',
  neutral: 'bg-glaze-n50 text-glaze-n700',
  // 实色底上的字在两种模式下都是白色
  sky: 'glaze-on-dark bg-glaze-sky-500 text-glaze-n0',
  mint: 'glaze-on-dark bg-glaze-mint-500 text-glaze-n0',
  peach: 'glaze-on-dark bg-glaze-peach-500 text-glaze-n0',
  lilac: 'glaze-on-dark bg-glaze-lilac-500 text-glaze-n0',
  rose: 'glaze-on-dark bg-glaze-rose-500 text-glaze-n0',
  lemon: 'glaze-on-dark bg-glaze-lemon-500 text-glaze-n0',
  aqua: 'glaze-on-dark bg-glaze-aqua-500 text-glaze-n0',
  periwinkle: 'glaze-on-dark bg-glaze-periwinkle-500 text-glaze-n0',
  coral: 'glaze-on-dark bg-glaze-coral-500 text-glaze-n0',
}

export function CountBadge({ count, hue = 'coral', className, ...props }: CountBadgeProps) {
  return (
    <span
      data-slot="count-badge"
      className={cn(
        'inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[12px] leading-4 font-semibold tabular-nums',
        HUE_CLASSES[hue],
        className,
      )}
      {...props}
    >
      {count}
    </span>
  )
}
```
