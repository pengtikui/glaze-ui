import { ReleaseChangelogCard } from '@/components/cards/release-changelog-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <ReleaseChangelogCard
                  tone="white"
                  releases={[
                    { version: 'v2.0.0', date: '11-27', hue: 'mint', title: '团队空间与权限', highlights: ['按角色分配权限', '导出操作记录'] },
                    { version: 'v1.8.0', date: '11-15', hue: 'sky', title: '账单与发票', highlights: ['在线开票', '月度账单邮件'] },
                    { version: 'v1.5.0', date: '11-02', hue: 'periwinkle', title: '搜索提速', highlights: ['全文检索', '键盘快捷键'] },
                  ]}
                />
)

export default preview
