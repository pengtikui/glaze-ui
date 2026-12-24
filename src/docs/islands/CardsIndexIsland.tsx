import { GlazeProviders } from '@/docs/components/GlazeProviders'
import type { CardSummary } from '@/docs/data/site'
import { CARD_PREVIEW_LOADERS } from '@/docs/examples/card-preview-loaders'
import { localizePath } from '@/docs/i18n'
import { createPreviewStore } from '@/docs/lib/lazy-previews'
import { CardsIndexPage } from '@/docs/pages/CardsIndexPage'

const previews = createPreviewStore(CARD_PREVIEW_LOADERS)
if (import.meta.env.SSR) await previews.loadAll()

/** Chinese `/zh-CN/cards`. The English page uses `CardsIndexIslandEn`, which loads the English previews. */
export function CardsIndexIsland({ cards }: { cards: CardSummary[] }) {
  return (
    <GlazeProviders pathname={localizePath('/cards', 'zh-CN')} locale="zh-CN">
      <CardsIndexPage cards={cards} previews={previews} />
    </GlazeProviders>
  )
}
