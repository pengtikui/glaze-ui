import * as React from 'react'
import { useDirection } from '@base-ui/react/direction-provider'
import { PreviewCard as BasePreviewCard } from '@base-ui/react/preview-card'
import { cn } from 'cn'
import { POPUP_SURFACE, POPUP_TRANSITION_CLASS, PopupTriggerScope } from '@/lib/motion'

type PreviewCardPositionerProps = React.ComponentProps<typeof BasePreviewCard.Positioner>

export interface PreviewCardContentProps
  extends React.ComponentProps<typeof BasePreviewCard.Popup>,
    Pick<
      PreviewCardPositionerProps,
      'side' | 'sideOffset' | 'align' | 'alignOffset' | 'anchor' | 'collisionPadding' | 'sticky'
    > {}

export function PreviewCard(props: React.ComponentProps<typeof BasePreviewCard.Root>) {
  return <BasePreviewCard.Root {...props} />
}

export function PreviewCardTrigger({
  delay = 240,
  closeDelay = 120,
  ...props
}: React.ComponentProps<typeof BasePreviewCard.Trigger>) {
  return (
    <PopupTriggerScope>
      <BasePreviewCard.Trigger
        data-slot="preview-card-trigger"
        delay={delay}
        closeDelay={closeDelay}
        {...props}
      />
    </PopupTriggerScope>
  )
}

/** Preview panel; positioning props (`side`, `align`, `sideOffset`, ...) go here directly. */
export function PreviewCardContent({
  className,
  side = 'top',
  sideOffset = 8,
  align,
  alignOffset,
  anchor,
  collisionPadding,
  sticky,
  ...props
}: PreviewCardContentProps) {
  return (
    <BasePreviewCard.Portal dir={useDirection()}>
      <BasePreviewCard.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        collisionPadding={collisionPadding}
        sticky={sticky}
        className="z-50"
      >
        <BasePreviewCard.Popup
          data-slot="preview-card-content"
          className={cn(POPUP_SURFACE, POPUP_TRANSITION_CLASS, 'w-75 p-5', className)}
          {...props}
        />
      </BasePreviewCard.Positioner>
    </BasePreviewCard.Portal>
  )
}
