import { GlazeProviders } from '@/docs/components/GlazeProviders'
import type { CardSummary } from '@/docs/data/site'
import { CARD_PREVIEW_RENDERERS } from '@/docs/examples/card-previews.en'
import { localizePath } from '@/docs/i18n'
import { CardsIndexPage } from '@/docs/pages/CardsIndexPage'

/** English `/en/cards`, rendering the `card-previews.en` twin (English sample data). */
export function CardsIndexIslandEn({ cards }: { cards: CardSummary[] }) {
  return (
    <GlazeProviders pathname={localizePath('/cards', 'en')} locale="en">
      <CardsIndexPage cards={cards} hideHeader renderers={CARD_PREVIEW_RENDERERS} />
    </GlazeProviders>
  )
}
