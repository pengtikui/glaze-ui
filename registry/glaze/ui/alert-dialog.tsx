import * as React from 'react'
import { AlertDialog as BaseAlertDialog } from '@base-ui/react/alert-dialog'
import { Button } from '@/components/ui/button'

export interface AlertDialogProps {
  trigger?: React.ReactElement
  open?: boolean
  onOpenChange?: (open: boolean) => void
  title: string
  description: string
  confirmLabel?: string
  cancelLabel?: string
  danger?: boolean
  onConfirm?: () => void
}

export function AlertDialog({
  trigger,
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = '确认执行',
  cancelLabel = '取消',
  danger = true,
  onConfirm,
}: AlertDialogProps) {
  return (
    <BaseAlertDialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <BaseAlertDialog.Trigger render={trigger} />}
      <BaseAlertDialog.Portal>
        <BaseAlertDialog.Backdrop className="glaze-dialog-backdrop fixed inset-0 z-50 bg-glaze-scrim" />
        <BaseAlertDialog.Viewport className="fixed inset-0 z-50 flex flex-col overflow-y-auto p-4">
          <BaseAlertDialog.Popup className="glaze-dialog-popup m-auto w-full max-w-105 shrink-0 rounded-tile bg-glaze-n0 p-6 shadow-glaze-modal outline-none">
            <BaseAlertDialog.Title className="font-glaze-display text-[19px] font-extrabold text-glaze-n900">
              {title}
            </BaseAlertDialog.Title>
            <BaseAlertDialog.Description className="mt-2 text-[14px] leading-relaxed text-glaze-n700">
              {description}
            </BaseAlertDialog.Description>
            <div className="mt-6 flex items-center justify-end gap-2">
              <BaseAlertDialog.Close
                render={<Button variant="secondary">{cancelLabel}</Button>}
              />
              <BaseAlertDialog.Close
                render={
                  <Button
                    variant={danger ? 'danger' : 'primary'}
                    onClick={onConfirm}
                  >
                    {confirmLabel}
                  </Button>
                }
              />
            </div>
          </BaseAlertDialog.Popup>
        </BaseAlertDialog.Viewport>
      </BaseAlertDialog.Portal>
    </BaseAlertDialog.Root>
  )
}
