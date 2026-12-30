import { ReceiptScanCard } from '@/components/cards/receipt-scan-card'
import type { CardPreview } from '@/docs/examples/types'

/** A drawn receipt stands in for the photo; pass an `<img>` in a real app. */
function Receipt() {
  const lines = [
    ['桂花拿铁', '32.00'],
    ['冷萃咖啡', '28.00'],
    ['可颂', '18.00'],
    ['巴斯克蛋糕', '36.00'],
  ]
  return (
    <svg viewBox="0 0 200 300" role="img" aria-label="餐饮小票" className="block w-full text-glaze-ink">
      <path d="M0 0H200V292L190 300L180 292L170 300L160 292L150 300L140 292L130 300L120 292L110 300L100 292L90 300L80 292L70 300L60 292L50 300L40 292L30 300L20 292L10 300L0 292Z" fill="var(--glaze-on-accent)" />
      <g fill="currentColor" fontSize="11">
        <text x="100" y="38" fontSize="17" fontWeight="600" textAnchor="middle">拾光咖啡</text>
        <text x="100" y="62" textAnchor="middle">2026-10-14 15:42</text>
        <path d="M16 80H184M16 196H184" stroke="currentColor" strokeDasharray="4 4" opacity="0.4" />
        {lines.map(([name, price], i) => (
          <g key={name}>
            <text x="16" y={104 + i * 24}>{name}</text>
            <text x="184" y={104 + i * 24} textAnchor="end">{price}</text>
          </g>
        ))}
        <text x="16" y="222" fontSize="13" fontWeight="600">合计</text>
        <text x="184" y="222" fontSize="15" fontWeight="600" textAnchor="end">¥114.00</text>
        <text x="16" y="254" opacity="0.45">税号 9131 0106 MA1F</text>
      </g>
    </svg>
  )
}

const preview: CardPreview = ({ toast }) => (
  <ReceiptScanCard
    document={<Receipt />}
    fields={[
      { id: 'store', label: '商户', value: '拾光咖啡', confidence: 0.98, box: { x: 24, y: 7, width: 52, height: 8 } },
      { id: 'date', label: '日期', value: '2026-10-14', confidence: 0.96, box: { x: 22, y: 16.5, width: 56, height: 6 } },
      { id: 'total', label: '金额', value: '114.00', confidence: 0.99, box: { x: 60, y: 69, width: 34, height: 7 } },
      { id: 'tax', label: '税号', value: '9131 0106 MA1F', confidence: 0.61, box: { x: 6, y: 80.5, width: 68, height: 6 } },
    ]}
    onConfirm={() => toast({ title: '票据已保存', status: 'normal' })}
  />
)

export default preview
