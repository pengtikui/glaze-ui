import { FileCodeIcon, FileImageIcon, FilePdfIcon, FileTextIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { ItemIcon } from '@/components/ui/item-icon'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { Hue, TileTone } from '@/lib/tokens'

export interface FileListCardProps extends CardTileProps<'w' | 't' | 'l'> {
  /** Heading of the card */
  title: string
  /** Files in display order; `size` and `updated` are preformatted text */
  files: { name: string; type: 'doc' | 'pdf' | 'img' | 'code'; size: string; updated: string }[]
  /** Card background */
  tone?: TileTone
}

export function FileListCard({
  title,
  files,
  tone = 'white',
  size = 't',
  className,
  ...props
}: FileListCardProps) {
  const iconMap = {
    doc: { icon: <FileTextIcon weight="duotone" />, hue: 'sky' as Hue },
    pdf: { icon: <FilePdfIcon weight="duotone" />, hue: 'coral' as Hue },
    img: { icon: <FileImageIcon weight="duotone" />, hue: 'lilac' as Hue },
    code: { icon: <FileCodeIcon weight="duotone" />, hue: 'aqua' as Hue },
  }
  return (
    <Tile size={size} tone={tone} className={cn('@container justify-start gap-4', className)} data-slot="file-list-card" {...props}>
      <span className="font-glaze-display text-base font-semibold">{title}</span>
      <div className={cn('grid grid-cols-1 gap-2.5', size === 'w' && 'flex-1 content-evenly @sm:grid-cols-2')}>
        {files.map((f) => {
          const meta = iconMap[f.type]
          return (
            <div
              key={f.name}
              className="flex items-center gap-3 rounded-inner bg-glaze-n25 px-3 py-2.5"
            >
              <ItemIcon hue={meta.hue} size="sm" className="rounded-icon">
                {meta.icon}
              </ItemIcon>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold text-(--tile-ink)">{f.name}</div>
                <div className="text-xs text-(--tile-soft)">
                  {f.size} · {f.updated}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </Tile>
  )
}
