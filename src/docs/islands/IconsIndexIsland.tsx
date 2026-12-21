import { GlazeProviders } from '@/docs/components/GlazeProviders'
import { DEFAULT_LOCALE, localizePath, type Locale } from '@/docs/i18n'
import { IconsIndexPage } from '@/docs/pages/IconsIndexPage'

export function IconsIndexIsland({ locale = DEFAULT_LOCALE }: { locale?: Locale }) {
  return (
    <GlazeProviders pathname={localizePath('/icons', locale)} locale={locale}>
      <IconsIndexPage hideHeader />
    </GlazeProviders>
  )
}
