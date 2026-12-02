import { GlazeProviders } from '@/docs/components/GlazeProviders'
import { HomePageContent } from '@/docs/pages/HomePageContent'

export function HomeBentoIsland() {
  return (
    <GlazeProviders pathname="/">
      <HomePageContent />
    </GlazeProviders>
  )
}
