# EmptyState (空状态)

> 列表、表格或对话无内容时的占位提示与操作入口。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/empty-state
```

- **Registry JSON**: `/r/empty-state.json`
- **Import Path**: `@/components/ui/empty-state`
- **Exports**: `EmptyState`, `EmptyStateIcon`, `EmptyStateTitle`, `EmptyStateDescription`, `EmptyStateActions`
- **NPM Dependencies**: `cn`
- **Registry Dependencies**: `@glaze/feature-icon`, `@glaze/icon-inbox`, `@glaze/style`, `@glaze/tile`, `@glaze/tokens`

## When to Use & Alternatives

- 列表、表格、搜索结果或对话无内容时的占位提示与下一步操作
- 统一替代手写的居中空态块

| Alternative | When to Choose It Instead |
| --- | --- |
| [Alert (提示横幅)](/llms/components/alert.md) | 页面已有主内容，只需顶部提示警告或错误信息 |
| [Skeleton (骨架屏)](/llms/components/skeleton.md) | 数据仍在加载中，尚未确定为空 |

## API Reference

### EmptyState

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `EmptyStateSize` | `'md'` | 尺寸：sm 适合表格或紧凑卡片，md 为默认，lg 适合整页 |
| `surface?` | `EmptyStateSurface` | `'transparent'` | 底面：transparent 融入容器，soft 带柔灰背景 |

### EmptyStateIcon

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon?` | `FeatureIconProps['icon']` | — | `@/components/icons/*` 的图标组件，或 Phosphor 图标元素；不传且无 children 时使用默认图标 |
| `hue?` | `Hue` | `'periwinkle'` | 图标颜色 |
| `surface?` | `FeatureIconProps['surface']` | `'tinted'` | 底托样式 |

### EmptyStateTitle

Extends: `React.ComponentProps<'h3'>`

Inherits standard Base UI / HTML element props.

### EmptyStateDescription

Extends: `React.ComponentProps<'p'>`

Inherits standard Base UI / HTML element props.

### EmptyStateActions

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-size` | 尺寸（sm | md | lg） |
| `data-surface` | 底面（transparent | soft） |

### CSS Variables

- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { cn } from 'cn'
import { InboxIcon } from '@/components/icons/inbox'
import { FeatureIcon, type FeatureIconProps, type FeatureIconSize } from '@/components/ui/feature-icon'
import { useTileTheme } from '@/components/ui/tile'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export type EmptyStateSize = 'sm' | 'md' | 'lg'
export type EmptyStateSurface = 'transparent' | 'soft'

export interface EmptyStateProps extends React.ComponentProps<'div'> {
  /** 尺寸：sm 适合表格或紧凑卡片，md 为默认，lg 适合整页 */
  size?: EmptyStateSize
  /** 底面：transparent 融入容器，soft 带柔灰背景 */
  surface?: EmptyStateSurface
}

const EmptyStateContext = React.createContext<EmptyStateSize>('md')

const ROOT_SIZE_CLASSES: Record<EmptyStateSize, string> = {
  sm: 'gap-2 px-4 py-6',
  md: 'gap-3 px-6 py-10',
  lg: 'gap-3.5 px-6 py-14',
}

export function EmptyState({
  size = 'md',
  surface = 'transparent',
  className,
  ...props
}: EmptyStateProps) {
  return (
    <EmptyStateContext.Provider value={size}>
      <div
        data-slot="empty-state"
        data-size={size}
        data-surface={surface}
        className={cn(
          'mx-auto flex w-full flex-col items-center justify-center text-center',
          ROOT_SIZE_CLASSES[size],
          surface === 'soft' && 'rounded-inner bg-glaze-n25',
          className,
        )}
        {...props}
      />
    </EmptyStateContext.Provider>
  )
}

export interface EmptyStateIconProps extends React.ComponentProps<'div'> {
  /** `@/components/icons/*` 的图标组件，或 Phosphor 图标元素；不传且无 children 时使用默认图标 */
  icon?: FeatureIconProps['icon']
  /** 图标颜色 */
  hue?: Hue
  /** 底托样式 */
  surface?: FeatureIconProps['surface']
}

const FEATURE_ICON_SIZE: Record<EmptyStateSize, FeatureIconSize> = {
  sm: 'md',
  md: 'lg',
  lg: 'xl',
}

const CUSTOM_ICON_BOX: Record<EmptyStateSize, string> = {
  sm: 'h-10 w-10 rounded-full',
  md: 'h-12 w-12 rounded-inner',
  lg: 'h-14 w-14 rounded-inner',
}

export function EmptyStateIcon({
  icon,
  hue = 'periwinkle',
  surface = 'tinted',
  className,
  children,
  ...props
}: EmptyStateIconProps) {
  const size = React.useContext(EmptyStateContext)

  if (children) {
    const palette = HUE_PALETTES[hue]
    return (
      <div
        data-slot="empty-state-icon"
        className={cn(
          'inline-flex shrink-0 items-center justify-center',
          CUSTOM_ICON_BOX[size],
          className,
        )}
        style={{ backgroundColor: palette[100], color: palette[700] }}
        {...props}
      >
        {children}
      </div>
    )
  }

  return (
    <div
      data-slot="empty-state-icon"
      className={cn('inline-flex shrink-0 items-center justify-center', className)}
      {...props}
    >
      <FeatureIcon
        icon={icon ?? InboxIcon}
        hue={hue}
        surface={surface}
        size={FEATURE_ICON_SIZE[size]}
      />
    </div>
  )
}

const TITLE_SIZE_CLASSES: Record<EmptyStateSize, string> = {
  sm: 'text-[15px] leading-5',
  md: 'text-[18px] leading-6',
  lg: 'text-[22px] leading-7',
}

export function EmptyStateTitle({ className, style, ...props }: React.ComponentProps<'h3'>) {
  const size = React.useContext(EmptyStateContext)
  const theme = useTileTheme()
  const isTinted = theme.id !== 'white'

  return (
    <h3
      data-slot="empty-state-title"
      className={cn(
        'm-0 max-w-md font-glaze-display font-semibold',
        !isTinted && 'text-glaze-n900',
        TITLE_SIZE_CLASSES[size],
        className,
      )}
      style={isTinted ? { color: theme.ink, ...style } : style}
      {...props}
    />
  )
}

const DESC_SIZE_CLASSES: Record<EmptyStateSize, string> = {
  sm: 'text-[12px] leading-5',
  md: 'text-[14px] leading-relaxed',
  lg: 'text-[14px] leading-relaxed',
}

export function EmptyStateDescription({ className, style, ...props }: React.ComponentProps<'p'>) {
  const size = React.useContext(EmptyStateContext)
  const theme = useTileTheme()
  const isTinted = theme.id !== 'white'

  return (
    <p
      data-slot="empty-state-description"
      className={cn(
        'm-0 max-w-sm',
        !isTinted && 'text-glaze-n600',
        DESC_SIZE_CLASSES[size],
        className,
      )}
      style={isTinted ? { color: theme.soft, ...style } : style}
      {...props}
    />
  )
}

export function EmptyStateActions({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="empty-state-actions"
      className={cn('mt-1 flex flex-wrap items-center justify-center gap-2 empty:hidden', className)}
      {...props}
    />
  )
}
```
