import * as React from 'react'
import {
  DEFAULT_LOCALE,
  getLocaleFromPath,
  localizePath,
  matchLocalePrefix,
  normalizePath,
  type Locale,
} from '@/docs/i18n'

export interface RouterContextValue {
  pathname: string
  locale: Locale
  hash: string
  navigate: (to: string, opts?: { replace?: boolean }) => void
}

async function performClientNavigate(to: string, replace?: boolean) {
  if (typeof window === 'undefined') return
  try {
    const mod = await import('astro:transitions/client')
    if (typeof mod.navigate === 'function') {
      await mod.navigate(to, { history: replace ? 'replace' : 'push' })
      return
    }
  } catch {
    // Fall back to standard browser navigation when ClientRouter is unavailable
  }
  if (replace) {
    window.location.replace(to)
  } else {
    window.location.assign(to)
  }
}

const RouterContext = React.createContext<RouterContextValue>({
  pathname: '/',
  locale: DEFAULT_LOCALE,
  hash: '',
  navigate: (to, opts) => {
    void performClientNavigate(to, opts?.replace)
  },
})

export function RouterProvider({
  children,
  pathname: initialPathname,
  locale: initialLocale,
}: {
  children: React.ReactNode
  pathname?: string
  locale?: Locale
}) {
  const [pathname, setPathname] = React.useState(() => {
    if (initialPathname) return normalizePath(initialPathname)
    if (typeof window !== 'undefined') return normalizePath(window.location.pathname)
    return '/'
  })
  const [hash, setHash] = React.useState(() =>
    typeof window !== 'undefined' ? window.location.hash : '',
  )

  React.useEffect(() => {
    const syncLocation = () => {
      setPathname(normalizePath(window.location.pathname))
      setHash(window.location.hash)
    }
    const onHash = () => setHash(window.location.hash)

    // The prerendered path can differ from the real one: 404.html answers for every unknown address
    syncLocation()

    window.addEventListener('hashchange', onHash)
    window.addEventListener('popstate', syncLocation)
    document.addEventListener('astro:after-swap', syncLocation)
    document.addEventListener('astro:page-load', syncLocation)
    return () => {
      window.removeEventListener('hashchange', onHash)
      window.removeEventListener('popstate', syncLocation)
      document.removeEventListener('astro:after-swap', syncLocation)
      document.removeEventListener('astro:page-load', syncLocation)
    }
  }, [])

  const locale = React.useMemo<Locale>(() => {
    return matchLocalePrefix(pathname) ?? initialLocale ?? getLocaleFromPath(pathname)
  }, [pathname, initialLocale])

  const navigate = React.useCallback((to: string, opts?: { replace?: boolean }) => {
    void performClientNavigate(to, opts?.replace)
  }, [])

  const value = React.useMemo(
    () => ({ pathname, locale, hash, navigate }),
    [pathname, locale, hash, navigate],
  )

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export function useRouter() {
  return React.useContext(RouterContext)
}

export function useLocale(): Locale {
  return React.useContext(RouterContext).locale
}

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string
  external?: boolean
  /** Disable automatic `/<locale>` prefixing when `to` is already an explicit unlocalized path. */
  unlocalized?: boolean
}

export function Link({ to, external, unlocalized, target, rel, ...props }: LinkProps) {
  const { locale } = useRouter()
  const resolvedTarget = target ?? (external ? '_blank' : undefined)
  const href = external || unlocalized ? to : localizePath(to, locale)
  return (
    <a
      href={href}
      target={resolvedTarget}
      rel={resolvedTarget === '_blank' ? (rel ?? 'noopener noreferrer') : rel}
      {...props}
    />
  )
}
