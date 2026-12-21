import { GlazeProviders } from '@/docs/components/GlazeProviders'
import type { BlockSummary } from '@/docs/data/site'
import { BLOCK_PREVIEW_RENDERERS } from '@/docs/examples/block-previews'
import { localizePath } from '@/docs/i18n'
import { BlocksIndexPage } from '@/docs/pages/BlocksIndexPage'

/** Chinese `/zh-CN/blocks`. The English page uses `BlocksIndexIslandEn` so each page ships one set of previews. */
export function BlocksIndexIsland({ blocks }: { blocks: BlockSummary[] }) {
  return (
    <GlazeProviders pathname={localizePath('/blocks', 'zh-CN')} locale="zh-CN">
      <BlocksIndexPage blocks={blocks} hideHeader renderers={BLOCK_PREVIEW_RENDERERS} />
    </GlazeProviders>
  )
}
