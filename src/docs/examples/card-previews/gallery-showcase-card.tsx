import { GalleryShowcaseCard } from '@/components/cards/gallery-showcase-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <GalleryShowcaseCard
    tone="white"
    platform="figma"
    title="林墨工作室"
    handle="@linmo.design"
    subtitle="28 个文件 · 4.2 万次复用"
    items={[
      { id: 'gs1', title: '后台界面套件 v2', subtitle: 'UI Kit', likes: 842, views: '18K', hue: 'periwinkle', artStyle: 'ui-grid' },
      { id: 'gs2', title: '配色方案合集', subtitle: '配色', likes: 624, views: '12K', hue: 'rose', artStyle: 'palette' },
      { id: 'gs3', title: '记账 App 原型', subtitle: 'iOS', likes: 519, views: '9.4K', hue: 'sky', artStyle: 'mobile-app' },
      { id: 'gs4', title: '中文排版规范', subtitle: 'Type', likes: 412, views: '7.8K', hue: 'mint', artStyle: 'typography' },
    ]}
    onFollowChange={(f) => toast({ title: f ? '已关注' : '已取消关注', status: 'normal' })}
    onSelect={(item) => toast({ title: `预览作品：${item.title}`, status: 'info' })}
  />
)

export default preview
