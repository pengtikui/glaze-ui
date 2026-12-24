import { SocialNewsletterCard } from '@/components/cards/social-newsletter-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <SocialNewsletterCard
    platform="substack"
    title="设计工程周刊"
    description="第 86 期 · 上周五发出"
    subscribers="18.4K 读者"
    cadence="每周五 · 免费"
    tone="sky"
    onSubscribe={(email) => toast({ title: '订阅成功', description: `已向 ${email} 发送欢迎邮件`, status: 'normal' })}
  />
)

export default preview
