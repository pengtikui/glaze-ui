import { GlazeProviders } from '@/docs/components/GlazeProviders'
import type { BlockSummary } from '@/docs/data/site'
import { BLOCK_LOADERS } from '@/docs/examples/block-loaders'
import { localizePath } from '@/docs/i18n'
import { createPreviewStore } from '@/docs/lib/lazy-previews'
import { BlocksIndexPage } from '@/docs/pages/BlocksIndexPage'

const previews = createPreviewStore(BLOCK_LOADERS)
if (import.meta.env.SSR) await previews.loadAll()

/** Chinese `/zh-CN/blocks`. The English page uses `BlocksIndexIslandEn`, which loads the English blocks. */
export function BlocksIndexIsland({ blocks }: { blocks: BlockSummary[] }) {
  return (
    <GlazeProviders pathname={localizePath('/blocks', 'zh-CN')} locale="zh-CN">
      <BlocksIndexPage blocks={blocks} previews={previews} />
    </GlazeProviders>
  )
}
