import { GlazeProviders } from '@/docs/components/GlazeProviders'
import { localizePath } from '@/docs/i18n'
import { HomePageContent, type HomePageContentProps } from '@/docs/pages/HomePageContent'

/** Chinese `/zh`. The English home uses `HomeBentoIslandEn` (cards with English built-in labels). */
export function HomeBentoIsland(props: HomePageContentProps) {
  return (
    <GlazeProviders pathname={localizePath('/', 'zh')} locale="zh">
      <HomePageContent {...props} />
    </GlazeProviders>
  )
}
