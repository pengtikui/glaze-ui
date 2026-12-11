import * as React from 'react'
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
import { Tile } from '@/components/ui/tile'
import type { TileTone } from '@/lib/tokens'

export interface AiApprovalCardProps {
  title: string
  description: string
  command?: string
  risk?: AiConfirmationRisk
  initialState?: AiConfirmationState
  onDecision?: (decision: 'approved' | 'rejected') => void
  tone?: TileTone
}

export function AiApprovalCard({
  title,
  description,
  command,
  risk = 'high',
  initialState = 'requested',
  onDecision,
  tone = 'white',
}: AiApprovalCardProps) {
  const [state, setState] = React.useState<AiConfirmationState>(initialState)

  const decide = (next: 'approved' | 'rejected') => {
    setState(next)
    onDecision?.(next)
  }

  return (
    <Tile size="w" tone={tone} className="p-5 justify-between gap-2">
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
            className="cursor-pointer rounded-full bg-glaze-n50 px-3 py-1 text-[11px] font-semibold text-glaze-n700 hover:bg-glaze-n100 hover:text-glaze-n900"
          >
            撤销
          </button>
        </div>
      )}
    </Tile>
  )
}
