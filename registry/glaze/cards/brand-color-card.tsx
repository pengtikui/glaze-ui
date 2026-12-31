import * as React from 'react'
import { cn } from 'cn'
import { ColorPicker, ColorPickerContent, ColorPickerTrigger } from '@/components/ui/color-picker'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { getContrastRatio } from '@/lib/color'
import { DEEP_TILE_HEX } from '@/lib/tokens'

export interface BrandColorCardProps extends CardTileProps<'s' | 'w' | 't'> {
  /** Card title */
  title?: string
  /** Initial color */
  defaultValue?: string
  /** Text on the sample */
  sample?: string
  /** Called once a color is picked */
  onValueCommitted?: (value: string) => void
}

export function BrandColorCard({
  title = '品牌色',
  defaultValue = '#4F62D8',
  sample = '预约',
  onValueCommitted,
  size = 's',
  tone = 'white',
  className,
  ...props
}: BrandColorCardProps) {
  const [color, setColor] = React.useState(defaultValue)
  const onWhite = getContrastRatio('#ffffff', color)
  const onInk = getContrastRatio(DEEP_TILE_HEX.light.ink, color)

  return (
    <Tile size={size} tone={tone} data-slot="brand-color-card" className={cn('gap-4', className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-base font-semibold">{title}</span>
        <span className="text-xs text-(--tile-soft)">对比度 {Math.max(onWhite, onInk).toFixed(1)}</span>
      </div>
      <div
        className={cn(
          'flex min-h-14 flex-1 items-center justify-center rounded-inner text-sm font-medium',
          onWhite >= onInk ? 'text-glaze-on-accent' : 'text-glaze-on-accent-ink',
        )}
        style={{ backgroundColor: color }}
      >
        {sample}
      </div>
      <ColorPicker value={color} onValueChange={setColor} onValueCommitted={onValueCommitted}>
        <ColorPickerTrigger surface={tone === 'white' ? 'soft' : 'white'} className="w-full" />
        <ColorPickerContent />
      </ColorPicker>
    </Tile>
  )
}
