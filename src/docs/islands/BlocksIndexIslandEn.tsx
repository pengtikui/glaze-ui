import { GlazeProviders } from '@/docs/components/GlazeProviders'
import type { BlockSummary } from '@/docs/data/site'
import { BLOCK_LOADERS } from '@/docs/examples/block-loaders.en'
import { localizePath } from '@/docs/i18n'
import { createPreviewStore } from '@/docs/lib/lazy-previews'
import { BlocksIndexPage } from '@/docs/pages/BlocksIndexPage'

const previews = createPreviewStore(BLOCK_LOADERS)
if (import.meta.env.SSR) await previews.loadAll()

/** English `/en/blocks`: blocks come from the `.en` twins (English sample data). */
export function BlocksIndexIslandEn({ blocks }: { blocks: BlockSummary[] }) {
  return (
    <GlazeProviders pathname={localizePath('/blocks', 'en')} locale="en">
      <BlocksIndexPage blocks={blocks} previews={previews} />
    </GlazeProviders>
  )
}
