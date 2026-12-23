import { useLocale } from '@/docs/router'
import { ThemeToggle, type ThemeToggleProps } from '@/components/ui/theme-toggle'
import { ThemeToggle as ThemeToggleEn } from '@/components/ui/theme-toggle.en'

/** `ThemeToggle` in the site's language; its labels are part of the component and cannot be passed in. */
export function SiteThemeToggle(props: ThemeToggleProps) {
  return useLocale() === 'en' ? <ThemeToggleEn {...props} /> : <ThemeToggle {...props} />
}
