import * as React from 'react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface ReceiptScanCardProps extends CardTileProps<'l' | 'f'> {
  /** Heading of the card */
  title?: string
  /** Picture of the document; it fills the width it is given */
  document: React.ReactNode
  /** Values read from the document */
  fields: ScannedField[]
  /** Fields read with less certainty than this, 0 to 1, have to be checked */
  certainFrom?: number
  /** Called with the checked fields when the save button is clicked */
  onConfirm?: (fields: ScannedField[]) => void
}

export interface ScannedField {
  id: string
  label: string
  value: string
  /** How sure the reader is, 0 to 1 */
  confidence: number
  /** Where the value is on the document, in percent of its width and height */
  box: { x: number; y: number; width: number; height: number }
}

/** Focus a field to see where it was read; press a frame on the document to jump to its field. */
export function ReceiptScanCard({
  title = '核对票据',
  document,
  fields: initial,
  certainFrom = 0.85,
  onConfirm,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: ReceiptScanCardProps) {
  const theme = TILE_THEMES[tone]
  const [fields, setFields] = React.useState(initial)
  const [checked, setChecked] = React.useState<string[]>([])
  const [active, setActive] = React.useState<string | null>(null)
  const inputs = React.useRef(new Map<string, HTMLInputElement>())
  const unsure = (field: ScannedField) => field.confidence < certainFrom && !checked.includes(field.id)
  const left = fields.filter(unsure).length

  return (
    <Tile size={size} tone={tone} data-slot="receipt-scan-card" className={cn('@container', className)} {...props}>
      <div className="flex flex-1 flex-col gap-5 @sm:flex-row">
        <div className="flex min-w-0 items-center justify-center rounded-inner bg-(--tile-track)/60 p-4 @sm:w-[44%]">
          <div className="relative w-full max-w-52">
            {document}
            {fields.map((field) => (
              <button
                key={field.id}
                type="button"
                aria-label={`${field.label} ${field.value}`}
                onClick={() => inputs.current.get(field.id)?.focus()}
                className={cn(
                  'glaze-hit-area absolute cursor-pointer rounded-[4px] outline-2 outline-offset-1 transition-colors [--glaze-hit-size:24px]',
                  field.id === active
                    ? 'bg-glaze-accent-500/20 outline-glaze-accent-500'
                    : unsure(field)
                      ? 'bg-glaze-coral-500/15 outline-glaze-coral-500'
                      : 'outline-transparent hover:outline-glaze-accent-500/50',
                )}
                style={{ left: `${field.box.x}%`, top: `${field.box.y}%`, width: `${field.box.width}%`, height: `${field.box.height}%` }}
              />
            ))}
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <div className="flex items-baseline justify-between gap-3">
            <span className="truncate text-lg font-semibold">{title}</span>
            <span className="shrink-0 text-sm text-(--tile-soft)" aria-live="polite">
              {left > 0 ? `${left} 项待核对` : '已核对'}
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-between gap-2.5">
            {fields.map((field) => (
              <Field key={field.id} invalid={unsure(field)} className="gap-1">
                <FieldLabel className={cn('text-xs font-normal', unsure(field) ? 'text-glaze-coral-700' : 'text-(--tile-soft)')}>
                  {field.label}
                  {unsure(field) && ' · 看不清'}
                </FieldLabel>
                <Input
                  ref={(node: HTMLInputElement | null) => {
                    if (node) inputs.current.set(field.id, node)
                    else inputs.current.delete(field.id)
                  }}
                  surface={theme.id === 'white' ? 'soft' : 'white'}
                  value={field.value}
                  onFocus={() => setActive(field.id)}
                  onBlur={() => {
                    setActive(null)
                    setChecked((prev) => (prev.includes(field.id) ? prev : [...prev, field.id]))
                  }}
                  onChange={(event) => setFields(fields.map((f) => (f.id === field.id ? { ...f, value: event.target.value } : f)))}
                />
              </Field>
            ))}
          </div>
          <Button variant={theme.dark ? 'dark-surface' : 'primary'} disabled={left > 0} onClick={() => onConfirm?.(fields)}>
            保存
          </Button>
        </div>
      </div>
    </Tile>
  )
}
