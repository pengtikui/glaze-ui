import * as React from 'react'
import alloVariableUrl from 'allo-font/fonts/webfonts/AlloVariable.woff2?url'

export type DocsFontFeature = 'ss01' | 'ss02' | 'ss03' | 'ss05'

export interface DocsFontConfig {
  /** Global Allo ROND axis (0–100, default 50). */
  roundness: number
  /** Optional separate ROND axis for headings & display numbers (null = follow `roundness`). */
  displayRoundness: number | null
  /** Active OpenType stylistic sets. */
  features: DocsFontFeature[]
}

export const DOCS_FONT_STORAGE_KEY = 'glaze-docs-font'
const DOCS_FONT_EVENT = 'glaze-docs-font-change'

export const DEFAULT_DOCS_FONT: DocsFontConfig = {
  roundness: 50,
  displayRoundness: null,
  features: [],
}

export const DOCS_FONT_FEATURE_OPTIONS: ReadonlyArray<{
  tag: DocsFontFeature
  label: string
  sample: string
}> = [
  { tag: 'ss01', label: '单层 a', sample: 'a' },
  { tag: 'ss02', label: '易混字符', sample: 'Il10' },
  { tag: 'ss03', label: '开口数字', sample: '469' },
  { tag: 'ss05', label: '圆点', sample: 'i.,' },
]

const VALID_FEATURES = new Set<string>(['ss01', 'ss02', 'ss03', 'ss05'])

function clampRoundness(n: unknown, fallback: number): number {
  const num = typeof n === 'number' ? n : Number(n)
  if (!Number.isFinite(num)) return fallback
  return Math.max(0, Math.min(100, Math.round(num)))
}

function normalizeConfig(raw: unknown): DocsFontConfig {
  if (!raw || typeof raw !== 'object') return DEFAULT_DOCS_FONT
  const obj = raw as Record<string, unknown>
  const roundness = clampRoundness(obj.roundness, DEFAULT_DOCS_FONT.roundness)
  const displayRoundness =
    obj.displayRoundness === null || obj.displayRoundness === undefined
      ? null
      : clampRoundness(obj.displayRoundness, roundness)
  const features = Array.isArray(obj.features)
    ? Array.from(
        new Set(obj.features.filter((f): f is DocsFontFeature => typeof f === 'string' && VALID_FEATURES.has(f))),
      ).sort()
    : []
  return { roundness, displayRoundness, features }
}

function serializeConfig(config: DocsFontConfig): string {
  return JSON.stringify(config)
}

export function isDocsFontModified(config: DocsFontConfig): boolean {
  return (
    config.roundness !== DEFAULT_DOCS_FONT.roundness ||
    config.displayRoundness !== null ||
    config.features.length > 0
  )
}

export function needsFullAlloVariable(config: DocsFontConfig): boolean {
  return config.roundness !== 50 || (config.displayRoundness !== null && config.displayRoundness !== 50)
}

export function formatFontFeatures(features: DocsFontFeature[]): string {
  if (features.length === 0) return 'normal'
  return features.map((tag) => `"${tag}" 1`).join(', ')
}

export function formatDocsFontCss(config: DocsFontConfig): string {
  const lines: string[] = [':root {']
  lines.push(`  --glaze-font-roundness: ${config.roundness};`)
  if (config.displayRoundness !== null) {
    lines.push(`  --glaze-font-display-roundness: ${config.displayRoundness};`)
  }
  if (config.features.length > 0) {
    lines.push(`  --glaze-font-features: ${formatFontFeatures(config.features)};`)
  }
  lines.push('}')
  return lines.join('\n')
}

let fullFontPromise: Promise<void> | null = null
let fullFontLoaded = false
let fullFontApplied = false

/** Lazily load the full 3-axis AlloVariable.woff2 (ROND 0–100) only when needed. */
export function loadFullAlloVariable(): Promise<void> {
  if (typeof window === 'undefined' || typeof FontFace === 'undefined') {
    return Promise.resolve()
  }
  if (fullFontLoaded) return Promise.resolve()
  for (const face of document.fonts) {
    if (face.family === 'Allo Variable' && face.status === 'loaded') {
      fullFontLoaded = true
      return Promise.resolve()
    }
  }
  fullFontPromise ??= (async () => {
    const face = new FontFace(
      'Allo Variable',
      `url(${alloVariableUrl}) format("woff2")`,
      { weight: '100 900', style: 'normal', display: 'swap' },
    )
    await face.load()
    document.fonts.add(face)
    fullFontLoaded = true
  })().catch(() => {
    fullFontPromise = null
  })
  return fullFontPromise
}

export function preloadFullAlloVariable(): void {
  void loadFullAlloVariable()
}

function readFromStorage(): DocsFontConfig {
  if (typeof window === 'undefined') return DEFAULT_DOCS_FONT
  try {
    const raw = window.localStorage.getItem(DOCS_FONT_STORAGE_KEY)
    if (!raw) return DEFAULT_DOCS_FONT
    return normalizeConfig(JSON.parse(raw))
  } catch {
    return DEFAULT_DOCS_FONT
  }
}

const SERVER_SNAPSHOT = serializeConfig(DEFAULT_DOCS_FONT)
let initialized = false
let currentConfig: DocsFontConfig = DEFAULT_DOCS_FONT
let currentSnapshot = SERVER_SNAPSHOT

function ensureInitialized(): void {
  if (initialized || typeof window === 'undefined') return
  initialized = true
  currentConfig = readFromStorage()
  currentSnapshot = serializeConfig(currentConfig)
  fullFontApplied = document.documentElement.style.getPropertyValue('--font-allo-active') !== ''
}

export function getStoredDocsFont(): DocsFontConfig {
  ensureInitialized()
  return currentConfig
}

// Track last applied CSS values to avoid redundant root style mutations.
let lastAppliedRoundness: number | null = null
let lastAppliedDisplayRoundness: number | null | undefined = undefined
let lastAppliedFeatures = ''
let pendingRaf = 0

function flushDomStyle(config: DocsFontConfig): void {
  if (typeof document === 'undefined') return
  const root = document.documentElement

  if (config.roundness !== lastAppliedRoundness) {
    lastAppliedRoundness = config.roundness
    if (config.roundness === DEFAULT_DOCS_FONT.roundness) {
      root.style.removeProperty('--glaze-font-roundness')
    } else {
      root.style.setProperty('--glaze-font-roundness', String(config.roundness))
    }
  }

  if (config.displayRoundness !== lastAppliedDisplayRoundness) {
    lastAppliedDisplayRoundness = config.displayRoundness
    if (config.displayRoundness === null) {
      root.style.removeProperty('--glaze-font-display-roundness')
    } else {
      root.style.setProperty('--glaze-font-display-roundness', String(config.displayRoundness))
    }
  }

  const featuresCss = formatFontFeatures(config.features)
  if (featuresCss !== lastAppliedFeatures) {
    lastAppliedFeatures = featuresCss
    if (config.features.length === 0) {
      root.style.removeProperty('--glaze-font-features')
    } else {
      root.style.setProperty('--glaze-font-features', featuresCss)
    }
  }

  const needsFull = needsFullAlloVariable(config)
  if (needsFull) {
    if (fullFontLoaded) {
      if (!fullFontApplied) {
        fullFontApplied = true
        root.style.setProperty('--font-allo-active', "'Allo Variable', var(--font-allo)")
      }
    } else {
      void loadFullAlloVariable().then(() => {
        if (needsFullAlloVariable(currentConfig) && !fullFontApplied) {
          fullFontApplied = true
          document.documentElement.style.setProperty(
            '--font-allo-active',
            "'Allo Variable', var(--font-allo)",
          )
        }
      })
    }
  } else if (fullFontApplied) {
    fullFontApplied = false
    root.style.removeProperty('--font-allo-active')
  }
}

export function applyDocsFont(config: DocsFontConfig, immediate = false): void {
  if (typeof window === 'undefined') return
  if (immediate) {
    if (pendingRaf) {
      window.cancelAnimationFrame(pendingRaf)
      pendingRaf = 0
    }
    flushDomStyle(config)
    return
  }
  if (pendingRaf) return
  pendingRaf = window.requestAnimationFrame(() => {
    pendingRaf = 0
    flushDomStyle(currentConfig)
  })
}

function persistToStorage(config: DocsFontConfig, serialized: string): void {
  if (typeof window === 'undefined') return
  try {
    if (!isDocsFontModified(config)) {
      window.localStorage.removeItem(DOCS_FONT_STORAGE_KEY)
    } else {
      window.localStorage.setItem(DOCS_FONT_STORAGE_KEY, serialized)
    }
  } catch {
    // Storage unavailable (private mode / sandboxed iframe).
  }
}

export interface SetDocsFontOptions {
  /** Write to localStorage immediately (set false while dragging a slider, then call `commitDocsFont`). */
  persist?: boolean
}

export function setDocsFont(
  next: DocsFontConfig | ((prev: DocsFontConfig) => DocsFontConfig),
  options?: SetDocsFontOptions,
): void {
  if (typeof window === 'undefined') return
  ensureInitialized()
  const resolved = normalizeConfig(typeof next === 'function' ? next(currentConfig) : next)
  const serialized = serializeConfig(resolved)
  if (serialized === currentSnapshot) {
    if (options?.persist) persistToStorage(resolved, serialized)
    return
  }
  currentConfig = resolved
  currentSnapshot = serialized
  const persist = options?.persist ?? true
  if (persist) {
    persistToStorage(resolved, serialized)
  }
  applyDocsFont(resolved, persist)
  window.dispatchEvent(new Event(DOCS_FONT_EVENT))
}

/** Flush the current in-memory font config to localStorage (called on slider commit). */
export function commitDocsFont(): void {
  if (typeof window === 'undefined') return
  ensureInitialized()
  persistToStorage(currentConfig, currentSnapshot)
  applyDocsFont(currentConfig, true)
}

export function resetDocsFont(): void {
  setDocsFont(DEFAULT_DOCS_FONT, { persist: true })
}

function subscribe(onChange: () => void): () => void {
  const onCustom = () => onChange()
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === DOCS_FONT_STORAGE_KEY) {
      const latest = readFromStorage()
      const serialized = serializeConfig(latest)
      if (serialized === currentSnapshot) return
      currentConfig = latest
      currentSnapshot = serialized
      applyDocsFont(latest, true)
      onChange()
    }
  }
  window.addEventListener(DOCS_FONT_EVENT, onCustom)
  window.addEventListener('storage', onStorage)
  return () => {
    window.removeEventListener(DOCS_FONT_EVENT, onCustom)
    window.removeEventListener('storage', onStorage)
  }
}

function getSnapshot(): string {
  ensureInitialized()
  return currentSnapshot
}

export function useDocsFont() {
  const snapshot = React.useSyncExternalStore(subscribe, getSnapshot, () => SERVER_SNAPSHOT)
  const config = React.useMemo<DocsFontConfig>(() => {
    if (snapshot === currentSnapshot) return currentConfig
    return normalizeConfig(JSON.parse(snapshot))
  }, [snapshot])

  const setRoundness = React.useCallback((roundness: number, options?: SetDocsFontOptions) => {
    setDocsFont((prev) => ({ ...prev, roundness }), options)
  }, [])

  const setDisplayRoundness = React.useCallback(
    (displayRoundness: number | null, options?: SetDocsFontOptions) => {
      setDocsFont((prev) => ({ ...prev, displayRoundness }), options)
    },
    [],
  )

  const toggleFeature = React.useCallback((tag: DocsFontFeature) => {
    setDocsFont((prev) => ({
      ...prev,
      features: prev.features.includes(tag)
        ? prev.features.filter((f) => f !== tag)
        : [...prev.features, tag],
    }))
  }, [])

  return {
    config,
    modified: isDocsFontModified(config),
    setRoundness,
    setDisplayRoundness,
    toggleFeature,
    commit: commitDocsFont,
    reset: resetDocsFont,
    cssSnippet: formatDocsFontCss(config),
  }
}
