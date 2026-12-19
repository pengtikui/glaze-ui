import * as React from 'react'
import { CheckCircle } from '@phosphor-icons/react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import { NumberField } from '@/components/ui/number-field'
import { RollingNumber } from '@/components/ui/rolling-number'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface PricingComparisonBlockProps {
  title?: string
  subtitle?: string
}

const PLANS: {
  id: string
  name: string
  badge?: string
  tone: TileTone
  monthlyPrice: number
  desc: string
  features: string[]
  cta: string
}[] = [
  {
    id: 'starter',
    name: '个人版',
    tone: 'white',
    monthlyPrice: 0,
    desc: '适合个人开发者',
    features: ['最多 3 个项目', '基础功能免费', '社区支持', '7 天审计日志'],
    cta: '免费开始',
  },
  {
    id: 'pro',
    name: '团队版',
    badge: '推荐',
    tone: 'sky-dark',
    monthlyPrice: 129,
    desc: '适合研发与设计团队',
    features: ['项目数量不限', 'AI 助手与多人实时协作', '99.95% SLA，工单 4 小时内响应', '180 天审计日志与角色权限'],
    cta: '升级',
  },
  {
    id: 'enterprise',
    name: '企业版',
    tone: 'periwinkle',
    monthlyPrice: 369,
    desc: '适合需要私有化部署的组织',
    features: ['SAML SSO 与 SCIM 同步', '独立集群与 VPC 对等连接', '自定义数据保留期与合规报告', '7×24 技术支持'],
    cta: '联系销售',
  },
]

export function PricingComparisonBlock({
  title = '订阅方案',
  subtitle,
}: PricingComparisonBlockProps) {
  const toast = useToast()
  const [billing, setBilling] = React.useState<'monthly' | 'yearly'>('yearly')
  const [seats, setSeats] = React.useState<number | null>(5)
  const seatCount = Math.max(1, seats ?? 5)

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="m-0 font-glaze-display text-[22px] leading-[28px] font-semibold text-glaze-sky-900">
            {title}
          </h2>
          {subtitle && <p className="m-0 mt-1 text-[14px] leading-[20px] text-glaze-n700">{subtitle}</p>}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="shrink-0 text-[14px] leading-[20px] font-medium text-glaze-n700">席位</span>
            <NumberField
              surface="white"
              unit="席"
              value={seatCount}
              onValueChange={setSeats}
              min={1}
              max={200}
              step={1}
              className="w-40"
            />
          </div>

          <SegmentedControl
            size="sm"
            value={billing}
            onValueChange={setBilling}
            className="bg-glaze-n0"
            options={[
              { value: 'monthly', label: '月付' },
              { value: 'yearly', label: '年付 8 折' },
            ]}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {PLANS.map((plan) => {
          const theme = TILE_THEMES[plan.tone]
          const unitPrice =
            billing === 'yearly' ? Math.round(plan.monthlyPrice * 0.8) : plan.monthlyPrice
          const total = unitPrice * seatCount
          const isDark = Boolean(theme.dark)

          return (
            <Tile key={plan.id} tone={plan.tone} size="s" className="justify-between gap-6 p-7">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-glaze-display text-[22px] leading-[28px] font-semibold">
                    {plan.name}
                  </span>
                  {plan.badge && (
                    <HueTag hue="lemon" size="xs">
                      {plan.badge}
                    </HueTag>
                  )}
                </div>

                <div className="flex items-baseline gap-1.5">
                  <span className="font-glaze-display text-[32px] leading-[36px] font-bold tracking-[-0.02em] tabular-nums">
                    {unitPrice === 0 ? (
                      '免费'
                    ) : (
                      <RollingNumber value={unitPrice} prefix="¥" />
                    )}
                  </span>
                  {unitPrice > 0 && (
                    <span className="text-[14px] leading-[20px]" style={{ color: theme.soft }}>
                      / 席位 / 月
                    </span>
                  )}
                </div>

                <p className="m-0 text-[14px] leading-[20px]" style={{ color: theme.soft }}>
                  {plan.desc}
                  {unitPrice > 0 && (
                    <>
                      {' · '}
                      {seatCount} 席位合计 <RollingNumber value={total} prefix="¥" />
                      /月
                    </>
                  )}
                </p>

                <ul className="m-0 mt-2 flex list-none flex-col gap-2.5 p-0 text-[14px] leading-[20px]">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle
                        size={16}
                        weight="fill"
                        style={{ color: isDark ? 'var(--glaze-sky-300)' : theme.accent }}
                        className="shrink-0"
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                variant={isDark ? 'secondary' : 'primary'}
                onClick={() =>
                  toast({
                    title: `已选择 ${plan.name}`,
                    description: `${seatCount} 席位 · ${billing === 'yearly' ? '年付' : '月付'}`,
                    status: 'normal',
                  })
                }
                className="w-full"
              >
                {plan.cta}
              </Button>
            </Tile>
          )
        })}
      </div>

      <Tile tone="white" size="s" className="gap-3 p-6">
        <span className="text-[17px] leading-[24px] font-bold text-glaze-sky-900">
          常见问题
        </span>
        <Accordion defaultValue={['q1']}>
          <AccordionItem value="q1">
            <AccordionTrigger>可以随时增减席位吗？</AccordionTrigger>
            <AccordionContent>
              可以。差价按天折算，在下期账单里结算。
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="q2">
            <AccordionTrigger>可以开发票吗？</AccordionTrigger>
            <AccordionContent>
              可以。付款后在「账单」里申请，3 个工作日内开出电子发票。
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </Tile>
    </section>
  )
}
