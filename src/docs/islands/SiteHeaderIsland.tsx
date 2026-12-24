import * as React from 'react'
import { cn } from 'cn'
import { Drawer, DrawerBody, DrawerHeader, DrawerTitle } from '@/components/ui/drawer'
import { GlazeProviders } from '@/docs/components/GlazeProviders'
import { SiteHeader } from '@/docs/components/SiteHeader'
import { SiteDrawerContent } from '@/docs/components/SiteOverlays'
import type { ComponentSummary } from '@/docs/data/site'
import { localizePath, type Locale } from '@/docs/i18n'
import { getUi } from '@/docs/i18n/ui'
import { useRouter } from '@/docs/router'

export interface DocsNavItem {
  label: string
  to: string
}

export interface ComponentNavGroup {
  title: string
  items: ComponentSummary[]
}

export interface SiteHeaderIslandProps {
  pathname: string
  locale?: Locale
  showMobileMenuButton?: boolean
  docsNav?: DocsNavItem[]
  foundationsNav?: DocsNavItem[]
  /** Sidebar groups for the mobile drawer — built by the layout from the build-time catalog. */
  componentNav?: ComponentNavGroup[]
}

function SiteHeaderShell({
  showMobileMenuButton = false,
  docsNav = [],
  foundationsNav = [],
  componentNav = [],
}: Omit<SiteHeaderIslandProps, 'pathname' | 'locale'>) {
  const { pathname, locale } = useRouter()
  const ui = getUi(locale)
  const [mobileOpen, setMobileOpen] = React.useState(false)

  const groups: { title: string; links: (DocsNavItem & { hint?: string })[] }[] = [
    { title: ui.nav.guideSection, links: docsNav },
    { title: ui.nav.foundationsSection, links: foundationsNav },
    ...componentNav.map((group) => ({
      title: `${group.title} (${group.items.length})`,
      links: group.items.map((item) => ({
        label: item.title,
        to: localizePath(`/docs/components/${item.slug}`, locale),
        hint: locale === 'zh-CN' ? item.cnTitle : undefined,
      })),
    })),
  ].filter((group) => group.links.length > 0)

  return (
    <>
      <SiteHeader
        showMobileMenuButton={showMobileMenuButton}
        onOpenMobileMenu={() => setMobileOpen(true)}
      />
      {showMobileMenuButton && (
        <Drawer open={mobileOpen} onOpenChange={setMobileOpen} swipeDirection="left">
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
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            'glaze-focus flex items-center justify-between gap-2 rounded-item px-3 py-1.5 text-sm font-medium no-underline transition-colors',
                            active
                              ? 'bg-glaze-n50 text-glaze-n900'
                              : 'text-glaze-n700 hover:bg-glaze-n25 hover:text-glaze-n900',
                          )}
                        >
                          <span className="truncate">{link.label}</span>
                          {link.hint && (
                            <span className="shrink-0 text-2xs text-glaze-n600">{link.hint}</span>
                          )}
                        </a>
                      )
                    })}
                  </div>
                ))}
              </div>
            </DrawerBody>
          </SiteDrawerContent>
        </Drawer>
      )}
    </>
  )
}

export function SiteHeaderIsland({ pathname, locale, ...shell }: SiteHeaderIslandProps) {
  return (
    <GlazeProviders pathname={pathname} locale={locale}>
      <SiteHeaderShell {...shell} />
    </GlazeProviders>
  )
}
