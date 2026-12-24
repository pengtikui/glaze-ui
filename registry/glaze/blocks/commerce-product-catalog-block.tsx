import * as React from 'react'
import {
  ArrowCounterClockwiseIcon,
  CheckCircleIcon,
  MagnifyingGlassIcon,
  PackageIcon,
  ProhibitIcon,
  SquaresFourIcon,
  TableIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import PackageFeatureIcon from 'kubai-icons-react/icons/package'
import {
  ActionBar,
  ActionBarActions,
  ActionBarCount,
  ActionBarDismiss,
} from '@/components/ui/action-bar'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'
import { HueTag } from '@/components/ui/hue-tag'
import {
  InlineEdit,
  InlineEditControls,
  InlineEditInput,
  InlineEditPreview,
  type InlineEditCommitEventDetails,
} from '@/components/ui/inline-edit'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { ItemIcon } from '@/components/ui/item-icon'
import { SegmentedControl } from '@/components/ui/segmented-control'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { StatusPill } from '@/components/ui/status-pill'
import { Switch } from '@/components/ui/switch'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import {
  createChangeEventDetails,
  useControllableState,
  type ChangeEventDetails,
} from '@/lib/controllable'
import type { Hue, Status } from '@/lib/tokens'

export interface CommerceProductCatalogBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Block subtitle (shows product and on-sale counts when omitted) */
  subtitle?: string
  /** Products in the catalog; pass it together with onProductsChange to control the list */
  products?: CatalogProduct[]
  /** Products the catalog starts with when it manages the list itself */
  defaultProducts?: CatalogProduct[]
  /** Called with the next list when a price is edited or products are listed or unlisted */
  onProductsChange?: (
    products: CatalogProduct[],
    eventDetails: CommerceProductCatalogBlockChangeEventDetails,
  ) => void
  /** Initial view mode */
  defaultView?: 'grid' | 'table'
  /** Called after a product's unit price changes */
  onPriceChange?: (productId: string, nextPrice: number) => void
  /** Called when one or more products are listed or unlisted */
  onStatusChange?: (productIds: string[], active: boolean) => void
}

/** `item-press` from switches and batch buttons; the other reasons come from the price editor */
export type CommerceProductCatalogBlockChangeEventDetails = ChangeEventDetails<
  'item-press' | 'trigger-press' | 'keyboard' | 'input-blur'
>

export type ProductStockStatus = 'in_stock' | 'low_stock' | 'out_of_stock'

export interface CatalogProduct {
  /** Unique product ID */
  id: string
  /** SKU code */
  sku: string
  /** Product name */
  name: string
  /** Category */
  category: string
  /** Category label color */
  categoryHue: Hue
  /** Unit sale price (CNY) */
  price: number
  /** Current stock count */
  stock: number
  /** Stock status */
  stockStatus: ProductStockStatus
  /** Whether the product is listed for sale */
  active: boolean
  /** Sales in the last 30 days */
  sales30d: number
  /** Last updated time */
  updatedAt: string
}

const DEFAULT_PRODUCTS: CatalogProduct[] = [
  {
    id: 'prod-1',
    sku: 'AUD-4012',
    name: 'AirPulse 降噪头戴耳机',
    category: '音频设备',
    categoryHue: 'periwinkle',
    price: 1299,
    stock: 148,
    stockStatus: 'in_stock',
    active: true,
    sales30d: 426,
    updatedAt: '12 分钟前',
  },
  {
    id: 'prod-2',
    sku: 'DSK-2088',
    name: 'KeyArc 75 矮轴机械键盘',
    category: '桌面外设',
    categoryHue: 'sky',
    price: 699,
    stock: 14,
    stockStatus: 'low_stock',
    active: true,
    sales30d: 312,
    updatedAt: '38 分钟前',
  },
  {
    id: 'prod-3',
    sku: 'HOM-1104',
    name: '陶瓷手冲咖啡壶套装',
    category: '家居好物',
    categoryHue: 'peach',
    price: 368,
    stock: 86,
    stockStatus: 'in_stock',
    active: true,
    sales30d: 184,
    updatedAt: '2 小时前',
  },
  {
    id: 'prod-4',
    sku: 'TRV-5509',
    name: '轻量化 20 寸登机箱',
    category: '出行配件',
    categoryHue: 'mint',
    price: 899,
    stock: 0,
    stockStatus: 'out_of_stock',
    active: false,
    sales30d: 95,
    updatedAt: '昨天',
  },
  {
    id: 'prod-5',
    sku: 'DSK-2103',
    name: '铝合金桌面增高支架',
    category: '桌面外设',
    categoryHue: 'sky',
    price: 259,
    stock: 210,
    stockStatus: 'in_stock',
    active: true,
    sales30d: 518,
    updatedAt: '今天 09:40',
  },
  {
    id: 'prod-6',
    sku: 'AUD-4095',
    name: '桌面监听蓝牙音箱',
    category: '音频设备',
    categoryHue: 'periwinkle',
    price: 1580,
    stock: 9,
    stockStatus: 'low_stock',
    active: false,
    sales30d: 64,
    updatedAt: '3 天前',
  },
]

const STOCK_STATUS_META: Record<ProductStockStatus, { label: string; status: Status }> = {
  in_stock: { label: '库存充足', status: 'normal' },
  low_stock: { label: '低库存', status: 'warning' },
  out_of_stock: { label: '已售罄', status: 'error' },
}

const STOCK_FILTER_ITEMS = [
  { value: 'all', label: '全部库存' },
  { value: 'in_stock', label: '库存充足' },
  { value: 'low_stock', label: '低库存' },
  { value: 'out_of_stock', label: '已售罄' },
]

function parsePriceInput(raw: string): number | null {
  const cleaned = raw.replace(/[¥,\s]/g, '')
  const parsed = Number.parseFloat(cleaned)
  if (!Number.isFinite(parsed) || parsed < 0) return null
  return Math.round(parsed * 100) / 100
}

function formatPrice(price: number): string {
  return `¥${price.toLocaleString('zh-CN')}`
}

export function CommerceProductCatalogBlock({
  title = '商品目录',
  subtitle,
  products: productsProp,
  defaultProducts = DEFAULT_PRODUCTS,
  defaultView = 'grid',
  onProductsChange,
  onPriceChange,
  onStatusChange,
  className,
  ...props
}: CommerceProductCatalogBlockProps) {
  const toast = useToast()
  const [products, setProducts] = useControllableState<
    CatalogProduct[],
    CommerceProductCatalogBlockChangeEventDetails
  >(productsProp, defaultProducts, onProductsChange)
  const [view, setView] = React.useState<'grid' | 'table'>(defaultView)
  const [query, setQuery] = React.useState('')
  const [category, setCategory] = React.useState('all')
  const [stockFilter, setStockFilter] = React.useState('all')
  const [selectedIds, setSelectedIds] = React.useState<string[]>([])

  const categories = React.useMemo(() => {
    const names = Array.from(new Set(products.map((p) => p.category)))
    return [{ value: 'all', label: '全部' }, ...names.map((c) => ({ value: c, label: c }))]
  }, [products])

  const filteredProducts = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter((p) => {
      if (category !== 'all' && p.category !== category) return false
      if (stockFilter !== 'all' && p.stockStatus !== stockFilter) return false
      if (q && !p.name.toLowerCase().includes(q) && !p.sku.toLowerCase().includes(q)) {
        return false
      }
      return true
    })
  }, [products, category, stockFilter, query])

  const activeCount = React.useMemo(
    () => products.filter((p) => p.active).length,
    [products],
  )
  const lowStockCount = React.useMemo(
    () => products.filter((p) => p.stockStatus !== 'in_stock').length,
    [products],
  )

  const visibleSelectedCount = filteredProducts.filter((p) => selectedIds.includes(p.id)).length
  const allVisibleSelected =
    filteredProducts.length > 0 && visibleSelectedCount === filteredProducts.length
  const someVisibleSelected = visibleSelectedCount > 0 && !allVisibleSelected

  const toggleSelect = (id: string, checked: boolean) => {
    setSelectedIds((prev) =>
      checked ? (prev.includes(id) ? prev : [...prev, id]) : prev.filter((item) => item !== id),
    )
  }

  const toggleSelectAllVisible = (checked: boolean) => {
    const visibleIds = filteredProducts.map((p) => p.id)
    setSelectedIds((prev) =>
      checked
        ? Array.from(new Set([...prev, ...visibleIds]))
        : prev.filter((id) => !visibleIds.includes(id)),
    )
  }

  const handlePriceCommit = (
    product: CatalogProduct,
    raw: string,
    commitDetails: InlineEditCommitEventDetails,
  ) => {
    const nextPrice = parsePriceInput(raw)
    if (nextPrice === null) {
      toast({ title: '价格格式无效', description: '请输入大于或等于 0 的数字', status: 'error' })
      return
    }
    if (nextPrice === product.price) return
    const next = products.map((item) =>
      item.id === product.id ? { ...item, price: nextPrice, updatedAt: '刚刚' } : item,
    )
    const eventDetails = createChangeEventDetails(commitDetails.reason, commitDetails.event)
    if (!setProducts(next, eventDetails)) return
    onPriceChange?.(product.id, nextPrice)
    toast({
      title: `已更新「${product.name}」售价`,
      description: `${formatPrice(product.price)} → ${formatPrice(nextPrice)}`,
      status: 'normal',
    })
  }

  const handleSingleStatusToggle = (product: CatalogProduct, nextActive: boolean, event: Event) => {
    const next = products.map((item) =>
      item.id === product.id ? { ...item, active: nextActive, updatedAt: '刚刚' } : item,
    )
    if (!setProducts(next, createChangeEventDetails('item-press', event))) return
    onStatusChange?.([product.id], nextActive)
    toast({
      title: nextActive ? `已上架「${product.name}」` : `已下架「${product.name}」`,
      status: nextActive ? 'normal' : 'info',
    })
  }

  const handleBatchStatus = (nextActive: boolean, event: React.MouseEvent) => {
    if (selectedIds.length === 0) return
    const targetIds = [...selectedIds]
    const next = products.map((item) =>
      targetIds.includes(item.id)
        ? { ...item, active: nextActive, updatedAt: '刚刚' }
        : item,
    )
    if (!setProducts(next, createChangeEventDetails('item-press', event))) return
    onStatusChange?.(targetIds, nextActive)
    toast({
      title: nextActive
        ? `已批量上架 ${targetIds.length} 件商品`
        : `已批量下架 ${targetIds.length} 件商品`,
      status: nextActive ? 'normal' : 'warning',
    })
    setSelectedIds([])
  }

  const hasFilters = query.trim().length > 0 || category !== 'all' || stockFilter !== 'all'

  const resetFilters = () => {
    setQuery('')
    setCategory('all')
    setStockFilter('all')
  }

  const resolvedSubtitle =
    subtitle ?? `${products.length} 件商品 · ${activeCount} 在售 · ${lowStockCount} 库存预警`

  return (
    <section
      data-slot="commerce-product-catalog-block"
      className={cn('flex w-full flex-col gap-5', className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="m-0 font-glaze-display text-xl leading-7 font-semibold tracking-tight text-glaze-n900">
            {title}
          </h2>
          <p className="mt-0.5 mb-0 text-sm text-glaze-n600">{resolvedSubtitle}</p>
        </div>

        <SegmentedControl
          aria-label="切换展示视图"
          size="sm"
          value={view}
          onValueChange={setView}
          options={[
            { value: 'grid', label: '网格', icon: <SquaresFourIcon size={14} weight="bold" /> },
            { value: 'table', label: '表格', icon: <TableIcon size={14} weight="bold" /> },
          ]}
        />
      </div>

      <Tile tone="white" size="f" className="gap-4 p-5">
        <div className="flex flex-wrap items-center gap-3">
          <InputGroup size="sm" className="min-w-56 flex-1">
            <InputGroupAddon>
              <MagnifyingGlassIcon size={15} weight="bold" />
            </InputGroupAddon>
            <InputGroupInput
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索商品名称或 SKU…"
              aria-label="搜索商品"
            />
          </InputGroup>

          <Select
            items={STOCK_FILTER_ITEMS}
            value={stockFilter}
            onValueChange={(next) => setStockFilter(next ?? 'all')}
          >
            <SelectTrigger size="sm" className="w-36" aria-label="筛选库存状态">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STOCK_FILTER_ITEMS.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {hasFilters && (
            <Button variant="ghost" size="sm" onClick={resetFilters}>
              <ArrowCounterClockwiseIcon size={14} weight="bold" />
              <span>重置</span>
            </Button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <SegmentedControl
            aria-label="筛选商品类目"
            size="sm"
            value={category}
            onValueChange={setCategory}
            options={categories}
          />

          <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-glaze-n700 select-none">
            <Checkbox
              checked={allVisibleSelected}
              indeterminate={someVisibleSelected}
              onCheckedChange={(checked) => toggleSelectAllVisible(Boolean(checked))}
            />
            <span>全选当前（{filteredProducts.length}）</span>
          </label>
        </div>
      </Tile>

      <ActionBar open={selectedIds.length > 0} position="inline">
        <ActionBarCount count={selectedIds.length}>
          已选 {selectedIds.length} 件商品
        </ActionBarCount>
        <ActionBarActions>
          <Button size="sm" onClick={(event) => handleBatchStatus(true, event)}>
            <CheckCircleIcon size={14} weight="bold" />
            <span>批量上架</span>
          </Button>
          <Button variant="secondary" size="sm" onClick={(event) => handleBatchStatus(false, event)}>
            <ProhibitIcon size={14} weight="bold" />
            <span>批量下架</span>
          </Button>
          <ActionBarDismiss onClick={() => setSelectedIds([])} />
        </ActionBarActions>
      </ActionBar>

      {filteredProducts.length === 0 ? (
        <Tile tone="white" size="f" className="p-6">
          <EmptyState size="md">
            <EmptyStateIcon hue="periwinkle"><PackageFeatureIcon /></EmptyStateIcon>
            <EmptyStateTitle>没有匹配的商品</EmptyStateTitle>
            <EmptyStateDescription>调整关键词或库存筛选条件后再查看。</EmptyStateDescription>
            <EmptyStateActions>
              <Button variant="secondary" size="sm" onClick={resetFilters}>
                清除筛选
              </Button>
            </EmptyStateActions>
          </EmptyState>
        </Tile>
      ) : view === 'grid' ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product) => {
            const stockMeta = STOCK_STATUS_META[product.stockStatus]
            const isSelected = selectedIds.includes(product.id)
            return (
              <Tile
                key={product.id}
                tone="white"
                className={cn(
                  'min-h-0 justify-between gap-4 p-5 transition-colors',
                  isSelected && 'ring-2 ring-inset ring-glaze-accent-500',
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Checkbox
                      checked={isSelected}
                      aria-label={`选择 ${product.name}`}
                      onCheckedChange={(checked) => toggleSelect(product.id, Boolean(checked))}
                    />
                    <HueTag hue={product.categoryHue} size="sm">
                      {product.category}
                    </HueTag>
                  </div>
                  <StatusPill status={stockMeta.status} size="sm">
                    {stockMeta.label}
                  </StatusPill>
                </div>

                <div className="flex items-start gap-3">
                  <ItemIcon hue={product.categoryHue} size="md">
                    <PackageIcon weight="duotone" />
                  </ItemIcon>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-base font-semibold text-glaze-n900">
                      {product.name}
                    </div>
                    <div className="mt-0.5 flex items-center gap-2 font-glaze-mono text-xs text-glaze-n600">
                      <span>{product.sku}</span>
                      <span>·</span>
                      <span>{product.updatedAt}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-inner bg-glaze-n25 px-3.5 py-2.5">
                  <div>
                    <div className="text-2xs font-medium text-glaze-n600">售价（点击修改）</div>
                    <InlineEdit
                      value={String(product.price)}
                      onValueCommitted={(val, eventDetails) => handlePriceCommit(product, val, eventDetails)}
                      className="mt-0.5"
                    >
                      <InlineEditPreview className="px-1.5 py-0.5 font-glaze-display text-xl font-semibold text-glaze-n900 tabular-nums">
                        {formatPrice(product.price)}
                      </InlineEditPreview>
                      <InlineEditInput
                        aria-label={`${product.name} 售价`}
                        className="w-24 font-glaze-mono text-base font-semibold tabular-nums"
                      />
                      <InlineEditControls />
                    </InlineEdit>
                  </div>

                  <div className="text-right tabular-nums">
                    <div className="text-2xs font-medium text-glaze-n600">库存 / 30日销量</div>
                    <div className="mt-1 font-glaze-mono text-sm font-semibold text-glaze-n900">
                      {product.stock} 件 · {product.sales30d}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-glaze-n600">
                    {product.active ? '在售中' : '草稿 / 已下架'}
                  </span>
                  <Switch
                    size="sm"
                    hue="mint"
                    checked={product.active}
                    aria-label={`切换 ${product.name} 上下架`}
                    onCheckedChange={(checked, eventDetails) =>
                      handleSingleStatusToggle(product, checked, eventDetails.event)
                    }
                  />
                </div>
              </Tile>
            )
          })}
        </div>
      ) : (
        <Tile tone="white" size="f" className="p-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10">
                  <Checkbox
                    checked={allVisibleSelected}
                    indeterminate={someVisibleSelected}
                    aria-label="全选商品"
                    onCheckedChange={(checked) => toggleSelectAllVisible(Boolean(checked))}
                  />
                </TableHead>
                <TableHead>商品 / SKU</TableHead>
                <TableHead>类目</TableHead>
                <TableHead>售价</TableHead>
                <TableHead>库存</TableHead>
                <TableHead className="text-right">30 日销量</TableHead>
                <TableHead className="text-right">在售状态</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => {
                const stockMeta = STOCK_STATUS_META[product.stockStatus]
                const isSelected = selectedIds.includes(product.id)
                return (
                  <TableRow key={product.id} data-state={isSelected ? 'selected' : undefined}>
                    <TableCell>
                      <Checkbox
                        checked={isSelected}
                        aria-label={`选择 ${product.name}`}
                        onCheckedChange={(checked) => toggleSelect(product.id, Boolean(checked))}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <ItemIcon hue={product.categoryHue} size="sm">
                          <PackageIcon weight="duotone" />
                        </ItemIcon>
                        <div className="min-w-0">
                          <div className="truncate font-semibold text-glaze-n900">
                            {product.name}
                          </div>
                          <div className="font-glaze-mono text-xs text-glaze-n600">
                            {product.sku}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <HueTag hue={product.categoryHue} size="sm">
                        {product.category}
                      </HueTag>
                    </TableCell>
                    <TableCell>
                      <InlineEdit
                        value={String(product.price)}
                        onValueCommitted={(val, eventDetails) => handlePriceCommit(product, val, eventDetails)}
                      >
                        <InlineEditPreview className="font-glaze-mono font-bold tabular-nums">
                          {formatPrice(product.price)}
                        </InlineEditPreview>
                        <InlineEditInput
                          aria-label={`${product.name} 售价`}
                          className="w-24 font-glaze-mono text-sm font-semibold"
                        />
                        <InlineEditControls />
                      </InlineEdit>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <StatusPill status={stockMeta.status} size="sm">
                          {stockMeta.label}
                        </StatusPill>
                        <span className="font-glaze-mono text-xs text-glaze-n600">
                          {product.stock}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-glaze-mono font-semibold">
                      {product.sales30d}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="inline-flex items-center gap-2">
                        <span className="text-xs text-glaze-n600">
                          {product.active ? '在售' : '草稿'}
                        </span>
                        <Switch
                          size="sm"
                          hue="mint"
                          checked={product.active}
                          aria-label={`切换 ${product.name} 上下架`}
                          onCheckedChange={(checked, eventDetails) =>
                            handleSingleStatusToggle(product, checked, eventDetails.event)
                          }
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </Tile>
      )}
    </section>
  )
}
