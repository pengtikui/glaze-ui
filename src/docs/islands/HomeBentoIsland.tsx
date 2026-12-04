import { GlazeProviders } from '@/docs/components/GlazeProviders'
import { HomePageContent, type HomePageContentProps } from '@/docs/pages/HomePageContent'

export function HomeBentoIsland(props: HomePageContentProps) {
  return (
    <GlazeProviders pathname="/">
      <HomePageContent {...props} />
    </GlazeProviders>
  )
}
