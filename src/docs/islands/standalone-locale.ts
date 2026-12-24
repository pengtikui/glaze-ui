import * as React from 'react'
import { DEFAULT_LOCALE, LOCALE_HTML_LANG, type Locale } from '@/docs/i18n'

/** Standalone views have no locale in their path; links from English pages add `?lang=en`. Client only. */
export function getStandaloneLocale(): Locale {
  return new URLSearchParams(window.location.search).get('lang') === 'en' ? 'en' : DEFAULT_LOCALE
}

/** The prerendered document is Chinese: switch its language and title for `?lang=en`. */
export function useStandaloneLocale(titleEn: string): Locale {
  const locale = getStandaloneLocale()
  React.useEffect(() => {
    if (locale !== 'en') return
    document.documentElement.lang = LOCALE_HTML_LANG.en
    document.title = titleEn
  }, [locale, titleEn])
  return locale
}
