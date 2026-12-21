import { FileCode, FileImage, FilePdf, FileText } from '@phosphor-icons/react'
import { cn } from 'cn'
import { ItemIcon } from '@/components/ui/item-icon'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { Hue, TileTone } from '@/lib/tokens'

export interface FileListCardProps extends CardTileProps {
  title: string
  files: { name: string; type: 'doc' | 'pdf' | 'img' | 'code'; size: string; updated: string }[]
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
    doc: { icon: <FileText size={16} weight="duotone" />, hue: 'sky' as Hue },
    pdf: { icon: <FilePdf size={16} weight="duotone" />, hue: 'coral' as Hue },
    img: { icon: <FileImage size={16} weight="duotone" />, hue: 'lilac' as Hue },
    code: { icon: <FileCode size={16} weight="duotone" />, hue: 'aqua' as Hue },
  }
  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-4', className)} data-slot="file-list-card" {...props}>
      <span className="font-glaze-display text-[17px] font-semibold">{title}</span>
      <div className="flex flex-col gap-2.5">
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
                <div className="truncate text-[14px] font-semibold text-(--tile-ink)">{f.name}</div>
                <div className="text-[12px] text-(--tile-soft)">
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
