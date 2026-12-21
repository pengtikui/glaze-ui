import { GlazeProviders } from '@/docs/components/GlazeProviders'
import { DEFAULT_LOCALE, localizePath, type Locale } from '@/docs/i18n'
import { FoundationsPage } from '@/docs/pages/FoundationsContent'

export function FoundationsIsland({ locale = DEFAULT_LOCALE }: { locale?: Locale }) {
  return (
    <GlazeProviders pathname={localizePath('/docs/foundations', locale)} locale={locale}>
      <FoundationsPage hideHeader />
    </GlazeProviders>
  )
}
