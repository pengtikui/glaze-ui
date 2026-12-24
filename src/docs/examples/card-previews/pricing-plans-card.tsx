import { PricingPlansCard } from '@/components/cards/pricing-plans-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <PricingPlansCard
                  tone="white"
                  plans={[
                    { id: 's', name: '标准版', price: '¥199', period: '/月', hue: 'sky', features: ['10 名成员', '5 个项目', '邮件支持'] },
                    { id: 'p', name: '专业版', price: '¥699', period: '/月', badge: '推荐', hue: 'periwinkle', highlighted: true, features: ['不限成员', '不限项目', '优先客服'] },
                    { id: 'e', name: '企业版', price: '定制', period: '年度', hue: 'aqua', features: ['私有部署', 'SSO 登录', 'SLA 99.99%'] },
                  ]}
                />
)

export default preview
