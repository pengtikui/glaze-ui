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

export interface EventTimelineCardProps extends CardTileProps<'t'> {
  /** Heading of the card */
  title: string
  /** Short note to the right of the heading, e.g. the day shown; omit to hide it */
  subtitle?: string
  /** Events of the timeline, in display order */
  events: TimelineEvent[]
  /** Card background */
  tone?: TileTone
}

export function EventTimelineCard({
  title,
  subtitle,
  events,
  tone = 'white',
  size = 't',
  className,
  ...props
}: EventTimelineCardProps) {
  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-4.5', className)} data-slot="event-timeline-card" {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-base font-semibold">{title}</span>
        {subtitle && <span className="text-xs text-(--tile-soft)">{subtitle}</span>}
      </div>
      <Timeline>
        {events.map((ev, i) => (
          <TimelineItem key={ev.id ?? i} status={ev.status ?? 'normal'}>
            <TimelineConnector />
            <TimelineDot style={{ color: ev.color }} />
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
