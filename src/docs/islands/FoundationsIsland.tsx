import { GlazeProviders } from '@/docs/components/GlazeProviders'
import { FoundationsPage } from '@/docs/pages/FoundationsContent'

export function FoundationsIsland() {
  return (
    <GlazeProviders pathname="/docs/foundations">
      <FoundationsPage hideHeader />
    </GlazeProviders>
  )
}
