import * as React from 'react'
import { ListIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Drawer, DrawerBody, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer'
import { SiteDrawerContent } from '@/docs/components/SiteOverlays'
import type { Locale } from '@/docs/i18n'
import { getUi } from '@/docs/i18n/ui'
import { RouterProvider, useRouter } from '@/docs/router'

interface NavGroup {
  title: string
  links: { to: string; label: string; hint?: string }[]
}

/**
 * The docs sidebar is already in the page (hidden below `lg`): the drawer lists the same
 * links instead of shipping a second copy of the navigation with every page.
 */
function readSidebar(): NavGroup[] {
  const groups = document.querySelectorAll<HTMLElement>('#docs-sidebar [data-nav-group]')
  return Array.from(groups, (group) => ({
    title: group.querySelector('[data-nav-title]')?.textContent?.trim() ?? '',
    links: Array.from(group.querySelectorAll<HTMLAnchorElement>('a[data-sidebar-link]'), (link) => ({
      to: link.getAttribute('href') ?? '',
      label: (link.querySelector('[data-nav-label]') ?? link).textContent?.trim() ?? '',
      hint: link.querySelector('[data-nav-hint]')?.textContent?.trim() || undefined,
    })),
  }))
}

function MobileNav() {
  const { pathname, locale } = useRouter()
  const ui = getUi(locale)
  const [open, setOpen] = React.useState(false)
  const [groups, setGroups] = React.useState<NavGroup[]>([])

  const handleOpenChange = (next: boolean) => {
    if (next) setGroups(readSidebar())
    setOpen(next)
  }

  return (
    <Drawer open={open} onOpenChange={handleOpenChange} swipeDirection="left">
      <DrawerTrigger
        render={<Button variant="secondary" size="icon" className="bg-glaze-n0 lg:hidden" />}
        aria-label={ui.nav.openMenuAriaLabel}
      >
        <ListIcon size={18} weight="bold" />
      </DrawerTrigger>
      <SiteDrawerContent>
        <DrawerHeader>
          <DrawerTitle>{ui.nav.drawerTitle}</DrawerTitle>
        </DrawerHeader>
        <DrawerBody>
          <div className="flex flex-col gap-6 pb-12">
            {groups.map((group) => (
              <div key={group.title} className="flex flex-col gap-0.5">
                <span className="mb-1 px-3 text-2xs font-medium tracking-wide text-glaze-n600 uppercase">
                  {group.title}
                </span>
                {group.links.map((link) => {
                  const active = pathname === link.to
                  return (
                    <a
                      key={link.to}
                      href={link.to}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => setOpen(false)}
                      className={cn(
                        'glaze-focus flex items-center justify-between gap-2 rounded-item px-3 py-1.5 text-sm font-medium no-underline transition-colors',
                        active
                          ? 'bg-glaze-n50 text-glaze-n900'
                          : 'text-glaze-n700 hover:bg-glaze-n25 hover:text-glaze-n900',
                      )}
                    >
                      <span className="truncate">{link.label}</span>
                      {link.hint && <span className="shrink-0 text-2xs text-glaze-n600">{link.hint}</span>}
                    </a>
                  )
                })}
              </div>
            ))}
          </div>
        </DrawerBody>
      </SiteDrawerContent>
    </Drawer>
  )
}

export interface MobileNavIslandProps {
  pathname: string
  locale: Locale
}

/** Menu button and navigation drawer for the docs pages, hydrated on narrow screens only. */
export function MobileNavIsland({ pathname, locale }: MobileNavIslandProps) {
  return (
    <RouterProvider pathname={pathname} locale={locale}>
      <MobileNav />
    </RouterProvider>
  )
}
