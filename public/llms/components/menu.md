# Menu (下拉菜单)

> 点击按钮弹出的菜单。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/menu
```

- **Registry JSON**: `/r/menu.json`
- **Import Path**: `@/components/ui/menu`
- **Exports**: `Menu`, `MenuTrigger`, `MenuPortal`, `MenuContent`, `MenuItem`, `MenuLinkItem`, `MenuCheckboxItem`, `MenuRadioGroup`, `MenuRadioItem`, `MenuGroup`, `MenuLabel`, `MenuSeparator`, `MenuShortcut`, `MenuSub`, `MenuSubTrigger`, `MenuSubContent`
- **Base UI Primitive**: `@base-ui/react/menu` ([Base UI Docs](https://base-ui.com/react/components/menu))
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/kbd`, `@glaze/motion`, `@glaze/style`

## When to Use & Alternatives

- 点击按钮展开一组操作命令（编辑、复制、导出、删除）或子菜单
- 菜单项触发动作或勾选设置，不充当表单取值控件

| Alternative | When to Choose It Instead |
| --- | --- |
| [Select (下拉选择)](/llms/components/select.md) | 需要选定一个值并回显在触发按钮上 |
| [ContextMenu (右键菜单)](/llms/components/context-menu.md) | 在画布、行或卡片上右键唤起操作菜单 |
| [Popover (气泡卡片)](/llms/components/popover.md) | 弹层内放表单、滑块或自定义图文内容而非纯命令列表 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter / Space / ↓` | 打开菜单 |
| `↑ / ↓` | 在菜单项间移动 |
| `→ / ←` | 展开或收起子菜单 |
| `Esc` | 关闭菜单并归还焦点 |

- **Reduced Motion**: 系统开启减动效时自动取消过渡与脉冲动画

## API Reference

### Menu

Extends: `React.ComponentProps<typeof BaseMenu.Root>`

Inherits standard Base UI / HTML element props.

### MenuTrigger

Extends: `React.ComponentProps<typeof BaseMenu.Trigger>`

Inherits standard Base UI / HTML element props.

### MenuPortal

Extends: `React.ComponentProps<typeof BaseMenu.Portal>`

Inherits standard Base UI / HTML element props.

### MenuContent

Extends: `React.ComponentProps<typeof BaseMenu.Popup>, Pick<
      MenuPositionerProps,
      | 'side'
      | 'sideOffset'
      | 'align'
      | 'alignOffset'
      | 'anchor'
      | 'collisionPadding'
      | 'collisionAvoidance'
      | 'sticky'
      | 'positionMethod'
    >`

Inherits standard Base UI / HTML element props.

### MenuItem

Extends: `React.ComponentProps<typeof BaseMenu.Item>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `'default' \| 'danger'` | `'default'` | `danger` 用于删除等危险操作 |

### MenuLinkItem

Extends: `React.ComponentProps<typeof BaseMenu.LinkItem>`

Inherits standard Base UI / HTML element props.

### MenuCheckboxItem

Extends: `React.ComponentProps<typeof BaseMenu.CheckboxItem>`

Inherits standard Base UI / HTML element props.

### MenuRadioGroup

Extends: `React.ComponentProps<typeof BaseMenu.RadioGroup>`

Inherits standard Base UI / HTML element props.

### MenuRadioItem

Extends: `React.ComponentProps<typeof BaseMenu.RadioItem>`

Inherits standard Base UI / HTML element props.

### MenuGroup

Extends: `React.ComponentProps<typeof BaseMenu.Group>`

Inherits standard Base UI / HTML element props.

### MenuLabel

Extends: `React.ComponentProps<typeof BaseMenu.GroupLabel>`

Inherits standard Base UI / HTML element props.

### MenuSeparator

Extends: `React.ComponentProps<typeof BaseMenu.Separator>`

Inherits standard Base UI / HTML element props.

### MenuShortcut

Inherits standard Base UI / HTML element props.

### MenuSub

Extends: `React.ComponentProps<typeof BaseMenu.SubmenuRoot>`

Inherits standard Base UI / HTML element props.

### MenuSubTrigger

Extends: `React.ComponentProps<typeof BaseMenu.SubmenuTrigger>`

Inherits standard Base UI / HTML element props.

### MenuSubContent

Extends: `React.ComponentProps<typeof BaseMenu.Popup>, Pick<
      MenuPositionerProps,
      | 'side'
      | 'sideOffset'
      | 'align'
      | 'alignOffset'
      | 'anchor'
      | 'collisionPadding'
      | 'collisionAvoidance'
      | 'sticky'
      | 'positionMethod'
    >`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-popup-open` | 菜单展开态 |
| `data-highlighted` | 当前焦点菜单项 |
| `data-variant` | 菜单项变体（default | danger） |
| `data-starting-style` | 浮层进场帧 |
| `data-ending-style` | 浮层退场帧 |

### CSS Variables

- `--transform-origin`

## Source Code

```tsx
import * as React from 'react'
import { Menu as BaseMenu } from '@base-ui/react/menu'
import { CaretRight, Check } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Kbd, type KbdProps } from '@/components/ui/kbd'
import { POPUP_SURFACE, POPUP_TRANSITION_CLASS, PopupTriggerScope } from '@/lib/motion'

type MenuPositionerProps = React.ComponentProps<typeof BaseMenu.Positioner>

export interface MenuContentProps
  extends React.ComponentProps<typeof BaseMenu.Popup>,
    Pick<
      MenuPositionerProps,
      | 'side'
      | 'sideOffset'
      | 'align'
      | 'alignOffset'
      | 'anchor'
      | 'collisionPadding'
      | 'collisionAvoidance'
      | 'sticky'
      | 'positionMethod'
    > {}

export interface MenuItemProps extends React.ComponentProps<typeof BaseMenu.Item> {
  /** `danger` 用于删除等危险操作 */
  variant?: 'default' | 'danger'
}

const ITEM_BASE =
  'flex cursor-pointer items-center gap-2 rounded-item px-3 py-2 text-[14px] font-medium text-glaze-n900 select-none outline-none transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] data-highlighted:bg-glaze-n50 data-disabled:pointer-events-none data-disabled:opacity-40 [&>svg]:shrink-0 [&>svg]:opacity-75'

const ITEM_DANGER = 'text-glaze-coral-700 data-highlighted:bg-glaze-coral-100'

const INDICATOR_BOX =
  'inline-flex h-4 w-4 shrink-0 items-center justify-center text-glaze-periwinkle-700'

export function Menu(props: React.ComponentProps<typeof BaseMenu.Root>) {
  return <BaseMenu.Root {...props} />
}

export function MenuTrigger(props: React.ComponentProps<typeof BaseMenu.Trigger>) {
  return (
    <PopupTriggerScope>
      <BaseMenu.Trigger data-slot="menu-trigger" {...props} />
    </PopupTriggerScope>
  )
}

export function MenuPortal(props: React.ComponentProps<typeof BaseMenu.Portal>) {
  return <BaseMenu.Portal data-slot="menu-portal" {...props} />
}

/** 菜单面板，定位参数（`side`、`align`、`sideOffset`……）直接写在这里。 */
export function MenuContent({
  className,
  side = 'bottom',
  sideOffset = 8,
  align = 'start',
  alignOffset,
  anchor,
  collisionPadding,
  collisionAvoidance,
  sticky,
  positionMethod,
  ...props
}: MenuContentProps) {
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        collisionPadding={collisionPadding}
        collisionAvoidance={collisionAvoidance}
        sticky={sticky}
        positionMethod={positionMethod}
        className="z-50"
      >
        <BaseMenu.Popup
          data-slot="menu-content"
          className={cn(POPUP_SURFACE, POPUP_TRANSITION_CLASS, 'min-w-50 p-1.5', className)}
          {...props}
        />
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  )
}

export function MenuItem({ className, variant = 'default', ...props }: MenuItemProps) {
  return (
    <BaseMenu.Item
      data-slot="menu-item"
      data-variant={variant}
      className={cn(ITEM_BASE, variant === 'danger' && ITEM_DANGER, className)}
      {...props}
    />
  )
}

export function MenuLinkItem({
  className,
  ...props
}: React.ComponentProps<typeof BaseMenu.LinkItem>) {
  return (
    <BaseMenu.LinkItem data-slot="menu-link-item" className={cn(ITEM_BASE, className)} {...props} />
  )
}

export function MenuCheckboxItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseMenu.CheckboxItem>) {
  return (
    <BaseMenu.CheckboxItem
      data-slot="menu-checkbox-item"
      className={cn(ITEM_BASE, className)}
      {...props}
    >
      <span className={INDICATOR_BOX}>
        <BaseMenu.CheckboxItemIndicator>
          <Check size={14} weight="bold" />
        </BaseMenu.CheckboxItemIndicator>
      </span>
      {children}
    </BaseMenu.CheckboxItem>
  )
}

export function MenuRadioGroup(props: React.ComponentProps<typeof BaseMenu.RadioGroup>) {
  return <BaseMenu.RadioGroup data-slot="menu-radio-group" {...props} />
}

export function MenuRadioItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseMenu.RadioItem>) {
  return (
    <BaseMenu.RadioItem data-slot="menu-radio-item" className={cn(ITEM_BASE, className)} {...props}>
      <span className={INDICATOR_BOX}>
        <BaseMenu.RadioItemIndicator>
          <span className="block h-2 w-2 rounded-full bg-current" />
        </BaseMenu.RadioItemIndicator>
      </span>
      {children}
    </BaseMenu.RadioItem>
  )
}

export function MenuGroup(props: React.ComponentProps<typeof BaseMenu.Group>) {
  return <BaseMenu.Group data-slot="menu-group" {...props} />
}

export function MenuLabel({
  className,
  ...props
}: React.ComponentProps<typeof BaseMenu.GroupLabel>) {
  return (
    <BaseMenu.GroupLabel
      data-slot="menu-label"
      className={cn('px-3 pt-2 pb-1 text-[12px] font-semibold text-glaze-n600', className)}
      {...props}
    />
  )
}

export function MenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof BaseMenu.Separator>) {
  return (
    <BaseMenu.Separator
      data-slot="menu-separator"
      className={cn('my-1 h-px bg-glaze-n150', className)}
      {...props}
    />
  )
}

export function MenuShortcut({ className, ...props }: KbdProps) {
  return (
    <Kbd
      data-slot="menu-shortcut"
      variant="ghost"
      className={cn('ml-auto pl-1 font-medium', className)}
      {...props}
    />
  )
}

export function MenuSub(props: React.ComponentProps<typeof BaseMenu.SubmenuRoot>) {
  return <BaseMenu.SubmenuRoot {...props} />
}

export function MenuSubTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseMenu.SubmenuTrigger>) {
  return (
    <BaseMenu.SubmenuTrigger
      data-slot="menu-sub-trigger"
      className={cn(ITEM_BASE, 'data-popup-open:bg-glaze-n50', className)}
      {...props}
    >
      {children}
      <CaretRight size={14} weight="bold" className="ml-auto text-glaze-n500" />
    </BaseMenu.SubmenuTrigger>
  )
}

export function MenuSubContent({
  side = 'right',
  align = 'start',
  sideOffset = 4,
  alignOffset = -6,
  ...props
}: MenuContentProps) {
  return (
    <MenuContent
      data-slot="menu-sub-content"
      side={side}
      align={align}
      sideOffset={sideOffset}
      alignOffset={alignOffset}
      {...props}
    />
  )
}
```
