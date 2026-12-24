import { ServerRackCard } from '@/components/cards/server-rack-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <ServerRackCard
                  tone="ink"
                  rackName="Core Rack #01"
                  blades={[
                    { id: 'BLD-01', role: 'Ingress', load: 34, status: 'normal', temp: '42°C' },
                    { id: 'BLD-02', role: 'Database', load: 62, status: 'normal', temp: '51°C' },
                    { id: 'BLD-03', role: 'Storage', load: 48, status: 'normal', temp: '45°C' },
                    { id: 'BLD-04', role: 'AI Worker', load: 88, status: 'warning', temp: '68°C' },
                  ]}
                />
)

export default preview
