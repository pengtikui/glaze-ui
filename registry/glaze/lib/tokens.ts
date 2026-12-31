/**
 * Design System Tokens
 * 9 Pastel Hue Families × 6 Shades + Accent + 4 Dark Accent Tiles + 13 Neutrals + 5 Semantic + DataViz
 *
 * Theme-aware by construction: every color exported for component use is a CSS
 * `var(--glaze-*)` reference defined in `glaze.css`, so light / dark switching is a
 * pure CSS concern (toggle `.dark` on <html>) — no re-render, no flash, SSR-safe.
 * Need the literal hex (swatches, <canvas>, exports)? Use `HUE_HEX` / `NEUTRAL_HEX`.
 */

/** The nine pastel colour families. */
export type PastelHue =
  | 'sky'
  | 'mint'
  | 'peach'
  | 'lilac'
  | 'rose'
  | 'lemon'
  | 'aqua'
  | 'periwinkle'
  | 'coral'

/**
 * A pastel family, or `accent`: the app's one emphasis colour (`--glaze-accent-*`).
 * `accent` follows periwinkle until a `glaze-accent-<hue>` class or your own brand scale re-points it,
 * so components default to it instead of naming a hue.
 */
export type Hue = PastelHue | 'accent'

export type DarkTone = 'sky-dark' | 'lilac-dark' | 'aqua-dark' | 'ink'

export type TileTone = 'white' | Hue | DarkTone

export type Status = 'normal' | 'warning' | 'error' | 'info' | 'disabled'

export type TileSize = 's' | 'w' | 't' | 'l' | 'f'

export type HueStep = 50 | 100 | 300 | 500 | 700 | 900

export type ThemeMode = 'light' | 'dark'

export interface HuePalette<H extends Hue = Hue> {
  id: H
  cn: string
  en: string
  50: string
  100: string
  300: string
  500: string
  700: string
  900: string
}

export const HUE_STEPS: readonly HueStep[] = [50, 100, 300, 500, 700, 900]

type HueScale = Record<HueStep, string>

const scale = (
  s50: string,
  s100: string,
  s300: string,
  s500: string,
  s700: string,
  s900: string,
): HueScale => ({ 50: s50, 100: s100, 300: s300, 500: s500, 700: s700, 900: s900 })

/**
 * Literal hex values per theme (mirrors `glaze.css`).
 * Dark scales are mirrored: 50 / 100 / 300 are low-chroma deep tints for surfaces,
 * 500 keeps the brand accent, 700 / 900 are the pastel inks.
 */
export const HUE_HEX: Record<ThemeMode, Record<PastelHue, HueScale>> = {
  light: {
    sky: scale('#F0F8FF', '#DDF0FF', '#A8D8FD', '#1F99E2', '#0E5C8A', '#05324E'),
    mint: scale('#F1F9F1', '#E0F4E0', '#B1E0B3', '#32AB48', '#0F6722', '#0B3912'),
    peach: scale('#FDF5ED', '#FDEAD6', '#F4C99B', '#E18D21', '#89400C', '#4D2104'),
    lilac: scale('#FBF4FD', '#F6E7FB', '#E6C3F1', '#BC69D5', '#743D84', '#3F2147'),
    rose: scale('#FFF3F5', '#FFE6EA', '#FCBFC9', '#E4597C', '#8E324A', '#4D1C28'),
    lemon: scale('#FCF9EB', '#F9F2D0', '#ECDA88', '#D2AB0E', '#764F0C', '#412A04'),
    aqua: scale('#EFF9F8', '#D9F4F0', '#A1E0D9', '#04A69D', '#0F635E', '#053734'),
    periwinkle: scale('#F5F6FF', '#E9ECFF', '#C7CEFE', '#7C80F8', '#4843B2', '#26275C'),
    coral: scale('#FFF4F1', '#FFE7E0', '#FEC1AE', '#E66236', '#913616', '#501E0D'),
  },
  dark: {
    sky: scale('#14222D', '#1B3242', '#2B5A7B', '#1F99E2', '#9ED1FA', '#DAEEFF'),
    mint: scale('#182418', '#213522', '#38603B', '#32AB48', '#A7DAAA', '#DCF2DD'),
    peach: scale('#281E13', '#3C2B1A', '#6E4E2A', '#E18D21', '#F0C18F', '#FCE7D2'),
    lilac: scale('#261C29', '#38283D', '#674770', '#BC69D5', '#E0BBEC', '#F5E5FA'),
    rose: scale('#2C1B1E', '#41262B', '#78434D', '#E4597C', '#F8B6C1', '#FFE3E7'),
    lemon: scale('#242113', '#342F1A', '#5F552A', '#D2AB0E', '#DFCB71', '#F4ECC7'),
    aqua: scale('#112423', '#163533', '#1C615C', '#04A69D', '#95DAD3', '#D5F2EF'),
    periwinkle: scale('#1D1F2E', '#2A2D45', '#4C5080', '#7C80F8', '#BFC6FF', '#E7EAFF'),
    coral: scale('#2C1C17', '#41271F', '#794636', '#E66236', '#FAB9A4', '#FFE5DD'),
  },
}

/** `var(--glaze-<name>)` reference to a theme-aware color defined in `glaze.css`. */
export function glazeVar(name: string): string {
  return `var(--glaze-${name})`
}

/** Theme-aware translucency: `alpha(theme.accent, 25)` → 25% of the resolved color. */
export function alpha(color: string, percent: number): string {
  return `color-mix(in srgb, ${color} ${percent}%, transparent)`
}

/**
 * Text color that stays readable on a fill, in both themes: `on-inverse` on the 700 / 900 steps,
 * the fixed dark `on-accent-ink` on 500, the family's own 900 on the light steps. A hex color
 * gets whichever of the two fixed inks contrasts more; anything else falls back to white.
 */
export function inkOn(fill: string): string {
  const token = /^var\(--glaze-([a-z]+)-?(\d+)\)$/.exec(fill.trim())
  if (token) {
    const [, name, step] = token
    const level = Number(step)
    if (name === 'n' || name === 'e') return glazeVar(level <= 400 ? 'n900' : 'n0')
    if (level >= 700) return glazeVar('on-inverse')
    if (level === 500) return glazeVar('on-accent-ink')
    return glazeVar(`${name}-900`)
  }
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(fill.trim())?.[1]
  if (hex) {
    const full = hex.length === 3 ? hex.replace(/./g, '$&$&') : hex
    const [r, g, b] = [0, 2, 4].map((at) => {
      const channel = parseInt(full.slice(at, at + 2), 16) / 255
      return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
    }) as [number, number, number]
    // Above this luminance dark text contrasts more than white
    if (0.2126 * r + 0.7152 * g + 0.0722 * b > 0.2) return glazeVar('on-accent-ink')
  }
  return glazeVar('on-accent')
}

/**
 * Translucent white "glass" fill for inner blocks on pastel tiles.
 * `glass(0.68)` is 68% white in light mode and thins automatically to a faint
 * highlight on the deep tinted tiles of dark mode (`--glaze-glass-k`).
 */
export function glass(opacity: number): string {
  return `rgb(255 255 255 / calc(${opacity} * var(--glaze-glass-k, 1)))`
}

const palette = <H extends Hue>(id: H, cn: string, en: string): HuePalette<H> => ({
  id,
  cn,
  en,
  50: glazeVar(`${id}-50`),
  100: glazeVar(`${id}-100`),
  300: glazeVar(`${id}-300`),
  500: glazeVar(`${id}-500`),
  700: glazeVar(`${id}-700`),
  900: glazeVar(`${id}-900`),
})

export const HUE_PALETTES: { [H in Hue]: HuePalette<H> } = {
  sky: palette('sky', '天蓝', 'Sky'),
  mint: palette('mint', '薄荷', 'Mint'),
  peach: palette('peach', '杏桃', 'Peach'),
  lilac: palette('lilac', '丁香', 'Lilac'),
  rose: palette('rose', '玫瑰', 'Rose'),
  lemon: palette('lemon', '柠檬', 'Lemon'),
  aqua: palette('aqua', '湖水', 'Aqua'),
  periwinkle: palette('periwinkle', '长春花', 'Periwinkle'),
  coral: palette('coral', '珊瑚', 'Coral'),
  accent: palette('accent', '强调色', 'Accent'),
}

/** The nine pastel families, in display order (`accent` is not a family of its own). */
export const HUE_LIST: HuePalette<PastelHue>[] = [
  HUE_PALETTES.sky,
  HUE_PALETTES.mint,
  HUE_PALETTES.peach,
  HUE_PALETTES.lilac,
  HUE_PALETTES.rose,
  HUE_PALETTES.lemon,
  HUE_PALETTES.aqua,
  HUE_PALETTES.periwinkle,
  HUE_PALETTES.coral,
]

export interface TileTheme {
  id: TileTone
  cn: string
  code: string
  bg: string
  ink: string
  /** Foreground for fills painted with `ink` (inverse buttons, active chips). */
  onInk: string
  soft: string
  accent: string
  mutedBar: string
  track: string
  divider: string
  dark?: boolean
}

const pastelTile = (id: Hue, cn: string, code: string): TileTheme => ({
  id,
  cn,
  code,
  bg: glazeVar(`${id}-100`),
  ink: glazeVar(`${id}-900`),
  onInk: glazeVar('on-inverse'),
  soft: glazeVar(`${id}-700`),
  accent: glazeVar(`${id}-500`),
  mutedBar: glazeVar(`${id}-300`),
  track: alpha(glazeVar(`${id}-900`), 12),
  divider: alpha(glazeVar(`${id}-900`), 15),
})

/**
 * Deep tiles keep white ink in both themes: `<Tile>` scopes them with `.glaze-on-dark`,
 * which re-applies the light scales, so `n0` is white and `n900` is near-black inside.
 */
const deepTile = (id: DarkTone, cn: string, code: string, accent: string): TileTheme => ({
  id,
  cn,
  code,
  bg: glazeVar(id),
  ink: glazeVar('n0'),
  onInk: glazeVar('n900'),
  soft: glazeVar(`${id}-soft`),
  accent: glazeVar(accent),
  mutedBar: alpha(glazeVar('n0'), 24),
  track: alpha(glazeVar('n0'), 16),
  divider: alpha(glazeVar('n0'), 16),
  dark: true,
})

export const TILE_THEMES: Record<TileTone, TileTheme> = {
  white: {
    id: 'white',
    cn: '纯白',
    code: 'N0',
    bg: glazeVar('n0'),
    ink: glazeVar('n900'),
    onInk: glazeVar('on-inverse'),
    soft: glazeVar('n700'),
    accent: glazeVar('accent-500'),
    mutedBar: glazeVar('track'),
    track: glazeVar('track'),
    divider: glazeVar('n50'),
  },
  sky: pastelTile('sky', '天蓝', 'Sky'),
  mint: pastelTile('mint', '薄荷', 'Mint'),
  peach: pastelTile('peach', '杏桃', 'Peach'),
  lilac: pastelTile('lilac', '丁香', 'Lilac'),
  rose: pastelTile('rose', '玫瑰', 'Rose'),
  lemon: pastelTile('lemon', '柠檬', 'Lemon'),
  aqua: pastelTile('aqua', '湖水', 'Aqua'),
  periwinkle: pastelTile('periwinkle', '长春花', 'Periwinkle'),
  coral: pastelTile('coral', '珊瑚', 'Coral'),
  accent: pastelTile('accent', '强调色', 'Accent'),
  'sky-dark': deepTile('sky-dark', '天蓝 · 深', 'Sky 900', 'sky-500'),
  'lilac-dark': deepTile('lilac-dark', '丁香 · 深', 'Lilac 900', 'lilac-300'),
  'aqua-dark': deepTile('aqua-dark', '湖水 · 深', 'Aqua 900', 'aqua-300'),
  ink: deepTile('ink', '墨色', 'Ink', 'accent-300'),
}

/** Literal backgrounds of the 4 deep tiles per theme (mirrors `glaze.css`). */
export const DEEP_TILE_HEX: Record<ThemeMode, Record<DarkTone, string>> = {
  light: { 'sky-dark': '#033353', 'lilac-dark': '#44184B', 'aqua-dark': '#003934', ink: '#1B1F27' },
  dark: { 'sky-dark': '#084066', 'lilac-dark': '#53245A', 'aqua-dark': '#024742', ink: '#2A2F38' },
}

/** Page-level color restraint tiers for Bento grids. */
export type ColorMode = 'restrained' | 'harmonious' | 'expressive'

/** Curated multi-tone and monochrome Bento palette identifiers. */
export type BentoPaletteId =
  | 'monochrome-pro'
  | 'mineral-cool'
  | 'glaze-studio'
  | 'botanical'
  | 'warm-editorial'
  | 'pastel-bento'

/** Semantic role of a card inside a Bento grid when assigning a tile tone. */
export type BentoCardRole = 'hero' | 'dense' | 'highlight' | 'feature'

export interface BentoPalette {
  id: BentoPaletteId
  /** English display name */
  en: string
  /** Chinese display name */
  cn: string
  /** Color restraint tier: restrained (1 hue), harmonious (2–3 hues), or expressive (3–5 hues) */
  mode: ColorMode
  /** Recommended root accent hue */
  accent: PastelHue
  /** CSS class to apply on the page container or `<html>` */
  accentClass: `glaze-accent-${PastelHue}`
  /** Deep anchor tone for 1–2 hero cards */
  hero: DarkTone
  /** Coordinated pastel tile tones ordered from primary to secondary accent */
  tones: readonly TileTone[]
  /** Target percentage of `white` tiles across the page (0–100) */
  whiteShare: number
  /** Recommended product and page domains */
  useCase: string
}

/**
 * Curated Bento tile palettes combining Glaze's pastel and deep tones.
 * Pick one palette per page based on product tone instead of combining arbitrary hues:
 * - `restrained`: ~70% white, `accent` + deep anchor (finance, enterprise admin, ops)
 * - `harmonious`: ~55% white, 2–3 analogous hues + matching deep anchor (workspace, AI, analytics)
 * - `expressive`: ~40–45% white, 3 balanced pastel hues + one deep anchor (personal OS, smart home, creator)
 */
export const BENTO_PALETTES: Record<BentoPaletteId, BentoPalette> = {
  'monochrome-pro': {
    id: 'monochrome-pro',
    en: 'Monochrome Pro',
    cn: '专业单色',
    mode: 'restrained',
    accent: 'periwinkle',
    accentClass: 'glaze-accent-periwinkle',
    hero: 'ink',
    tones: ['accent'],
    whiteShare: 70,
    useCase: 'Finance terminals, enterprise admin consoles, cloud observability, audit and settings',
  },
  'mineral-cool': {
    id: 'mineral-cool',
    en: 'Mineral Cool',
    cn: '清透矿蓝',
    mode: 'harmonious',
    accent: 'sky',
    accentClass: 'glaze-accent-sky',
    hero: 'sky-dark',
    tones: ['sky', 'aqua', 'periwinkle'],
    whiteShare: 55,
    useCase: 'DevOps consoles, homelab dashboards, analytics, technical productivity tools',
  },
  'glaze-studio': {
    id: 'glaze-studio',
    en: 'Glaze Studio',
    cn: '经典釉彩',
    mode: 'harmonious',
    accent: 'lilac',
    accentClass: 'glaze-accent-lilac',
    hero: 'lilac-dark',
    tones: ['lilac', 'periwinkle', 'sky'],
    whiteShare: 55,
    useCase: 'AI studios, engineering workspaces, creative SaaS, product showcases',
  },
  botanical: {
    id: 'botanical',
    en: 'Botanical Living',
    cn: '自然植萃',
    mode: 'expressive',
    accent: 'aqua',
    accentClass: 'glaze-accent-aqua',
    hero: 'aqua-dark',
    tones: ['mint', 'aqua', 'lemon'],
    whiteShare: 40,
    useCase: 'Smart home consoles, solar and energy monitoring, health and wellness dashboards',
  },
  'warm-editorial': {
    id: 'warm-editorial',
    en: 'Warm Editorial',
    cn: '暖调生活',
    mode: 'expressive',
    accent: 'coral',
    accentClass: 'glaze-accent-coral',
    hero: 'ink',
    tones: ['peach', 'lemon', 'rose'],
    whiteShare: 40,
    useCase: 'Creator hubs, social profiles, lifestyle apps, editorial landing pages',
  },
  'pastel-bento': {
    id: 'pastel-bento',
    en: 'Pastel Bento',
    cn: '轻盈多彩',
    mode: 'expressive',
    accent: 'periwinkle',
    accentClass: 'glaze-accent-periwinkle',
    hero: 'ink',
    tones: ['sky', 'peach', 'mint'],
    whiteShare: 40,
    useCase: 'Personal life OS, multi-topic daily dashboards, expressive Bento portfolios',
  },
}

/** Curated Bento palettes in display order. */
export const BENTO_PALETTE_LIST: readonly BentoPalette[] = Object.values(BENTO_PALETTES)

/**
 * Picks a tile tone from a curated Bento palette by card role:
 * - `hero`: deep anchor tone (`ink` / `*-dark`)
 * - `dense`: `'white'` for tables, forms, long lists, and complex charts
 * - `highlight` / `feature`: cycles through the palette's coordinated pastel tones
 */
export function pickBentoTone(
  paletteId: BentoPaletteId,
  role: BentoCardRole,
  slotIndex = 0,
): TileTone {
  const p = BENTO_PALETTES[paletteId]
  if (role === 'dense') return 'white'
  if (role === 'hero') return p.hero
  return p.tones[Math.abs(slotIndex) % p.tones.length] ?? 'accent'
}

export type NeutralKey =
  | 'n0'
  | 'canvas'
  | 'n25'
  | 'n50'
  | 'n100'
  | 'n150'
  | 'n300'
  | 'n400'
  | 'n500'
  | 'n600'
  | 'n700'
  | 'n800'
  | 'n900'

/** `hex` / `darkHex` are the literal values per theme; `color` is the theme-aware reference. */
export const NEUTRALS = [
  { key: 'n0', name: 'N0', hex: '#FFFFFF', darkHex: '#171A20', color: 'var(--glaze-n0)', use: '卡片、浮层' },
  { key: 'canvas', name: 'Canvas', hex: '#F6F7FA', darkHex: '#0D0F13', color: 'var(--glaze-canvas)', use: '页面背景' },
  { key: 'n25', name: 'N25', hex: '#F6F7F9', darkHex: '#1F2229', color: 'var(--glaze-n25)', use: '内嵌区块、表单控件' },
  { key: 'n50', name: 'N50', hex: '#F1F2F5', darkHex: '#242830', color: 'var(--glaze-n50)', use: '柔和底色、悬停底色' },
  { key: 'n100', name: 'N100', hex: '#E9EBEF', darkHex: '#2B3039', color: 'var(--glaze-n100)', use: '分隔线、浮层描边' },
  { key: 'n150', name: 'N150', hex: '#E1E4E9', darkHex: '#323842', color: 'var(--glaze-n150)', use: '列表分隔线' },
  { key: 'n300', name: 'N300', hex: '#CDD2DA', darkHex: '#464C58', color: 'var(--glaze-n300)', use: '连接线、禁用态' },
  { key: 'n400', name: 'N400', hex: '#A9B0BB', darkHex: '#5E6573', color: 'var(--glaze-n400)', use: '控件描边、装饰图标' },
  { key: 'n500', name: 'N500', hex: '#666D7A', darkHex: '#9299A5', color: 'var(--glaze-n500)', use: '元信息、占位符' },
  { key: 'n600', name: 'N600', hex: '#555C69', darkHex: '#B7BECB', color: 'var(--glaze-n600)', use: '说明文字' },
  { key: 'n700', name: 'N700', hex: '#3E4550', darkHex: '#CED3DC', color: 'var(--glaze-n700)', use: '标签文字' },
  { key: 'n800', name: 'N800', hex: '#323843', darkHex: '#CED3DC', color: 'var(--glaze-n800)', use: '次级正文' },
  { key: 'n900', name: 'N900', hex: '#1B1F27', darkHex: '#EDEFF3', color: 'var(--glaze-n900)', use: '正文、数字、主按钮' },
] as const satisfies readonly {
  key: NeutralKey
  name: string
  hex: string
  darkHex: string
  color: string
  use: string
}[]

export const NEUTRAL_HEX: Record<ThemeMode, Record<NeutralKey, string>> = {
  light: Object.fromEntries(NEUTRALS.map((n) => [n.key, n.hex])) as Record<NeutralKey, string>,
  dark: Object.fromEntries(NEUTRALS.map((n) => [n.key, n.darkHex])) as Record<NeutralKey, string>,
}

const status = (name: string, label: string, base: string, hue: Hue) => ({
  name,
  label,
  dot: glazeVar(`${hue}-500`),
  base,
  bg50: glazeVar(`${hue}-50`),
  pillBg: glazeVar(`${hue}-100`),
  ink: glazeVar(`${hue}-700`),
})

export const SEMANTIC_TOKENS: Record<
  Status,
  {
    name: string
    label: string
    dot: string
    base: string
    bg50: string
    pillBg: string
    ink: string
  }
> = {
  normal: status('正常', '正常', '薄荷 500', 'mint'),
  warning: status('注意', '注意', '杏桃 500', 'peach'),
  error: status('异常', '异常', '珊瑚 500', 'coral'),
  info: status('信息', '进行中', '天蓝 500', 'sky'),
  disabled: {
    name: '停用',
    label: '已停用',
    dot: glazeVar('n300'),
    base: '中性 300',
    bg50: glazeVar('n25'),
    pillBg: glazeVar('n50'),
    ink: glazeVar('n700'),
  },
}

export type MarketTrend = 'up' | 'down' | 'flat'

/**
 * Rise / fall colours for market data. Glaze follows the mainland-China convention:
 * red (coral) for rising, green (mint) for falling. Every finance card, block and page
 * reads these two maps, so swap `up` and `down` in both to get green-up / red-down.
 */
export const TREND_HUES: Record<Exclude<MarketTrend, 'flat'>, HuePalette> = {
  up: HUE_PALETTES.coral,
  down: HUE_PALETTES.mint,
}

/** Status token matching each trend, for `<StatusPill>` and `SEMANTIC_TOKENS` lookups. */
export const TREND_STATUS: Record<MarketTrend, Status> = {
  up: 'error',
  down: 'normal',
  flat: 'disabled',
}

/**
 * Theme-aware DataViz ramps. Because hue scales mirror in dark mode, sequential /
 * heatmap ramps always run from "close to the surface" to "most prominent".
 */
export const DATAVIZ_PALETTES = {
  /**
   * Default series order for every chart: the accent first, then its deep shade, a neutral,
   * its light shade. Other families only start at the fifth series, so one or two series
   * never turn a card into a rainbow.
   */
  series: [
    glazeVar('accent-500'),
    glazeVar('accent-700'),
    glazeVar('n400'),
    glazeVar('accent-300'),
    glazeVar('aqua-500'),
    glazeVar('peach-500'),
    glazeVar('rose-500'),
    glazeVar('sky-500'),
    glazeVar('mint-500'),
    glazeVar('lilac-500'),
    glazeVar('lemon-500'),
  ],
  /** Unrelated categories that need a colour each (pass as explicit series colours). */
  categorical: [
    glazeVar('periwinkle-500'),
    glazeVar('aqua-500'),
    glazeVar('peach-500'),
    glazeVar('rose-500'),
    glazeVar('sky-500'),
    glazeVar('mint-500'),
    glazeVar('lilac-500'),
    glazeVar('lemon-500'),
  ],
  sequential: [
    glazeVar('accent-100'),
    glazeVar('accent-300'),
    glazeVar('accent-500'),
    glazeVar('accent-700'),
    glazeVar('accent-900'),
  ],
  diverging: [
    glazeVar('coral-700'),
    glazeVar('coral-500'),
    glazeVar('coral-300'),
    glazeVar('n50'),
    glazeVar('aqua-300'),
    glazeVar('aqua-500'),
    glazeVar('aqua-700'),
  ],
  heatmapLevels: [
    glazeVar('n50'),
    glazeVar('accent-100'),
    glazeVar('accent-300'),
    glazeVar('accent-500'),
    glazeVar('accent-700'),
  ],
} as const

export const RADII_TOKENS = [
  { px: 24, label: '卡片 / Dialog / Drawer', bg: 'var(--glaze-accent-100)', size: 96 },
  { px: 16, label: '浮层（Menu / Select / Popover）', bg: 'var(--glaze-n100)', size: 84 },
  { px: 14, label: '内嵌块（Textarea / Fieldset / Accordion）', bg: 'var(--glaze-n100)', size: 74 },
  { px: 10, label: '列表行、滑块轨道', bg: 'var(--glaze-n100)', size: 56 },
  { px: 8, label: '菜单项、图标底色', bg: 'var(--glaze-n100)', size: 40 },
  { px: 999, label: '单行控件（Button / Input / Select / Tabs）', bg: 'var(--glaze-n100)', size: 72, height: 26, displayLabel: '胶囊' },
] as const

export const SPACING_TOKENS = [
  { v: 4, use: '图标与文字' },
  { v: 8, use: '标签之间' },
  { v: 12, use: '列表行距' },
  { v: 16, use: '网格间隙' },
  { v: 20, use: '内嵌区块内边距' },
  { v: 24, use: '卡片内边距' },
  { v: 32, use: '区块之间' },
  { v: 48, use: '页面分区' },
] as const

export const FONT_STACK_ROLES = [
  {
    role: '标题与数字',
    token: '--font-display',
    family: 'Inter + PingFang SC / Microsoft YaHei UI',
    weights: '600（标题）· 700（大号数字）',
  },
  {
    role: '正文与控件',
    token: '--font-sans',
    family: 'Inter + PingFang SC / Microsoft YaHei UI',
    weights: '400（正文）· 500（标签与控件）· 600（标题）',
  },
  {
    role: '代码与等宽',
    token: '--font-mono',
    family: 'IBM Plex Mono + PingFang SC / Microsoft YaHei UI',
    weights: '400 / 500 / 600 · 斜体注释',
  },
] as const

export const TYPOGRAPHY_SCALE = [
  {
    name: '数字 XL',
    sample: '1,284',
    family: 'var(--font-display)',
    size: '60px',
    lh: '60px',
    weight: 700,
    ls: '-0.025em',
    color: 'var(--glaze-n900)',
    spec: 'text-6xl · 700 · 60 / 60',
  },
  {
    name: '数字 L',
    sample: '72%',
    family: 'var(--font-display)',
    size: '48px',
    lh: '48px',
    weight: 700,
    ls: '-0.025em',
    color: 'var(--glaze-n900)',
    spec: 'text-5xl · 700 · 48 / 48',
  },
  {
    name: '数字 M',
    sample: '36.5',
    family: 'var(--font-display)',
    size: '30px',
    lh: '36px',
    weight: 700,
    ls: '-0.025em',
    color: 'var(--glaze-n900)',
    spec: 'text-3xl · 700 · 30 / 36',
  },
  {
    name: '页面标题',
    sample: '页面标题 Overview',
    family: 'var(--font-display)',
    size: '36px',
    lh: '40px',
    weight: 600,
    ls: '-0.025em',
    color: 'var(--glaze-n900)',
    spec: 'text-4xl · 600 · 36 / 40',
  },
  {
    name: '卡片标题',
    sample: '卡片标题 API 状态',
    family: 'var(--font-display)',
    size: '20px',
    lh: '28px',
    weight: 600,
    ls: '0',
    color: 'var(--glaze-n900)',
    spec: 'text-xl · 600 · 20 / 28',
  },
  {
    name: '小标题',
    sample: '小标题 SLA 概览',
    family: 'var(--font-sans)',
    size: '16px',
    lh: '24px',
    weight: 600,
    ls: '0',
    color: 'var(--glaze-n900)',
    spec: 'text-base · 600 · 16 / 24',
  },
  {
    name: '正文与控件',
    sample: '本周共处理 128 个请求，平均响应 42 ms。',
    family: 'var(--font-sans)',
    size: '14px',
    lh: '20px',
    weight: 400,
    ls: '0',
    color: 'var(--glaze-n900)',
    spec: 'text-sm · 400 · 14 / 20',
  },
  {
    name: '标签',
    sample: '今日请求 · P95',
    family: 'var(--font-sans)',
    size: '14px',
    lh: '20px',
    weight: 500,
    ls: '0',
    color: 'var(--glaze-n700)',
    spec: 'text-sm · 500 · 14 / 20',
  },
  {
    name: '说明',
    sample: '12:30 更新 · 3 节点在线',
    family: 'var(--font-sans)',
    size: '12px',
    lh: '16px',
    weight: 400,
    ls: '0',
    color: 'var(--glaze-n600)',
    spec: 'text-xs · 400 · 12 / 16',
  },
  {
    name: '角标',
    sample: 'NEW · ⌘K · 99+',
    family: 'var(--font-sans)',
    size: '11px',
    lh: '14px',
    weight: 500,
    ls: '0',
    color: 'var(--glaze-n700)',
    spec: 'text-2xs · 500 · 11 / 14',
  },
] as const
