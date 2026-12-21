import * as React from 'react'
import { cn } from 'cn'
import {
  createGlazeColumnHelper,
  DataTable,
  DataTableColumnToggle,
  DataTableDescription,
  DataTableFacetFilter,
  DataTableHeader,
  DataTablePagination,
  DataTableResetFilters,
  DataTableSearch,
  DataTableTitle,
  DataTableToolbar,
  useDataTable,
  type DataTableColumnDef,
} from '@/components/ui/data-table'
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'
import { HueTag } from '@/components/ui/hue-tag'
import { SparkChart } from '@/components/ui/spark-chart'
import { rebaseSeries } from '@/lib/finance'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TREND_HUES, type Hue, type TileTone } from '@/lib/tokens'

export interface ScreenerStock {
  symbol: string
  name: string
  /** Sector / board name; also drives the tag colour and the quick filter tabs. */
  sector: string
  price: number
  /** Signed percentage change (e.g. `2.35` → `+2.35%`). */
  changePct: number
  /** Pre-formatted volume, e.g. `32.8K lots`. */
  volume: string
  /** Pre-formatted market cap, e.g. `2.12T`. */
  marketCap: string
  /** Price / earnings ratio; `null` renders a dash (loss-making). */
  pe: number | null
  /** Recent closes for the 7-day sparkline. */
  points: number[]
}

export interface StockScreenerCardProps extends CardTileProps {
  title: string
  subtitle?: string
  stocks: ScreenerStock[]
  /** Makes rows clickable and reports the stock symbol. */
  onSelect?: (symbol: string) => void
  /** Rows per page; pagination appears once there are more stocks (default 8). */
  pageSize?: number
  /** Decimal places for the price column (default 2). */
  precision?: number
  /** White and pastel tones are supported; the table primitive is not designed for deep tones. */
  tone?: TileTone
}

// Mint / coral are reserved for the rise / fall colours (TREND_HUES), so sectors cycle through the rest.
const SECTOR_HUES: Hue[] = ['periwinkle', 'aqua', 'peach', 'lilac', 'sky', 'rose', 'lemon']
const MAX_SECTOR_TABS = 6

const columnHelper = createGlazeColumnHelper<ScreenerStock>()

export function StockScreenerCard({
  title,
  subtitle,
  stocks,
  onSelect,
  pageSize = 8,
  precision = 2,
  tone = 'white',
  size = 'f',
  className,
  ...props
}: StockScreenerCardProps) {
  const sectors = React.useMemo(
    () => Array.from(new Set(stocks.map((s) => s.sector))),
    [stocks],
  )

  const columns = React.useMemo(
    () =>
      [
        columnHelper.accessor((row) => `${row.symbol} ${row.name}`, {
          id: 'symbol',
          header: '代码 / 名称',
          meta: { label: '代码 / 名称' },
          cell: (ctx) => (
            <span className="flex min-w-28 flex-col">
              <span className="font-glaze-mono text-sm font-semibold text-(--tile-ink)">
                {ctx.row.original.symbol}
              </span>
              <span className="text-xs text-(--tile-soft)">{ctx.row.original.name}</span>
            </span>
          ),
        }),
        columnHelper.accessor('sector', {
          header: '板块',
          meta: { label: '板块' },
          filterFn: 'equalsString',
          enableSorting: false,
          cell: (ctx) => {
            const index = Math.max(0, sectors.indexOf(ctx.getValue()))
            return (
              <HueTag hue={SECTOR_HUES[index % SECTOR_HUES.length]} size="sm">
                {ctx.getValue()}
              </HueTag>
            )
          },
        }),
        columnHelper.accessor('price', {
          header: '现价',
          meta: { label: '现价', numeric: true },
          enableGlobalFilter: false,
          cell: (ctx) => (
            <span className="font-semibold text-(--tile-ink)">
              {ctx.getValue().toLocaleString('en-US', {
                minimumFractionDigits: precision,
                maximumFractionDigits: precision,
              })}
            </span>
          ),
        }),
        columnHelper.accessor('changePct', {
          header: '涨跌幅',
          meta: { label: '涨跌幅', numeric: true },
          enableGlobalFilter: false,
          cell: (ctx) => {
            const pct = ctx.getValue()
            return (
              <span
                className="font-medium tabular-nums"
                style={{
                  color:
                    pct > 0
                      ? TREND_HUES.up[700]
                      : pct < 0
                        ? TREND_HUES.down[700]
                        : 'var(--glaze-n600)',
                }}
              >{`${pct > 0 ? '+' : ''}${pct.toFixed(2)}%`}</span>
            )
          },
        }),
        columnHelper.accessor('volume', {
          header: '成交量',
          meta: { label: '成交量', align: 'right' },
          enableSorting: false,
          enableGlobalFilter: false,
          cell: (ctx) => <span className="whitespace-nowrap text-(--tile-soft)">{ctx.getValue()}</span>,
        }),
        columnHelper.accessor('marketCap', {
          header: '总市值',
          meta: { label: '总市值', align: 'right' },
          enableSorting: false,
          enableGlobalFilter: false,
          cell: (ctx) => <span className="whitespace-nowrap text-(--tile-soft)">{ctx.getValue()}</span>,
        }),
        columnHelper.accessor('pe', {
          header: '市盈率',
          meta: { label: '市盈率', numeric: true },
          enableGlobalFilter: false,
          sortFn: 'basic',
          cell: (ctx) => {
            const pe = ctx.getValue()
            return pe === null ? (
              <span className="text-(--tile-soft)">—</span>
            ) : (
              <span className="text-(--tile-soft)">{pe.toFixed(1)}</span>
            )
          },
        }),
        columnHelper.display({
          id: 'trend',
          header: '近 7 日',
          meta: { label: '近 7 日', align: 'right' },
          cell: (ctx) => {
            const points = ctx.row.original.points
            const rising = points.length < 2 || points[points.length - 1] >= points[0]
            return (
              <span aria-hidden="true" className="ml-auto block w-24">
                <SparkChart
                  data={rebaseSeries(points).data}
                  variant="line"
                  color={rising ? TREND_HUES.up[500] : TREND_HUES.down[500]}
                  strokeWidth={2}
                  className="h-7"
                  showTooltip={false}
                  tone={tone}
                />
              </span>
            )
          },
        }),
      ] as DataTableColumnDef<ScreenerStock, unknown>[],
    [sectors, precision, tone],
  )

  const table = useDataTable({
    data: stocks,
    columns,
    getRowId: (row) => row.symbol,
    initialState: {
      sorting: [{ id: 'changePct', desc: true }],
      pagination: { pageIndex: 0, pageSize },
    },
  })

  return (
    <Tile size={size} tone={tone} className={cn('min-w-0 justify-start gap-4 sm:px-7', className)} data-slot="stock-screener-card" {...props}>
      <DataTableHeader>
        <DataTableTitle>{title}</DataTableTitle>
        {subtitle && <DataTableDescription>{subtitle}</DataTableDescription>}
      </DataTableHeader>
      <DataTableToolbar>
        <DataTableSearch table={table} placeholder="搜索代码 / 名称…" />
        {sectors.length > 1 && (
          <DataTableFacetFilter
            table={table}
            columnId="sector"
            allLabel="全部板块"
            aria-label="板块筛选"
            options={sectors
              .slice(0, MAX_SECTOR_TABS)
              .map((sector) => ({ value: sector, label: sector }))}
          />
        )}
        <DataTableResetFilters table={table} />
        <div className="ml-auto flex items-center gap-2">
          <DataTableColumnToggle table={table} />
        </div>
      </DataTableToolbar>
      <DataTable
        table={table}
        className="min-w-[860px]"
        onRowClick={onSelect ? (row) => onSelect(row.symbol) : undefined}
        empty={
          <EmptyState size="sm">
            <EmptyStateIcon hue="accent" />
            <EmptyStateTitle>没有匹配的股票</EmptyStateTitle>
            <EmptyStateDescription>换个代码、名称或板块再试试。</EmptyStateDescription>
            <EmptyStateActions>
              <DataTableResetFilters table={table} />
            </EmptyStateActions>
          </EmptyState>
        }
      />
      {stocks.length > pageSize && <DataTablePagination table={table} />}
    </Tile>
  )
}
