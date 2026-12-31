import * as React from 'react'
import { ArrowCounterClockwiseIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import {
  ScrubSlider,
  ScrubSliderGroup,
  ScrubSliderInput,
  ScrubSliderLabel,
} from '@/components/ui/scrub-slider'
import { Tile, type CardTileProps } from '@/components/ui/tile'

export interface PhotoAdjustments {
  /** Brightness, -100 to 100 */
  exposure: number
  /** Contrast, -100 to 100 */
  contrast: number
  /** Color strength, -100 to 100 */
  saturation: number
}

export interface PhotoAdjustCardProps extends CardTileProps<'t' | 'l'> {
  /** Card title */
  title?: string
  /** Photo URL */
  src: string
  /** Describes the photo */
  alt: string
  /** Initial adjustments; 0 keeps the photo as it is */
  defaultAdjustments?: Partial<PhotoAdjustments>
  /** Called while a value changes */
  onAdjustmentsChange?: (adjustments: PhotoAdjustments) => void
}

const ORIGINAL: PhotoAdjustments = { exposure: 0, contrast: 0, saturation: 0 }

const CONTROLS: { key: keyof PhotoAdjustments; label: string }[] = [
  { key: 'exposure', label: '曝光' },
  { key: 'contrast', label: '对比度' },
  { key: 'saturation', label: '饱和度' },
]

export function PhotoAdjustCard({
  title = '照片调整',
  src,
  alt,
  defaultAdjustments,
  onAdjustmentsChange,
  size = 't',
  tone = 'white',
  className,
  ...props
}: PhotoAdjustCardProps) {
  const [adjustments, setAdjustments] = React.useState({ ...ORIGINAL, ...defaultAdjustments })
  const { exposure, contrast, saturation } = adjustments
  const edited = CONTROLS.some(({ key }) => adjustments[key] !== 0)

  const apply = (next: PhotoAdjustments) => {
    setAdjustments(next)
    onAdjustmentsChange?.(next)
  }

  return (
    <Tile size={size} tone={tone} data-slot="photo-adjust-card" className={cn('gap-4', className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-base font-semibold">{title}</span>
        <Button
          size="icon"
          variant="ghost"
          aria-label="恢复原图"
          disabled={!edited}
          onClick={() => apply(ORIGINAL)}
          className="-my-1 size-8"
        >
          <ArrowCounterClockwiseIcon size={16} weight="bold" />
        </Button>
      </div>

      <img
        src={src}
        alt={alt}
        className="min-h-36 w-full flex-1 basis-0 rounded-inner object-cover"
        style={{
          filter: `brightness(${1 + exposure / 200}) contrast(${1 + contrast / 200}) saturate(${1 + saturation / 100})`,
        }}
      />

      <ScrubSliderGroup surface={tone === 'white' ? 'soft' : 'white'}>
        {CONTROLS.map(({ key, label }) => (
          <ScrubSlider
            key={key}
            min={-100}
            max={100}
            value={adjustments[key]}
            format={{ signDisplay: 'exceptZero' }}
            onValueChange={(value) => apply({ ...adjustments, [key]: value })}
          >
            <ScrubSliderLabel>{label}</ScrubSliderLabel>
            <ScrubSliderInput />
          </ScrubSlider>
        ))}
      </ScrubSliderGroup>
    </Tile>
  )
}
