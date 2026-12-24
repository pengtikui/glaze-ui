import { AiClarifyCard } from '@/components/cards/ai-clarify-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <AiClarifyCard
    tone="white"
    title="导出订单报表使用哪种口径？"
    description="不同口径对应的结算金额略有差异"
    options={[
      { value: '按支付成功时间统计', description: '与财务收款流水对齐', shortcut: '1' },
      { value: '按订单创建时间统计', description: '与运营转化漏斗对齐', shortcut: '2' },
      { value: '按确认收货时间统计', description: '不含退款订单', shortcut: '3' },
    ]}
    placeholder="或输入自定义统计口径…"
    onValueChange={(v) => toast({ title: '已确认口径', description: v, status: 'info' })}
  />
)

export default preview
