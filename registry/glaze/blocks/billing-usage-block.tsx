import * as React from 'react'
import { CreditCard } from '@phosphor-icons/react'
import { cn } from 'cn'
import { BulletTargetCard } from '@/components/cards/bullet-target-card'
import {
  ForecastAlertCard,
  type ForecastAlertPoint,
} from '@/components/cards/forecast-alert-card'
import {
  InvoiceHistoryCard,
  type InvoiceItem,
} from '@/components/cards/invoice-history-card'
import { SubscriptionPlanCard } from '@/components/cards/subscription-plan-card'
import type { BulletItem } from '@/components/ui/bullet-chart'
import { Button } from '@/components/ui/button'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import type { Status } from '@/lib/tokens'

export interface BillingUsageBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title (optional; shows a header bar when set) */
  title?: string
  /** Subtitle (billing period or billed entity) */
  subtitle?: string
  /** Current subscription plan */
  plan?: BillingPlanInfo
  /** API quota forecast alert data */
  forecast?: BillingForecastData
  /** Resource usage items for the period */
  resourceUsage?: readonly BulletItem[]
  /** Current payment method */
  paymentMethod?: BillingPaymentMethod
  /** Past invoices */
  invoices?: InvoiceItem[]
  /** Called when the upgrade plan button is clicked */
  onUpgrade?: () => void
  /** Called when change payment method is clicked */
  onChangePayment?: () => void
  /** Called when a single invoice download is clicked */
  onDownload?: (invoiceId: string) => void
}

export interface BillingPlanInfo {
  /** Plan name */
  planName: string
  /** Plan status */
  status?: Status
  /** Status label text */
  statusLabel?: string
  /** Price display text */
  price: string
  /** Billing period text */
  cycle?: string
  /** Next renewal date */
  renewalDate: string
  /** Seats used */
  seatsUsed: number
  /** Total seats */
  seatsTotal: number
  /** Upgrade button text */
  upgradeLabel?: string
}

export interface BillingForecastData {
  /** Quota card title */
  title: string
  /** Current usage summary */
  usageText: string
  /** Forecast alert label */
  alertLabel: string
  /** Alert status */
  status?: Status
  /** Quota limit value */
  limit: number
  /** X-axis label where the forecast starts */
  todayPoint?: string
  /** Actual and forecast data points */
  data: ForecastAlertPoint[]
}

export interface BillingPaymentMethod {
  /** Card brand and last digits text */
  label: string
  /** Expiry date text */
  expiry: string
}

const DEFAULT_PLAN: BillingPlanInfo = {
  planName: '团队专业版',
  status: 'normal',
  statusLabel: '生效中',
  price: '¥2,400',
  cycle: '/ 月',
  renewalDate: '2027-01-01',
  seatsUsed: 21,
  seatsTotal: 25,
  upgradeLabel: '升级套餐',
}

const DEFAULT_FORECAST: BillingForecastData = {
  title: 'API 调用配额',
  usageText: '78.4 / 100 万次',
  alertLabel: '预计 5 天后超限',
  status: 'warning',
  limit: 100,
  todayPoint: '20日',
  data: [
    { label: '10日', actual: 32 },
    { label: '15日', actual: 54 },
    { label: '20日', actual: 78.4, forecast: 78.4 },
    { label: '25日', forecast: 102 },
    { label: '30日', forecast: 126 },
  ],
}

const DEFAULT_RESOURCE_USAGE: BulletItem[] = [
  { label: '团队席位', value: 21, target: 25, max: 25, unit: ' 人', hue: 'periwinkle' },
  { label: '对象存储', value: 380, target: 500, max: 500, unit: ' GB', hue: 'sky' },
  { label: '推理额度', value: 78, target: 80, max: 100, unit: ' 万次', hue: 'peach' },
]

const DEFAULT_PAYMENT_METHOD: BillingPaymentMethod = {
  label: 'Visa •••• 4242',
  expiry: '有效期 08/28',
}

const DEFAULT_INVOICES: InvoiceItem[] = [
  { id: 'INV-2026-12', period: '2026 年 12 月', amount: '¥2,400', status: 'normal', statusLabel: '已结算', date: '2026-12-01' },
  { id: 'INV-2026-11', period: '2026 年 11 月', amount: '¥2,400', status: 'normal', statusLabel: '已结算', date: '2026-11-01' },
  { id: 'INV-2026-10', period: '2026 年 10 月', amount: '¥1,800', status: 'normal', statusLabel: '已结算', date: '2026-10-01' },
]

export function BillingUsageBlock({
  title,
  subtitle,
  plan = DEFAULT_PLAN,
  forecast = DEFAULT_FORECAST,
  resourceUsage = DEFAULT_RESOURCE_USAGE,
  paymentMethod = DEFAULT_PAYMENT_METHOD,
  invoices = DEFAULT_INVOICES,
  onUpgrade,
  onChangePayment,
  onDownload,
  className,
  ...props
}: BillingUsageBlockProps) {
  const toast = useToast()

  return (
    <section
      data-slot="billing-usage-block"
      className={cn('flex w-full flex-col gap-4', className)}
      {...props}
    >
      {(title || subtitle) && (
        <div>
          {title && (
            <h2 className="m-0 font-glaze-display text-[22px] leading-[28px] font-semibold text-glaze-sky-900">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="m-0 mt-1 text-[14px] leading-[20px] text-glaze-n700">{subtitle}</p>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SubscriptionPlanCard
            planName={plan.planName}
            status={plan.status}
            statusLabel={plan.statusLabel}
            price={plan.price}
            cycle={plan.cycle}
            renewalDate={plan.renewalDate}
            seatsUsed={plan.seatsUsed}
            seatsTotal={plan.seatsTotal}
            upgradeLabel={plan.upgradeLabel}
            onUpgrade={() => {
              if (onUpgrade) onUpgrade()
              else toast({ title: '已打开套餐升级窗口', status: 'info' })
            }}
            tone="mint"
            size="f"
            className="h-full"
          />
        </div>

        <div className="lg:col-span-7">
          <ForecastAlertCard
            title={forecast.title}
            usageText={forecast.usageText}
            alertLabel={forecast.alertLabel}
            status={forecast.status}
            limit={forecast.limit}
            todayPoint={forecast.todayPoint}
            data={forecast.data}
            size="f"
            className="h-full"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-6">
          <BulletTargetCard
            title="周期资源用量"
            items={resourceUsage}
            size="f"
            tone="white"
            className="flex-1"
          />

          <Tile
            size="f"
            tone="white"
            className="flex-row flex-wrap items-center justify-between gap-3 py-4"
          >
            <div className="flex items-center gap-2.5 text-[13px]">
              <CreditCard size={18} weight="duotone" className="text-glaze-periwinkle-700" />
              <span className="font-semibold text-glaze-n900">{paymentMethod.label}</span>
              <span className="text-[12px] text-glaze-n500">{paymentMethod.expiry}</span>
            </div>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                if (onChangePayment) onChangePayment()
                else toast({ title: '已进入付款方式设置', status: 'info' })
              }}
            >
              更换
            </Button>
          </Tile>
        </div>

        <div className="lg:col-span-6">
          <InvoiceHistoryCard
            title="历史发票"
            subtitle={`${invoices.length} 笔`}
            invoices={invoices}
            onDownload={(id) => {
              if (onDownload) onDownload(id)
              else toast({ title: `正在下载 ${id}.pdf`, status: 'info' })
            }}
            size="f"
            tone="white"
            className="h-full"
          />
        </div>
      </div>
    </section>
  )
}
