import { GlazeProviders } from '@/docs/components/GlazeProviders'
import type { IconSetId } from '@/docs/data/icon-sets'
import { DEFAULT_LOCALE, localizePath, type Locale } from '@/docs/i18n'
import { IconsIndexPage } from '@/docs/pages/IconsIndexPage'

export function IconsIndexIsland({
  counts,
  locale = DEFAULT_LOCALE,
}: {
  counts: Record<IconSetId, number>
  locale?: Locale
}) {
  return (
    <GlazeProviders pathname={localizePath('/icons', locale)} locale={locale}>
      <IconsIndexPage counts={counts} />
    </GlazeProviders>
  )
}
