import * as React from 'react'
import { ChartLineUp, Funnel, MagnifyingGlass, Notebook, Swap } from '@phosphor-icons/react'
import { FinancePnlJournalBlock } from '@/components/blocks/finance-pnl-journal-block'
import { MarketOverviewBlock } from '@/components/blocks/market-overview-block'
import { StockTradingBlock, type TradingInstrument } from '@/components/blocks/stock-trading-block'
import { StockScreenerCard, type ScreenerStock } from '@/components/cards/stock-screener-card'
import { TickerTapeCard, type TickerTapeItem } from '@/components/cards/ticker-tape-card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { HueTag } from '@/components/ui/hue-tag'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { TILE_THEMES, TREND_HUES } from '@/lib/tokens'

interface TerminalStock extends TradingInstrument {
  sector: string
  volume: string
  marketCap: string
  pe: number | null
}

const stock = (
  symbol: string,
  name: string,
  sector: string,
  price: number,
  changePct: number,
  volume: string,
  marketCap: string,
  pe: number | null,
  groups: string[],
  holding = 0,
): TerminalStock => ({ symbol, name, sector, price, changePct, volume, marketCap, pe, groups, holding })

const STOCKS: TerminalStock[] = [
  stock('600519', '贵州茅台', '白酒', 1688.2, 1.24, '3.28万手', '2.12万亿', 24.6, ['holding', 'watch'], 200),
  stock('300750', '宁德时代', '新能源', 268.5, 2.86, '42.1万手', '1.18万亿', 22.3, ['holding', 'hot'], 1200),
  stock('600036', '招商银行', '银行', 38.62, -0.44, '58.3万手', '9,740亿', 6.7, ['holding'], 3200),
  stock('601318', '中国平安', '金融', 52.18, -1.36, '46.8万手', '9,502亿', 8.4, ['holding'], 1500),
  stock('000858', '五粮液', '白酒', 148.36, 0.82, '18.6万手', '5,758亿', 17.9, ['holding'], 600),
  stock('600900', '长江电力', '公用事业', 28.94, 0.21, '32.4万手', '7,081亿', 21.5, ['holding'], 2500),
  stock('002594', '比亚迪', '新能源', 312.4, 0.92, '21.7万手', '9,092亿', 26.8, ['watch']),
  stock('688981', '中芯国际', '半导体', 96.75, 4.12, '67.9万手', '7,718亿', 148.5, ['watch']),
  stock('002371', '北方华创', '半导体', 428.6, 3.05, '9.84万手', '2,286亿', 41.2, ['watch']),
  stock('300760', '迈瑞医疗', '医药', 262.18, 0, '6.12万手', '3,179亿', 25.1, ['watch']),
  stock('601398', '工商银行', '银行', 6.28, 0.32, '214万手', '2.24万亿', 6.2, ['watch']),
  stock('300308', '中际旭创', '半导体', 142.6, 5.21, '38.2万手', '1,584亿', 32.6, ['hot']),
  stock('601012', '隆基绿能', '新能源', 18.42, -2.38, '96.4万手', '1,396亿', null, ['hot']),
  stock('600276', '恒瑞医药', '医药', 47.93, -1.16, '31.5万手', '3,057亿', 56.4, ['hot']),
  stock('688235', '百济神州', '医药', 176.3, 1.87, '4.37万手', '2,412亿', null, ['hot']),
  stock('601888', '中国中免', '消费', 68.14, -3.96, '27.3万手', '1,410亿', 23.8, ['hot']),
]

const STOCK_MAP = new Map(STOCKS.map((item) => [item.symbol, item]))

/** Seven closes drifting toward today's price, so the screener sparkline agrees with the day change. */
function weekPoints(item: TerminalStock): number[] {
  const swing = item.price * (item.changePct / 100) * 2.4
  const wobble = [0.18, -0.12, 0.26, 0.04, 0.3, -0.08, 0]
  return wobble.map((w, i) => {
    const progress = i / (wobble.length - 1)
    const noise = (Math.abs(swing) * 0.6 + item.price * 0.004) * w
    return Math.round((item.price - swing * (1 - progress) + noise) * 100) / 100
  })
}

const SCREENER_STOCKS: ScreenerStock[] = STOCKS.map((item) => ({
  symbol: item.symbol,
  name: item.name,
  sector: item.sector,
  price: item.price,
  changePct: item.changePct,
  volume: item.volume,
  marketCap: item.marketCap,
  pe: item.pe,
  points: weekPoints(item),
}))

const TICKER: TickerTapeItem[] = [
  { symbol: '000001', name: '上证指数', price: '3,286.41', changePct: 0.62 },
  { symbol: '399001', name: '深证成指', price: '10,512.76', changePct: 0.94 },
  { symbol: '399006', name: '创业板指', price: '2,198.33', changePct: 1.38 },
  { symbol: '000300', name: '沪深 300', price: '3,942.18', changePct: 0.73 },
  ...STOCKS.slice(0, 8).map((item) => ({
    symbol: item.symbol,
    name: item.name,
    price: item.price.toFixed(2),
    changePct: item.changePct,
  })),
]

const ACCOUNT_THEME = TILE_THEMES.ink

const ACCOUNT_STATS = [
  { label: '总资产', value: '¥1,286,430.52' },
  { label: '持仓市值', value: '¥1,024,300.00' },
  { label: '仓位', value: '79.6%' },
]

type TerminalView = 'trade' | 'market' | 'screener' | 'journal'

export function StockTerminalPage() {
  const toast = useToast()
  const [view, setView] = React.useState<TerminalView>('trade')
  const [symbol, setSymbol] = React.useState(STOCKS[0].symbol)
  const [query, setQuery] = React.useState('')

  const openSymbol = (next: string) => {
    const target = STOCK_MAP.get(next)
    if (!target) {
      toast({ title: `${next} 暂不能交易`, description: '仅支持沪深 A 股', status: 'warning' })
      return
    }
    setSymbol(next)
    if (view !== 'trade') {
      setView('trade')
      toast({ title: `已切换到 ${target.name}`, description: `${target.symbol} · ${target.sector}`, status: 'info' })
    }
  }

  const search = () => {
    const keyword = query.trim()
    if (!keyword) return
    const match = STOCKS.find((item) => item.symbol === keyword || item.name.includes(keyword))
    if (match) {
      openSymbol(match.symbol)
      setQuery('')
    } else {
      toast({ title: `未找到「${keyword}」`, status: 'warning' })
    }
  }

  return (
    <div className="min-h-screen bg-glaze-canvas text-glaze-n900">
      <div className="mx-auto flex max-w-312 flex-col gap-8 px-4 py-8 sm:px-6 sm:py-10">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="m-0 font-glaze-display text-[32px] leading-[36px] font-semibold tracking-[-0.015em] text-glaze-sky-900 sm:text-[38px] sm:leading-[46px]">
            云帆证券
          </h1>

          <div className="flex flex-wrap items-center gap-3">
            <form
              className="w-full sm:w-[240px]"
              onSubmit={(event) => {
                event.preventDefault()
                search()
              }}
            >
              <InputGroup surface="white" size="sm">
                <InputGroupAddon>
                  <MagnifyingGlass size={16} weight="bold" />
                </InputGroupAddon>
                <InputGroupInput
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="代码或名称"
                  aria-label="搜索标的"
                />
              </InputGroup>
            </form>
            <SegmentedControl
              size="sm"
              value={view}
              onValueChange={setView}
              options={[
                { value: 'trade', label: '交易', icon: <Swap size={14} weight="bold" /> },
                { value: 'market', label: '行情', icon: <ChartLineUp size={14} weight="bold" /> },
                { value: 'screener', label: '选股', icon: <Funnel size={14} weight="bold" /> },
                { value: 'journal', label: '复盘与收益', icon: <Notebook size={14} weight="bold" /> },
              ]}
            />
          </div>
        </header>

        <div className="flex flex-col gap-4 xl:flex-row">
          <div className="flex min-w-0 flex-col xl:flex-1 xl:*:flex-1">
            <TickerTapeCard items={TICKER} label="实时行情" onSelect={openSymbol} />
          </div>
          <Tile tone="ink" className="min-h-0 shrink-0 flex-row flex-wrap items-center justify-start gap-x-5 gap-y-3 px-6 py-4">
            <div className="flex items-center gap-3">
              <Avatar hue="periwinkle" size="sm"><AvatarFallback>林</AvatarFallback></Avatar>
              <div className="flex flex-col">
                <span className="text-[14px] leading-[20px] font-bold">林清野</span>
                <span className="text-[12px] leading-[16px]" style={{ color: ACCOUNT_THEME.soft }}>
                  普通账户 · 8826
                </span>
              </div>
            </div>
            {ACCOUNT_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="text-[12px] leading-[16px]" style={{ color: ACCOUNT_THEME.soft }}>
                  {stat.label}
                </span>
                <span className="font-glaze-mono text-[14px] leading-[20px] font-bold tabular-nums">{stat.value}</span>
              </div>
            ))}
            <div className="flex flex-col">
              <span className="text-[12px] leading-[16px]" style={{ color: ACCOUNT_THEME.soft }}>
                今日盈亏
              </span>
              <span
                className="font-glaze-mono text-[14px] leading-[20px] font-bold tabular-nums"
                style={{ color: TREND_HUES.up[500] }}
              >
                +¥12,480.36
              </span>
            </div>
          </Tile>
        </div>

        {/* The trading desk stays mounted so cash, positions and orders survive view switches. */}
        <div hidden={view !== 'trade'}>
          <StockTradingBlock instruments={STOCKS} defaultSymbol={symbol} onSymbolChange={setSymbol} />
        </div>
        {view === 'market' && <MarketOverviewBlock ticker={[]} onSymbolSelect={openSymbol} />}
        {view === 'screener' && (
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 className="m-0 font-glaze-display text-[22px] leading-[28px] font-semibold text-glaze-sky-900">选股</h2>
              <div className="flex flex-wrap items-center gap-2">
                <HueTag hue="periwinkle" size="sm">
                  沪深 A 股
                </HueTag>
                <StatusPill status="info">{`共 ${SCREENER_STOCKS.length} 只`}</StatusPill>
              </div>
            </div>
            <StockScreenerCard
              title="行情筛选"
              subtitle="沪深两市 · 延时 15 分钟"
              stocks={SCREENER_STOCKS}
              onSelect={openSymbol}
            />
          </div>
        )}
        {view === 'journal' && (
          <FinancePnlJournalBlock
            title="复盘与收益"
            onSelectSymbol={openSymbol}
          />
        )}

        <p className="m-0 text-center text-[12px] leading-[16px] text-glaze-n600">
          模拟行情，不构成投资建议
        </p>
      </div>
    </div>
  )
}
