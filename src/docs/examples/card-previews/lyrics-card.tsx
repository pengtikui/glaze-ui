import { LyricsCard } from '@/components/cards/lyrics-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <LyricsCard
    title="慢车去海边"
    artist="南风乐队"
    defaultLine={2}
    lines={['把闹钟留在抽屉里', '车窗外的田一格一格', '我们坐最慢的那班车', '去看没有名字的海', '你说浪像在翻书', '一页也不肯折角', '那就再坐一站吧']}
  />
)

export default preview
