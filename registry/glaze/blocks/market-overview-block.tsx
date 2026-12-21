import * as React from 'react'
import { cn } from 'cn'
import { QuoteCard, type QuoteCardProps } from '@/components/cards/quote-card'
import { MarketMoversCard, type MarketMoversList } from '@/components/cards/market-movers-card'
import { MarketSentimentCard } from '@/components/cards/market-sentiment-card'
import { SectorHeatmapCard, type SectorHeatmapItem } from '@/components/cards/sector-heatmap-card'
import { TickerTapeCard, type TickerTapeItem } from '@/components/cards/ticker-tape-card'
import { Grid } from '@/components/ui/grid'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { TREND_HUES } from '@/lib/tokens'

export interface MarketBreadthBucket {
  /** Change range label, e.g. `Limit up`, `3~5%`, `Flat` */
  label: string
  /** Number of stocks in the range */
  count: number
  /** Direction of the range */
  trend: 'up' | 'down' | 'flat'
}

export interface MarketCapitalFlow {
  /** Sector name */
  name: string
  /** Net main-force inflow; negative means net outflow */
  net: number
}

export interface MarketOverviewData {
  /** Unique market ID */
  id: string
  /** Market name */
  label: string
  /** Trading session status text */
  session: string
  /** Trading session status pill type */
  sessionStatus: 'normal' | 'warning' | 'info'
  /** Key index quote cards */
  indices: Omit<QuoteCardProps, 'tone'>[]
  /** Market sentiment indicators */
  sentiment: { score: number; label: string; yesterday: number; lastWeek: number }
  /** Sector change heatmap data */
  sectors: SectorHeatmapItem[]
  /** Top gainers/losers lists */
  movers: MarketMoversList[]
  /** Advance/decline distribution */
  breadth: MarketBreadthBucket[]
  /** Sector fund flow data */
  flows: MarketCapitalFlow[]
  /** Fund flow amount unit */
  flowUnit: string
}

export interface MarketOverviewBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Subtitle */
  subtitle?: string
  /** Switchable market datasets */
  markets?: MarketOverviewData[]
  /** Initially selected market ID */
  defaultMarket?: string
  /** Top scrolling ticker data; pass an empty array to hide */
  ticker?: TickerTapeItem[]
  /** Called when the market changes */
  onMarketChange?: (id: string) => void
  /** Called when a ticker or leaderboard symbol is clicked */
  onSymbolSelect?: (symbol: string) => void
}

const UP = TREND_HUES.up[500]
const DOWN = TREND_HUES.down[500]
const FLAT = 'var(--glaze-n300)'
const TREND_COLOR = { up: UP, down: DOWN, flat: FLAT }

const DEFAULT_TICKER: TickerTapeItem[] = [
  { symbol: '000001', name: '上证指数', price: '3,286.41', changePct: 0.62 },
  { symbol: '399001', name: '深证成指', price: '10,512.76', changePct: 0.94 },
  { symbol: '399006', name: '创业板指', price: '2,198.33', changePct: 1.38 },
  { symbol: 'HSI', name: '恒生指数', price: '19,864.55', changePct: -0.76 },
  { symbol: 'HSTECH', name: '恒生科技', price: '4,472.18', changePct: -1.12 },
  { symbol: 'IXIC', name: '纳斯达克', price: '19,480.91', changePct: 0.83 },
  { symbol: 'SPX', name: '标普 500', price: '6,049.88', changePct: 0.24 },
  { symbol: 'USDCNH', name: '美元/离岸人民币', price: '7.2684', changePct: 0 },
  { symbol: 'XAU', name: '现货黄金', price: '2,648.30', changePct: 0.41 },
]

const DEFAULT_MARKETS: MarketOverviewData[] = [
  {
    id: 'cn',
    label: '沪深',
    session: '交易中 · 14:32',
    sessionStatus: 'normal',
    indices: [
      { name: '上证指数', symbol: '000001', price: '3,286.41', change: '+20.26', changePct: '+0.62%', trend: 'up', sparkVariant: 'area', high: '3,291.08', low: '3,262.75', points: [3266, 3263, 3269, 3272, 3270, 3276, 3274, 3280, 3283, 3281, 3286] },
      { name: '深证成指', symbol: '399001', price: '10,512.76', change: '+97.84', changePct: '+0.94%', trend: 'up', sparkVariant: 'area', high: '10,528.30', low: '10,402.16', points: [10415, 10402, 10431, 10448, 10440, 10467, 10459, 10486, 10501, 10495, 10513] },
      { name: '创业板指', symbol: '399006', price: '2,198.33', change: '+29.92', changePct: '+1.38%', trend: 'up', sparkVariant: 'area', high: '2,203.57', low: '2,164.20', points: [2168, 2164, 2172, 2179, 2176, 2184, 2181, 2190, 2195, 2193, 2198] },
    ],
    sentiment: { score: 68, label: '贪婪', yesterday: 62, lastWeek: 74 },
    sectors: [
      { name: '半导体', changePct: 3.42, weight: 2 },
      { name: '白酒', changePct: 1.86, weight: 2 },
      { name: '新能源车', changePct: -2.18 },
      { name: '银行', changePct: 0.42 },
      { name: '人工智能', changePct: 2.65 },
      { name: '医药生物', changePct: -0.87 },
      { name: '证券', changePct: 1.24 },
      { name: '煤炭', changePct: -1.52 },
      { name: '房地产', changePct: -3.05 },
      { name: '军工', changePct: 0.76 },
    ],
    movers: [
      {
        id: 'gainers',
        label: '涨幅榜',
        items: [
          { symbol: '688981', name: '中芯国际', price: '98.36', changePct: 12.48 },
          { symbol: '300750', name: '宁德时代', price: '268.40', changePct: 7.92 },
          { symbol: '002594', name: '比亚迪', price: '312.85', changePct: 6.35 },
          { symbol: '601138', name: '工业富联', price: '24.18', changePct: 5.87 },
          { symbol: '300308', name: '中际旭创', price: '142.60', changePct: 5.21 },
          { symbol: '002475', name: '立讯精密', price: '41.75', changePct: 4.66 },
        ],
      },
      {
        id: 'losers',
        label: '跌幅榜',
        items: [
          { symbol: '601012', name: '隆基绿能', price: '16.82', changePct: -6.74 },
          { symbol: '000002', name: '万科A', price: '7.35', changePct: -5.18 },
          { symbol: '600276', name: '恒瑞医药', price: '46.90', changePct: -4.25 },
          { symbol: '601888', name: '中国中免', price: '68.14', changePct: -3.96 },
          { symbol: '300059', name: '东方财富', price: '22.47', changePct: -3.12 },
          { symbol: '601318', name: '中国平安', price: '52.08', changePct: -2.34 },
        ],
      },
    ],
    breadth: [
      { label: '涨停', count: 86, trend: 'up' },
      { label: '>7%', count: 214, trend: 'up' },
      { label: '5~7%', count: 392, trend: 'up' },
      { label: '3~5%', count: 768, trend: 'up' },
      { label: '0~3%', count: 1952, trend: 'up' },
      { label: '平', count: 186, trend: 'flat' },
      { label: '0~-3%', count: 1108, trend: 'down' },
      { label: '-3~-5%', count: 284, trend: 'down' },
      { label: '-5~-7%', count: 96, trend: 'down' },
      { label: '<-7%', count: 31, trend: 'down' },
      { label: '跌停', count: 5, trend: 'down' },
    ],
    flows: [
      { name: '半导体', net: 86.4 },
      { name: '人工智能', net: 52.8 },
      { name: '白酒', net: 31.5 },
      { name: '证券', net: 18.2 },
      { name: '医药生物', net: -14.6 },
      { name: '新能源车', net: -38.9 },
      { name: '房地产', net: -45.3 },
    ],
    flowUnit: '亿',
  },
  {
    id: 'hk',
    label: '港股',
    session: '交易中 · 14:32',
    sessionStatus: 'normal',
    indices: [
      { name: '恒生指数', symbol: 'HSI', price: '19,864.55', change: '-152.38', changePct: '-0.76%', trend: 'down', sparkVariant: 'area', high: '20,048.16', low: '19,802.41', points: [20017, 20048, 20022, 19987, 19963, 19978, 19932, 19904, 19876, 19843, 19865] },
      { name: '恒生科技', symbol: 'HSTECH', price: '4,472.18', change: '-50.66', changePct: '-1.12%', trend: 'down', sparkVariant: 'area', high: '4,538.92', low: '4,451.07', points: [4523, 4539, 4528, 4510, 4497, 4502, 4484, 4470, 4458, 4451, 4472] },
      { name: '国企指数', symbol: 'HSCEI', price: '7,128.40', change: '-31.94', changePct: '-0.45%', trend: 'down', sparkVariant: 'area', high: '7,186.25', low: '7,102.63', points: [7160, 7186, 7172, 7158, 7149, 7153, 7136, 7121, 7110, 7103, 7128] },
    ],
    sentiment: { score: 41, label: '偏恐惧', yesterday: 46, lastWeek: 52 },
    sectors: [
      { name: '互联网', changePct: -1.42, weight: 2 },
      { name: '内银', changePct: 0.58, weight: 2 },
      { name: '生物科技', changePct: -2.36 },
      { name: '电讯', changePct: 0.84 },
      { name: '汽车', changePct: 1.92 },
      { name: '内房', changePct: -3.18 },
      { name: '博彩', changePct: -0.66 },
      { name: '石油', changePct: 1.15 },
      { name: '保险', changePct: -1.05 },
      { name: '消费', changePct: 0.27 },
    ],
    movers: [
      {
        id: 'gainers',
        label: '涨幅榜',
        items: [
          { symbol: '01810', name: '小米集团-W', price: '28.45', changePct: 3.12 },
          { symbol: '03690', name: '美团-W', price: '168.90', changePct: 2.37 },
          { symbol: '01211', name: '比亚迪股份', price: '276.80', changePct: 2.05 },
          { symbol: '00700', name: '腾讯控股', price: '412.60', changePct: 1.08 },
          { symbol: '00883', name: '中国海洋石油', price: '18.62', changePct: 0.97 },
          { symbol: '00939', name: '建设银行', price: '6.14', changePct: 0.66 },
        ],
      },
      {
        id: 'losers',
        label: '跌幅榜',
        items: [
          { symbol: '02269', name: '药明生物', price: '15.84', changePct: -4.92 },
          { symbol: '00960', name: '龙湖集团', price: '10.26', changePct: -3.75 },
          { symbol: '09618', name: '京东集团-SW', price: '138.40', changePct: -2.61 },
          { symbol: '09988', name: '阿里巴巴-W', price: '86.35', changePct: -1.63 },
          { symbol: '02318', name: '中国平安', price: '46.85', changePct: -1.05 },
          { symbol: '00941', name: '中国移动', price: '74.20', changePct: -0.27 },
        ],
      },
    ],
    breadth: [
      { label: '>7%', count: 38, trend: 'up' },
      { label: '5~7%', count: 64, trend: 'up' },
      { label: '3~5%', count: 142, trend: 'up' },
      { label: '0~3%', count: 586, trend: 'up' },
      { label: '平', count: 402, trend: 'flat' },
      { label: '0~-3%', count: 948, trend: 'down' },
      { label: '-3~-5%', count: 236, trend: 'down' },
      { label: '-5~-7%', count: 88, trend: 'down' },
      { label: '<-7%', count: 47, trend: 'down' },
    ],
    flows: [
      { name: '汽车', net: 12.6 },
      { name: '内银', net: 9.4 },
      { name: '石油', net: 6.8 },
      { name: '电讯', net: 3.1 },
      { name: '保险', net: -5.7 },
      { name: '互联网', net: -21.3 },
      { name: '内房', net: -8.2 },
    ],
    flowUnit: '亿港元',
  },
  {
    id: 'us',
    label: '美股',
    session: '已收盘 · 美东 16:00',
    sessionStatus: 'info',
    indices: [
      { name: '纳斯达克', symbol: 'IXIC', price: '19,480.91', change: '+160.36', changePct: '+0.83%', trend: 'up', sparkVariant: 'area', high: '19,512.44', low: '19,301.20', points: [19320, 19301, 19342, 19368, 19355, 19402, 19391, 19436, 19458, 19447, 19481] },
      { name: '标普 500', symbol: 'SPX', price: '6,049.88', change: '+14.48', changePct: '+0.24%', trend: 'up', sparkVariant: 'area', high: '6,058.21', low: '6,026.37', points: [6035, 6026, 6031, 6040, 6037, 6044, 6039, 6047, 6052, 6046, 6050] },
      { name: '道琼斯', symbol: 'DJI', price: '44,705.53', change: '-76.47', changePct: '-0.17%', trend: 'down', sparkVariant: 'area', high: '44,852.10', low: '44,618.92', points: [44782, 44852, 44810, 44768, 44741, 44756, 44702, 44660, 44619, 44688, 44706] },
    ],
    sentiment: { score: 57, label: '中性偏贪婪', yesterday: 55, lastWeek: 49 },
    sectors: [
      { name: '半导体', changePct: 2.84, weight: 2 },
      { name: '软件', changePct: 1.12, weight: 2 },
      { name: '能源', changePct: -1.36 },
      { name: '银行', changePct: 0.31 },
      { name: '电动车', changePct: -2.14 },
      { name: '生物科技', changePct: 0.92 },
      { name: '零售', changePct: 0.48 },
      { name: '航空', changePct: -0.74 },
      { name: '公用事业', changePct: -0.22 },
      { name: '媒体', changePct: 1.57 },
    ],
    movers: [
      {
        id: 'gainers',
        label: '涨幅榜',
        items: [
          { symbol: 'NVDA', name: '英伟达', price: '142.36', changePct: 3.45 },
          { symbol: 'AVGO', name: '博通', price: '178.92', changePct: 2.88 },
          { symbol: 'AMZN', name: '亚马逊', price: '214.05', changePct: 1.17 },
          { symbol: 'PDD', name: '拼多多', price: '104.62', changePct: 0.74 },
          { symbol: 'AAPL', name: '苹果', price: '238.72', changePct: 0.58 },
          { symbol: 'META', name: 'Meta', price: '612.40', changePct: 0.36 },
        ],
      },
      {
        id: 'losers',
        label: '跌幅榜',
        items: [
          { symbol: 'TSLA', name: '特斯拉', price: '352.94', changePct: -2.14 },
          { symbol: 'XOM', name: '埃克森美孚', price: '114.28', changePct: -1.62 },
          { symbol: 'BA', name: '波音', price: '156.73', changePct: -1.18 },
          { symbol: 'DIS', name: '迪士尼', price: '116.05', changePct: -0.84 },
          { symbol: 'MSFT', name: '微软', price: '436.18', changePct: -0.32 },
          { symbol: 'JPM', name: '摩根大通', price: '244.90', changePct: -0.21 },
        ],
      },
    ],
    breadth: [
      { label: '>7%', count: 72, trend: 'up' },
      { label: '5~7%', count: 118, trend: 'up' },
      { label: '3~5%', count: 304, trend: 'up' },
      { label: '0~3%', count: 2486, trend: 'up' },
      { label: '平', count: 212, trend: 'flat' },
      { label: '0~-3%', count: 1942, trend: 'down' },
      { label: '-3~-5%', count: 268, trend: 'down' },
      { label: '-5~-7%', count: 94, trend: 'down' },
      { label: '<-7%', count: 61, trend: 'down' },
    ],
    flows: [
      { name: '半导体', net: 42.5 },
      { name: '软件', net: 18.6 },
      { name: '媒体', net: 9.2 },
      { name: '生物科技', net: 4.4 },
      { name: '航空', net: -3.8 },
      { name: '能源', net: -12.7 },
      { name: '电动车', net: -26.1 },
    ],
    flowUnit: '亿美元',
  },
]

function BreadthTile({ buckets }: { buckets: MarketBreadthBucket[] }) {
  const peak = Math.max(...buckets.map((b) => b.count), 1)
  const total = (trend: MarketBreadthBucket['trend']) =>
    buckets.filter((b) => b.trend === trend).reduce((sum, b) => sum + b.count, 0)
  const legend = [
    { label: '上涨', value: total('up'), color: UP },
    { label: '平盘', value: total('flat'), color: FLAT },
    { label: '下跌', value: total('down'), color: DOWN },
  ]

  return (
    <Tile tone="white" size="w" className="justify-between gap-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <span className="text-[17px] font-bold">涨跌分布</span>
        <div className="flex items-center gap-3 text-[12px] text-glaze-n700">
          {legend.map((item) => (
            <span key={item.label} className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
              {item.label}
              <span className="font-glaze-mono font-bold text-glaze-n900 tabular-nums">
                {item.value.toLocaleString('zh-CN')}
              </span>
            </span>
          ))}
        </div>
      </div>

      <div
        role="img"
        aria-label={`涨跌家数分布：${legend.map((item) => `${item.label} ${item.value} 家`).join('，')}`}
        className="flex h-[104px] items-end gap-1.5"
      >
        {buckets.map((bucket) => (
          <div key={bucket.label} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1">
            <span className="font-glaze-mono text-[12px] leading-[16px] font-semibold text-glaze-n700 tabular-nums">
              {bucket.count}
            </span>
            <span
              className="w-full rounded-t-[6px] rounded-b-[2px]"
              style={{
                height: `${Math.max((bucket.count / peak) * 68, 3)}px`,
                backgroundColor: TREND_COLOR[bucket.trend],
              }}
            />
            <span className="w-full truncate text-center text-[12px] leading-[16px] text-glaze-n600">{bucket.label}</span>
          </div>
        ))}
      </div>
    </Tile>
  )
}

function FlowTile({ flows, unit }: { flows: MarketCapitalFlow[]; unit: string }) {
  const peak = Math.max(...flows.map((f) => Math.abs(f.net)), 1)
  const net = flows.reduce((sum, f) => sum + f.net, 0)
  const signed = (value: number) => `${value > 0 ? '+' : ''}${value.toFixed(1)}`

  return (
    <Tile tone="white" size="t" className="justify-start gap-3.5">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[17px] font-bold">资金流向</span>
        <span className="shrink-0 text-[12px] text-glaze-n600">{unit}</span>
      </div>

      <ul className="m-0 flex flex-1 list-none flex-col gap-3 p-0">
        {flows.map((flow) => {
          const inflow = flow.net >= 0
          const width = `${(Math.abs(flow.net) / peak) * 50}%`
          return (
            <li key={flow.name} className="flex flex-col gap-1">
              <div className="flex items-baseline justify-between gap-2 text-[14px] leading-[20px]">
                <span className="truncate font-semibold">{flow.name}</span>
                <span
                  className="shrink-0 font-glaze-mono font-bold tabular-nums"
                  style={{ color: inflow ? TREND_HUES.up[700] : TREND_HUES.down[700] }}
                >
                  {signed(flow.net)}
                </span>
              </div>
              <div className="relative h-2 rounded-full bg-glaze-n50">
                <span className="absolute inset-y-0 left-1/2 w-px bg-glaze-n300" />
                <span
                  className="absolute inset-y-0 rounded-full"
                  style={{
                    width,
                    backgroundColor: inflow ? UP : DOWN,
                    ...(inflow ? { left: '50%' } : { right: '50%' }),
                  }}
                />
              </div>
            </li>
          )
        })}
      </ul>

      <div className="flex items-baseline justify-between gap-2 rounded-control bg-glaze-n25 px-3 py-2.5">
        <span className="text-[12px] leading-[16px] text-glaze-n700">主力净流入</span>
        <span
          className="font-glaze-display text-[17px] leading-[24px] font-semibold tabular-nums"
          style={{ color: net >= 0 ? TREND_HUES.up[700] : TREND_HUES.down[700] }}
        >
          {signed(net)}
        </span>
      </div>
    </Tile>
  )
}

export function MarketOverviewBlock({
  title = '市场总览',
  subtitle,
  markets = DEFAULT_MARKETS,
  defaultMarket,
  ticker = DEFAULT_TICKER,
  onMarketChange,
  onSymbolSelect,
  className,
  ...props
}: MarketOverviewBlockProps) {
  const toast = useToast()
  const [marketId, setMarketId] = React.useState(defaultMarket ?? markets[0]?.id ?? '')
  const market = markets.find((item) => item.id === marketId) ?? markets[0]
  if (!market) return null

  const select = (symbol: string) => {
    if (onSymbolSelect) onSymbolSelect(symbol)
    else toast({ title: `已选中 ${symbol}`, status: 'info' })
  }

  return (
    <section
      data-slot="market-overview-block"
      className={cn('flex flex-col gap-4', className)}
      {...props}
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <span className="font-glaze-display text-[22px] leading-[28px] font-semibold text-glaze-sky-900">{title}</span>
          {subtitle && <span className="text-[14px] leading-[20px] text-glaze-n600">{subtitle}</span>}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <StatusPill status={market.sessionStatus}>{market.session}</StatusPill>
          <SegmentedControl
            size="sm"
            value={market.id}
            onValueChange={(next) => {
              setMarketId(next)
              onMarketChange?.(next)
            }}
            options={markets.map((item) => ({ value: item.id, label: item.label }))}
          />
        </div>
      </div>

      <Grid>
        {ticker.length > 0 && <TickerTapeCard items={ticker} onSelect={select} />}
        {market.indices.map((index) => (
          <QuoteCard key={`${market.id}-${index.symbol}`} {...index} />
        ))}
        <MarketSentimentCard
          title={`${market.label}情绪`}
          score={market.sentiment.score}
          label={market.sentiment.label}
          yesterday={market.sentiment.yesterday}
          lastWeek={market.sentiment.lastWeek}
        />
        <SectorHeatmapCard title="板块涨跌" sectors={market.sectors} />
        <MarketMoversCard key={`movers-${market.id}`} title={`${market.label}涨跌榜`} lists={market.movers} onSelect={select} />
        <FlowTile flows={market.flows} unit={market.flowUnit} />
        <BreadthTile buckets={market.breadth} />
      </Grid>
    </section>
  )
}
