/**
 * The four icon libraries Glaze works with. Client-safe: names, roles and licenses only.
 * Icon names and shapes are read from the npm packages at build time by `scripts/icon-sets.mjs`
 * and served from `/icon-sets/*.json`.
 */
export type IconSetId = 'phosphor' | 'lucide' | 'remix' | 'kubai'

/** `ui`: single color, 14–20px, inside controls and rows. `feature`: 24px and up, with motion, inside FeatureIcon. */
export type IconRole = 'ui' | 'feature'

export type KubaiStyle = 'layered' | 'duotone' | 'line'

export interface IconSetMeta {
  id: IconSetId
  name: string
  role: IconRole
  /** npm package the components come from */
  pkg: string
  url: string
  license: string
  /** Styles to choose from; shapes are in `/icon-sets/<id>-<style>.json`, except Kubai's, which load as live components */
  styles: string[]
}

export const ICON_SETS: IconSetMeta[] = [
  {
    id: 'phosphor',
    name: 'Phosphor',
    role: 'ui',
    pkg: '@phosphor-icons/react',
    url: 'https://phosphoricons.com',
    license: 'MIT',
    styles: ['thin', 'light', 'regular', 'bold', 'fill', 'duotone'],
  },
  {
    id: 'lucide',
    name: 'Lucide',
    role: 'ui',
    pkg: 'lucide-react',
    url: 'https://lucide.dev',
    license: 'ISC',
    styles: ['outline'],
  },
  {
    id: 'remix',
    name: 'Remix Icon',
    role: 'ui',
    pkg: '@remixicon/react',
    url: 'https://remixicon.com',
    license: 'Remix Icon License',
    styles: ['line', 'fill'],
  },
  {
    id: 'kubai',
    name: 'Kubai',
    role: 'feature',
    pkg: 'kubai-icons-react',
    url: 'https://icons.kubai.design',
    license: 'MIT',
    styles: ['layered', 'duotone', 'line'],
  },
]

export const ICON_SET_BY_ID = Object.fromEntries(ICON_SETS.map((s) => [s.id, s])) as Record<IconSetId, IconSetMeta>

/** One icon in `/icon-sets/<id>.json`: name, component name, category, search words */
export interface IconEntry {
  n: string
  e: string
  c: string
  t: string
  /** Remix icons without a line / fill pair */
  single?: boolean
  /** Styles a Kubai icon exists in */
  s?: KubaiStyle[]
  /** Badge variants of a Kubai icon in each style */
  b?: Partial<Record<KubaiStyle, string[]>>
}

export interface IconSetIndex {
  viewBox: string
  icons: IconEntry[]
}

/** `/icon-sets/<id>-<style>.json`: icon name → markup inside the `<svg>` */
export type IconShapes = Record<string, string>
