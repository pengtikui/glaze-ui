import { KanbanMiniCard } from '@/components/cards/kanban-mini-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <KanbanMiniCard
                  tone="white"
                  title="本次迭代"
                  columns={[
                    {
                      name: '进行中',
                      hue: 'sky',
                      cards: [
                        { title: '补全接口文档', tag: '文档', owner: '周舟' },
                        { title: '订单页联调', tag: '前端', owner: '林一' },
                      ],
                    },
                    {
                      name: '已完成',
                      hue: 'mint',
                      cards: [
                        { title: '支付回调重构', tag: '后端', owner: '林一' },
                        { title: '登录页改版', tag: '设计', owner: '陈晨' },
                      ],
                    },
                  ]}
                />
)

export default preview
