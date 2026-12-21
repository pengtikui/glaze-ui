import * as React from 'react'
import { cn } from 'cn'
import {
  AiConfirmation,
  AiConfirmationActions,
  AiConfirmationApprove,
  AiConfirmationCommand,
  AiConfirmationDescription,
  AiConfirmationHeader,
  AiConfirmationReject,
  AiConfirmationTitle,
  type AiConfirmationRisk,
  type AiConfirmationState,
} from '@/components/ui/ai-confirmation'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { TileTone } from '@/lib/tokens'

export interface AiApprovalCardProps extends CardTileProps {
  /** Approval title */
  title: string
  /** Description of what is being approved */
  description: string
  /** Preview of the command or code to run */
  command?: string
  /** Risk level */
  risk?: AiConfirmationRisk
  /** Default approval state */
  defaultState?: AiConfirmationState
  /** Called with the approval decision */
  onDecision?: (decision: 'approved' | 'rejected') => void
}

export function AiApprovalCard({
  title,
  description,
  command,
  risk = 'high',
  defaultState = 'requested',
  onDecision,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: AiApprovalCardProps) {
  const [state, setState] = React.useState<AiConfirmationState>(defaultState)

  const decide = (next: 'approved' | 'rejected') => {
    setState(next)
    onDecision?.(next)
  }

  return (
    <Tile size={size} tone={tone} className={cn('p-5 justify-between gap-2', className)} data-slot="ai-approval-card" {...props}>
      <AiConfirmation state={state} risk={risk}>
        <AiConfirmationHeader>
          <AiConfirmationTitle>{title}</AiConfirmationTitle>
          <AiConfirmationDescription>{description}</AiConfirmationDescription>
        </AiConfirmationHeader>
        {command && <AiConfirmationCommand>{command}</AiConfirmationCommand>}
        <AiConfirmationActions>
          <AiConfirmationReject onClick={() => decide('rejected')} />
          <AiConfirmationApprove onClick={() => decide('approved')} />
        </AiConfirmationActions>
      </AiConfirmation>
      {state !== 'requested' && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setState('requested')}
            className="cursor-pointer rounded-full bg-glaze-n50 px-3 py-1 text-[12px] font-semibold text-(--tile-soft) hover:bg-glaze-n100 hover:text-(--tile-ink)"
          >
            撤销
          </button>
        </div>
      )}
    </Tile>
  )
}
