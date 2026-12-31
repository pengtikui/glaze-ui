import { HueTag } from '@/components/ui/hue-tag'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { Hue, TileTone } from '@/lib/tokens'

export interface ReleaseChangelogCardProps extends CardTileProps<'w' | 't' | 'f'> {
  /** Releases, newest first; only the first three are shown */
  releases: {
    version: string
    date: string
    hue: Hue
    title: string
    highlights: string[]
  }[]
  /** Card background */
  tone?: TileTone
}

export function ReleaseChangelogCard({
  releases,
  tone = 'white',
  size = 'f',
  className,
  ...props
}: ReleaseChangelogCardProps) {
  return (
    <Tile size={size} tone={tone} className={cn('@container gap-4', className)} data-slot="release-changelog-card" {...props}>
      <span className="font-glaze-display text-xl font-semibold">更新记录</span>
      <div className="grid flex-1 grid-cols-1 gap-3 @sm:grid-cols-3 @lg:gap-4">
        {releases.slice(0, 3).map((r) => (
          <div key={r.version} className="flex flex-col gap-1.5 rounded-overlay bg-glaze-n25 px-4 py-3 @lg:gap-2.5 @lg:p-4">
            <div className="flex items-center justify-between">
              <HueTag hue={r.hue} size="sm">
                {r.version}
              </HueTag>
              <span className="font-glaze-mono text-xs text-(--tile-soft)">{r.date}</span>
            </div>
            <div className="font-glaze-display text-base font-semibold text-(--tile-ink)">
              {r.title}
            </div>
            <ul className="flex flex-col gap-1.5 text-xs text-(--tile-soft)">
              {r.highlights.map((h) => (
                <li key={h}>· {h}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Tile>
  )
}
