# FeatureIcon

> Glaze icon container for primary card visuals and feature entries.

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

- Primary card visuals, feature entries, app icons, empty states, and result pages (24px+)
- Pairs with @glaze/icon-<name> Glaze icons and adapts to the 9 pastel hues

| Alternative | When to Choose It Instead |
| --- | --- |
| [ItemIcon](/llms/components/item-icon.md) | 14–20px inline icons inside controls or list rows |
| [Avatar](/llms/components/avatar.md) | Real user or organization avatars |

## API Reference

### FeatureIcon

Extends: `Omit<React.ComponentProps<'span'>, 'color' | 'title'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `GlazeIconComponent \| React.ReactElement \| string` | — | Icon component exported from `@/components/icons/<name>`, e.g. `WalletIcon`. When no suitable icon exists, pass a Phosphor icon element (`weight="duotone"` recommended) or one or two characters; backplate, color and size work the same. |
| `hue?` | `Hue` | `'sky'` | One of the 9 hues |
| `surface?` | `FeatureIconSurface` | `'soft'` | Backplate style: `solid` is a solid fill with a white icon, for alerts that need emphasis |
| `size?` | `FeatureIconSize \| number` | `'md'` | Size: md 48px, lg 64px, xl 80px (backplate side); a number sets the icon size itself |
| `count?` | `number` | — | Number in the top-right corner, e.g. unread count; hidden when 0 or omitted |
| `title?` | `string` | — | Accessible title; the icon is aria-hidden when omitted |
| `onTone?` | `TileTone` | — | Background of the enclosing card; reads the tone of the outer <Tile> by default |
| `trigger?` | `GlazeIconTrigger` | — | Hover animation trigger: defaults to `parent` with a backplate (hovering the whole backplate), `hover` without one; `none` turns it off |
| `hover?` | `boolean` | — | Controlled animation state, e.g. pass true while the whole card is hovered |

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
import type { GlazeIconComponent, GlazeIconTrigger } from '@/lib/glaze-icon'
import { HUE_PALETTES, TILE_THEMES, type Hue, type TileTone, glass } from '@/lib/tokens'
import { useTileTheme } from '@/components/ui/tile'

export type FeatureIconSurface = 'none' | 'soft' | 'tinted' | 'solid' | 'circle'
export type FeatureIconSize = 'md' | 'lg' | 'xl'

export interface FeatureIconProps
  extends Omit<React.ComponentProps<'span'>, 'color' | 'title'> {
  /**
   * Icon component exported from `@/components/icons/<name>`, e.g. `WalletIcon`.
   * When no suitable icon exists, pass a Phosphor icon element (`weight="duotone"` recommended)
   * or one or two characters; backplate, color and size work the same.
   */
  icon: GlazeIconComponent | React.ReactElement | string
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
  /** Hover animation trigger: defaults to `parent` with a backplate (hovering the whole backplate), `hover` without one; `none` turns it off */
  trigger?: GlazeIconTrigger
  /** Controlled animation state, e.g. pass true while the whole card is hovered */
  hover?: boolean
}

const SIZE_MAP: Record<FeatureIconSize, { icon: number; box: number; radius: string }> = {
  md: { icon: 26, box: 48, radius: 'rounded-control' },
  lg: { icon: 34, box: 64, radius: 'rounded-inner' },
  xl: { icon: 42, box: 80, radius: 'rounded-[22px]' },
}

interface ResolvedColors {
  /** Color of Phosphor icons and text */
  accent: string
  surfaceBg: string
  /** Icon sits on a dark background: the root gets `glaze-on-dark`, icon and text use the light-on-dark coloring */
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
    // Without a backplate on pastel cards, darken the main color for contrast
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
 * Large icons (Glaze glazed icons) for card headers, feature entries, app icons, empty states and result pages.
 * Set backplate size and color with `--feature-icon-box` and `--feature-icon-bg`; `size-*` and `bg-*` in `className` override them directly.
 * Use Phosphor for small icons under 20px, and ItemIcon when they need a backplate.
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
    // Phosphor icons and text follow this font size and color; svgs stretch to the icon size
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
