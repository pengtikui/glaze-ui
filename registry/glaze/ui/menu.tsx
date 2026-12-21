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
  /** `danger` for destructive actions such as delete */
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

/** Menu panel; positioning props (`side`, `align`, `sideOffset`, ...) go here directly. */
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
