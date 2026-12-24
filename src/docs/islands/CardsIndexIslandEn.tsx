import { GlazeProviders } from '@/docs/components/GlazeProviders'
import type { CardSummary } from '@/docs/data/site'
import { CARD_PREVIEW_LOADERS } from '@/docs/examples/card-preview-loaders.en'
import { localizePath } from '@/docs/i18n'
import { createPreviewStore } from '@/docs/lib/lazy-previews'
import { CardsIndexPage } from '@/docs/pages/CardsIndexPage'

const previews = createPreviewStore(CARD_PREVIEW_LOADERS)
if (import.meta.env.SSR) await previews.loadAll()

/** English `/en/cards`: previews come from the `.en` twins (English sample data). */
export function CardsIndexIslandEn({ cards }: { cards: CardSummary[] }) {
  return (
    <GlazeProviders pathname={localizePath('/cards', 'en')} locale="en">
      <CardsIndexPage cards={cards} previews={previews} />
    </GlazeProviders>
  )
}
