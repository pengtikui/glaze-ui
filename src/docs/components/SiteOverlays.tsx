import * as React from 'react'
import { CommandDialogContent, type CommandDialogContentProps } from '@/components/ui/command'
import { CommandDialogContent as CommandDialogContentEn } from '@/components/ui/command.en'
import { DialogContent, type DialogContentProps } from '@/components/ui/dialog'
import { DialogContent as DialogContentEn } from '@/components/ui/dialog.en'
import { DrawerContent, type DrawerContentProps } from '@/components/ui/drawer'
import { DrawerContent as DrawerContentEn } from '@/components/ui/drawer.en'
import { useLocale } from '@/docs/router'

/*
 * Overlay panels in the site's language: their close button label is part of the component and
 * cannot be passed in. Only Base UI context crosses between the two copies, so they mix with the
 * other dialog / drawer parts.
 */

export function SiteDialogContent(props: DialogContentProps) {
  return useLocale() === 'en' ? <DialogContentEn {...props} /> : <DialogContent {...props} />
}

export function SiteDrawerContent(props: DrawerContentProps) {
  return useLocale() === 'en' ? <DrawerContentEn {...props} /> : <DrawerContent {...props} />
}

export function SiteCommandDialogContent(props: CommandDialogContentProps) {
  return useLocale() === 'en' ? (
    <CommandDialogContentEn {...props} />
  ) : (
    <CommandDialogContent {...props} />
  )
}
