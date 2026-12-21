import { GlazeProviders } from '@/docs/components/GlazeProviders'
import { localizePath } from '@/docs/i18n'
import type { HomePageContentProps } from '@/docs/pages/HomePageContent'
import { HomePageContent } from '@/docs/pages/HomePageContent.en'

/** English `/en`: the `.en` twin of the home content imports the English twins of its cards. */
export function HomeBentoIslandEn(props: HomePageContentProps) {
  return (
    <GlazeProviders pathname={localizePath('/', 'en')} locale="en">
      <HomePageContent {...props} />
    </GlazeProviders>
  )
}
