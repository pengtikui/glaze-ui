import * as React from 'react'
import { AiImageVariationsCard } from '@/components/cards/ai-image-variations-card'
import type { CardPreview } from '@/docs/examples/types'
import { SCENES } from '@/lib/scenes'

/** Pretends to generate for a moment, then shows the images again. */
function Variations({ onDownload }: { onDownload: () => void }) {
  const [generating, setGenerating] = React.useState(false)
  React.useEffect(() => {
    if (!generating) return
    const timer = window.setTimeout(() => setGenerating(false), 1800)
    return () => window.clearTimeout(timer)
  }, [generating])
  return (
    <AiImageVariationsCard
      prompt="湖边的木屋，清晨有薄雾，远处是山，胶片质感"
      generating={generating}
      images={[
        { id: 'a', src: SCENES.lakeside, alt: '湖边木屋，背后是雪山' },
        { id: 'b', src: SCENES.cabin, alt: '秋天树林里的木屋' },
        { id: 'c', src: SCENES.lake, alt: '群山之间的湖面和帆船' },
        { id: 'd', src: SCENES.forest, alt: '有雾的松林小路' },
      ]}
      suggestions={['光线暖一点', '改成冬天', '雾再浓一点']}
      onRefine={() => setGenerating(true)}
      onVary={() => setGenerating(true)}
      onDownload={onDownload}
    />
  )
}

const preview: CardPreview = ({ toast }) => <Variations onDownload={() => toast({ title: '图片已下载', status: 'normal' })} />

export default preview
