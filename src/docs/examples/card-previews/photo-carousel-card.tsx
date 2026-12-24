import { PhotoCarouselCard } from '@/components/cards/photo-carousel-card'
import type { CardPreview } from '@/docs/examples/types'
import { SCENES } from '@/lib/scenes'

const preview: CardPreview = () => (
  <PhotoCarouselCard
    title="冬天的北线"
    meta="12 月 · 5 张"
    photos={[
      { src: SCENES.snow, alt: '雪山缆车' },
      { src: SCENES.cabin, alt: '林间木屋' },
      { src: SCENES.night, alt: '星空下的帐篷' },
      { src: SCENES.forest, alt: '松林' },
      { src: SCENES.city, alt: '傍晚的城市' },
    ]}
  />
)

export default preview
