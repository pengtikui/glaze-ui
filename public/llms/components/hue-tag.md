# HueTag (彩色标签)

> 9 种颜色的小标签。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/hue-tag
```

- **Registry JSON**: `/r/hue-tag.json`
- **Import Path**: `@/components/ui/hue-tag`
- **Exports**: `HueTag`
- **NPM Dependencies**: `cn`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- 按 9 种柔彩色区分分类、部门、环境或内容标签
- 展示非状态语义的只读元信息

| Alternative | When to Choose It Instead |
| --- | --- |
| [StatusPill (状态标签)](/llms/components/status-pill.md) | 表达正常/警告/错误/信息/停用语义 |
| [Toggle (切换按钮)](/llms/components/toggle.md) | 标签需要点击切换筛选选中态 |
| [Combobox (可搜索下拉)](/llms/components/combobox.md) | 需要输入并增删多个标签（ComboboxTagInput） |

## API Reference

### HueTag

Extends: `React.ComponentProps<'span'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue` | `'periwinkle'` | — |
| `tone?` | `'soft' \| 'solid' \| 'neutral'` | `'soft'` | soft 浅底深字、solid 实色底白字、neutral 灰底 |
| `size?` | `'xs' \| 'sm' \| 'md'` | `'md'` | — |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-hue` | 当前颜色 |
| `data-tone` | 当前样式（soft | solid | neutral） |

## Source Code

```tsx
import * as React from 'react'
import { cn } from 'cn'
import type { Hue } from '@/lib/tokens'

export interface HueTagProps extends React.ComponentProps<'span'> {
  hue?: Hue
  /** soft 浅底深字、solid 实色底白字、neutral 灰底 */
  tone?: 'soft' | 'solid' | 'neutral'
  size?: 'xs' | 'sm' | 'md'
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

const SOLID_CLASSES: Record<Hue, string> = {
  sky: 'bg-glaze-sky-500',
  mint: 'bg-glaze-mint-500',
  peach: 'bg-glaze-peach-500',
  lilac: 'bg-glaze-lilac-500',
  rose: 'bg-glaze-rose-500',
  lemon: 'bg-glaze-lemon-500',
  aqua: 'bg-glaze-aqua-500',
  periwinkle: 'bg-glaze-periwinkle-500',
  coral: 'bg-glaze-coral-500',
}

const SIZE_CLASSES = {
  xs: 'px-2 py-0.5 text-[12px] leading-4',
  sm: 'px-2.5 py-0.5 text-[12px] leading-4',
  md: 'px-3 py-1 text-[14px] leading-5',
}

export function HueTag({
  hue = 'periwinkle',
  tone = 'soft',
  size = 'md',
  className,
  ...props
}: HueTagProps) {
  return (
    <span
      data-slot="hue-tag"
      data-hue={hue}
      data-tone={tone}
      className={cn(
        'inline-flex items-center gap-1 rounded-full font-semibold whitespace-nowrap select-none',
        SIZE_CLASSES[size],
        tone === 'neutral' && 'bg-glaze-n50 text-glaze-n700',
        // 实色底上的字在两种模式下都是白色
        tone === 'solid' && cn('glaze-on-dark text-glaze-n0', SOLID_CLASSES[hue]),
        tone === 'soft' && SOFT_CLASSES[hue],
        className,
      )}
      {...props}
    />
  )
}
```
