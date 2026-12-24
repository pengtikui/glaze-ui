import { TagCloudCard } from '@/components/cards/tag-cloud-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <TagCloudCard
                  tone="white"
                  label="热门话题"
                  tags={[
                    { text: 'TypeScript', hue: 'periwinkle' },
                    { text: 'Kubernetes', hue: 'lilac' },
                    { text: 'React 19', hue: 'sky' },
                    { text: 'PostgreSQL', hue: 'aqua' },
                    { text: 'Rust', hue: 'mint' },
                  ]}
                />
)

export default preview
