import { SocialAppDownloadCard } from '@/components/cards/social-app-download-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <SocialAppDownloadCard
    store="appstore"
    appName="轻记"
    tagline="笔记与待办清单"
    category="效率 · 免费"
    rating="4.9"
    reviewCount="3.2K 评分"
    versionInfo="v2.4 · 42 MB"
    devices={['iOS', 'macOS', 'iPadOS']}
    appIconHue="periwinkle"
    tone="white"
    onDownload={() => toast({ title: '正在打开 App Store', status: 'normal' })}
  />
)

export default preview
