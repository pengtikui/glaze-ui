import { GlazeProviders } from '@/docs/components/GlazeProviders'
import type { BlockSummary } from '@/docs/data/site'
import { BlocksIndexPage } from '@/docs/pages/BlocksIndexPage'

export function BlocksIndexIsland({ blocks }: { blocks: BlockSummary[] }) {
  return (
    <GlazeProviders pathname="/blocks">
      <BlocksIndexPage blocks={blocks} hideHeader />
    </GlazeProviders>
  )
}
