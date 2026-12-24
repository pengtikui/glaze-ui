import { CheckIcon, CopyIcon, WarningCircleIcon } from '@phosphor-icons/react'
import { CopyButton, type CopyButtonProps } from '@/components/ui/copy-button'
import { useToast } from '@/components/ui/toast'
import { getUi } from '@/docs/i18n/ui'
import { useLocale } from '@/docs/router'

export interface SiteCopyButtonProps extends CopyButtonProps {
  /** Shows a toast with this title after copying */
  toastTitle?: string
  /** Second line of the toast; the copied text by default */
  toastDescription?: string
}

/** `CopyButton` whose default content is in the site's language, with an optional toast. */
export function SiteCopyButton({
  toastTitle,
  toastDescription,
  onCopied,
  size = 'sm',
  children,
  ...props
}: SiteCopyButtonProps) {
  const toast = useToast()
  const ui = getUi(useLocale())
  const iconSize = size === 'lg' ? 16 : 14
  const labelClass = size === 'icon' ? 'sr-only' : undefined

  return (
    <CopyButton
      size={size}
      onCopied={(text) => {
        if (toastTitle) toast({ title: toastTitle, description: toastDescription ?? text, status: 'normal' })
        onCopied?.(text)
      }}
      {...props}
    >
      {(status) => {
        const own =
          typeof children === 'function' ? children(status) : status === 'idle' ? children : undefined
        if (own !== undefined) return own
        if (status === 'copied') {
          return (
            <>
              <CheckIcon size={iconSize} weight="bold" />
              <span className={labelClass}>{ui.common.copied}</span>
            </>
          )
        }
        if (status === 'failed') {
          return (
            <>
              <WarningCircleIcon size={iconSize} weight="bold" />
              <span className={labelClass}>{ui.common.copyFailed}</span>
            </>
          )
        }
        return (
          <>
            <CopyIcon size={iconSize} weight="bold" />
            <span className={labelClass}>{ui.common.copy}</span>
          </>
        )
      }}
    </CopyButton>
  )
}
