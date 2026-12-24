# FeatureIcon

> Glaze icon container for primary card visuals and feature entries.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/feature-icon
```

- **Registry JSON**: `/r/feature-icon.json`
- **Import Path**: `@/components/ui/feature-icon`
- **Exports**: `FeatureIcon`
- **NPM Dependencies**: `cn`, `kubai-icons-react`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tile`, `@glaze/tokens`

## When to Use & Alternatives

- Primary card visuals, feature entries, app icons, empty states, and result pages (24px+)
- Takes Kubai icons in layered, duotone, or line style, follows the 9 pastel hues, and plays their motion on hover

| Alternative | When to Choose It Instead |
| --- | --- |
| [ItemIcon](/llms/components/item-icon.md) | 14–20px inline icons inside controls or list rows |
| [Avatar](/llms/components/avatar.md) | Real user or organization avatars |

## API Reference

### FeatureIcon

Extends: `Omit<React.ComponentProps<'span'>, 'color' | 'title'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `KubaiIconComponent \| React.ReactElement \| string` | — | Kubai icon component, e.g. `WalletIcon` from `kubai-icons-react/icons/wallet`; color, size and hover motion are set for you. The import path picks the style: `/icons/*` is layered, `/duotone/icons/*` duotone and `/line/icons/*` line. Also takes an element from any single-color library (Phosphor `weight="duotone"`, Lucide, Remix) or one or two characters. |
| `hue?` | `Hue` | `'accent'` | One of the 9 hues |
| `surface?` | `FeatureIconSurface` | `'soft'` | Backplate style: `solid` is a solid fill with a white icon, for alerts that need emphasis |
| `size?` | `FeatureIconSize \| number` | `'md'` | Size: md 48px, lg 64px, xl 80px (backplate side); a number sets the icon size itself |
| `count?` | `number` | — | Number in the top-right corner, e.g. unread count; hidden when 0 or omitted |
| `title?` | `string` | — | Accessible title; the icon is aria-hidden when omitted |
| `onTone?` | `TileTone` | — | Background of the enclosing card; reads the tone of the outer <Tile> by default |
| `trigger?` | `'hover' \| 'parent' \| 'none'` | — | What plays the hover motion of a Kubai icon: `parent` (default with a backplate), `hover` (default without one) or `none` |
| `hover?` | `boolean` | — | Controlled hover motion, e.g. pass true while the whole card is hovered |
| `variant?` | `KubaiIconProps['variant']` | — | Drawing of a Kubai icon: `color` (default) or `soft` for layered icons; `outline` (default), `line-duo`, `fill` or `solid-tint` for line icons |
| `strokeWidth?` | `number` | — | Stroke width of a Kubai line icon, 2 by default |

### Supporting Types

#### `ResolvedColors`

| Property | Type | Required |
| --- | --- | --- |
| `accent` | `string` | Yes |
| `layered` | `string` | Yes |
| `surfaceBg` | `string` | Yes |
| `behind` | `string` | Yes |
| `onDark` | `boolean` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-feature-icon` | Marks the FeatureIcon root container |
| `data-hue` | Current hue (sky | mint | peach | ... | coral) |
| `data-surface` | Current surface backdrop (none | soft | tinted | solid | circle) |

### CSS Variables

- `--feature-icon-box`
- `--feature-icon-bg`

## Source Code

```tsx
import * as React from 'react'
import { cn } from 'cn'
import type { KubaiIconComponent, KubaiIconProps } from 'kubai-icons-react'
import { HUE_PALETTES, TILE_THEMES, type Hue, type TileTone, glass } from '@/lib/tokens'
import { useTileTheme } from '@/components/ui/tile'

export type FeatureIconSurface = 'none' | 'soft' | 'tinted' | 'solid' | 'circle'
export type FeatureIconSize = 'md' | 'lg' | 'xl'

export interface FeatureIconProps
  extends Omit<React.ComponentProps<'span'>, 'color' | 'title'> {
  /**
   * Kubai icon component, e.g. `WalletIcon` from `kubai-icons-react/icons/wallet`; color, size and hover motion are set for you.
   * The import path picks the style: `/icons/*` is layered, `/duotone/icons/*` duotone and `/line/icons/*` line.
   * Also takes an element from any single-color library (Phosphor `weight="duotone"`, Lucide, Remix) or one or two characters.
   */
  icon: KubaiIconComponent | React.ReactElement | string
  /** One of the 9 hues */
  hue?: Hue
  /** Backplate style: `solid` is a solid fill with a white icon, for alerts that need emphasis */
  surface?: FeatureIconSurface
  /** Size: md 48px, lg 64px, xl 80px (backplate side); a number sets the icon size itself */
  size?: FeatureIconSize | number
  /** Number in the top-right corner, e.g. unread count; hidden when 0 or omitted */
  count?: number
  /** Accessible title; the icon is aria-hidden when omitted */
  title?: string
  /** Background of the enclosing card; reads the tone of the outer <Tile> by default */
  onTone?: TileTone
  /** What plays the hover motion of a Kubai icon: `parent` (default with a backplate), `hover` (default without one) or `none` */
  trigger?: 'hover' | 'parent' | 'none'
  /** Controlled hover motion, e.g. pass true while the whole card is hovered */
  hover?: boolean
  /** Drawing of a Kubai icon: `color` (default) or `soft` for layered icons; `outline` (default), `line-duo`, `fill` or `solid-tint` for line icons */
  variant?: KubaiIconProps['variant']
  /** Stroke width of a Kubai line icon, 2 by default */
  strokeWidth?: number
}

const SIZE_MAP: Record<FeatureIconSize, { icon: number; box: number; radius: string }> = {
  md: { icon: 26, box: 48, radius: 'rounded-control' },
  lg: { icon: 34, box: 64, radius: 'rounded-inner' },
  xl: { icon: 42, box: 80, radius: 'rounded-[22px]' },
}

interface ResolvedColors {
  /** Color of duotone, line and single-color icons, and of text */
  accent: string
  /** Seed color of layered Kubai icons */
  layered: string
  surfaceBg: string
  /** Opaque color behind the icon; the lighter tone of duotone and line icons is mixed from it */
  behind: string
  /** Icon sits on a dark background: the root gets `glaze-on-dark`, icon and text use the light-on-dark coloring */
  onDark: boolean
}

function resolveColors(hue: Hue, tone: TileTone, surface: FeatureIconSurface): ResolvedColors {
  const palette = HUE_PALETTES[hue]
  const theme = TILE_THEMES[tone]

  if (surface === 'solid') {
    return {
      accent: 'var(--glaze-n0)',
      layered: palette[300],
      surfaceBg: palette[500],
      behind: palette[500],
      onDark: true,
    }
  }

  if (theme.dark) {
    return {
      accent: surface === 'none' ? 'var(--glaze-n0)' : palette[500],
      layered: palette[500],
      surfaceBg: surface === 'none' ? 'transparent' : glass(0.12),
      behind: theme.bg,
      onDark: true,
    }
  }

  const isPastelTile = theme.id !== 'white'
  const sameTintAsTile = palette[100] === theme.bg

  return {
    // Without a backplate on pastel cards, darken the main color for contrast
    accent: isPastelTile && surface === 'none' ? palette[700] : palette[500],
    layered: palette[500],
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
    behind: surface === 'none' ? theme.bg : 'var(--glaze-n0)',
    onDark: false,
  }
}

/**
 * Large icons for card headers, feature entries, app icons, empty states and result pages.
 * Set backplate size and color with `--feature-icon-box` and `--feature-icon-bg`; `size-*` and `bg-*` in `className` override them directly.
 * Render small icons under 20px directly, and wrap them in ItemIcon when they need a backplate.
 */
export function FeatureIcon({
  icon,
  hue = 'accent',
  surface = 'soft',
  size = 'md',
  count,
  title,
  onTone,
  trigger,
  hover,
  variant,
  strokeWidth,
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
    // Single-color icons and text: the svg follows this font size and color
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
    // Layered icons derive every layer from one seed color, and their canvas keeps room for badges and motion:
    // 1.15 brings the shape to the size of other icons. Duotone and line icons are drawn like single-color ones,
    // so they take that size and color; Kubai marks them with a class on the svg.
    const KubaiIcon = icon
    glyph = (
      <KubaiIcon
        size={Math.round(metrics.icon * 1.15)}
        title={title}
        trigger={trigger ?? (surface === 'none' ? 'hover' : 'parent')}
        hover={hover}
        variant={variant}
        strokeWidth={strokeWidth}
        className="text-(--feature-icon-layered) [&:is(.kubai-duotone,.kubai-line)]:size-(--feature-icon-size) [&:is(.kubai-duotone,.kubai-line)]:text-(--feature-icon-accent)"
        style={
          {
            '--feature-icon-size': `${metrics.icon}px`,
            '--feature-icon-layered': colors.layered,
            '--feature-icon-accent': colors.accent,
            '--kd-b': `color-mix(in srgb, currentColor 40%, ${colors.behind})`,
            '--kl-bg': colors.behind,
          } as React.CSSProperties
        }
      />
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
          // Resolved here, outside the badge's glaze-on-dark scope
          '--feature-icon-ring': ringColor,
          ...style,
        } as React.CSSProperties
      }
      {...props}
    >
      {glyph}
      {count !== undefined && count > 0 && (
        <span
          data-slot="feature-icon-count"
          className="glaze-on-dark absolute -top-1.5 -right-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-glaze-coral-500 px-1.5 text-xs font-medium text-glaze-n0 tabular-nums"
          style={{ boxShadow: '0 0 0 2px var(--feature-icon-ring)' }}
        >
          {count > 99 ? '99+' : count}
        </span>
      )}
    </span>
  )
}
```
