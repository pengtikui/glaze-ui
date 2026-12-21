export const LOCALES = ['zh', 'en'] as const
export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'zh'
export const LOCALE_STORAGE_KEY = 'glaze-docs-locale'

export const LOCALE_HTML_LANG: Record<Locale, string> = {
  zh: 'zh-CN',
  en: 'en',
}

export const LOCALE_LABELS: Record<Locale, { short: string; native: string }> = {
  zh: { short: '中文', native: '简体中文' },
  en: { short: 'EN', native: 'English' },
}

export function isLocale(value: string | undefined | null): value is Locale {
  return value === 'zh' || value === 'en'
}

export function normalizePath(pathname: string): string {
  const clean = (pathname || '/').replace(/\/+$/, '')
  return clean || '/'
}

export function getLocaleFromPath(pathname: string): Locale {
  const norm = normalizePath(pathname)
  if (norm === '/en' || norm.startsWith('/en/')) return 'en'
  return 'zh'
}

export function stripLocalePrefix(pathname: string): string {
  const norm = normalizePath(pathname)
  if (norm === '/zh' || norm === '/en') return '/'
  if (norm.startsWith('/zh/')) return norm.slice(3) || '/'
  if (norm.startsWith('/en/')) return norm.slice(3) || '/'
  return norm
}

const UNLOCALIZED_PREFIXES = ['/view/', '/r/', '/llms', '/source/', '/favicon', '/_astro/']

export function isLocalizablePath(path: string): boolean {
  if (!path || !path.startsWith('/')) return false
  if (path.startsWith('//')) return false
  return !UNLOCALIZED_PREFIXES.some((prefix) => path === prefix.slice(0, -1) || path.startsWith(prefix))
}

/**
 * Prefix an internal docs route with `/<locale>`, preserving query/hash.
 * Non-localized paths (`/view/*`, `/r/*`, `/llms*`, `/source/*`, external URLs, hash-only) are returned as-is.
 */
export function localizePath(path: string, locale: Locale): string {
  if (!path || !isLocalizablePath(path)) return path
  const match = path.match(/^([^?#]*)(\?[^#]*)?(#.*)?$/)
  if (!match) return path
  const rawPathname = match[1] || '/'
  const search = match[2] || ''
  const hash = match[3] || ''
  const stripped = stripLocalePrefix(rawPathname)
  const prefixed = stripped === '/' ? `/${locale}` : `/${locale}${stripped}`
  return `${prefixed}${search}${hash}`
}

/**
 * Switch the current pathname to another locale, keeping sub-path and optional search/hash.
 */
export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  return localizePath(pathname, targetLocale)
}

export function getOtherLocale(locale: Locale): Locale {
  return locale === 'zh' ? 'en' : 'zh'
}

export function pickLocale<T>(locale: Locale, zh: T, en?: T): T {
  return locale === 'en' && en !== undefined && en !== '' ? en : zh
}

export function persistLocale(locale: Locale): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale)
  } catch {
    // Ignore storage errors (private mode / restricted environments).
  }
}

/**
 * Inline browser snippet used on `/` and `/404` to detect the user's preferred locale
 * (stored preference first, then `navigator.languages`, falling back to `zh`).
 */
export const LOCALE_DETECT_EXPR = `(function(){try{var s=localStorage.getItem('${LOCALE_STORAGE_KEY}');if(s==='zh'||s==='en')return s}catch(e){}var langs=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||''];for(var i=0;i<langs.length;i++){var l=String(langs[i]||'').toLowerCase();if(l.indexOf('zh')===0)return 'zh';if(l.indexOf('en')===0)return 'en'}return '${DEFAULT_LOCALE}'})()`
