import { GlazeProviders } from '@/docs/components/GlazeProviders'
import type { BlockSummary } from '@/docs/data/site'
import { BLOCK_PREVIEW_RENDERERS } from '@/docs/examples/block-previews.en'
import { localizePath } from '@/docs/i18n'
import { BlocksIndexPage } from '@/docs/pages/BlocksIndexPage'

/** English `/en/blocks`, rendering the `block-previews.en` twin (English sample data). */
export function BlocksIndexIslandEn({ blocks }: { blocks: BlockSummary[] }) {
  return (
    <GlazeProviders pathname={localizePath('/blocks', 'en')} locale="en">
      <BlocksIndexPage blocks={blocks} hideHeader renderers={BLOCK_PREVIEW_RENDERERS} />
    </GlazeProviders>
  )
}
