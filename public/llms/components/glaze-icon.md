# GlazeIcon (双色面性图标)

> 基于 MIT 协议 Kubai Icons 的双色面性与动态展示图标包装器，自动绑定 Glaze 9 组色板、Tile 深浅底自适应与无描边圆角底托，与 Phosphor 功能图标互补。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/glaze-icon
```

- **Registry JSON**: `/r/glaze-icon.json`
- **Import Path**: `@/components/ui/glaze-icon`
- **Exports**: `GlazeIcon`
- **NPM Dependencies**: `cn`, `kubai-icons`, `kubai-icons-react`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tile`, `@glaze/tokens`

## API Reference

### GlazeIcon

Extends: `Omit<React.HTMLAttributes<HTMLSpanElement>, 'color' | 'title'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `KubaiIconComponent \| KubaiIconData` | — | 来自 `kubai-icons-react/duotone`（推荐双色面性）、`kubai-icons-react`（层叠） 或 `kubai-icons-react/line`（线性）的图标组件，或原始 `KubaiIconData` 对象。 |
| `hue?` | `Hue` | `'sky'` | Glaze 9 组色相之一 |
| `badgeStatus?` | `Status` | — | 语义角标配色（覆盖 badgeColor，适用于带 +/-/check/alert 角标的图标） |
| `surface?` | `GlazeIconSurface` | `'soft'` | 底托容器样式（严格无描边、无阴影） |
| `size?` | `GlazeIconSize \| number` | `'md'` | 尺寸预设或自定义像素值（数值表示图标本体尺寸） |
| `trigger?` | `KubaiIconProps['trigger']` | — | 动效触发方式：带底托时默认 'parent'（悬停整个底托触发），传 'none' 可关闭动效 |
| `variant?` | `KubaiIconProps['variant']` | — | Kubai 图标内部变体（layered: 'color' | 'soft'；line: 'outline' | 'line-duo' | 'fill' | 'solid-tint'） |
| `strokeWidth?` | `number` | — | 线性图标描边宽度（仅 kubai-icons-react/line 生效） |
| `badgeColor?` | `KubaiIconProps['badgeColor']` | — | 自定义角标颜色或 'semantic' |
| `hover?` | `boolean` | — | 受控悬停动效状态 |
| `active?` | `boolean` | — | 受控激活态（适用于 bookmark / heart 等可切换图标） |
| `defaultActive?` | `boolean` | — | 非受控初始激活态 |
| `onActiveChange?` | `(active: boolean) => void` | — | 激活态变化回调 |
| `title?` | `string` | — | 无障碍 SVG 标题；不传时图标自动 aria-hidden |
| `onTone?` | `TileTone` | — | 显式指定所在卡片底色以自动适配双色对比度；默认自动读取外层 <Tile> 的 tone |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-glaze-icon` | 标识 GlazeIcon 根容器 |
| `data-hue` | 当前色相（sky | mint | peach | ... | coral） |
| `data-surface` | 当前底托样式（none | soft | tinted | circle） |

### CSS Variables

- `--kd-b`
- `--kl-light`
- `--kl-fill`
- `--ki-b`

## Source Code

```tsx
import * as React from 'react'
import { cn } from 'cn'
import type { KubaiIconData } from 'kubai-icons'
import {
  KubaiIcon,
  type KubaiIconComponent,
  type KubaiIconProps,
} from 'kubai-icons-react'
import {
  HUE_PALETTES,
  SEMANTIC_TOKENS,
  TILE_THEMES,
  type Hue,
  type Status,
  type TileTone,
} from '@/lib/tokens'
import { useTileTheme } from '@/components/ui/tile'

export type GlazeIconSurface = 'none' | 'soft' | 'tinted' | 'circle'
export type GlazeIconSize = 'sm' | 'md' | 'lg' | 'xl'

export interface GlazeIconProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'color' | 'title'> {
  /**
   * 来自 `kubai-icons-react/duotone`（推荐双色面性）、`kubai-icons-react`（层叠）
   * 或 `kubai-icons-react/line`（线性）的图标组件，或原始 `KubaiIconData` 对象。
   */
  icon: KubaiIconComponent | KubaiIconData
  /** Glaze 9 组色相之一 */
  hue?: Hue
  /** 语义角标配色（覆盖 badgeColor，适用于带 +/-/check/alert 角标的图标） */
  badgeStatus?: Status
  /** 底托容器样式（严格无描边、无阴影） */
  surface?: GlazeIconSurface
  /** 尺寸预设或自定义像素值（数值表示图标本体尺寸） */
  size?: GlazeIconSize | number
  /** 动效触发方式：带底托时默认 'parent'（悬停整个底托触发），传 'none' 可关闭动效 */
  trigger?: KubaiIconProps['trigger']
  /** Kubai 图标内部变体（layered: 'color' | 'soft'；line: 'outline' | 'line-duo' | 'fill' | 'solid-tint'） */
  variant?: KubaiIconProps['variant']
  /** 线性图标描边宽度（仅 kubai-icons-react/line 生效） */
  strokeWidth?: number
  /** 自定义角标颜色或 'semantic' */
  badgeColor?: KubaiIconProps['badgeColor']
  /** 受控悬停动效状态 */
  hover?: boolean
  /** 受控激活态（适用于 bookmark / heart 等可切换图标） */
  active?: boolean
  /** 非受控初始激活态 */
  defaultActive?: boolean
  /** 激活态变化回调 */
  onActiveChange?: (active: boolean) => void
  /** 无障碍 SVG 标题；不传时图标自动 aria-hidden */
  title?: string
  /** 显式指定所在卡片底色以自动适配双色对比度；默认自动读取外层 <Tile> 的 tone */
  onTone?: TileTone
}

const SIZE_MAP: Record<
  GlazeIconSize,
  { icon: number; box: number; radius: string }
> = {
  sm: { icon: 20, box: 36, radius: 'rounded-icon' },
  md: { icon: 26, box: 48, radius: 'rounded-control' },
  lg: { icon: 34, box: 64, radius: 'rounded-inner' },
  xl: { icon: 42, box: 80, radius: 'rounded-[22px]' },
}

function isKubaiIconData(
  value: KubaiIconComponent | KubaiIconData,
): value is KubaiIconData {
  return (
    typeof value === 'object' &&
    value !== null &&
    'markup' in value &&
    typeof (value as KubaiIconData).markup === 'string'
  )
}

function resolveColors(hue: Hue, tone: TileTone, surface: GlazeIconSurface) {
  const palette = HUE_PALETTES[hue]
  const theme = TILE_THEMES[tone]

  // 深色聚焦卡上且无底托：用高亮柔和双阶，避免发暗
  if (theme.dark && surface === 'none') {
    return {
      accent: '#FFFFFF',
      soft: palette[300],
      tint: 'rgba(255, 255, 255, 0.16)',
      surfaceBg: 'transparent',
    }
  }

  // 深色聚焦卡上带底托：微透白柔和底托 + 品牌亮色双阶
  if (theme.dark) {
    return {
      accent: palette[500],
      soft: palette[300],
      tint: 'rgba(255, 255, 255, 0.16)',
      surfaceBg: 'rgba(255, 255, 255, 0.12)',
    }
  }

  const isPastelTile = tone !== 'white' && !theme.dark
  const sameTintAsTile = palette[100] === theme.bg

  // 柔彩卡片上无底托时加深焦点层，保证清晰对比度
  const accent = isPastelTile && surface === 'none' ? palette[700] : palette[500]
  const soft = palette[300]
  const tint = palette[100]

  const surfaceBg =
    surface === 'none'
      ? 'transparent'
      : surface === 'soft'
        ? isPastelTile
          ? 'rgba(255, 255, 255, 0.72)'
          : '#F6F7F9'
        : sameTintAsTile
          ? 'rgba(255, 255, 255, 0.72)'
          : palette[50]

  return { accent, soft, tint, surfaceBg }
}

/**
 * Glaze 双色面性与动态展示图标组件（基于 MIT 协议的 Kubai Icons）。
 * 与 `@phosphor-icons/react` 分工互补：
 * - Phosphor 负责 14–20px 按钮、表单、表格、菜单等高密度控件功能图标；
 * - GlazeIcon 负责 24–48px 卡片徽标、功能入口、空状态与可交互动态展示图标。
 */
export const GlazeIcon = React.forwardRef<HTMLSpanElement, GlazeIconProps>(
  function GlazeIcon(
    {
      icon,
      hue = 'sky',
      badgeStatus,
      surface = 'soft',
      size = 'md',
      trigger,
      variant,
      strokeWidth,
      badgeColor,
      hover,
      active,
      defaultActive,
      onActiveChange,
      title,
      onTone,
      className,
      style,
      ...props
    },
    ref,
  ) {
    const tileTheme = useTileTheme()
    const effectiveTone = onTone ?? tileTheme.id
    const colors = resolveColors(hue, effectiveTone, surface)

    const metrics =
      typeof size === 'number'
        ? {
            icon: size,
            box: Math.round(size * 1.85),
            radius: size >= 32 ? 'rounded-inner' : 'rounded-control',
          }
        : SIZE_MAP[size]

    const effectiveTrigger = trigger ?? (surface === 'none' ? 'hover' : 'parent')
    const resolvedBadgeColor = badgeStatus
      ? SEMANTIC_TOKENS[badgeStatus].dot
      : badgeColor

    const iconStyle = {
      '--kd-b': colors.soft,
      '--kl-light': colors.soft,
      '--kl-fill': colors.tint,
    } as React.CSSProperties

    const kubaiProps: KubaiIconProps = {
      size: metrics.icon,
      color: colors.accent,
      variant,
      strokeWidth,
      badgeColor: resolvedBadgeColor,
      trigger: effectiveTrigger,
      hover,
      active,
      defaultActive,
      onActiveChange,
      title,
      style: iconStyle,
    }

    return (
      <span
        ref={ref}
        data-glaze-icon=""
        data-kubai-trigger={effectiveTrigger === 'parent' ? '' : undefined}
        data-hue={hue}
        data-surface={surface}
        className={cn(
          'relative inline-flex shrink-0 items-center justify-center select-none',
          surface === 'circle'
            ? 'rounded-full'
            : surface !== 'none' && metrics.radius,
          className,
        )}
        style={{
          width: surface === 'none' ? metrics.icon : metrics.box,
          height: surface === 'none' ? metrics.icon : metrics.box,
          backgroundColor: colors.surfaceBg,
          ...style,
        }}
        {...props}
      >
        {isKubaiIconData(icon) ? (
          <KubaiIcon icon={icon} {...kubaiProps} />
        ) : (
          React.createElement(icon, kubaiProps)
        )}
      </span>
    )
  },
)
```
