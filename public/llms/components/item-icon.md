# ItemIcon (小图标)

> 列表行和标题旁带底色的小图标。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/item-icon
```

- **Registry JSON**: `/r/item-icon.json`
- **Import Path**: `@/components/ui/item-icon`
- **Exports**: `ItemIcon`
- **NPM Dependencies**: `cn`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tile`, `@glaze/tokens`

## When to Use & Alternatives

- 列表行、设置项或卡片次级标题旁的 14–20px 小图标容器（配 Phosphor 图标）

| Alternative | When to Choose It Instead |
| --- | --- |
| [FeatureIcon (大图标)](/llms/components/feature-icon.md) | 24px 以上卡片主图标、功能入口或空状态（配 Glaze 釉面图标） |
| [Avatar (头像)](/llms/components/avatar.md) | 展示人物头像或团队徽标 |

## API Reference

### ItemIcon

Extends: `React.ComponentProps<'span'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue \| 'neutral'` | `'sky'` | 颜色；放在深色卡片上时自动改为半透明白底 |
| `size?` | `'sm' \| 'md'` | `'md'` | 尺寸：sm 32px、md 40px（底托边长） |
| `onTone?` | `TileTone` | — | 所在卡片底色；默认读取外层 <Tile> 的 tone |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-item-icon` | 标识 ItemIcon 根容器 |

### CSS Variables

- `--radius-control`
- `--item-icon-bg`
- `--item-icon-fg`

## Source Code

```tsx
import * as React from 'react'
import { cn } from 'cn'
import { HUE_PALETTES, TILE_THEMES, type Hue, type TileTone, glass } from '@/lib/tokens'
import { useTileTheme } from '@/components/ui/tile'

export interface ItemIconProps extends React.ComponentProps<'span'> {
  /** 颜色；放在深色卡片上时自动改为半透明白底 */
  hue?: Hue | 'neutral'
  /** 尺寸：sm 32px、md 40px（底托边长） */
  size?: 'sm' | 'md'
  /** 所在卡片底色；默认读取外层 <Tile> 的 tone */
  onTone?: TileTone
}

/**
 * 列表行、标题旁的小图标底托，放 14–20px 的 Phosphor 图标或一两个字。
 * 默认圆角 14px，`className` 里写 `rounded-icon`、`rounded-full` 等可以改；
 * 卡片主图标、功能入口等大图标用 FeatureIcon。
 */
export function ItemIcon({
  hue = 'sky',
  size = 'md',
  onTone,
  className,
  style,
  ...props
}: ItemIconProps) {
  const tileTheme = useTileTheme()
  const theme = onTone ? TILE_THEMES[onTone] : tileTheme

  const [bg, fg] = theme.dark
    ? [theme.track, theme.ink]
    : hue === 'neutral'
      ? [theme.id === 'white' ? 'var(--glaze-n50)' : glass(0.68), theme.ink]
      : [
          HUE_PALETTES[hue][100] === theme.bg ? glass(0.68) : HUE_PALETTES[hue][100],
          HUE_PALETTES[hue][700],
        ]

  return (
    <span
      data-slot="item-icon"
      data-item-icon=""
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center rounded-control bg-(--item-icon-bg) text-(--item-icon-fg)',
        size === 'sm' && 'h-8 w-8 text-[15px]',
        size === 'md' && 'h-10 w-10 text-[17px]',
        className,
      )}
      style={{ '--item-icon-bg': bg, '--item-icon-fg': fg, ...style } as React.CSSProperties}
      {...props}
    />
  )
}
```
