import * as React from 'react'
import { useDirection } from '@base-ui/react/direction-provider'
import { NavigationMenu as BaseNav } from '@base-ui/react/navigation-menu'
import { CaretDownIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { POPUP_SURFACE, POPUP_TRANSITION_CLASS } from '@/lib/motion'

/** Style of top-level triggers; also usable on a top-level `NavigationMenuLink`. */
export function navigationMenuTriggerStyle() {
  return 'glaze-hit-area group inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3.5 py-0 text-sm font-medium text-glaze-n900 select-none outline-none transition-[background-color,color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-glaze-raised data-popup-open:bg-glaze-raised data-popup-open:shadow-glaze-subtle'
}

/** Navigation root; includes the popup for dropdown panels. */
export function NavigationMenu({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseNav.Root>) {
  return (
    <BaseNav.Root
      data-slot="navigation-menu"
      className={cn('relative inline-flex min-w-0 max-w-full', className)}
      {...props}
    >
      {children}
      <NavigationMenuViewport />
    </BaseNav.Root>
  )
}

export function NavigationMenuList({
  className,
  ...props
}: React.ComponentProps<typeof BaseNav.List>) {
  return (
    <BaseNav.List
      data-slot="navigation-menu-list"
      className={cn('flex min-w-0 flex-wrap items-center gap-1 rounded-full bg-glaze-n50 p-1 max-sm:rounded-inner', className)}
      {...props}
    />
  )
}

export function NavigationMenuItem(props: React.ComponentProps<typeof BaseNav.Item>) {
  return <BaseNav.Item data-slot="navigation-menu-item" {...props} />
}

export function NavigationMenuTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseNav.Trigger>) {
  return (
    <BaseNav.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(navigationMenuTriggerStyle(), className)}
      {...props}
    >
      {children}
      <BaseNav.Icon className="transition-[rotate] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-popup-open:rotate-180">
        <CaretDownIcon size={14} weight="bold" />
      </BaseNav.Icon>
    </BaseNav.Trigger>
  )
}

export function NavigationMenuContent({
  className,
  ...props
}: React.ComponentProps<typeof BaseNav.Content>) {
  return (
    <BaseNav.Content
      data-slot="navigation-menu-content"
      className={cn('grid w-80 gap-0.5', className)}
      {...props}
    />
  )
}

export function NavigationMenuLink({
  className,
  ...props
}: React.ComponentProps<typeof BaseNav.Link>) {
  return (
    <BaseNav.Link
      data-slot="navigation-menu-link"
      className={cn(
        'flex cursor-pointer flex-col gap-0.5 rounded-control px-3 py-2 text-start text-glaze-n900 outline-none transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-glaze-n25',
        className,
      )}
      {...props}
    />
  )
}

function NavigationMenuViewport() {
  return (
    <BaseNav.Portal dir={useDirection()}>
      <BaseNav.Positioner sideOffset={8} className="z-50">
        <BaseNav.Popup
          data-slot="navigation-menu-popup"
          className={cn(POPUP_SURFACE, POPUP_TRANSITION_CLASS, 'p-1.5')}
        >
          <BaseNav.Viewport data-slot="navigation-menu-viewport" />
        </BaseNav.Popup>
      </BaseNav.Positioner>
    </BaseNav.Portal>
  )
}
