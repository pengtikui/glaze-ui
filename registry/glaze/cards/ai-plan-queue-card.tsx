import {
  AiPlan,
  AiPlanContent,
  AiPlanDescription,
  AiPlanHeader,
  AiPlanStep,
  AiPlanTitle,
  type AiPlanStepItem,
} from '@/components/ui/ai-plan'
import { cn } from 'cn'
import { AiQueue, type AiQueueTask } from '@/components/ui/ai-suggestions'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { Hue, TileTone } from '@/lib/tokens'

export interface AiPlanQueueCardProps extends CardTileProps {
  planTitle?: string
  planDescription?: string
  steps: AiPlanStepItem[]
  queueItems?: AiQueueTask[]
  hue?: Hue
  tone?: TileTone
}

export function AiPlanQueueCard({
  planTitle = '发布流程迁移',
  planDescription,
  steps,
  queueItems = [],
  hue = 'periwinkle',
  tone = 'white',
  size = 't',
  className,
  ...props
}: AiPlanQueueCardProps) {
  const completed = steps.filter((s) => s.status === 'done').length

  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-3', className)} data-slot="ai-plan-queue-card" {...props}>
      <AiPlan
        completed={completed}
        total={steps.length}
        hue={hue}
        streaming={steps.some((s) => s.status === 'running')}
      >
        <AiPlanHeader>
          <AiPlanTitle>{planTitle}</AiPlanTitle>
          {planDescription && <AiPlanDescription>{planDescription}</AiPlanDescription>}
        </AiPlanHeader>
        <AiPlanContent>
          {steps.map((step) => (
            <AiPlanStep
              key={step.id}
              title={step.title}
              detail={step.detail}
              status={step.status}
              duration={step.duration}
            />
          ))}
        </AiPlanContent>
      </AiPlan>

      {queueItems.length > 0 && <AiQueue items={queueItems} title="排队中" />}
    </Tile>
  )
}
