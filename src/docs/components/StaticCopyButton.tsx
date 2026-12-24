import { CheckIcon, CopyIcon, WarningCircleIcon } from '@phosphor-icons/react'
import { Button, type ButtonProps } from '@/components/ui/button'
import { DEFAULT_LOCALE, type Locale } from '@/docs/i18n'
import { getUi } from '@/docs/i18n/ui'

export interface StaticCopyButtonProps extends Omit<ButtonProps, 'children'> {
  locale?: Locale
  label?: string
  copiedLabel?: string
}

/**
 * Copy button for `.astro` parts: plain HTML without an island, wired by `copy-actions.ts` through
 * the `data-copy-*` attribute passed to it. Inside islands use `SiteCopyButton`.
 */
export function StaticCopyButton({
  locale = DEFAULT_LOCALE,
  label,
  copiedLabel,
  variant = 'dark-surface',
  size = 'sm',
  className,
  ...props
}: StaticCopyButtonProps) {
  const ui = getUi(locale)
  return (
    <Button
      variant={variant}
      size={size}
      className={`group ${className ?? 'h-7'}`}
      {...props}
    >
      <CopyIcon
        size={14}
        weight="bold"
        className="group-data-[copy-status=copied]:hidden group-data-[copy-status=failed]:hidden"
      />
      <CheckIcon size={14} weight="bold" className="hidden group-data-[copy-status=copied]:block" />
      <WarningCircleIcon size={14} weight="bold" className="hidden group-data-[copy-status=failed]:block" />
      <span
        aria-live="polite"
        data-copy-label
        data-label-copied={copiedLabel ?? ui.common.copied}
        data-label-failed={ui.common.copyFailed}
      >
        {label ?? ui.common.copy}
      </span>
    </Button>
  )
}
