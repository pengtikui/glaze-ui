import { GlazeProviders } from '@/docs/components/GlazeProviders'
import type { PageDocMeta } from '@/docs/data/site'
import { DEFAULT_LOCALE, localizePath, type Locale } from '@/docs/i18n'
import { PagesIndexPage } from '@/docs/pages/PagesIndexPage'

export function PagesIndexIsland({ pages, locale = DEFAULT_LOCALE }: { pages: PageDocMeta[]; locale?: Locale }) {
  return (
    <GlazeProviders pathname={localizePath('/pages', locale)} locale={locale}>
      <PagesIndexPage pages={pages} hideHeader />
    </GlazeProviders>
  )
}
