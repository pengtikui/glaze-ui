import { GanttScheduleCard } from '@/components/cards/gantt-schedule-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <GanttScheduleCard
                  tone="white"
                  title="迭代排期"
                  weeks={['W1', 'W2', 'W3', 'W4']}
                  lanes={[
                    { name: '登录页改版', owner: '周舟', startPct: 0, widthPct: 40, hue: 'lilac' },
                    { name: '订单接口重构', owner: '林一', startPct: 25, widthPct: 50, hue: 'sky' },
                    { name: '联调与验收', owner: '全员', startPct: 60, widthPct: 40, hue: 'mint' },
                  ]}
                />
)

export default preview
