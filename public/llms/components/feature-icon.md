# FeatureIcon (大图标)

> 卡片主图标和功能入口用的 Kubai 双色图标。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/feature-icon
```

- **Registry JSON**: `/r/feature-icon.json`
- **Import Path**: `@/components/ui/feature-icon`
- **Exports**: `FeatureIcon`
- **NPM Dependencies**: `cn`, `kubai-icons`, `kubai-icons-react`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tile`, `@glaze/tokens`

## API Reference

### FeatureIcon

Extends: `Omit<React.HTMLAttributes<HTMLSpanElement>, 'color' | 'title'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `KubaiIconComponent \| KubaiIconData \| React.ReactElement \| string` | — | `kubai-icons-react/duotone` 的图标组件或 `KubaiIconData`。 Kubai 里没有合适的图标时，可以传 Phosphor 图标元素（建议 `weight="duotone"`） 或一两个字，底托、颜色和尺寸照常处理。 |
| `hue?` | `Hue` | `'sky'` | 9 组颜色之一 |
| `surface?` | `FeatureIconSurface` | `'soft'` | 底托样式：`solid` 为实色底配白色图标，用于需要强调的提醒 |
| `size?` | `FeatureIconSize \| number` | `'md'` | 尺寸：md 48px、lg 64px、xl 80px（底托边长）；数值表示图标本体尺寸 |
| `count?` | `number` | — | 右上角数字，例如未读数；0 或不传时不显示 |
| `badgeStatus?` | `Status` | — | 图标自带角标的语义配色（适用于带 +/-/check/alert 角标的图标） |
| `badgeColor?` | `KubaiIconProps['badgeColor']` | — | 图标自带角标的颜色，或 'semantic' |
| `trigger?` | `KubaiIconProps['trigger']` | — | 动效触发方式：带底托时默认 'parent'（悬停整个底托触发），传 'none' 关闭动效 |
| `hover?` | `boolean` | — | 受控悬停动效状态 |
| `active?` | `boolean` | — | 受控激活态（适用于 bookmark / heart 等可切换图标） |
| `defaultActive?` | `boolean` | — | 非受控初始激活态 |
| `onActiveChange?` | `(active: boolean) => void` | — | 激活态变化回调 |
| `title?` | `string` | — | 无障碍标题；不传时图标自动 aria-hidden |
| `onTone?` | `TileTone` | — | 所在卡片底色；默认读取外层 <Tile> 的 tone |

### Supporting Types

#### `ResolvedColors`

| Property | Type | Required |
| --- | --- | --- |
| `accent` | `string` | Yes |
| `soft` | `string` | Yes |
| `surfaceBg` | `string` | Yes |
| `onDark` | `boolean` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-feature-icon` | 标识 FeatureIcon 根容器 |
| `data-hue` | 当前颜色（sky | mint | peach | ... | coral） |
| `data-surface` | 当前底托样式（none | soft | tinted | solid | circle） |

### CSS Variables

- `--kd-b`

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
  glass,
} from '@/lib/tokens'
import { useTileTheme } from '@/components/ui/tile'

export type FeatureIconSurface = 'none' | 'soft' | 'tinted' | 'solid' | 'circle'
export type FeatureIconSize = 'md' | 'lg' | 'xl'

export interface FeatureIconProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'color' | 'title'> {
  /**
   * `kubai-icons-react/duotone` 的图标组件或 `KubaiIconData`。
   * Kubai 里没有合适的图标时，可以传 Phosphor 图标元素（建议 `weight="duotone"`）
   * 或一两个字，底托、颜色和尺寸照常处理。
   */
  icon: KubaiIconComponent | KubaiIconData | React.ReactElement | string
  /** 9 组颜色之一 */
  hue?: Hue
  /** 底托样式：`solid` 为实色底配白色图标，用于需要强调的提醒 */
  surface?: FeatureIconSurface
  /** 尺寸：md 48px、lg 64px、xl 80px（底托边长）；数值表示图标本体尺寸 */
  size?: FeatureIconSize | number
  /** 右上角数字，例如未读数；0 或不传时不显示 */
  count?: number
  /** 图标自带角标的语义配色（适用于带 +/-/check/alert 角标的图标） */
  badgeStatus?: Status
  /** 图标自带角标的颜色，或 'semantic' */
  badgeColor?: KubaiIconProps['badgeColor']
  /** 动效触发方式：带底托时默认 'parent'（悬停整个底托触发），传 'none' 关闭动效 */
  trigger?: KubaiIconProps['trigger']
  /** 受控悬停动效状态 */
  hover?: boolean
  /** 受控激活态（适用于 bookmark / heart 等可切换图标） */
  active?: boolean
  /** 非受控初始激活态 */
  defaultActive?: boolean
  /** 激活态变化回调 */
  onActiveChange?: (active: boolean) => void
  /** 无障碍标题；不传时图标自动 aria-hidden */
  title?: string
  /** 所在卡片底色；默认读取外层 <Tile> 的 tone */
  onTone?: TileTone
}

const SIZE_MAP: Record<FeatureIconSize, { icon: number; box: number; radius: string }> = {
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

interface ResolvedColors {
  accent: string
  soft: string
  surfaceBg: string
  /** 图标落在深色底上：根节点加 `glaze-on-dark`，让 n0 在两种模式下都是白色 */
  onDark: boolean
}

function resolveColors(hue: Hue, tone: TileTone, surface: FeatureIconSurface): ResolvedColors {
  const palette = HUE_PALETTES[hue]
  const theme = TILE_THEMES[tone]

  if (surface === 'solid') {
    return {
      accent: 'var(--glaze-n0)',
      soft: glass(0.5),
      surfaceBg: palette[500],
      onDark: true,
    }
  }

  if (theme.dark) {
    return {
      accent: surface === 'none' ? 'var(--glaze-n0)' : palette[500],
      soft: palette[300],
      surfaceBg: surface === 'none' ? 'transparent' : glass(0.12),
      onDark: true,
    }
  }

  const isPastelTile = theme.id !== 'white'
  const sameTintAsTile = palette[100] === theme.bg

  return {
    // 柔彩卡片上无底托时加深主色，保证对比度
    accent: isPastelTile && surface === 'none' ? palette[700] : palette[500],
    soft: palette[300],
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
 * 卡片主图标、功能入口、应用图标、空状态和结果页上的大图标（Kubai 双色）。
 * 20px 以下的小图标用 Phosphor，需要底托时用 ItemIcon。
 */
export const FeatureIcon = React.forwardRef<HTMLSpanElement, FeatureIconProps>(
  function FeatureIcon(
    {
      icon,
      hue = 'sky',
      surface = 'soft',
      size = 'md',
      count,
      badgeStatus,
      badgeColor,
      trigger,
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

    const effectiveTrigger = trigger ?? (surface === 'none' ? 'hover' : 'parent')
    const resolvedBadgeColor = badgeStatus ? SEMANTIC_TOKENS[badgeStatus].dot : badgeColor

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
      const kubaiProps: KubaiIconProps = {
        size: metrics.icon,
        color: colors.accent,
        badgeColor: resolvedBadgeColor,
        trigger: effectiveTrigger,
        hover,
        active,
        defaultActive,
        onActiveChange,
        title,
        style: { '--kd-b': colors.soft } as React.CSSProperties,
      }
      glyph = isKubaiIconData(icon) ? (
        <KubaiIcon icon={icon} {...kubaiProps} />
      ) : (
        React.createElement(icon, kubaiProps)
      )
    }

    return (
      <span
        ref={ref}
        data-feature-icon=""
        data-kubai-trigger={effectiveTrigger === 'parent' ? '' : undefined}
        data-hue={hue}
        data-surface={surface}
        className={cn(
          'relative inline-flex shrink-0 items-center justify-center select-none',
          colors.onDark && 'glaze-on-dark',
          surface === 'circle' ? 'rounded-full' : surface !== 'none' && metrics.radius,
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
        {glyph}
        {count !== undefined && count > 0 && (
          <span
            className="glaze-on-dark absolute -top-1.5 -right-1.5 inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-glaze-coral-500 px-1 text-[10px] font-bold text-glaze-n0 tabular-nums"
            style={{ boxShadow: `0 0 0 2px ${ringColor}` }}
          >
            {count > 99 ? '99+' : count}
          </span>
        )}
      </span>
    )
  },
)
```
