import * as React from 'react'
import { ArrowsLeftRight, CalendarCheck, ChartLineUp, Wallet } from '@phosphor-icons/react'
import { FinancePnlJournalBlock } from '@/components/blocks/finance-pnl-journal-block'
import { FinanceTransferFxBlock } from '@/components/blocks/finance-transfer-fx-block'
import { PortfolioOverviewBlock } from '@/components/blocks/portfolio-overview-block'
import { HoldingsCard, type HoldingPosition } from '@/components/cards/holdings-card'
import { MarketSentimentCard } from '@/components/cards/market-sentiment-card'
import { SavingsGoalCard } from '@/components/cards/savings-goal-card'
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
import { ProgressRing } from '@/components/ui/progress'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { Switch } from '@/components/ui/switch'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

type WealthView = 'overview' | 'journal' | 'transfer'

const GOALS: {
  id: string
  title: string
  hue: Hue
  tone: TileTone
  saved: number
  target: number
  monthlyPlan: string
  eta: string
}[] = [
  {
    id: 'house',
    title: '购房首付',
    hue: 'periwinkle',
    tone: 'periwinkle',
    saved: 864000,
    target: 1500000,
    monthlyPlan: '月定投 ¥12,000',
    eta: '2028-06',
  },
  {
    id: 'edu',
    title: '子女教育金',
    hue: 'mint',
    tone: 'white',
    saved: 325000,
    target: 600000,
    monthlyPlan: '月定投 ¥4,500',
    eta: '2032-09',
  },
  {
    id: 'travel',
    title: '旅行基金',
    hue: 'peach',
    tone: 'white',
    saved: 78000,
    target: 100000,
    monthlyPlan: '月定投 ¥3,000',
    eta: '2027-02',
  },
]

const WEALTH_HOLDINGS: HoldingPosition[] = [
  { symbol: '600519', name: '贵州茅台', qty: 200, avgCost: 1522.0, lastPrice: 1688.2, marketValue: '337,640', pnl: '+¥33,240', pnlPct: 10.92, weight: 33.0 },
  { symbol: '300750', name: '宁德时代', qty: 1000, avgCost: 238.4, lastPrice: 268.5, marketValue: '268,500', pnl: '+¥30,100', pnlPct: 12.63, weight: 26.2 },
  { symbol: '600900', name: '长江电力', qty: 6500, avgCost: 27.4, lastPrice: 28.94, marketValue: '188,110', pnl: '+¥10,010', pnlPct: 5.62, weight: 18.4 },
  { symbol: '600036', name: '招商银行', qty: 3200, avgCost: 39.8, lastPrice: 38.62, marketValue: '123,584', pnl: '-¥3,776', pnlPct: -2.96, weight: 12.1 },
  { symbol: '510300', name: '沪深 300 ETF', qty: 26000, avgCost: 3.82, lastPrice: 4.09, marketValue: '106,466', pnl: '+¥7,020', pnlPct: 7.07, weight: 10.3 },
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

const QUICK_AMOUNTS = [10000, 50000, 100000]

const RISK_THEME = TILE_THEMES.lilac

type TransferDirection = 'in' | 'out'

export function WealthDashboardPage() {
  const toast = useToast()
  const [view, setView] = React.useState<WealthView>('overview')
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
      <header className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <h1 className="m-0 font-glaze-display text-[32px] leading-[36px] font-semibold tracking-[-0.015em] text-glaze-sky-900 sm:text-[38px] sm:leading-[46px]">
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
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <SegmentedControl<WealthView>
            size="sm"
            aria-label="切换财富视图"
            value={view}
            onValueChange={setView}
            options={[
              { value: 'overview', label: '资产总览', icon: <Wallet size={14} weight="bold" /> },
              { value: 'journal', label: '收益日历', icon: <CalendarCheck size={14} weight="bold" /> },
              { value: 'transfer', label: '转账与汇兑', icon: <ArrowsLeftRight size={14} weight="bold" /> },
            ]}
          />
        </div>
      </header>

      {view === 'overview' && (
        <>
          <PortfolioOverviewBlock title="账户与持仓" />

          <section className="flex flex-col gap-4">
            <h2 className="m-0 font-glaze-display text-[22px] leading-[28px] font-semibold text-glaze-sky-900">
              目标与配置
            </h2>

            <Grid>
              {GOALS.map((goal) => (
                <SavingsGoalCard
                  key={goal.id}
                  title={goal.title}
                  saved={goal.saved}
                  target={goal.target}
                  monthlyPlan={goal.monthlyPlan}
                  eta={goal.eta}
                  hue={goal.hue}
                  tone={goal.tone}
                  size="s"
                />
              ))}

              <MarketSentimentCard title="市场情绪" score={68} label="贪婪" yesterday={62} lastWeek={74} />

              <HoldingsCard
                size="l"
                tone="white"
                title="核心持仓"
                totalValue="1,024,300"
                totalPnl="+¥76,594"
                totalPnlPct={8.08}
                positions={WEALTH_HOLDINGS}
                onSelect={(symbol) => {
                  const found = WEALTH_HOLDINGS.find((item) => item.symbol === symbol)
                  toast({
                    title: found ? `${found.name} (${found.symbol})` : symbol,
                    description: found ? `市值 ¥${found.marketValue} · 浮动盈亏 ${found.pnl}` : undefined,
                    status: 'info',
                  })
                }}
              />

              <Tile tone="white" size="w" className="justify-start gap-3">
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

              <Tile tone="lilac" size="w" className="justify-between gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[14px] leading-[20px] font-medium" style={{ color: RISK_THEME.soft }}>
                    风险匹配
                  </span>
                  <HueTag hue="lilac" tone="solid" size="xs">
                    C3 稳健型
                  </HueTag>
                </div>
                <div className="flex items-center gap-5">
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
                    <span className="text-[16px] leading-[22px] font-bold">权益仓位 62%</span>
                    <span className="text-[13px] leading-[18px]" style={{ color: RISK_THEME.soft }}>
                      上限 70% · 债券与现金占比 38% · 与当前风险等级匹配
                    </span>
                  </div>
                </div>
              </Tile>
            </Grid>
          </section>
        </>
      )}

      {view === 'journal' && (
        <FinancePnlJournalBlock title="收益日历与复盘" />
      )}

      {view === 'transfer' && (
        <FinanceTransferFxBlock title="转账与汇兑" />
      )}

      <p className="m-0 text-center text-[12px] leading-[16px] text-glaze-n600">
        模拟数据，不构成投资建议
      </p>
    </div>
  )
}
