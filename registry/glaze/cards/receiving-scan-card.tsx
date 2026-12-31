import * as React from 'react'
import { BarcodeIcon, CheckCircleIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface ReceivingScanCardProps extends CardTileProps<'t' | 'l'> {
  /** Delivery number */
  deliveryNo: string
  /** Who sent the goods */
  supplier: string
  /** Lines of the delivery note */
  items: ReceivingItem[]
  /** Called with the counts after every scan */
  onItemsChange?: (items: ReceivingItem[]) => void
  /** Called with the counts when receiving is finished */
  onFinish?: (items: ReceivingItem[]) => void
}

export interface ReceivingItem {
  /** Code printed on the box */
  sku: string
  name: string
  /** Boxes on the delivery note */
  expected: number
  /** Boxes scanned so far */
  received: number
}

/** A handheld scanner types the code and presses Enter, so the field works with one as it is. */
export function ReceivingScanCard({
  deliveryNo,
  supplier,
  items: initial,
  onItemsChange,
  onFinish,
  size = 't',
  tone = 'aqua',
  className,
  ...props
}: ReceivingScanCardProps) {
  const theme = TILE_THEMES[tone]
  const [items, setItems] = React.useState(initial)
  const [code, setCode] = React.useState('')
  const [last, setLast] = React.useState<string | null>(null)
  const [finished, setFinished] = React.useState(false)
  const received = items.reduce((sum, item) => sum + item.received, 0)
  const expected = items.reduce((sum, item) => sum + item.expected, 0)
  const unknown = last !== null && !items.some((item) => item.sku === last)

  const scan = () => {
    const sku = code.trim().toUpperCase()
    if (!sku) return
    setLast(sku)
    setCode('')
    if (!items.some((item) => item.sku === sku)) return
    const next = items.map((item) => (item.sku === sku ? { ...item, received: item.received + 1 } : item))
    setItems(next)
    onItemsChange?.(next)
  }

  return (
    <Tile size={size} tone={tone} data-slot="receiving-scan-card" className={cn('gap-4', className)} {...props}>
      <div className="flex flex-col">
        <span className="truncate text-sm text-(--tile-soft)">{supplier}</span>
        <span className="text-4xl font-bold tracking-tight tabular-nums">
          {received}
          <span className="text-lg font-semibold text-(--tile-soft)"> / {expected} 箱</span>
        </span>
        <span className="truncate font-glaze-mono text-xs text-(--tile-soft)">{deliveryNo}</span>
      </div>

      <div className="flex flex-col gap-1">
        <InputGroup surface={theme.id === 'white' ? 'soft' : 'white'}>
          <InputGroupAddon>
            <BarcodeIcon size={18} aria-hidden />
          </InputGroupAddon>
          <InputGroupInput
            aria-label="箱码"
            placeholder="扫描箱码"
            value={code}
            disabled={finished}
            onChange={(event) => setCode(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') scan()
            }}
          />
        </InputGroup>
        {unknown && (
          <span role="alert" className="px-3 text-xs text-glaze-coral-700">
            {last} 不在这张单上
          </span>
        )}
      </div>

      <ul className="-mx-2 m-0 flex flex-1 list-none flex-col gap-0.5 p-0">
        {items.map((item) => {
          const extra = item.received - item.expected
          return (
            <li key={item.sku} className={cn('flex min-h-12 items-center justify-between gap-2 rounded-control px-2 transition-colors', item.sku === last && 'bg-(--tile-track)')}>
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-sm font-medium">{item.name}</span>
                <span className="truncate font-glaze-mono text-xs text-(--tile-soft)">{item.sku}</span>
              </span>
              <span className={cn('flex shrink-0 items-center gap-1 text-sm tabular-nums', extra > 0 && 'text-glaze-coral-700')}>
                {extra > 0 ? `多 ${extra}` : `${item.received}/${item.expected}`}
                {extra === 0 && <CheckCircleIcon size={16} weight="fill" aria-label="已收齐" />}
              </span>
            </li>
          )
        })}
      </ul>

      <Button
        variant={theme.dark ? 'dark-surface' : 'primary'}
        disabled={finished}
        onClick={() => {
          setFinished(true)
          onFinish?.(items)
        }}
      >
        {finished ? '已收货' : received < expected ? `缺 ${expected - received} 箱，完成收货` : '完成收货'}
      </Button>
    </Tile>
  )
}
