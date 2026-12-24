import * as React from 'react'
import { writeToClipboard } from '@/components/ui/copy-button'
import { useToast } from '@/components/ui/toast'
import { getUi } from '@/docs/i18n/ui'
import { useLocale } from '@/docs/router'

/** Copies `text` and reports the result in a toast. For triggers that show no state of their own. */
export function useCopyWithToast() {
  const toast = useToast()
  const ui = getUi(useLocale())
  return React.useCallback(
    async (text: string, title: string, description = text) => {
      try {
        await writeToClipboard(text)
        toast({ title, description, status: 'normal' })
      } catch {
        toast({ title: ui.common.copyFailed, description, status: 'error' })
      }
    },
    [toast, ui],
  )
}
