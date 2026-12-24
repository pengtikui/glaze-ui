import { FlightRouteCard } from '@/components/cards/flight-route-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <FlightRouteCard
                  tone="sky-dark"
                  flightNo="CA 1502"
                  fromCode="SHA"
                  fromCity="上海虹桥"
                  toCode="PEK"
                  toCity="北京首都"
                  departTime="09:00"
                  arriveTime="11:15"
                  gate="A12"
                />
)

export default preview
