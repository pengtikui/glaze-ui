import * as React from 'react'
import { cn } from 'cn'
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer'
import { GlazeProviders } from '@/docs/components/GlazeProviders'
import { SiteHeader } from '@/docs/components/SiteHeader'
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

  return (
    <>
      <SiteHeader
        showMobileMenuButton={showMobileMenuButton}
        onOpenMobileMenu={() => setMobileOpen(true)}
      />
      {showMobileMenuButton && (
        <Drawer open={mobileOpen} onOpenChange={setMobileOpen} swipeDirection="left">
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>{ui.nav.drawerTitle}</DrawerTitle>
            </DrawerHeader>
            <DrawerBody>
              <div className="flex flex-col gap-6 pb-12">
                {docsNav.length > 0 && (
                  <div className="flex flex-col gap-1">
                    <span className="px-3 text-2xs font-medium tracking-wide text-glaze-n600 uppercase">
                      {ui.nav.guideSection}
                    </span>
                    {docsNav.map((item) => {
                      const active = pathname === item.to
                      return (
                        <a
                          key={item.to}
                          href={item.to}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            'rounded-item px-3 py-1.5 text-sm font-medium no-underline transition-colors',
                            active
                              ? 'bg-glaze-n0 text-glaze-n900'
                              : 'text-glaze-n700 hover:bg-glaze-n0/60 hover:text-glaze-n900',
                          )}
                        >
                          {item.label}
                        </a>
                      )
                    })}
                  </div>
                )}

                {foundationsNav.length > 0 && (
                  <div className="flex flex-col gap-1">
                    <span className="px-3 text-2xs font-medium tracking-wide text-glaze-n600 uppercase">
                      {ui.nav.foundationsSection}
                    </span>
                    {foundationsNav.map((item) => {
                      const active = pathname === item.to
                      return (
                        <a
                          key={item.to}
                          href={item.to}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            'rounded-item px-3 py-1.5 text-sm font-medium no-underline transition-colors',
                            active
                              ? 'bg-glaze-n0 text-glaze-n900'
                              : 'text-glaze-n700 hover:bg-glaze-n0/60 hover:text-glaze-n900',
                          )}
                        >
                          {item.label}
                        </a>
                      )
                    })}
                  </div>
                )}

                {componentNav.map((cat) => {
                  const items = cat.items
                  return (
                    <div key={cat.title} className="flex flex-col gap-0.5">
                      <span className="mb-1 px-3 text-2xs font-medium tracking-wide text-glaze-n600 uppercase">
                        {cat.title} ({items.length})
                      </span>
                      {items.map((c) => {
                        const to = localizePath(`/docs/components/${c.slug}`, locale)
                        const active = pathname === to
                        return (
                          <a
                            key={c.slug}
                            href={to}
                            onClick={() => setMobileOpen(false)}
                            className={cn(
                              'flex items-center justify-between gap-2 rounded-item px-3 py-1.5 text-sm font-medium no-underline transition-colors',
                              active
                                ? 'bg-glaze-n0 text-glaze-n900'
                                : 'text-glaze-n700 hover:bg-glaze-n0/60 hover:text-glaze-n900',
                            )}
                          >
                            <span className="truncate">{c.title}</span>
                            {locale === 'zh-CN' && (
                              <span className="shrink-0 text-2xs text-glaze-n600">{c.cnTitle}</span>
                            )}
                          </a>
                        )
                      })}
                    </div>
                  )
                })}
              </div>
            </DrawerBody>
          </DrawerContent>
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
