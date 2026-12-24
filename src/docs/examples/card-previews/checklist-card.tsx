import { ChecklistCard } from '@/components/cards/checklist-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <ChecklistCard
                  tone="white"
                  title="发版检查清单"
                  items={[
                    { id: '1', label: '更新版本号和变更日志', checked: true, tag: '文档', hue: 'periwinkle' },
                    { id: '2', label: '评审数据库迁移脚本', checked: true, tag: '后端', hue: 'sky' },
                    { id: '3', label: '跑完回归测试', checked: true, tag: 'QA', hue: 'mint' },
                    { id: '4', label: '灰度 10% 流量观察一小时', checked: false, tag: '运维', hue: 'peach' },
                  ]}
                />
)

export default preview
