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

## API Reference

### ItemIcon

Extends: `React.HTMLAttributes<HTMLSpanElement>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue \| 'neutral'` | `'sky'` | 颜色；放在深色卡片上时自动改为半透明白底 |
| `size?` | `'sm' \| 'md'` | `'md'` | 尺寸：sm 32px、md 40px（底托边长） |
| `radius?` | `'icon' \| 'control' \| 'full'` | `'control'` | 圆角：icon 10px、control 14px、full 圆形 |
| `onTone?` | `TileTone` | — | 所在卡片底色；默认读取外层 <Tile> 的 tone |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-item-icon` | 标识 ItemIcon 根容器 |

### CSS Variables

- `--radius-control`
- `--radius-icon`

## Source Code

```tsx
import * as React from 'react'
import { cn } from 'cn'
import { HUE_PALETTES, TILE_THEMES, type Hue, type TileTone, glass } from '@/lib/tokens'
import { useTileTheme } from '@/components/ui/tile'

export interface ItemIconProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** 颜色；放在深色卡片上时自动改为半透明白底 */
  hue?: Hue | 'neutral'
  /** 尺寸：sm 32px、md 40px（底托边长） */
  size?: 'sm' | 'md'
  /** 圆角：icon 10px、control 14px、full 圆形 */
  radius?: 'icon' | 'control' | 'full'
  /** 所在卡片底色；默认读取外层 <Tile> 的 tone */
  onTone?: TileTone
}

/**
 * 列表行、标题旁的小图标底托，放 14–20px 的 Phosphor 图标或一两个字。
 * 卡片主图标、功能入口等大图标用 FeatureIcon。
 */
export function ItemIcon({
  hue = 'sky',
  size = 'md',
  radius = 'control',
  onTone,
  className,
  style,
  children,
  ...props
}: ItemIconProps) {
  const tileTheme = useTileTheme()
  const theme = onTone ? TILE_THEMES[onTone] : tileTheme

  const colors: React.CSSProperties = theme.dark
    ? { backgroundColor: theme.track, color: theme.ink }
    : hue === 'neutral'
      ? {
          backgroundColor: theme.id === 'white' ? 'var(--glaze-n50)' : glass(0.68),
          color: theme.ink,
        }
      : {
          backgroundColor:
            HUE_PALETTES[hue][100] === theme.bg ? glass(0.68) : HUE_PALETTES[hue][100],
          color: HUE_PALETTES[hue][700],
        }

  return (
    <span
      data-item-icon=""
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center',
        size === 'sm' && 'h-8 w-8 text-[15px]',
        size === 'md' && 'h-10 w-10 text-[18px]',
        radius === 'icon' && 'rounded-icon',
        radius === 'control' && 'rounded-control',
        radius === 'full' && 'rounded-full',
        className,
      )}
      style={{ ...colors, ...style }}
      {...props}
    >
      {children}
    </span>
  )
}
```
