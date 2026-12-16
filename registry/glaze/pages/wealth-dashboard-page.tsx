import * as React from 'react'
import { ArrowsLeftRight, ChartLineUp, Target } from '@phosphor-icons/react'
import { PortfolioOverviewBlock } from '@/components/blocks/portfolio-overview-block'
import { CurrencyConverterCard } from '@/components/cards/currency-converter-card'
import { MarketSentimentCard } from '@/components/cards/market-sentiment-card'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Field, FieldLabel } from '@/components/ui/field'
import { Grid } from '@/components/ui/grid'
import { HueTag } from '@/components/ui/hue-tag'
import { Input } from '@/components/ui/input'
import { Progress, ProgressRing } from '@/components/ui/progress'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { Switch } from '@/components/ui/switch'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { TILE_THEMES, type Hue } from '@/lib/tokens'

const GOALS: { id: string; name: string; hue: Hue; saved: number; target: number; due: string }[] = [
  { id: 'house', name: '购房首付', hue: 'periwinkle', saved: 86.4, target: 150, due: '2028-06' },
  { id: 'edu', name: '子女教育金', hue: 'mint', saved: 32.5, target: 60, due: '2032-09' },
  { id: 'travel', name: '旅行基金', hue: 'peach', saved: 7.8, target: 10, due: '2027-02' },
]

interface AutoInvestPlan {
  id: string
  name: string
  code: string
  amount: string
  cycle: string
  next: string
  enabled: boolean
}

const PLANS: AutoInvestPlan[] = [
  { id: 'p1', name: '沪深 300 ETF', code: '510300', amount: '¥2,000', cycle: '每周四', next: '12-10', enabled: true },
  { id: 'p2', name: '纳指 100 ETF', code: '513100', amount: '¥1,500', cycle: '每月 8 日', next: '12-08', enabled: true },
  { id: 'p3', name: '中证红利 ETF', code: '515080', amount: '¥1,000', cycle: '每月 20 日', next: '12-20', enabled: false },
]

const CURRENCIES = [
  { code: 'CNY', name: '人民币', rateToBase: 1 },
  { code: 'USD', name: '美元', rateToBase: 7.1825 },
  { code: 'HKD', name: '港币', rateToBase: 0.9216 },
  { code: 'EUR', name: '欧元', rateToBase: 7.7843 },
  { code: 'GBP', name: '英镑', rateToBase: 9.1204 },
  { code: 'JPY', name: '日元', rateToBase: 0.0479 },
]

const QUICK_AMOUNTS = [10000, 50000, 100000]

const RISK_THEME = TILE_THEMES.lilac

type TransferDirection = 'in' | 'out'

export function WealthDashboardPage() {
  const toast = useToast()
  const [plans, setPlans] = React.useState(PLANS)
  const [transferOpen, setTransferOpen] = React.useState(false)
  const [direction, setDirection] = React.useState<TransferDirection>('in')
  const [amount, setAmount] = React.useState('')

  const activePlans = plans.filter((plan) => plan.enabled).length
  const parsedAmount = Number(amount)
  const amountValid = Number.isFinite(parsedAmount) && parsedAmount > 0

  const submitTransfer = (event: React.FormEvent) => {
    event.preventDefault()
    if (!amountValid) return
    toast({
      title: direction === 'in' ? '银证转入已受理' : '银证转出已受理',
      description: `¥${parsedAmount.toLocaleString('zh-CN', { minimumFractionDigits: 2 })} · 招商银行尾号 4821`,
      status: 'normal',
    })
    setTransferOpen(false)
    setAmount('')
  }

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h1 className="m-0 font-glaze-display text-[32px] leading-[36px] font-extrabold tracking-[-0.02em] text-glaze-sky-900 sm:text-[38px] sm:leading-[46px]">
            我的财富
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <StatusPill status="normal">行情已同步 · 14:32</StatusPill>
          <Dialog open={transferOpen} onOpenChange={setTransferOpen}>
            <DialogTrigger
              render={
                <Button variant="secondary">
                  <ArrowsLeftRight size={16} weight="bold" />
                  <span>银证转账</span>
                </Button>
              }
            />
            <DialogContent>
              <DialogHeader>
                <DialogTitle>银证转账</DialogTitle>
              </DialogHeader>
              <DialogBody>
                <form id="wealth-transfer-form" onSubmit={submitTransfer} className="flex flex-col gap-4">
                  <SegmentedControl
                    value={direction}
                    onValueChange={setDirection}
                    aria-label="划转方向"
                    options={[
                      { value: 'in', label: '银行卡 → 证券' },
                      { value: 'out', label: '证券 → 银行卡' },
                    ]}
                  />
                  <Field>
                    <FieldLabel>金额（元）</FieldLabel>
                    <Input
                      inputMode="decimal"
                      value={amount}
                      onChange={(event) => setAmount(event.target.value.replace(/[^\d.]/g, ''))}
                      placeholder="0.00"
                    />
                  </Field>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_AMOUNTS.map((quick) => (
                      <Button key={quick} type="button" size="sm" variant="soft" onClick={() => setAmount(String(quick))}>
                        {quick.toLocaleString('zh-CN')}
                      </Button>
                    ))}
                  </div>
                  <p className="m-0 text-[12px] leading-[16px] text-glaze-n600">
                    {direction === 'in' ? '银行卡余额 ¥128,460.52' : '可取资金 ¥262,130.52'} · 交易日 9:00–16:00 实时到账
                  </p>
                </form>
              </DialogBody>
              <DialogFooter>
                <DialogClose render={<Button variant="secondary">取消</Button>} />
                <Button variant="primary" type="submit" form="wealth-transfer-form" disabled={!amountValid}>
                  确认划转
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Button
            variant="primary"
            onClick={() => toast({ title: '正在打开交易终端', status: 'info' })}
          >
            <ChartLineUp size={16} weight="bold" />
            <span>去交易</span>
          </Button>
        </div>
      </header>

      <PortfolioOverviewBlock title="账户与持仓" />

      <section className="flex flex-col gap-4">
        <h2 className="m-0 font-glaze-display text-[22px] leading-[28px] font-extrabold text-glaze-sky-900">目标与工具</h2>

        <Grid>
          <Tile tone="white" size="w" className="justify-between gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-[17px] leading-[24px] font-bold">
                <Target size={18} weight="bold" className="text-glaze-periwinkle-500" />
                理财目标
              </span>
              <span className="text-[12px] leading-[16px] text-glaze-n600">单位 万元</span>
            </div>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {GOALS.map((goal) => {
                const percent = Math.round((goal.saved / goal.target) * 100)
                return (
                  <li key={goal.id} className="flex flex-col gap-1.5">
                    <div className="flex items-baseline justify-between gap-2 text-[14px] leading-[20px]">
                      <span className="truncate font-medium">{goal.name}</span>
                      <span className="shrink-0 font-glaze-mono text-[12px] leading-[16px] text-glaze-n700 tabular-nums">
                        <span className="font-bold text-glaze-n900">{goal.saved}</span> / {goal.target} · {percent}% · {goal.due}
                      </span>
                    </div>
                    <Progress value={percent} hue={goal.hue} size="md" />
                  </li>
                )
              })}
            </ul>
          </Tile>

          <CurrencyConverterCard
            tone="sky"
            currencies={CURRENCIES}
            defaultFrom="USD"
            defaultTo="CNY"
            defaultAmount={1000}
            updatedAt="14:32 更新"
          />

          <Tile tone="white" size="w" className="justify-between gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[17px] leading-[24px] font-bold">定投计划</span>
              <HueTag hue="mint" size="sm">
                {activePlans} 个进行中
              </HueTag>
            </div>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {plans.map((plan) => (
                <li
                  key={plan.id}
                  className="flex items-center justify-between gap-3 rounded-control bg-glaze-n25 px-4 py-2.5"
                >
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate text-[14px] leading-[20px] font-semibold">{plan.name}</span>
                    <span className="truncate font-glaze-mono text-[12px] leading-[16px] text-glaze-n600">
                      {plan.code} · {plan.cycle} · 下次 {plan.next}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="font-glaze-mono text-[14px] leading-[20px] font-bold tabular-nums">{plan.amount}</span>
                    <Switch
                      size="sm"
                      hue="mint"
                      aria-label={`${plan.name} 定投开关`}
                      checked={plan.enabled}
                      onCheckedChange={(checked) => {
                        setPlans((prev) => prev.map((item) => (item.id === plan.id ? { ...item, enabled: checked } : item)))
                        toast({
                          title: checked ? `已恢复 ${plan.name} 定投` : `已暂停 ${plan.name} 定投`,
                          status: checked ? 'normal' : 'warning',
                        })
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </Tile>

          <MarketSentimentCard title="市场情绪" score={68} label="贪婪" yesterday={62} lastWeek={74} />

          <Tile tone="lilac" size="s" className="justify-between gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[14px] leading-[20px] font-medium" style={{ color: RISK_THEME.soft }}>
                风险匹配
              </span>
              <HueTag hue="lilac" tone="solid" size="xs">
                C3 稳健型
              </HueTag>
            </div>
            <div className="flex items-center gap-4">
              <ProgressRing
                value={62}
                size={76}
                strokeWidth={8}
                hue="lilac"
                showValue
                aria-label="权益仓位"
                className="shrink-0"
              />
              <div className="flex min-w-0 flex-col gap-1">
                <span className="text-[14px] leading-[20px] font-bold">权益仓位 62%</span>
                <span className="text-[12px] leading-[16px]" style={{ color: RISK_THEME.soft }}>
                  上限 70% · 与风险等级匹配
                </span>
              </div>
            </div>
          </Tile>
        </Grid>
      </section>

      <p className="m-0 text-center text-[12px] leading-[16px] text-glaze-n500">
        模拟数据，不构成投资建议
      </p>
    </div>
  )
}
