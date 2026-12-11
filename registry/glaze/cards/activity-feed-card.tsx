import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tile } from '@/components/ui/tile'
import type { Hue, TileTone } from '@/lib/tokens'

export function ActivityFeedCard({
  title,
  feed,
  tone = 'white',
}: {
  title: string
  feed: { user: string; initials: string; hue: Hue; action: string; target: string; time: string }[]
  tone?: TileTone
}) {
  return (
    <Tile size="l" tone={tone} className="justify-start gap-4">
      <span className="font-glaze-display text-[20px] font-extrabold">{title}</span>
      <div className="flex flex-1 flex-col justify-between gap-2.5">
        {feed.map((f, i) => (
          <div
            key={i}
            className="flex items-start gap-3 border-b border-glaze-n150 pb-2.5 last:border-b-0 last:pb-0"
          >
            <Avatar hue={f.hue} size="sm"><AvatarFallback>{f.initials}</AvatarFallback></Avatar>
            <div className="min-w-0 flex-1">
              <div className="text-[13px] leading-snug text-glaze-n900">
                <strong className="font-bold">{f.user}</strong>{' '}
                <span className="text-glaze-n700">{f.action}</span>{' '}
                <span className="font-semibold text-glaze-periwinkle-700">{f.target}</span>
              </div>
              <div className="mt-0.5 text-[11px] text-glaze-n500">{f.time}</div>
            </div>
          </div>
        ))}
      </div>
    </Tile>
  )
}
