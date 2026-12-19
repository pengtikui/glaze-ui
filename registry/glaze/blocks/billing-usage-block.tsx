import { CreditCard, DownloadSimple } from '@phosphor-icons/react'
import { ForecastAlertCard } from '@/components/cards/forecast-alert-card'
import { BulletChart } from '@/components/ui/bullet-chart'
import { Button } from '@/components/ui/button'
import { RollingNumber } from '@/components/ui/rolling-number'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'

const INVOICES = [
  { id: 'INV-2026-12', period: '2026 年 12 月', amount: '¥2,400', status: '已结算' },
  { id: 'INV-2026-11', period: '2026 年 11 月', amount: '¥2,400', status: '已结算' },
  { id: 'INV-2026-10', period: '2026 年 10 月', amount: '¥1,800', status: '已结算' },
]

export function BillingUsageBlock() {
  const toast = useToast()

  return (
    <section className="flex w-full flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Tile size="f" tone="mint" className="justify-between gap-4 lg:col-span-5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="text-[12px] font-semibold opacity-75">当前套餐</div>
              <div className="mt-1 font-glaze-display text-[24px] font-bold">团队专业版</div>
            </div>
            <StatusPill status="normal" size="sm">生效中</StatusPill>
          </div>
          <div className="flex items-baseline gap-1">
            <RollingNumber
              value={2400}
              prefix="¥"
              className="font-glaze-display text-[36px] font-bold"
            />
            <span className="text-[13px] opacity-75">/ 月 · 下次续费 1 月 1 日</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" variant="primary" onClick={() => toast({ title: '已打开套餐升级窗口', status: 'info' })}>
              升级套餐
            </Button>
            <Button size="sm" variant="secondary" onClick={() => toast({ title: '已复制账单链接', status: 'normal' })}>
              管理席位
            </Button>
          </div>
        </Tile>

        <div className="lg:col-span-7">
          <ForecastAlertCard
            title="API 调用配额"
            usageText="78.4 / 100 万次"
            alertLabel="预计 5 天后超限"
            limit={100}
            todayPoint="20日"
            data={[
              { label: '10日', actual: 32 },
              { label: '15日', actual: 54 },
              { label: '20日', actual: 78.4, forecast: 78.4 },
              { label: '25日', forecast: 102 },
              { label: '30日', forecast: 126 },
            ]}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Tile size="f" tone="white" className="justify-start gap-4 lg:col-span-6">
          <span className="font-glaze-display text-[17px] font-semibold">周期资源用量</span>
          <BulletChart
            items={[
              { label: '团队席位', value: 21, target: 25, max: 25, unit: ' 人', hue: 'periwinkle' },
              { label: '对象存储', value: 380, target: 500, max: 500, unit: ' GB', hue: 'sky' },
              { label: '推理额度', value: 78, target: 80, max: 100, unit: ' 万次', hue: 'peach' },
            ]}
          />
          <div className="mt-auto flex items-center justify-between rounded-control bg-glaze-n25 px-3.5 py-2.5 text-[13px]">
            <div className="flex items-center gap-2">
              <CreditCard size={16} weight="duotone" className="text-glaze-periwinkle-700" />
              <span className="font-semibold text-glaze-n900">Visa •••• 4242</span>
              <span className="text-[12px] text-glaze-n500">有效期 08/28</span>
            </div>
            <Button size="sm" variant="ghost" onClick={() => toast({ title: '已进入付款方式设置', status: 'info' })}>
              更换
            </Button>
          </div>
        </Tile>

        <Tile size="f" tone="white" className="justify-start gap-3 lg:col-span-6">
          <div className="flex items-center justify-between">
            <span className="font-glaze-display text-[17px] font-semibold">历史发票</span>
            <span className="text-[12px] text-glaze-n600">{INVOICES.length} 笔</span>
          </div>
          <div className="flex flex-col gap-2">
            {INVOICES.map((inv) => (
              <div
                key={inv.id}
                className="flex items-center justify-between gap-2 rounded-control bg-glaze-n25 px-3.5 py-2.5"
              >
                <div className="min-w-0">
                  <div className="font-glaze-mono text-[13px] font-semibold text-glaze-n900">
                    {inv.id}
                  </div>
                  <div className="text-[12px] text-glaze-n600">{inv.period}</div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-glaze-mono text-[13px] font-bold text-glaze-n900 tabular-nums">
                    {inv.amount}
                  </span>
                  <StatusPill status="normal" size="sm">{inv.status}</StatusPill>
                  <Button
                    size="icon"
                    variant="ghost"
                    aria-label={`下载 ${inv.id}`}
                    onClick={() => toast({ title: `正在下载 ${inv.id}.pdf`, status: 'info' })}
                  >
                    <DownloadSimple size={15} weight="bold" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Tile>
      </div>
    </section>
  )
}
