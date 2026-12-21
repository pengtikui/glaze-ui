import * as React from 'react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface QuickNoteCardProps extends CardTileProps {
  /** Card title */
  title?: string
  /** Note content (controlled) */
  value?: string
  /** Default note content */
  defaultValue?: string
  /** Called when the content changes */
  onValueChange?: (value: string) => void
  /** Group tag in the top-right corner */
  tag?: string
}

export function QuickNoteCard({
  title = '速记',
  value: controlledValue,
  defaultValue = '',
  onValueChange,
  tag = '工作台',
  tone = 'lemon',
  size = 'w',
  className,
  ...props
}: QuickNoteCardProps) {
  const [innerText, setInnerText] = React.useState(defaultValue)
  const text = controlledValue ?? innerText
  const theme = TILE_THEMES[tone]

  const handleChange = (next: string) => {
    if (controlledValue === undefined) setInnerText(next)
    onValueChange?.(next)
  }

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-2', className)} data-slot="quick-note-card" {...props}>
      <div className="flex items-center justify-between">
        <span className="text-[14px] font-bold">{title}</span>
        <span
          className="rounded-full px-2.5 py-0.5 text-[12px] font-semibold tabular-nums"
          style={{ backgroundColor: theme.track, color: theme.ink }}
        >
          {tag} · {text.length} 字
        </span>
      </div>
      <textarea
        value={text}
        onChange={(e) => handleChange(e.target.value)}
        rows={3}
        className="w-full resize-none rounded-control glaze-glass-55 px-3 py-2 text-[14px] leading-relaxed text-(--tile-ink) outline-none focus:glaze-glass-85"
      />
    </Tile>
  )
}
