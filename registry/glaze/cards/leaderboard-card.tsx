import { Trophy } from '@phosphor-icons/react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tile } from '@/components/ui/tile'
import type { Hue, TileTone } from '@/lib/tokens'

export function LeaderboardCard({
  title,
  entries,
  tone = 'white',
}: {
  title: string
  entries: { name: string; initials: string; hue: Hue; score: string; sub?: string }[]
  tone?: TileTone
}) {
  return (
    <Tile size="t" tone={tone} className="justify-start gap-4">
      <div className="flex items-center justify-between">
        <span className="font-glaze-display text-[17px] font-extrabold">{title}</span>
        <Trophy size={18} weight="duotone" className="text-glaze-peach-500" />
      </div>
      <div className="flex flex-1 flex-col justify-between gap-2.5">
        {entries.map((e, idx) => (
          <div key={e.name} className="flex items-center justify-between gap-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <span
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-glaze-display text-[12px] font-extrabold"
                style={{
                  backgroundColor: idx === 0 ? 'var(--glaze-lemon-100)' : 'var(--glaze-n50)',
                  color: idx === 0 ? 'var(--glaze-lemon-700)' : 'var(--glaze-n700)',
                }}
              >
                {idx + 1}
              </span>
              <Avatar hue={e.hue} size="sm"><AvatarFallback>{e.initials}</AvatarFallback></Avatar>
              <div className="min-w-0">
                <div className="truncate text-[13px] font-bold text-glaze-n900">{e.name}</div>
                {e.sub && <div className="truncate text-[11px] text-glaze-n500">{e.sub}</div>}
              </div>
            </div>
            <span className="shrink-0 font-glaze-display text-[14px] font-extrabold text-glaze-n900">
              {e.score}
            </span>
          </div>
        ))}
      </div>
    </Tile>
  )
}
