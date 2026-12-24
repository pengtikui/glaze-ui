import { StoryCard } from '@/components/cards/story-card'
import type { CardPreview } from '@/docs/examples/types'
import { SCENES } from '@/lib/scenes'

const preview: CardPreview = () => (
  <StoryCard
    author="江听雨"
    authorHue="peach"
    frames={[
      { picture: SCENES.night, caption: '第一晚的营地，风停了以后能听见溪水', time: '2 小时前' },
      { picture: SCENES.forest, caption: '下山的路全是松针', time: '1 小时前' },
      { picture: SCENES.noodles, caption: '山脚下这碗面，走了十公里来吃', time: '20 分钟前' },
    ]}
  />
)

export default preview
