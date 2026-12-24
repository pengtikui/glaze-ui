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

/** `CopyButton` with labels in the site's language and an optional toast. */
export function SiteCopyButton({
  toastTitle,
  toastDescription,
  onCopied,
  ...props
}: SiteCopyButtonProps) {
  const toast = useToast()
  const ui = getUi(useLocale())
  return (
    <CopyButton
      label={ui.common.copy}
      copiedLabel={ui.common.copied}
      failedLabel={ui.common.copyFailed}
      onCopied={(text) => {
        if (toastTitle) toast({ title: toastTitle, description: toastDescription ?? text, status: 'normal' })
        onCopied?.(text)
      }}
      {...props}
    />
  )
}
