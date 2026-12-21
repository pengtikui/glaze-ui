import { Tile, type CardTileProps } from '@/components/ui/tile'
import { cn } from 'cn'
import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from '@/components/ui/timeline'
import type { Status, TileTone } from '@/lib/tokens'

export interface TimelineEvent {
  id?: string
  text: string
  time: string
  status?: Status
  color?: string
}

export interface EventTimelineCardProps extends CardTileProps {
  title: string
  subtitle?: string
  events: TimelineEvent[]
  tone?: TileTone
}

export function EventTimelineCard({
  title,
  subtitle = '今天',
  events,
  tone = 'white',
  size = 't',
  className,
  ...props
}: EventTimelineCardProps) {
  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-4.5', className)} data-slot="event-timeline-card" {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[17px] font-bold">{title}</span>
        <span className="text-[12px] text-(--tile-soft)">{subtitle}</span>
      </div>
      <Timeline>
        {events.map((ev, i) => (
          <TimelineItem key={ev.id ?? i} status={ev.status ?? 'normal'}>
            <TimelineConnector />
            <TimelineDot color={ev.color} />
            <TimelineContent>
              <TimelineTitle>{ev.text}</TimelineTitle>
              <TimelineTime>{ev.time}</TimelineTime>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </Tile>
  )
}
