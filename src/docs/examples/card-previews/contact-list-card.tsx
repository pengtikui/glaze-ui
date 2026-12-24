import { ContactListCard } from '@/components/cards/contact-list-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <ContactListCard
                  tone="white"
                  title="值班成员"
                  contacts={[
                    { name: '陆远', role: '主值班', initials: '陆', hue: 'sky', status: 'normal' },
                    { name: '沈清', role: '数据库', initials: '沈', hue: 'mint', status: 'normal' },
                    { name: '高翔', role: '网络', initials: '高', hue: 'peach', status: 'info' },
                    { name: '许诺', role: '安全', initials: '许', hue: 'lilac', status: 'disabled' },
                  ]}
                />
)

export default preview
