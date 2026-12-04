import { GlazeProviders } from '@/docs/components/GlazeProviders'
import { IconsIndexPage } from '@/docs/pages/IconsIndexPage'

export function IconsIndexIsland() {
  return (
    <GlazeProviders pathname="/icons">
      <IconsIndexPage hideHeader />
    </GlazeProviders>
  )
}
