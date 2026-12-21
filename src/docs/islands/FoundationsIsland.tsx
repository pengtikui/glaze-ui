import { GlazeProviders } from '@/docs/components/GlazeProviders'
import { DEFAULT_LOCALE, localizePath, type Locale } from '@/docs/i18n'
import {
  FoundationsSectionView,
  type FoundationsSection,
} from '@/docs/pages/FoundationsContent'

export type { FoundationsSection }

export function FoundationsIsland({
  section,
  locale = DEFAULT_LOCALE,
}: {
  section: FoundationsSection
  locale?: Locale
}) {
  return (
    <GlazeProviders pathname={localizePath(`/docs/foundations/${section}`, locale)} locale={locale}>
      <FoundationsSectionView section={section} />
    </GlazeProviders>
  )
}
