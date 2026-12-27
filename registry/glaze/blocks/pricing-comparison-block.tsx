import * as React from 'react'
import { CheckCircleIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldUnit,
} from '@/components/ui/number-field'
import { RollingNumber } from '@/components/ui/rolling-number'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface PricingComparisonBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Subtitle (billing rules or discount note) */
  subtitle?: string
  /** Subscription plans */
  plans?: PricingPlan[]
  /** FAQ items; pass an empty array to hide */
  faqs?: PricingFaqItem[]
  /** Initial billing cycle */
  defaultBilling?: 'monthly' | 'yearly'
  /** Initial seat count */
  defaultSeats?: number
  /** Annual discount factor (0–1; default 0.8, i.e. 20% off) */
  yearlyDiscount?: number
  /** Called when a plan's action button is clicked */
  onSelectPlan?: (payload: {
    plan: PricingPlan
    billing: 'monthly' | 'yearly'
    seats: number
    monthlyTotal: number
  }) => void
}

export interface PricingPlan {
  /** Unique plan ID */
  id: string
  /** Plan name */
  name: string
  /** Recommended tag in the top-right corner */
  badge?: string
  /** Card background */
  tone: TileTone
  /** Monthly price per seat (0 means free) */
  monthlyPrice: number
  /** Who the plan is for */
  desc: string
  /** Feature list */
  features: string[]
  /** Action button text */
  cta: string
}

export interface PricingFaqItem {
  /** Unique question ID */
  id: string
  /** Question title */
  question: string
  /** Answer body */
  answer: string
}

const DEFAULT_PLANS: PricingPlan[] = [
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

const DEFAULT_FAQS: PricingFaqItem[] = [
  {
    id: 'q1',
    question: '可以随时增减席位吗？',
    answer: '可以。差价按天折算，在下期账单里结算。',
  },
  {
    id: 'q2',
    question: '可以开发票吗？',
    answer: '可以。付款后在「账单」里申请，3 个工作日内开出电子发票。',
  },
]

export function PricingComparisonBlock({
  title = '订阅方案',
  subtitle,
  plans = DEFAULT_PLANS,
  faqs = DEFAULT_FAQS,
  defaultBilling = 'yearly',
  defaultSeats = 5,
  yearlyDiscount = 0.8,
  onSelectPlan,
  className,
  ...props
}: PricingComparisonBlockProps) {
  const toast = useToast()
  const [billing, setBilling] = React.useState<'monthly' | 'yearly'>(defaultBilling)
  const [seats, setSeats] = React.useState<number | null>(defaultSeats)
  const seatCount = Math.max(1, seats ?? defaultSeats)

  return (
    <section
      data-slot="pricing-comparison-block"
      className={cn('flex flex-col gap-6', className)}
      {...props}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="m-0 font-glaze-display text-xl leading-7 font-semibold text-glaze-sky-900">
            {title}
          </h2>
          {subtitle && (
            <p className="m-0 mt-1 text-sm leading-5 text-glaze-n700">{subtitle}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="shrink-0 text-sm leading-5 font-medium text-glaze-n700">席位</span>
            <NumberField
              value={seatCount}
              onValueChange={setSeats}
              min={1}
              max={200}
              step={1}
              className="w-40"
            >
              <NumberFieldGroup surface="white">
                <NumberFieldDecrement />
                <NumberFieldInput aria-label="席位数" />
                <NumberFieldUnit>席</NumberFieldUnit>
                <NumberFieldIncrement />
              </NumberFieldGroup>
            </NumberField>
          </div>

          <SegmentedControl
            size="sm"
            value={billing}
            onValueChange={setBilling}
            className="bg-glaze-n0"
            options={[
              { value: 'monthly', label: '月付' },
              {
                value: 'yearly',
                label: yearlyDiscount < 1 ? `年付 ${Math.round(yearlyDiscount * 100) / 10} 折` : '年付',
              },
            ]}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {plans.map((plan) => {
          const theme = TILE_THEMES[plan.tone]
          const unitPrice =
            billing === 'yearly' ? Math.round(plan.monthlyPrice * yearlyDiscount) : plan.monthlyPrice
          const total = unitPrice * seatCount
          const isDark = Boolean(theme.dark)

          return (
            <Tile key={plan.id} tone={plan.tone} size="s" className="justify-between gap-6 p-7">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-glaze-display text-xl leading-7 font-semibold">
                    {plan.name}
                  </span>
                  {plan.badge && (
                    <HueTag hue="lemon" size="xs">
                      {plan.badge}
                    </HueTag>
                  )}
                </div>

                <div className="flex items-baseline gap-1.5">
                  <span className="font-glaze-display text-3xl leading-9 font-bold tracking-tight tabular-nums">
                    {unitPrice === 0 ? (
                      '免费'
                    ) : (
                      <RollingNumber value={unitPrice} prefix="¥" />
                    )}
                  </span>
                  {unitPrice > 0 && (
                    <span className="text-sm leading-5" style={{ color: theme.soft }}>
                      / 席位 / 月
                    </span>
                  )}
                </div>

                <p className="m-0 text-sm leading-5" style={{ color: theme.soft }}>
                  {plan.desc}
                  {unitPrice > 0 && (
                    <>
                      {' · '}
                      {seatCount} 席位合计 <RollingNumber value={total} prefix="¥" />
                      /月
                    </>
                  )}
                </p>

                <ul className="m-0 mt-2 flex list-none flex-col gap-2.5 p-0 text-sm leading-5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircleIcon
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
                onClick={() => {
                  if (onSelectPlan) {
                    onSelectPlan({ plan, billing, seats: seatCount, monthlyTotal: total })
                  } else {
                    toast({
                      title: `已选择 ${plan.name}`,
                      description: `${seatCount} 席位 · ${billing === 'yearly' ? '年付' : '月付'}`,
                      status: 'normal',
                    })
                  }
                }}
                className="w-full"
              >
                {plan.cta}
              </Button>
            </Tile>
          )
        })}
      </div>

      {faqs.length > 0 && (
        <Tile tone="white" size="s" className="gap-3 p-6">
          <span className="text-base leading-6 font-semibold text-glaze-sky-900">
            常见问题
          </span>
          <Accordion defaultValue={faqs[0] ? [faqs[0].id] : []}>
            {faqs.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Tile>
      )}
    </section>
  )
}
