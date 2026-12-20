# Tile (卡片)

> 所有卡片的容器：14 种底色、5 种尺寸，无描边无阴影。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/tile
```

- **Registry JSON**: `/r/tile.json`
- **Import Path**: `@/components/ui/tile`
- **Exports**: `useTileTheme`, `Tile`
- **NPM Dependencies**: `cn`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- 作为仪表盘或业务页面的卡片容器，靠底色与页面背景区分层级
- 需要随底色自动适配内部文字与玻璃层对比度（useTileTheme）

| Alternative | When to Choose It Instead |
| --- | --- |
| [Grid (栅格)](/llms/components/grid.md) | 需要 4 列自适应密排栅格来摆放多张 Tile |
| [Dialog (对话框)](/llms/components/dialog.md) | 需要中断当前流程的居中浮层 |
| [Popover (气泡卡片)](/llms/components/popover.md) | 需要贴着触发按钮弹出的局部浮层 |

## API Reference

### useTileTheme

Inherits standard Base UI / HTML element props.

### Tile

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone?` | `TileTone` | `'white'` | 底色 |
| `size?` | `TileSize` | `'s'` | 栅格尺寸：s 1×1、w 2×1、t 1×2、l 2×2、f 通栏 |
| `interactive?` | `boolean` | `false` | 悬停时轻微上浮 |
| `href?` | `string` | — | 点击后在新标签页打开的链接 |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-tone` | 当前卡片色调（white | sky | mint | ... | ink） |
| `data-size` | 当前卡片栅格尺寸（s | w | t | l | f） |

### CSS Variables

- `--radius-tile`
- `--tile-bg`
- `--tile-ink`
- `--tile-soft`
- `--tile-accent`
- `--tile-track`

## Source Code

```tsx
import * as React from 'react'
import { cn } from 'cn'
import {
  TILE_THEMES,
  type TileSize,
  type TileTheme,
  type TileTone,
} from '@/lib/tokens'

export interface TileProps extends React.ComponentProps<'div'> {
  /** 底色 */
  tone?: TileTone
  /** 栅格尺寸：s 1×1、w 2×1、t 1×2、l 2×2、f 通栏 */
  size?: TileSize
  /** 悬停时轻微上浮 */
  interactive?: boolean
  /** 点击后在新标签页打开的链接 */
  href?: string
}

/** 业务卡片统一继承的 Tile 属性基类，排除与业务 prop 常见冲突的原生事件和属性。 */
export type CardTileProps = Omit<
  TileProps,
  | 'children'
  | 'title'
  | 'color'
  | 'defaultValue'
  | 'onChange'
  | 'onSelect'
  | 'onSubmit'
  | 'onCopy'
  | 'onPlay'
  | 'onToggle'
>

const TileContext = React.createContext<TileTheme>(TILE_THEMES.white)

/** 外层 `<Tile>` 的配色；不在卡片里时返回白卡配色。 */
export function useTileTheme() {
  return React.useContext(TileContext)
}

const SIZE_CLASSES: Record<TileSize, string> = {
  s: 'glaze-size-s',
  w: 'glaze-size-w',
  t: 'glaze-size-t',
  l: 'glaze-size-l',
  f: 'glaze-size-f',
}

/**
 * 卡片容器。底色和文字色通过 `--tile-bg` / `--tile-ink` 设置，`className` 里的 `bg-*`、`text-*` 可以直接覆盖；
 * 子元素可以用 `--tile-bg`、`--tile-ink`、`--tile-soft`、`--tile-accent`、`--tile-track` 跟随卡片配色。
 */
export function Tile({
  tone = 'white',
  size = 's',
  interactive = false,
  href,
  className,
  style,
  onClick,
  ...props
}: TileProps) {
  const theme = TILE_THEMES[tone]

  const handleClick: React.MouseEventHandler<HTMLDivElement> | undefined =
    href || onClick
      ? (e) => {
          onClick?.(e)
          if (href && !e.defaultPrevented) {
            window.open(href, '_blank', 'noopener,noreferrer')
          }
        }
      : undefined

  return (
    <TileContext.Provider value={theme}>
      <div
        data-slot="tile"
        data-tone={tone}
        data-size={size}
        onClick={handleClick}
        className={cn(
          'relative flex flex-col justify-between overflow-hidden rounded-tile bg-(--tile-bg) p-6 text-(--tile-ink) contain-[layout_style]',
          SIZE_CLASSES[size],
          // 深色卡片在两种模式下都保持深色，内容改用浅色那套变量
          theme.dark && 'glaze-on-dark',
          (interactive || Boolean(href)) &&
            'cursor-pointer transition-[translate,filter] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:brightness-[0.985]',
          className,
        )}
        style={
          {
            '--tile-bg': theme.bg,
            '--tile-ink': theme.ink,
            '--tile-soft': theme.soft,
            '--tile-accent': theme.accent,
            '--tile-track': theme.track,
            ...style,
          } as React.CSSProperties
        }
        {...props}
      />
    </TileContext.Provider>
  )
}
```
