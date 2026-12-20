# FeatureIcon (大图标)

> 卡片主图标和功能入口用的釉面图标。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/feature-icon
```

- **Registry JSON**: `/r/feature-icon.json`
- **Import Path**: `@/components/ui/feature-icon`
- **Exports**: `FeatureIcon`
- **NPM Dependencies**: `cn`
- **Registry Dependencies**: `@glaze/glaze-icon`, `@glaze/style`, `@glaze/tile`, `@glaze/tokens`

## When to Use & Alternatives

- 卡片主视觉、功能入口、应用图标或空状态 / 结果页（24px 以上）
- 配合 @glaze/icon-<name> 釉面图标并跟随 9 种柔彩色

| Alternative | When to Choose It Instead |
| --- | --- |
| [ItemIcon (小图标)](/llms/components/item-icon.md) | 控件内或列表行的 14–20px 小图标 |
| [Avatar (头像)](/llms/components/avatar.md) | 展示真实用户或组织头像 |

## API Reference

### FeatureIcon

Extends: `Omit<React.ComponentProps<'span'>, 'color' | 'title'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `GlazeIconComponent \| React.ReactElement \| string` | — | `@/components/icons/<名字>` 导出的图标组件，例如 `WalletIcon`。 没有合适的图标时，可以传 Phosphor 图标元素（建议 `weight="duotone"`） 或一两个字，底托、颜色和尺寸照常处理。 |
| `hue?` | `Hue` | `'sky'` | 9 组颜色之一 |
| `surface?` | `FeatureIconSurface` | `'soft'` | 底托样式：`solid` 为实色底配白色图标，用于需要强调的提醒 |
| `size?` | `FeatureIconSize \| number` | `'md'` | 尺寸：md 48px、lg 64px、xl 80px（底托边长）；数值表示图标本体尺寸 |
| `count?` | `number` | — | 右上角数字，例如未读数；0 或不传时不显示 |
| `title?` | `string` | — | 无障碍标题；不传时图标自动 aria-hidden |
| `onTone?` | `TileTone` | — | 所在卡片底色；默认读取外层 <Tile> 的 tone |
| `trigger?` | `GlazeIconTrigger` | — | 悬停动效的触发方式：有底托时默认 `parent`（悬停整个底托），没有底托时默认 `hover`；`none` 关闭 |
| `hover?` | `boolean` | — | 受控的动效状态，例如整张卡片悬停时传 true |

### Supporting Types

#### `ResolvedColors`

| Property | Type | Required |
| --- | --- | --- |
| `accent` | `string` | Yes |
| `surfaceBg` | `string` | Yes |
| `onDark` | `boolean` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-feature-icon` | 标识 FeatureIcon 根容器 |
| `data-hue` | 当前颜色（sky | mint | peach | ... | coral） |
| `data-surface` | 当前底托样式（none | soft | tinted | solid | circle） |

### CSS Variables

- `--feature-icon-box`
- `--feature-icon-bg`

## Source Code

```tsx
import * as React from 'react'
import { cn } from 'cn'
import type { GlazeIconComponent, GlazeIconTrigger } from '@/lib/glaze-icon'
import { HUE_PALETTES, TILE_THEMES, type Hue, type TileTone, glass } from '@/lib/tokens'
import { useTileTheme } from '@/components/ui/tile'

export type FeatureIconSurface = 'none' | 'soft' | 'tinted' | 'solid' | 'circle'
export type FeatureIconSize = 'md' | 'lg' | 'xl'

export interface FeatureIconProps
  extends Omit<React.ComponentProps<'span'>, 'color' | 'title'> {
  /**
   * `@/components/icons/<名字>` 导出的图标组件，例如 `WalletIcon`。
   * 没有合适的图标时，可以传 Phosphor 图标元素（建议 `weight="duotone"`）
   * 或一两个字，底托、颜色和尺寸照常处理。
   */
  icon: GlazeIconComponent | React.ReactElement | string
  /** 9 组颜色之一 */
  hue?: Hue
  /** 底托样式：`solid` 为实色底配白色图标，用于需要强调的提醒 */
  surface?: FeatureIconSurface
  /** 尺寸：md 48px、lg 64px、xl 80px（底托边长）；数值表示图标本体尺寸 */
  size?: FeatureIconSize | number
  /** 右上角数字，例如未读数；0 或不传时不显示 */
  count?: number
  /** 无障碍标题；不传时图标自动 aria-hidden */
  title?: string
  /** 所在卡片底色；默认读取外层 <Tile> 的 tone */
  onTone?: TileTone
  /** 悬停动效的触发方式：有底托时默认 `parent`（悬停整个底托），没有底托时默认 `hover`；`none` 关闭 */
  trigger?: GlazeIconTrigger
  /** 受控的动效状态，例如整张卡片悬停时传 true */
  hover?: boolean
}

const SIZE_MAP: Record<FeatureIconSize, { icon: number; box: number; radius: string }> = {
  md: { icon: 26, box: 48, radius: 'rounded-control' },
  lg: { icon: 34, box: 64, radius: 'rounded-inner' },
  xl: { icon: 42, box: 80, radius: 'rounded-[22px]' },
}

interface ResolvedColors {
  /** Phosphor 图标和文字的颜色 */
  accent: string
  surfaceBg: string
  /** 图标落在深色底上：根节点加 `glaze-on-dark`，图标和文字按浅色的算法着色 */
  onDark: boolean
}

function resolveColors(hue: Hue, tone: TileTone, surface: FeatureIconSurface): ResolvedColors {
  const palette = HUE_PALETTES[hue]
  const theme = TILE_THEMES[tone]

  if (surface === 'solid') {
    return { accent: 'var(--glaze-n0)', surfaceBg: palette[500], onDark: true }
  }

  if (theme.dark) {
    return {
      accent: surface === 'none' ? 'var(--glaze-n0)' : palette[500],
      surfaceBg: surface === 'none' ? 'transparent' : glass(0.12),
      onDark: true,
    }
  }

  const isPastelTile = theme.id !== 'white'
  const sameTintAsTile = palette[100] === theme.bg

  return {
    // 柔彩卡片上无底托时加深主色，保证对比度
    accent: isPastelTile && surface === 'none' ? palette[700] : palette[500],
    surfaceBg:
      surface === 'none'
        ? 'transparent'
        : surface === 'soft'
          ? isPastelTile
            ? glass(0.72)
            : 'var(--glaze-n25)'
          : sameTintAsTile
            ? glass(0.72)
            : palette[50],
    onDark: false,
  }
}

/**
 * 卡片主图标、功能入口、应用图标、空状态和结果页上的大图标（Glaze 釉面图标）。
 * 底托的边长和底色用 `--feature-icon-box`、`--feature-icon-bg` 设置，`className` 里的 `size-*`、`bg-*` 可以直接覆盖。
 * 20px 以下的小图标用 Phosphor，需要底托时用 ItemIcon。
 */
export function FeatureIcon({
  icon,
  hue = 'sky',
  surface = 'soft',
  size = 'md',
  count,
  title,
  onTone,
  trigger,
  hover,
  className,
  style,
  ...props
}: FeatureIconProps) {
  const tileTheme = useTileTheme()
  const tone = onTone ?? tileTheme.id
  const colors = resolveColors(hue, tone, surface)
  const ringColor = TILE_THEMES[tone].bg

  const metrics =
    typeof size === 'number'
      ? {
          icon: size,
          box: Math.round(size * 1.85),
          radius: size >= 32 ? 'rounded-inner' : 'rounded-control',
        }
      : SIZE_MAP[size]

  let glyph: React.ReactNode
  if (typeof icon === 'string' || React.isValidElement(icon)) {
    // Phosphor 图标与文字都跟随这里的字号和颜色，svg 统一撑到图标尺寸
    glyph = (
      <span
        role={title ? 'img' : undefined}
        aria-label={title}
        aria-hidden={title ? undefined : true}
        className="inline-flex items-center justify-center font-bold leading-none [&>svg]:h-[1em] [&>svg]:w-[1em]"
        style={{
          fontSize: typeof icon === 'string' ? Math.round(metrics.icon * 0.78) : metrics.icon,
          color: colors.accent,
        }}
      >
        {icon}
      </span>
    )
  } else {
    const Icon = icon
    const motionTrigger: GlazeIconTrigger = trigger ?? (surface === 'none' ? 'hover' : 'parent')
    const motionProps = { trigger: motionTrigger, hover }
    glyph =
      surface === 'solid' ? (
        <Icon
          hue={hue}
          size={metrics.icon}
          title={title}
          variant="mono"
          className="text-glaze-on-accent"
          style={{ '--gi-mono-ink': HUE_PALETTES[hue][500] } as React.CSSProperties}
          {...motionProps}
        />
      ) : (
        <Icon hue={hue} size={metrics.icon} title={title} {...motionProps} />
      )
  }

  return (
    <span
      data-slot="feature-icon"
      data-feature-icon=""
      data-hue={hue}
      data-surface={surface}
      className={cn(
        'relative inline-flex size-(--feature-icon-box) shrink-0 items-center justify-center bg-(--feature-icon-bg) select-none',
        colors.onDark && 'glaze-on-dark',
        surface === 'circle' ? 'rounded-full' : surface !== 'none' && metrics.radius,
        className,
      )}
      style={
        {
          '--feature-icon-box': `${surface === 'none' ? metrics.icon : metrics.box}px`,
          '--feature-icon-bg': colors.surfaceBg,
          ...style,
        } as React.CSSProperties
      }
      {...props}
    >
      {glyph}
      {count !== undefined && count > 0 && (
        <span
          data-slot="feature-icon-count"
          className="glaze-on-dark absolute -top-1.5 -right-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-glaze-coral-500 px-1.5 text-[12px] leading-4 font-semibold text-glaze-n0 tabular-nums"
          style={{ boxShadow: `0 0 0 2px ${ringColor}` }}
        >
          {count > 99 ? '99+' : count}
        </span>
      )}
    </span>
  )
}
```
