import { SocialNewsletterCard } from '@/components/cards/social-newsletter-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <SocialNewsletterCard
    platform="substack"
    title="设计工程周刊"
    description="上周五发出"
    subscribers="18.4K 读者"
    cadence="每周五 · 免费"
    latestIssue="第 86 期"
    readerAvatars={[
      { label: '林', hue: 'periwinkle' },
      { label: '周', hue: 'rose' },
      { label: '陈', hue: 'mint' },
    ]}
    tone="sky"
    onSubscribe={(email) => toast({ title: '订阅成功', description: `已向 ${email} 发送欢迎邮件`, status: 'normal' })}
  />
)

export default preview
