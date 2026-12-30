import * as React from 'react'
import { useDirection } from '@base-ui/react/direction-provider'
import { Menu as BaseMenu } from '@base-ui/react/menu'
import { CaretRightIcon, CheckIcon, MagnifyingGlassIcon, XIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { InputGroup, InputGroupAddon } from '@/components/ui/input'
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
  'flex cursor-pointer items-center gap-2 rounded-inner px-3 py-2 text-sm font-medium text-glaze-n900 select-none outline-none transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] data-highlighted:bg-glaze-n50 data-disabled:pointer-events-none data-disabled:opacity-40 [&>svg]:shrink-0 [&>svg]:opacity-75'

const ITEM_DANGER = 'text-glaze-coral-700 data-highlighted:bg-glaze-coral-100'

const INDICATOR_BOX =
  'inline-flex h-4 w-4 shrink-0 items-center justify-center text-glaze-accent-700'

export function Menu(props: React.ComponentProps<typeof BaseMenu.Root>) {
  return <BaseMenu.Root {...props} />
}

/**
 * Makes the wrapped Menu, MenuSub, MenubarMenu or ContextMenuSub searchable. Inside it, the content
 * holds a MenuInput, a MenuEmpty and a MenuList with the items. Submenus stay plain unless they get
 * their own provider. Base UI marks filtering as preview, so its API may still change.
 */
export function MenuFilterProvider(props: React.ComponentProps<typeof BaseMenu.FilterProvider>) {
  return <BaseMenu.FilterProvider {...props} />
}

/** Locale-aware `contains`, `startsWith` and `endsWith` for a custom `filter`. */
export const useMenuFilter = BaseMenu.useFilter

export function MenuTrigger(props: React.ComponentProps<typeof BaseMenu.Trigger>) {
  return (
    <PopupTriggerScope>
      <BaseMenu.Trigger data-slot="menu-trigger" {...props} />
    </PopupTriggerScope>
  )
}

export function MenuPortal(props: React.ComponentProps<typeof BaseMenu.Portal>) {
  return <BaseMenu.Portal dir={useDirection()} data-slot="menu-portal" {...props} />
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
    <BaseMenu.Portal dir={useDirection()}>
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

/** Holds the items of a searchable menu and scrolls when they do not fit. */
export function MenuList({ className, ...props }: React.ComponentProps<typeof BaseMenu.List>) {
  return (
    <BaseMenu.List
      data-slot="menu-list"
      className={cn(
        'max-h-70 overflow-y-auto outline-none',
        // Separators would dangle once the items or groups around them have no matches
        '[&:has(>[role=group][hidden])>[role=separator]]:hidden',
        '[&>[role=separator]:first-child]:hidden [&>[role=separator]:last-child]:hidden [&>[role=separator]+[role=separator]]:hidden',
        className,
      )}
      {...props}
    />
  )
}

export interface MenuInputProps
  extends Omit<React.ComponentProps<typeof BaseMenu.Input>, 'className'> {
  /** Goes on the input shell */
  className?: string
}

/** Search box at the top of the menu, with a clear button. Give it an `aria-label`. */
export function MenuInput({ className, ...props }: MenuInputProps) {
  return (
    <InputGroup data-slot="menu-input" size="sm" className={cn('mb-1.5 px-3', className)}>
      <InputGroupAddon>
        <MagnifyingGlassIcon size={15} />
      </InputGroupAddon>
      <BaseMenu.Input
        data-slot="menu-input-control"
        className="h-full w-0 flex-1 bg-transparent text-glaze-n900 outline-none placeholder:text-glaze-n600"
        {...props}
      />
      <InputGroupAddon align="inline-end">
        <MenuClear />
      </InputGroupAddon>
    </InputGroup>
  )
}

/** Clears the search text; shown only while there is text. */
export function MenuClear({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseMenu.Clear>) {
  return (
    <BaseMenu.Clear
      data-slot="menu-clear"
      className={cn(
        'glaze-hit-area inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-glaze-n500 transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-glaze-n100 hover:text-glaze-n900',
        className,
      )}
      {...props}
    >
      {children ?? <XIcon size={14} weight="bold" />}
    </BaseMenu.Clear>
  )
}

/** Message shown when no item matches the search text. */
export function MenuEmpty({ className, ...props }: React.ComponentProps<typeof BaseMenu.Empty>) {
  return (
    <BaseMenu.Empty
      data-slot="menu-empty"
      className={cn('px-3 py-5 text-center text-sm text-glaze-n600', className)}
      {...props}
    />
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
          <CheckIcon size={14} weight="bold" />
        </BaseMenu.CheckboxItemIndicator>
      </span>
      {children}
    </BaseMenu.CheckboxItem>
  )
}

/** Single-choice group; `onValueChange` receives the same type as `value`. */
export function MenuRadioGroup<Value = any>(props: BaseMenu.RadioGroup.Props<Value>) {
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
      className={cn('px-3 pt-2 pb-1 text-xs font-medium text-glaze-n600', className)}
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
      className={cn('ms-auto ps-1 font-medium', className)}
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
      <CaretRightIcon size={14} weight="bold" className="ms-auto text-glaze-n500 rtl:-scale-x-100" />
    </BaseMenu.SubmenuTrigger>
  )
}

export function MenuSubContent({
  side = 'inline-end',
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
