/**
 * Glaze code rules that a script can check, as plain data.
 *
 * One list, three uses:
 *   - `pnpm run check` lints `registry/glaze/**` and the docs examples (scripts/check.mjs)
 *   - `@glaze/check` ships the same rules to user projects (scope `app`)
 *   - the "common mistakes" tables in the llms docs and the skill come from `bad` / `good`
 *
 * A rule is `{ id, scope, message, patterns | check, bad?, good?, ignore? }`:
 *   scope     `registry` (this repo) and / or `app` (a project that uses Glaze)
 *   patterns  regular expressions matched against code with comments blanked out
 *   check     a named check in scripts/rules/engine.mjs, for what a single regex cannot express
 *   ignore    repo paths (regex source) the rule skips, each with the reason next to it
 *   bad/good  one-line example for the docs
 *
 * Rules that need a parser (imports, JSDoc, comments) are in scripts/check.mjs, not here.
 */

const COLOR_UTILS = 'bg|text|border|ring|fill|stroke|outline|divide|from|via|to|decoration|caret|accent|shadow|placeholder'
const TW_PALETTE =
  'slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose'

export const RULES = [
  {
    id: 'no-as-child',
    scope: ['registry', 'app'],
    message: 'Base UI has no `asChild`. Compose with the `render` prop.',
    patterns: ['\\basChild\\b'],
    bad: '<DialogTrigger asChild><Button /></DialogTrigger>',
    good: '<DialogTrigger render={<Button />} />',
  },
  {
    id: 'no-radix',
    scope: ['registry', 'app'],
    message: 'Glaze is built on Base UI. Do not import Radix primitives.',
    patterns: ["from ['\"]@radix-ui/"],
    bad: "import * as Dialog from '@radix-ui/react-dialog'",
    good: "import { Dialog, DialogContent } from '@/components/ui/dialog'",
  },
  {
    id: 'portal-direction',
    scope: ['registry'],
    message: 'Pass the current direction to Base UI portals so a popup outside its trigger’s DOM subtree follows the same direction.',
    patterns: ['<Base\\w+\\.Portal\\b(?![^>]*\\bdir\\s*=)'],
    bad: '<BasePopover.Portal>',
    good: '<BasePopover.Portal dir={useDirection()}>',
  },
  {
    id: 'cn-from-cn',
    scope: ['registry', 'app'],
    message: "Import `cn` from the `cn` package.",
    patterns: ["import\\s*\\{[^}]*\\bcn\\b[^}]*\\}\\s*from\\s*['\"]@/lib/utils['\"]"],
    bad: "import { cn } from '@/lib/utils'",
    good: "import { cn } from 'cn'",
  },
  {
    id: 'no-barrel-import',
    scope: ['registry', 'app'],
    message: 'Import each component from its own file.',
    patterns: ["from ['\"]@/components/(?:ui|cards|blocks)['\"]"],
    bad: "import { Button } from '@/components/ui'",
    good: "import { Button } from '@/components/ui/button'",
  },
  {
    id: 'no-hardcoded-color',
    scope: ['registry', 'app'],
    message: 'Use `bg-glaze-*` / `text-glaze-*` utilities or `var(--glaze-*)` so the color follows light and dark mode.',
    patterns: [
      `(?<![\\w-])(?:${COLOR_UTILS})-(?:white|black)(?![\\w-])`,
      `(?<![\\w-])(?:${COLOR_UTILS})-(?:${TW_PALETTE})-(?:50|[1-9]00|950)(?![\\w-])`,
      '-\\[#[0-9a-fA-F]{3,8}\\]',
      '-\\[(?:rgba?|hsla?)\\(',
    ],
    bad: 'bg-white text-[#1B1F27]',
    good: 'bg-glaze-n0 text-glaze-n900',
  },
  {
    id: 'no-hex-literal',
    scope: ['registry'],
    message: 'Read colors from `@/lib/tokens` (`HUE_PALETTES`, `TILE_THEMES`, `alpha()`) instead of a hex string.',
    patterns: ["['\"]#[0-9a-fA-F]{6}(?:[0-9a-fA-F]{2})?['\"]"],
    ignore: [
      'registry/glaze/lib/tokens\\.ts$', // HUE_HEX is the one place hex values are defined
      'registry/glaze/lib/(social|social-icons|color)\\.ts$', // brand colors, color math
      'registry/glaze/ui/(color-picker|color-swatch|qr-code|barcode|matrix-code)\\.tsx$', // the value is a color
      'registry/glaze/cards/(palette-strip-card|brand-color-card)\\.tsx$', // cards that show a palette
      'registry/glaze/(blocks|pages)/', // sample data: brand colors, swatches and artboards
      'src/docs/examples/', // sample values passed to color controls
      'src/docs/components/GlazeLogo\\.tsx$', // the logo keeps its brand colors in both modes
    ],
  },
  {
    id: 'type-scale',
    scope: ['registry', 'app'],
    message:
      'Use the type scale (`text-2xs` … `text-6xl`), scale line heights (`leading-5`), and `tracking-tight` / `tracking-wide` only. Font weights are 400, `font-medium`, `font-semibold`, `font-bold`.',
    patterns: [
      '(?<![\\w-])text-\\[[\\d.]+(?:px|rem|em)\\]',
      '(?<![\\w-])leading-\\[',
      '(?<![\\w-])tracking-\\[',
      '(?<![\\w-])tracking-(?:tighter|wider|widest)(?![\\w-])',
      '(?<![\\w-])font-(?:thin|extralight|light|extrabold|black)(?![\\w-])',
    ],
    bad: 'text-[13px] leading-[18px]',
    good: 'text-sm leading-5',
  },
  {
    id: 'font-weight-by-size',
    scope: ['registry', 'app'],
    message:
      'Weight follows size: no `font-semibold` or `font-bold` at `text-xs` and below, no `font-bold` below `text-3xl`.',
    check: 'font-weight',
    bad: 'text-xs font-semibold',
    good: 'text-xs font-medium',
  },
  {
    id: 'muted-text',
    scope: ['registry', 'app'],
    message:
      '`text-glaze-n500` is the meta color: times, counts and units at `text-xs` or smaller, plus placeholders and decorative icons. Text at `text-sm` and above is `text-glaze-n600` (notes), `n700` (labels) or `n900`.',
    check: 'muted-text',
    bad: 'text-sm text-glaze-n500',
    good: 'text-sm text-glaze-n600',
  },
  {
    id: 'mono-figures',
    scope: ['registry', 'app'],
    message:
      'Figures (amounts, percentages, counts, times) use the body font; tabular figures are on globally. `font-glaze-mono` is for code, commands, hashes and IDs, and needs no `tabular-nums`.',
    patterns: ['font-glaze-mono[^\'"`\\n]*tabular-nums', 'tabular-nums[^\'"`\\n]*font-glaze-mono'],
    bad: 'font-glaze-mono text-sm tabular-nums',
    good: 'text-sm font-semibold tabular-nums',
  },
  {
    id: 'accent-ring',
    scope: ['registry', 'app'],
    message:
      'Focus rings, selection rings and outlines read the accent (`ring-glaze-accent-500`). `periwinkle` is only what the accent defaults to.',
    patterns: ['(?<![\\w-])(?:ring|outline)-glaze-periwinkle-\\d+'],
    bad: 'focus-visible:ring-glaze-periwinkle-500',
    good: 'focus-visible:ring-glaze-accent-500',
  },
  {
    id: 'hue-default',
    scope: ['registry', 'app'],
    message: "A `hue` prop defaults to `'accent'`, so the component follows the app's accent color.",
    patterns: ["(?<![\\w.])(?:hue|accent|[a-zA-Z]+Hue)\\s*=\\s*['\"]periwinkle['\"]\\s*[,)}]"],
    bad: "function Meter({ hue = 'periwinkle' }) {}",
    good: "function Meter({ hue = 'accent' }) {}",
  },
  {
    id: 'radius-scale',
    scope: ['registry', 'app'],
    message:
      'Radii come from the scale: `rounded-tile` 24, `rounded-overlay` 20, `rounded-inner` 14, `rounded-control` 10, `rounded-item` / `rounded-icon` 8, `rounded-thumb` 6, `rounded-full`. Arbitrary values are only for corners under 6px.',
    patterns: [
      '(?<![\\w-])rounded(?:-[trblse]{1,2})?-(?:md|lg|xl|2xl|3xl)(?![\\w-])',
      '(?<![\\w-])rounded(?:-[trblse]{1,2})?-\\[(?:[6-9]|\\d{2,})(?:\\.\\d+)?px\\]',
    ],
    ignore: [
      'registry/glaze/ui/combobox\\.tsx$', // a chip field that wraps keeps the 20px corner of a one-line pill
      'src/docs/components/MiniThumb\\.tsx$', // page thumbnails are drawn at miniature scale
    ],
    bad: 'rounded-lg rounded-[10px]',
    good: 'rounded-control',
  },
  {
    id: 'hit-area',
    scope: ['registry', 'app'],
    message:
      'A clickable control under 44px adds `glaze-hit-area`: touch gets a 44px target, the look stays. Tightly packed ones add `[--glaze-hit-size:32px]`.',
    check: 'hit-area',
    bad: 'inline-flex h-7 w-7 cursor-pointer',
    good: 'glaze-hit-area [--glaze-hit-size:32px] inline-flex h-7 w-7 cursor-pointer',
  },
  {
    id: 'no-arbitrary-shadow',
    scope: ['registry', 'app'],
    message: 'Use `shadow-glaze-subtle`, `shadow-glaze-knob`, `shadow-glaze-overlay` or `shadow-glaze-modal`.',
    patterns: ['(?<![\\w-])shadow-\\[[^\\]]*(?:rgba?\\(|hsla?\\(|#[0-9a-fA-F]{3})'],
    bad: 'shadow-[0_1px_2px_rgba(0,0,0,0.08)]',
    good: 'shadow-glaze-subtle',
  },
  {
    id: 'no-overlay-blur',
    scope: ['registry', 'app'],
    message: 'Dialog and drawer backdrops are a plain scrim: `bg-glaze-scrim`, no `backdrop-blur`.',
    check: 'overlay-blur',
    bad: 'bg-black/40 backdrop-blur-md',
    good: 'bg-glaze-scrim',
  },
  {
    id: 'tile-chrome',
    scope: ['registry', 'app'],
    message: '`<Tile>` draws its own hairline border and has no shadow. Do not add `border` or `shadow-*`.',
    patterns: ['<Tile\\b[^>]*className=["\'][^"\']*(?<![\\w-])(?:border(?:-[a-z0-9]+)*|shadow-[\\w-]+)(?![\\w-])'],
    bad: '<div className="rounded-xl border shadow-sm bg-white">',
    good: '<Tile tone="white" size="s">',
  },
  {
    id: 'phosphor-icon-names',
    scope: ['registry', 'app'],
    message: 'Phosphor exports end in `Icon` (`PlusIcon`). The unsuffixed names are deprecated.',
    check: 'phosphor-imports',
    bad: "import { Plus } from '@phosphor-icons/react'",
    good: "import { PlusIcon } from '@phosphor-icons/react'",
  },
  {
    id: 'kubai-deep-import',
    scope: ['registry', 'app'],
    message: "Import Kubai icons one by one: `import WalletIcon from 'kubai-icons-react/icons/wallet'`.",
    patterns: ["import\\s+(?!type\\b)[^;\\n]*from ['\"]kubai-icons-react['\"]"],
    bad: "import { WalletIcon } from 'kubai-icons-react'",
    good: "import WalletIcon from 'kubai-icons-react/icons/wallet'",
  },
  {
    id: 'ui-icon-library',
    scope: ['registry'],
    message: 'UI icons come from `@phosphor-icons/react`. `lucide-react` and `@remixicon/react` are only for the icons page.',
    patterns: ["from ['\"](?:lucide-react|@remixicon/react)['\"]"],
    ignore: [
      'src/docs/(islands|components|pages)/.*[Ii]con', // the icons page shows all four libraries
      'src/docs/examples/demos/(item-icon|feature-icon)\\.tsx$', // demos of the icon containers
    ],
    bad: "import { Plus } from 'lucide-react'",
    good: "import { PlusIcon } from '@phosphor-icons/react'",
  },
  {
    id: 'no-forward-ref',
    scope: ['registry'],
    message: 'React 19 passes `ref` as a prop. Type props as `React.ComponentProps<…>` and drop `forwardRef`.',
    patterns: ['\\bforwardRef\\b'],
  },
  {
    id: 'no-compat-code',
    scope: ['registry'],
    message: 'No compatibility shims: change the API and migrate every caller instead of keeping `@deprecated` exports.',
    patterns: ['@deprecated'],
    keepComments: true,
  },
]

/** Phosphor exports that are not icons, so they keep their name. */
export const PHOSPHOR_NON_ICONS = ['IconContext', 'IconBase', 'Icon', 'IconProps', 'IconWeight', 'SSR']
