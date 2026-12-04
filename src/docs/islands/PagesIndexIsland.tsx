import { GlazeProviders } from '@/docs/components/GlazeProviders'
import type { PageDocMeta } from '@/docs/data/site'
import { PagesIndexPage } from '@/docs/pages/PagesIndexPage'

export function PagesIndexIsland({ pages }: { pages: PageDocMeta[] }) {
  return (
    <GlazeProviders pathname="/pages">
      <PagesIndexPage pages={pages} hideHeader />
    </GlazeProviders>
  )
}
