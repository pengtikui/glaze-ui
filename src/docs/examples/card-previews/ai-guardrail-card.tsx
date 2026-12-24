import { AiGuardrailCard } from '@/components/cards/ai-guardrail-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <AiGuardrailCard
    tone="white"
    kind="pii"
    title="检测到客户手机号"
    description="外发客服工单前已自动脱敏处理"
    ruleName="PII-CN-PHONE"
    redactedLabel="手机号"
    excerptBefore="请联系客户 "
    excerptSecret="138-0013-8000"
    excerptAfter=" 确认发票寄送地址。"
    onAllow={() => toast({ title: '已本次放行', status: 'warning' })}
    onBlock={() => toast({ title: '已维持脱敏拦截', status: 'normal' })}
  />
)

export default preview
