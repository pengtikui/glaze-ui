import { GlazeProviders } from '@/docs/components/GlazeProviders'
import type { CardSummary } from '@/docs/data/site'
import { CARD_PREVIEW_RENDERERS } from '@/docs/examples/card-previews'
import { localizePath } from '@/docs/i18n'
import { CardsIndexPage } from '@/docs/pages/CardsIndexPage'

/** Chinese `/zh-CN/cards`. The English page uses `CardsIndexIslandEn` so each page ships one set of previews. */
export function CardsIndexIsland({ cards }: { cards: CardSummary[] }) {
  return (
    <GlazeProviders pathname={localizePath('/cards', 'zh-CN')} locale="zh-CN">
      <CardsIndexPage cards={cards} hideHeader renderers={CARD_PREVIEW_RENDERERS} />
    </GlazeProviders>
  )
}
