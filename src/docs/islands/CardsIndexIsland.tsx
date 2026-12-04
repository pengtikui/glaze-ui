import { GlazeProviders } from '@/docs/components/GlazeProviders'
import type { CardSummary } from '@/docs/data/site'
import { CardsIndexPage } from '@/docs/pages/CardsIndexPage'

export function CardsIndexIsland({ cards }: { cards: CardSummary[] }) {
  return (
    <GlazeProviders pathname="/cards">
      <CardsIndexPage cards={cards} hideHeader />
    </GlazeProviders>
  )
}
