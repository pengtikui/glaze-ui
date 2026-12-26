import * as React from 'react'
import { useDirection } from '@base-ui/react/direction-provider'
import { ContextMenu as BaseContextMenu } from '@base-ui/react/context-menu'
import type { Menu as BaseMenu } from '@base-ui/react/menu'
import { cn } from 'cn'
import { POPUP_SURFACE, POPUP_TRANSITION_CLASS } from '@/lib/motion'
import {
  MenuCheckboxItem,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  type MenuContentProps,
  type MenuItemProps,
} from '@/components/ui/menu'

type ContextMenuPositionerProps = React.ComponentProps<typeof BaseContextMenu.Positioner>

export interface ContextMenuContentProps
  extends React.ComponentProps<typeof BaseContextMenu.Popup>,
    Pick<
      ContextMenuPositionerProps,
      'side' | 'sideOffset' | 'align' | 'alignOffset' | 'collisionPadding' | 'sticky'
    > {}

export function ContextMenu(props: React.ComponentProps<typeof BaseContextMenu.Root>) {
  return <BaseContextMenu.Root {...props} />
}

/** Area that responds to right-click; renders a `div` by default. */
export function ContextMenuTrigger({
  className,
  ...props
}: React.ComponentProps<typeof BaseContextMenu.Trigger>) {
  return (
    <BaseContextMenu.Trigger
      data-slot="context-menu-trigger"
      className={cn('outline-none', className)}
      {...props}
    />
  )
}

export function ContextMenuContent({
  className,
  side,
  sideOffset,
  align,
  alignOffset,
  collisionPadding,
  sticky,
  ...props
}: ContextMenuContentProps) {
  return (
    <BaseContextMenu.Portal dir={useDirection()}>
      <BaseContextMenu.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        collisionPadding={collisionPadding}
        sticky={sticky}
        className="z-50"
      >
        <BaseContextMenu.Popup
          data-slot="context-menu-content"
          className={cn(POPUP_SURFACE, POPUP_TRANSITION_CLASS, 'min-w-52 p-1.5', className)}
          {...props}
        />
      </BaseContextMenu.Positioner>
    </BaseContextMenu.Portal>
  )
}

export function ContextMenuItem(props: MenuItemProps) {
  return <MenuItem data-slot="context-menu-item" {...props} />
}

export function ContextMenuCheckboxItem(props: React.ComponentProps<typeof MenuCheckboxItem>) {
  return <MenuCheckboxItem data-slot="context-menu-checkbox-item" {...props} />
}

export function ContextMenuRadioGroup<Value = any>(props: BaseMenu.RadioGroup.Props<Value>) {
  return <MenuRadioGroup data-slot="context-menu-radio-group" {...props} />
}

export function ContextMenuRadioItem(props: React.ComponentProps<typeof MenuRadioItem>) {
  return <MenuRadioItem data-slot="context-menu-radio-item" {...props} />
}

export function ContextMenuGroup(props: React.ComponentProps<typeof MenuGroup>) {
  return <MenuGroup data-slot="context-menu-group" {...props} />
}

export function ContextMenuLabel(props: React.ComponentProps<typeof MenuLabel>) {
  return <MenuLabel data-slot="context-menu-label" {...props} />
}

export function ContextMenuSeparator(props: React.ComponentProps<typeof MenuSeparator>) {
  return <MenuSeparator data-slot="context-menu-separator" {...props} />
}

export function ContextMenuShortcut(props: React.ComponentProps<typeof MenuShortcut>) {
  return <MenuShortcut data-slot="context-menu-shortcut" {...props} />
}

export function ContextMenuSub(props: React.ComponentProps<typeof MenuSub>) {
  return <MenuSub {...props} />
}

export function ContextMenuSubTrigger(props: React.ComponentProps<typeof MenuSubTrigger>) {
  return <MenuSubTrigger data-slot="context-menu-sub-trigger" {...props} />
}

export function ContextMenuSubContent(props: MenuContentProps) {
  return <MenuSubContent data-slot="context-menu-sub-content" {...props} />
}
