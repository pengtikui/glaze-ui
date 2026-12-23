import * as React from 'react'
import { DownloadSimple } from '@phosphor-icons/react'
import { cn } from 'cn'
import { AssetAllocationCard, type AllocationAsset } from '@/components/cards/asset-allocation-card'
import { BankCardCard, type BankCardCardProps } from '@/components/cards/bank-card-card'
import {
  PortfolioSummaryCard,
  type PortfolioSummaryPeriod,
  type PortfolioSummaryStat,
} from '@/components/cards/portfolio-summary-card'
import { QuoteCard, type QuoteCardProps } from '@/components/cards/quote-card'
import { TransactionListCard, type TransactionItem } from '@/components/cards/transaction-list-card'
import { Button } from '@/components/ui/button'
import { Grid } from '@/components/ui/grid'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { TREND_HUES, type Hue } from '@/lib/tokens'

export interface PortfolioHolding {
  /** Symbol */
  symbol: string
  /** Security name */
  name: string
  /** Marker bar hue */
  hue: Hue
  /** Quantity with unit, e.g. `200 shares` */
  quantity: string
  /** Formatted market value */
  marketValue: string
  /** Signed unrealized P&L amount, e.g. `+12,480.00` */
  pnl: string
  /** Signed unrealized P&L percentage */
  pnlPct: number
  /** Share of total account assets (0–100) */
  weight: number
}

export interface PortfolioAccount {
  /** Unique account ID */
  id: string
  /** Account name */
  label: string
  /** Currency symbol */
  currency: string
  /** Total asset and P&L series per period */
  periods: PortfolioSummaryPeriod[]
  /** Account overview stats */
  stats: PortfolioSummaryStat[]
  /** Total value text on the allocation card */
  allocationTotal: string
  /** Total label on the allocation card */
  allocationLabel: string
  /** Allocation by asset class */
  assets: AllocationAsset[]
  /** Holdings list */
  holdings: PortfolioHolding[]
  /** Cash transactions */
  transactions: TransactionItem[]
  /** Today's best-performing holding card data */
  topHolding: Omit<QuoteCardProps, 'tone'>
  /** Benchmark index card data */
  benchmark: Omit<QuoteCardProps, 'tone'>
  /** Linked bank card data */
  card: Omit<BankCardCardProps, 'tone'>
}

export interface PortfolioOverviewBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Subtitle */
  subtitle?: string
  /** Switchable accounts */
  accounts?: PortfolioAccount[]
  /** Initially selected account ID */
  defaultAccount?: string
  /** Called when the account changes */
  onAccountChange?: (id: string) => void
  /** Called when a holding row is clicked */
  onHoldingSelect?: (symbol: string) => void
  /** Called when Export statement is clicked */
  onExport?: (accountId: string) => void
}

const DEFAULT_ACCOUNTS: PortfolioAccount[] = [
  {
    id: 'cny',
    label: '人民币账户',
    currency: '¥',
    periods: [
      { id: 'day', label: '日', total: '1,286,430.52', pnl: '+12,480.36', pnlPct: '+0.98%', trend: 'up', pnlLabel: '今日盈亏', points: [1273950, 1276420, 1275180, 1278640, 1281300, 1279860, 1282540, 1284910, 1283370, 1285220, 1286430] },
      { id: 'week', label: '周', total: '1,286,430.52', pnl: '+28,915.20', pnlPct: '+2.30%', trend: 'up', pnlLabel: '本周盈亏', points: [1257515, 1264280, 1260930, 1271640, 1273950, 1286430] },
      { id: 'month', label: '月', total: '1,286,430.52', pnl: '-18,642.75', pnlPct: '-1.43%', trend: 'down', pnlLabel: '本月盈亏', points: [1305073, 1311840, 1298620, 1302450, 1287310, 1271960, 1264280, 1258740, 1269530, 1262180, 1273950, 1286430] },
      { id: 'year', label: '年', total: '1,286,430.52', pnl: '+186,204.18', pnlPct: '+16.92%', trend: 'up', pnlLabel: '今年盈亏', points: [1100226, 1118400, 1096750, 1142380, 1175900, 1168240, 1214660, 1249870, 1305073, 1262180, 1286430] },
    ],
    stats: [
      { label: '持仓市值', value: '1,024,300.00' },
      { label: '可用资金', value: '262,130.52' },
    ],
    allocationTotal: '128.64万',
    allocationLabel: '总资产（元）',
    assets: [
      { name: '白酒消费', value: 42.66, amount: '42.66万', hue: 'periwinkle', delta: '+1.2%' },
      { name: '新能源', value: 32.22, amount: '32.22万', hue: 'aqua', delta: '+2.9%' },
      { name: '金融', value: 20.19, amount: '20.19万', hue: 'sky', delta: '-0.7%' },
      { name: '公用事业', value: 7.36, amount: '7.36万', hue: 'peach', delta: '+0.2%' },
      { name: '现金', value: 26.21, amount: '26.21万', hue: 'lemon' },
    ],
    holdings: [
      { symbol: '600519', name: '贵州茅台', hue: 'periwinkle', quantity: '200 股', marketValue: '337,640.00', pnl: '+41,280.00', pnlPct: 13.93, weight: 26.2 },
      { symbol: '300750', name: '宁德时代', hue: 'aqua', quantity: '1,200 股', marketValue: '322,200.00', pnl: '+58,560.00', pnlPct: 22.21, weight: 25.0 },
      { symbol: '600036', name: '招商银行', hue: 'sky', quantity: '3,200 股', marketValue: '123,584.00', pnl: '-4,896.00', pnlPct: -3.81, weight: 9.6 },
      { symbol: '000858', name: '五粮液', hue: 'lilac', quantity: '600 股', marketValue: '89,016.00', pnl: '+6,372.00', pnlPct: 7.71, weight: 6.9 },
      { symbol: '601318', name: '中国平安', hue: 'lemon', quantity: '1,500 股', marketValue: '78,270.00', pnl: '-9,105.00', pnlPct: -10.42, weight: 6.1 },
      { symbol: '600900', name: '长江电力', hue: 'peach', quantity: '2,500 股', marketValue: '73,590.00', pnl: '+3,240.00', pnlPct: 4.61, weight: 5.7 },
    ],
    transactions: [
      { id: 'cny-1', type: 'buy', title: '买入 招商银行', sub: '600036 · 1,000 股 @ 38.62', amount: '-¥38,620.00', time: '今天 10:42' },
      { id: 'cny-2', type: 'sell', title: '卖出 宁德时代', sub: '300750 · 200 股 @ 268.50', amount: '+¥53,700.00', time: '今天 09:35' },
      { id: 'cny-3', type: 'dividend', title: '分红 长江电力', sub: '600900 · 每 10 股派 8.20 元', amount: '+¥2,050.00', time: '昨天 16:00' },
      { id: 'cny-4', type: 'deposit', title: '银证转入', sub: '招商银行储蓄卡 · 尾号 4821', amount: '+¥100,000.00', time: '12-02 09:12' },
      { id: 'cny-5', type: 'buy', title: '买入 五粮液', sub: '000858 · 200 股 @ 146.90', amount: '-¥29,380.00', time: '12-01 14:28' },
      { id: 'cny-6', type: 'withdraw', title: '银证转出', sub: '招商银行储蓄卡 · 尾号 4821', amount: '-¥20,000.00', time: '11-28 15:06' },
    ],
    topHolding: { symbol: '300750', name: '宁德时代', price: '268.50', change: '+7.47', changePct: '+2.86%', trend: 'up', marketStatus: '今日最佳', points: [261.0, 262.4, 261.8, 263.5, 264.9, 264.2, 266.1, 267.3, 266.8, 268.5] },
    benchmark: { name: '沪深 300', symbol: '000300', price: '3,942.18', change: '+28.64', changePct: '+0.73%', trend: 'up', sparkVariant: 'area', high: '3,948.52', low: '3,908.30', points: [3913, 3908, 3917, 3922, 3919, 3928, 3925, 3934, 3939, 3936, 3942] },
    card: { bank: '招商银行 · 一卡通', network: 'UnionPay', holder: '林清野', number: '6225 8801 3672 4821', expiry: '09/29', balance: '128,460.52', currency: '¥' },
  },
  {
    id: 'global',
    label: '港美股账户',
    currency: 'HK$',
    periods: [
      { id: 'day', label: '日', total: '864,215.80', pnl: '-5,236.40', pnlPct: '-0.60%', trend: 'down', pnlLabel: '今日盈亏', points: [869452, 870180, 868640, 867910, 868720, 866430, 865280, 866050, 864760, 863940, 864216] },
      { id: 'week', label: '周', total: '864,215.80', pnl: '+9,482.15', pnlPct: '+1.11%', trend: 'up', pnlLabel: '本周盈亏', points: [854734, 858920, 862310, 866840, 869452, 864216] },
      { id: 'month', label: '月', total: '864,215.80', pnl: '+31,640.90', pnlPct: '+3.80%', trend: 'up', pnlLabel: '本月盈亏', points: [832575, 836240, 829860, 841520, 848310, 845170, 853960, 858420, 862310, 869452, 864216] },
      { id: 'year', label: '年', total: '864,215.80', pnl: '+142,860.35', pnlPct: '+19.80%', trend: 'up', pnlLabel: '今年盈亏', points: [721355, 738420, 729610, 756280, 781940, 774320, 806150, 832575, 853960, 869452, 864216] },
    ],
    stats: [
      { label: '持仓市值', value: '742,880.00' },
      { label: '可用资金', value: '121,335.80' },
    ],
    allocationTotal: '86.42万',
    allocationLabel: '总资产（港元）',
    assets: [
      { name: '美股科技', value: 38.64, amount: '38.64万', hue: 'periwinkle', delta: '+1.8%' },
      { name: '港股互联网', value: 24.15, amount: '24.15万', hue: 'aqua', delta: '-1.1%' },
      { name: '港股高息', value: 11.5, amount: '11.50万', hue: 'sky', delta: '+0.3%' },
      { name: '现金', value: 12.13, amount: '12.13万', hue: 'lemon' },
    ],
    holdings: [
      { symbol: 'NVDA', name: '英伟达', hue: 'lilac', quantity: '180 股', marketValue: '199,420.00', pnl: '+62,180.00', pnlPct: 45.31, weight: 23.1 },
      { symbol: '00700', name: '腾讯控股', hue: 'aqua', quantity: '400 股', marketValue: '165,040.00', pnl: '+18,640.00', pnlPct: 12.73, weight: 19.1 },
      { symbol: 'AAPL', name: '苹果', hue: 'periwinkle', quantity: '60 股', marketValue: '111,480.00', pnl: '+9,260.00', pnlPct: 9.06, weight: 12.9 },
      { symbol: '00941', name: '中国移动', hue: 'sky', quantity: '1,550 股', marketValue: '115,010.00', pnl: '+4,185.00', pnlPct: 3.78, weight: 13.3 },
      { symbol: '09988', name: '阿里巴巴-W', hue: 'peach', quantity: '900 股', marketValue: '77,715.00', pnl: '-11,340.00', pnlPct: -12.73, weight: 9.0 },
      { symbol: 'TSLA', name: '特斯拉', hue: 'lemon', quantity: '27 股', marketValue: '74,215.00', pnl: '-3,870.00', pnlPct: -4.96, weight: 8.6 },
    ],
    transactions: [
      { id: 'gl-1', type: 'buy', title: '买入 腾讯控股', sub: '00700 · 100 股 @ HK$412.60', amount: '-HK$41,260.00', time: '今天 11:18' },
      { id: 'gl-2', type: 'sell', title: '卖出 特斯拉', sub: 'TSLA · 10 股 @ $352.94', amount: '+$3,529.40', time: '昨天 22:41' },
      { id: 'gl-3', type: 'dividend', title: '派息 中国移动', sub: '00941 · 每股 HK$2.60', amount: '+HK$4,030.00', time: '12-02 16:00' },
      { id: 'gl-4', type: 'buy', title: '买入 英伟达', sub: 'NVDA · 30 股 @ $137.60', amount: '-$4,128.00', time: '12-01 23:05' },
      { id: 'gl-5', type: 'deposit', title: '跨境汇入', sub: '中银香港 · 尾号 7306', amount: '+HK$80,000.00', time: '11-29 10:20' },
      { id: 'gl-6', type: 'sell', title: '卖出 阿里巴巴-W', sub: '09988 · 300 股 @ HK$87.10', amount: '+HK$26,130.00', time: '11-27 14:52' },
    ],
    topHolding: { symbol: 'NVDA', name: '英伟达', price: '142.36', change: '+4.75', changePct: '+3.45%', trend: 'up', marketStatus: '今日最佳', points: [137.6, 138.2, 137.9, 139.1, 140.0, 139.6, 140.8, 141.5, 141.1, 142.36] },
    benchmark: { name: '恒生指数', symbol: 'HSI', price: '19,864.55', change: '-152.38', changePct: '-0.76%', trend: 'down', sparkVariant: 'area', high: '20,048.16', low: '19,802.41', points: [20017, 20048, 20022, 19987, 19963, 19978, 19932, 19904, 19876, 19843, 19865] },
    card: { bank: '中银香港 · 综合理财', network: 'VISA', holder: 'LIN QINGYE', number: '4563 9102 5548 7306', expiry: '03/30', balance: '121,335.80', currency: 'HK$' },
  },
]

function HoldingsTile({
  holdings,
  currency,
  onSelect,
}: {
  holdings: PortfolioHolding[]
  currency: string
  onSelect: (holding: PortfolioHolding) => void
}) {
  return (
    <Tile tone="white" size="l" className="justify-start gap-3">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[17px] leading-[24px] font-bold">持仓明细</span>
        <span className="shrink-0 text-[12px] leading-[16px] text-glaze-n600">
          {holdings.length} 只 · 单位 {currency}
        </span>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_86px_86px] gap-x-2 sm:gap-x-3 px-2.5 text-[12px] leading-[16px] font-semibold text-glaze-n600 sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)_88px]">
        <span>标的 / 持仓</span>
        <span className="text-right">市值</span>
        <span className="text-right">浮动盈亏</span>
        <span className="hidden text-right sm:block">仓位</span>
      </div>

      <ul className="m-0 flex list-none flex-col gap-1 p-0">
        {holdings.map((holding) => {
          const rising = holding.pnlPct >= 0
          const ink = rising ? TREND_HUES.up[700] : TREND_HUES.down[700]
          return (
            <li key={holding.symbol}>
              <button
                type="button"
                onClick={() => onSelect(holding)}
                className="grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_86px_86px] items-center gap-x-2 sm:gap-x-3 rounded-control px-2.5 py-2 text-left outline-none transition-colors hover:bg-glaze-n25 focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500 sm:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)_88px]"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-8 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: `var(--glaze-${holding.hue}-500)` }}
                  />
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate text-[14px] leading-[20px] font-bold text-glaze-n900">{holding.name}</span>
                    <span className="truncate font-glaze-mono text-[12px] leading-[16px] text-glaze-n600">
                      {holding.symbol}
                      <span className="max-sm:hidden"> · {holding.quantity}</span>
                    </span>
                  </span>
                </span>
                <span className="truncate text-right font-glaze-mono text-[14px] leading-[20px] font-bold text-glaze-n900 tabular-nums">
                  {holding.marketValue}
                </span>
                <span className="flex min-w-0 flex-col items-end" style={{ color: ink }}>
                  <span className="truncate font-glaze-mono text-[14px] leading-[20px] font-bold tabular-nums">{holding.pnl}</span>
                  <span className="font-glaze-mono text-[12px] leading-[16px] font-semibold tabular-nums">
                    {rising ? '+' : ''}
                    {holding.pnlPct.toFixed(2)}%
                  </span>
                </span>
                <span className="hidden flex-col items-end gap-1 sm:flex">
                  <span className="font-glaze-mono text-[12px] leading-[16px] font-semibold text-glaze-n900 tabular-nums">
                    {holding.weight.toFixed(1)}%
                  </span>
                  <span className="h-1.5 w-full overflow-hidden rounded-full bg-glaze-n50">
                    <span
                      className="block h-full rounded-full"
                      style={{
                        width: `${Math.min(holding.weight * 2.5, 100)}%`,
                        backgroundColor: `var(--glaze-${holding.hue}-500)`,
                      }}
                    />
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </Tile>
  )
}

export function PortfolioOverviewBlock({
  title = '投资组合总览',
  subtitle,
  accounts = DEFAULT_ACCOUNTS,
  defaultAccount,
  onAccountChange,
  onHoldingSelect,
  onExport,
  className,
  ...props
}: PortfolioOverviewBlockProps) {
  const toast = useToast()
  const [accountId, setAccountId] = React.useState(defaultAccount ?? accounts[0]?.id ?? '')
  const account = accounts.find((item) => item.id === accountId) ?? accounts[0]
  if (!account) return null

  return (
    <section
      data-slot="portfolio-overview-block"
      className={cn('flex flex-col gap-4', className)}
      {...props}
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <span className="font-glaze-display text-[22px] leading-[28px] font-semibold text-glaze-sky-900">{title}</span>
          {subtitle && <span className="text-[14px] leading-[20px] text-glaze-n600">{subtitle}</span>}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SegmentedControl
            size="sm"
            value={account.id}
            onValueChange={(next) => {
              setAccountId(next)
              onAccountChange?.(next)
            }}
            options={accounts.map((item) => ({ value: item.id, label: item.label }))}
          />
          <Button
            size="sm"
            variant="secondary"
            onClick={() => {
              if (onExport) onExport(account.id)
              else toast({ title: '对账单已生成', description: `${account.label} · 近 30 日`, status: 'normal' })
            }}
          >
            <DownloadSimple size={14} weight="bold" />
            <span>导出对账单</span>
          </Button>
        </div>
      </div>

      <Grid>
        <PortfolioSummaryCard
          key={`summary-${account.id}`}
          tone="periwinkle"
          title={`${account.label}总资产`}
          currency={account.currency}
          periods={account.periods}
          stats={account.stats}
          defaultPeriod="day"
        />
        <AssetAllocationCard
          title="资产配置"
          total={account.allocationTotal}
          totalLabel={account.allocationLabel}
          subtitle={`${account.assets.length} 类资产`}
          assets={account.assets}
        />
        <BankCardCard key={`card-${account.id}`} tone="ink" {...account.card} />
        <HoldingsTile
          holdings={account.holdings}
          currency={account.currency}
          onSelect={(holding) => {
            if (onHoldingSelect) onHoldingSelect(holding.symbol)
            else
              toast({
                title: `${holding.name} · ${holding.symbol}`,
                description: `市值 ${account.currency}${holding.marketValue} · 仓位 ${holding.weight.toFixed(1)}%`,
                status: 'info',
              })
          }}
        />
        <TransactionListCard
          title="资金流水"
          subtitle={`近 ${account.transactions.length} 笔`}
          transactions={account.transactions}
        />
        <QuoteCard key={`top-${account.id}`} {...account.topHolding} />
        <QuoteCard key={`bench-${account.id}`} {...account.benchmark} />
      </Grid>
    </section>
  )
}
