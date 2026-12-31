// Markdown and scripts that AI agents read, rendered from catalog data. Used by build-registry.mjs.
// Everything here is English and takes its facts (counts, names, rules) as arguments, so nothing
// in the output is written by hand twice.

const escPipe = (text) => text.replace(/\|/g, '\\|')
const oneLine = (text) => text.replace(/\s+/g, ' ').trim()

export const SIZE_SPECS = {
  s: { span: '1 × 1', minHeight: '200px' },
  w: { span: '2 × 1', minHeight: '200px' },
  t: { span: '1 × 2', minHeight: '416px' },
  l: { span: '2 × 2', minHeight: '416px' },
  f: { span: 'full width', minHeight: 'auto' },
}

/** Sizes a card supports, as printed in catalogs: `S/W`. */
export const sizeList = (sizes) => sizes.map((s) => s.toUpperCase()).join('/')

/** Markdown link for one entry of a section's `inherits`. */
export function inheritLink(link, base) {
  if (link.kind === 'local') return `\`${link.label}\` (this page)`
  if (link.kind === 'base-ui') return `[${link.label}](${link.url}.md)`
  if (link.kind === 'glaze') {
    if (link.layer === 'ui') return `[${link.label}](${base}/llms/components/${link.slug}.md)`
    if (link.layer === 'lib') return `[${link.label}](${base}/r/${link.slug}.json)`
    return `[${link.label}](${base}/llms/${link.layer}/${link.slug}.md)`
  }
  return link.label.startsWith('<') ? `[\`${link.label}\`](${link.url})` : `[${link.label}](${link.url})`
}

function propsTable(props, where, propDesc) {
  const lines = ['| Prop | Type | Default | Description |', '| --- | --- | --- | --- |']
  for (const p of props) {
    const def = p.defaultValue ? `\`${escPipe(oneLine(p.defaultValue))}\`` : '—'
    lines.push(`| \`${p.name}${p.required ? '' : '?'}\` | \`${escPipe(p.type)}\` | ${def} | ${propDesc(p, where) || '—'} |`)
  }
  return lines
}

/**
 * API of a file: one heading per exported component with its own props and links to what it
 * inherits, then the exported types.
 */
export function renderApi(api, { slug, base, propDesc, heading = '###' }) {
  const lines = []
  for (const sec of api.sections) {
    const links = (sec.inherits ?? []).map((link) => inheritLink(link, base))
    if (!sec.props.length && !links.length && api.sections.length > 1 && /^use[A-Z]/.test(sec.name)) {
      lines.push(`${heading} ${sec.name}`, '', 'Hook; see the examples above.', '')
      continue
    }
    lines.push(`${heading} ${sec.name}`, '')
    if (links.length) {
      const narrowed = /\b(?:Omit|Pick)</.test(sec.extends) ? ` Narrowed as \`${escPipe(oneLine(sec.extends))}\`.` : ''
      lines.push(`Also takes the props of ${links.join(', ')}.${narrowed}`, '')
    }
    if (sec.props.length) lines.push(...propsTable(sec.props, `${slug}/${sec.name}`, propDesc), '')
    else if (!links.length) lines.push('No props.', '')
  }
  if (api.helperInterfaces.length || api.typeAliases.length) {
    lines.push(`${heading} Types`, '')
    for (const hi of api.helperInterfaces) {
      const described = hi.props.some((p) => p.description)
      lines.push(`**\`${hi.name}\`**`, '')
      lines.push(described ? '| Field | Type | Required | Description |' : '| Field | Type | Required |')
      lines.push(described ? '| --- | --- | --- | --- |' : '| --- | --- | --- |')
      for (const p of hi.props) {
        const row = `| \`${p.name}\` | \`${escPipe(p.type)}\` | ${p.required ? 'Yes' : 'No'} |`
        lines.push(described ? `${row} ${propDesc(p, `${slug}/${hi.name}`) || '—'} |` : row)
      }
      lines.push('')
    }
    for (const alias of api.typeAliases) {
      const note = alias.description ? ` — ${alias.description}` : ''
      lines.push(`- \`${alias.name}\` = \`${escPipe(oneLine(alias.definition))}\`${note}`)
    }
    if (api.typeAliases.length) lines.push('')
  }
  return lines
}

function depsLines(item, base) {
  const lines = []
  const byLayer = { blocks: [], cards: [], ui: [], other: [] }
  for (const dep of item.registryDependencies) {
    const name = dep.replace(/^@glaze\//, '')
    const layer = item.depLayers?.[name] ?? 'other'
    byLayer[layer].push(name)
  }
  const fmt = (names, layer) =>
    names.map((n) => (layer === 'other' ? `\`@glaze/${n}\`` : `[${n}](${base}/llms/${layer === 'ui' ? 'components' : layer}/${n}.md)`)).join(', ')
  if (byLayer.blocks.length) lines.push(`- Blocks: ${fmt(byLayer.blocks, 'blocks')}`)
  if (byLayer.cards.length) lines.push(`- Cards: ${fmt(byLayer.cards, 'cards')}`)
  if (byLayer.ui.length) lines.push(`- UI components: ${fmt(byLayer.ui, 'ui')}`)
  if (byLayer.other.length) lines.push(`- Styles and helpers: ${fmt(byLayer.other, 'other')}`)
  if (item.dependencies.length) lines.push(`- npm: ${item.dependencies.map((d) => `\`${d}\``).join(', ')}`)
  return lines
}

// Photo examples have an optional dependency that the component itself doesn't need.
export function demoPhotoNote(code) {
  return code.includes("from '@/lib/scenes'")
    ? ['- For the example photos, run `npx shadcn@latest add @glaze/scenes` or use your own image URLs.']
    : []
}

export function renderCardDoc(card, { base, propDesc }) {
  const sizes = card.sizes.map((s) => {
    const { span, minHeight } = SIZE_SPECS[s]
    return `\`${s}\` ${span}, min height ${minHeight}${s === card.size && card.sizes.length > 1 ? ' (default)' : ''}`
  })
  return [
    `# ${card.componentName}`,
    '',
    `> ${card.enName} (${card.code}) — ${card.slotsEn}`,
    '',
    `- Install: \`npx shadcn@latest add @glaze/${card.slug}\``,
    ...demoPhotoNote(card.example),
    `- Import: \`import { ${card.componentName} } from '@/components/cards/${card.slug}'\``,
    `- Sizes in the 4-column \`<Grid>\`: ${sizes.join('; ')}`,
    `- Domain: ${card.domain}`,
    `- Source: ${base}/r/${card.slug}.json`,
    '',
    '## Usage',
    '',
    '```tsx',
    card.example,
    '```',
    '',
    '## Props',
    '',
    ...renderApi(card.api, { slug: card.slug, base, propDesc }),
    '## Built from',
    '',
    ...depsLines(card, base),
    '',
  ].join('\n')
}

/** Props that come as `x` / `defaultX` / `onXChange`: the data a block lets its parent own. */
export function controlledProps(props) {
  const names = new Set(props.map((p) => p.name))
  const cap = (n) => n[0].toUpperCase() + n.slice(1)
  return props.filter((p) => names.has(`default${cap(p.name)}`) && names.has(`on${cap(p.name)}Change`))
}

function blockUsage(block) {
  const main = block.api.sections.find((s) => s.name === block.exportName) ?? block.api.sections[0]
  const importPath = `@/components/blocks/${block.slug}`
  const controlled = controlledProps(main?.props ?? []).filter((p) => /\[\]$/.test(p.type)).slice(0, 2)
  const basic = [
    `import { ${block.exportName} } from '${importPath}'`,
    '',
    'export function Example() {',
    `  return <${block.exportName} />`,
    '}',
  ]
  if (!controlled.length) return { basic: basic.join('\n') }

  // A list type the block exports is imported by name; one it only borrows (from a card, say) is
  // read off the block's own props, so the example never guesses where a type lives
  const exportedTypes = new Set([...block.api.helperInterfaces.map((h) => h.name), ...block.api.typeAliases.map((a) => a.name)])
  const cap = (n) => n[0].toUpperCase() + n.slice(1)
  const typeNames = new Set()
  let borrowed = false
  const typeOf = (p) => {
    const name = p.type.replace(/\[\]$/, '')
    if (exportedTypes.has(name)) {
      typeNames.add(name)
      return p.type
    }
    borrowed = true
    return `NonNullable<Props['${p.name}']>`
  }
  const params = controlled.map((p) => `initial${cap(p.name)}: ${typeOf(p)}`)
  const importNames = [block.exportName, ...[...typeNames].sort().map((n) => `type ${n}`)].join(', ')
  const owned = [
    "import * as React from 'react'",
    `import { ${importNames} } from '${importPath}'`,
    '',
    ...(borrowed ? [`type Props = React.ComponentProps<typeof ${block.exportName}>`, ''] : []),
    `export function Example({ ${controlled.map((p) => `initial${cap(p.name)}`).join(', ')} }: { ${params.join('; ')} }) {`,
    ...controlled.map((p) => `  const [${p.name}, set${cap(p.name)}] = React.useState(initial${cap(p.name)})`),
    '  return (',
    `    <${block.exportName}`,
    ...controlled.flatMap((p) => [`      ${p.name}={${p.name}}`, `      on${cap(p.name)}Change={set${cap(p.name)}}`]),
    '    />',
    '  )',
    '}',
  ]
  return { basic: basic.join('\n'), owned: owned.join('\n') }
}

export function renderBlockDoc(block, { base, propDesc }) {
  const usage = blockUsage(block)
  const lines = [
    `# ${block.exportName}`,
    '',
    `> ${block.enTitle} — ${block.descriptionEn}`,
    '',
    ...block.highlightsEn.map((h) => `- ${h}`),
    '',
    `- Install: \`npx shadcn@latest add @glaze/${block.slug}\``,
    `- Import: \`import { ${block.exportName} } from '@/components/blocks/${block.slug}'\``,
    `- Category: ${block.category}`,
    `- Preview route on the docs site: \`/view/blocks/${block.slug}?lang=en\``,
    `- Source: ${base}/r/${block.slug}.json`,
    '',
    '## Usage',
    '',
    'With no props the block renders its sample data:',
    '',
    '```tsx',
    usage.basic,
    '```',
    '',
  ]
  if (usage.owned) {
    lines.push(
      'To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):',
      '',
      '```tsx',
      usage.owned,
      '```',
      '',
    )
  }
  lines.push('## Props', '', ...renderApi(block.api, { slug: block.slug, base, propDesc }), '## Built from', '', ...depsLines(block, base), '')
  return lines.join('\n')
}

export function renderPageDoc(page, { base, propDesc }) {
  const main = page.api.sections.find((s) => s.name === page.exportName)
  const lines = [
    `# ${page.exportName}`,
    '',
    `> Page ${page.index} · ${page.enTitle} — ${page.descriptionEn}`,
    '',
    ...(page.highlightsEn ?? []).map((h) => `- ${h}`),
    '',
    `- Install: \`npx shadcn@latest add @glaze/${page.registryName}\``,
    `- Import: \`import { ${page.exportName} } from '@/components/pages/${page.file.replace(/\.tsx$/, '')}'\``,
    `- Category: ${page.category}`,
    `- Color mode and palette: ${page.colorMode ?? 'restrained'} / \`${page.palette ?? 'monochrome-pro'}\` (see ${base}/llms/color-recipes.md)`,
    `- Layout: ${page.fullBleed ? 'fills the viewport (render it without an outer page frame)' : 'flows inside your page frame'}`,
    `- Preview route on the docs site: \`/view/pages/${page.slug}?lang=en\``,
    `- Source: ${base}/r/${page.registryName}.json`,
    '',
    '## How to use',
    '',
    'A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.',
    '',
    '```tsx',
    `import { ${page.exportName} } from '@/components/pages/${page.file.replace(/\.tsx$/, '')}'`,
    '',
    'export default function Page() {',
    `  return <${page.exportName} />`,
    '}',
    '```',
    '',
  ]
  if (main && (main.props.length || main.inherits?.length)) {
    lines.push('## Props', '', ...renderApi({ ...page.api, sections: [main] }, { slug: page.registryName, base, propDesc }))
  }
  lines.push('## Built from', '', ...depsLines(page, base), '')
  return lines.join('\n')
}

/* ---------------------------------------------------------------------------------------------
 * Rules
 * ------------------------------------------------------------------------------------------- */

const appRules = (rules) => rules.filter((r) => r.scope.includes('app'))

export function rulesTable(rules) {
  const lines = ['| Rule | Do not write | Write | Why |', '| --- | --- | --- | --- |']
  for (const rule of appRules(rules)) {
    if (!rule.bad || !rule.good) continue
    lines.push(`| \`${rule.id}\` | \`${escPipe(rule.bad)}\` | \`${escPipe(rule.good)}\` | ${rule.message} |`)
  }
  return lines
}

export function renderRulesDoc({ rules, base }) {
  return [
    '# Glaze Rules a Script Checks',
    '',
    '> The mistakes agents make most often with Glaze, as rules with a checker. Run it after you write or change UI code.',
    '',
    '```bash',
    'npx shadcn@latest add @glaze/check   # once: adds scripts/glaze-check.mjs (no dependencies)',
    'node scripts/glaze-check.mjs          # checks src/, app/ and components/ and prints file:line for each problem',
    '```',
    '',
    'The script skips the files Glaze itself installs (`components/{ui,cards,blocks,pages}`, `lib/`); pass `--all` to include them, or paths to check something else.',
    '',
    ...rulesTable(rules),
    '',
    `Rules that need judgment (which component to pick, card colors, copy) are in [Foundations](${base}/llms/foundations.md), [the selection guide](${base}/llms/selection-guide.md) and [the color recipes](${base}/llms/color-recipes.md).`,
    '',
  ].join('\n')
}

/** Zero-dependency checker for user projects: the rule engine and the app-scope rules in one file. */
export function renderCheckScript({ engineSource, rules, phosphorNonIcons, glazeLibs }) {
  const engine = engineSource
    .replace(/^\/\*\*[\s\S]*?\*\/\n/, '')
    .replace(/^export /gm, '')
    .trim()
  const data = appRules(rules).map(({ id, message, patterns, check, keepComments }) => ({
    id,
    scope: ['app'],
    message,
    ...(patterns ? { patterns } : {}),
    ...(check ? { check } : {}),
    ...(keepComments ? { keepComments } : {}),
  }))
  return `#!/usr/bin/env node
// Glaze UI code check. Generated by the Glaze registry build: reinstall with
// \`npx shadcn@latest add @glaze/check\` to update instead of editing this file.
//
//   node scripts/glaze-check.mjs                 check src/, app/ and components/
//   node scripts/glaze-check.mjs src/features    check the given files or folders
//   node scripts/glaze-check.mjs --all           also check the files Glaze installs
//   node scripts/glaze-check.mjs --json          machine-readable output
//
// Exit code 1 when there are problems. Rules and reasons: __RULES_URL__

import fs from 'node:fs'
import path from 'node:path'

const DOCS = '__RULES_URL__'

${engine}

const RULES = ${JSON.stringify(data, null, 2)}

const PHOSPHOR_NON_ICONS = ${JSON.stringify(phosphorNonIcons)}

// Files that come from the registry: components/{ui,cards,blocks,pages}/* and these lib modules
const GLAZE_LIBS = ${JSON.stringify(glazeLibs)}
const GLAZE_FILE = new RegExp(
  \`(^|/)components/(ui|cards|blocks|pages)/|(^|/)lib/(\${GLAZE_LIBS.join('|')})\\\\.tsx?$\`,
)
const SKIP_DIR = new Set(['node_modules', 'dist', 'build', '.next', '.astro', '.git', 'coverage', '.turbo'])

const args = process.argv.slice(2)
const all = args.includes('--all')
const json = args.includes('--json')
let targets = args.filter((a) => !a.startsWith('--'))
if (!targets.length) targets = ['src', 'app', 'components'].filter((dir) => fs.existsSync(dir))

function walk(target, out = []) {
  const stat = fs.statSync(target)
  if (stat.isFile()) {
    if (/\\.(tsx?|jsx?|mdx|astro|vue|svelte)$/.test(target) && !/\\.d\\.ts$/.test(target)) out.push(target)
    return out
  }
  for (const name of fs.readdirSync(target)) {
    if (SKIP_DIR.has(name)) continue
    walk(path.join(target, name), out)
  }
  return out
}

const problems = []
let count = 0
for (const target of targets) {
  if (!fs.existsSync(target)) {
    console.error(\`glaze-check: \${target} does not exist\`)
    process.exit(2)
  }
  for (const file of walk(target)) {
    const rel = path.relative(process.cwd(), file).split(path.sep).join('/')
    if (!all && GLAZE_FILE.test(rel)) continue
    count++
    problems.push(...lintText(fs.readFileSync(file, 'utf8'), rel, RULES, { scope: 'app', phosphorNonIcons: PHOSPHOR_NON_ICONS }))
  }
}

if (json) {
  console.log(JSON.stringify({ files: count, problems }, null, 2))
} else if (!problems.length) {
  console.log(\`glaze-check: \${count} files, no problems\`)
} else {
  let current = ''
  for (const p of problems) {
    if (p.file !== current) console.log(\`\\n\${(current = p.file)}\`)
    console.log(\`  \${p.line}:\${p.col}  \${p.rule}  \${p.match}\`)
  }
  const byRule = new Map()
  for (const p of problems) byRule.set(p.rule, p.message)
  console.log('')
  for (const [rule, message] of byRule) console.log(\`\${rule}: \${message}\`)
  console.log(\`\\nglaze-check: \${problems.length} problems in \${count} files. Rules: \${DOCS}\`)
}
process.exit(problems.length ? 1 : 0)
`
}

/**
 * The rules block a project pastes into (or references from) its AGENTS.md / CLAUDE.md. Also the
 * `@glaze/agent-rules` registry item and the "Agent rules" section of the docs page.
 */
export function renderAgentRules({ counts, base, rules }) {
  return [
    '# Glaze UI — rules for coding agents',
    '',
    'This project builds its interface with Glaze: React components on Base UI 1.10 and Tailwind CSS v4, installed with the shadcn CLI as `@glaze/<name>`.',
    '',
    '## Look before you build',
    '',
    `Glaze has ${counts.pages} pages, ${counts.blocks} blocks, ${counts.cards} cards and ${counts.ui} UI components. Check them in that order and install what fits instead of writing it by hand:`,
    '',
    `1. Read the catalog: ${base}/llms/catalog-compact.md (one line per item), or search ${base}/llms/catalog-index.json by keyword.`,
    `2. Read the item's own page before using it: \`${base}/llms/{components|cards|blocks|pages}/<slug>.md\` has the install command, a working example and every prop.`,
    '3. Install: `npx shadcn@latest add @glaze/<slug>` (pages are `@glaze/page-<slug>`). Import from the single file: `@/components/ui/<slug>`, `@/components/cards/<slug>`, `@/components/blocks/<slug>`, `@/components/pages/<file>`.',
    `4. Coming from shadcn/ui names (\`Card\`, \`Badge\`, \`Sheet\`, \`DropdownMenu\` …)? The mapping is in ${base}/llms/selection-guide.md.`,
    '',
    '## Rules',
    '',
    '- Base UI, not Radix: no `asChild`; compose with `render={<Button />}`.',
    '- Composite components are assembled from parts (`<Drawer>`, `<DrawerTrigger>`, `<DrawerContent>` …). There are no `title` / `footer` / `items` shortcut props and no style props (`width`, `xxxClassName`): pass `className`.',
    '- Blocks and cards take their data through props. A block shows sample data until you pass yours; data it changes comes as `x` / `defaultX` / `onXChange`. A card shows what you pass: its page lists the required props and has a working example. Do not edit an installed file to feed it data.',
    '- Pages are templates: install, then edit the file.',
    '- Colors come from tokens: `bg-glaze-*`, `text-glaze-*`, `var(--glaze-*)`. No hex, no `bg-white`, no Tailwind palette colors. The page background is `bg-glaze-canvas`; a card is `<Tile>` and gets no extra border or shadow.',
    '- One accent color per app: put `glaze-accent-<hue>` on `<html>`. Pick card tones from one `BENTO_PALETTES` entry; dense cards stay `tone="white"`.',
    '- Type scale `text-2xs` … `text-6xl` only; sentences are `text-sm`; `font-bold` only from `text-3xl` up.',
    "- UI icons: `@phosphor-icons/react` with the `Icon` suffix (`PlusIcon`). Feature icons (24px and up): Kubai inside `<FeatureIcon>`, imported one by one (`kubai-icons-react/icons/wallet`).",
    '- The app root needs `<TooltipProvider>` and `<ToastProvider>`.',
    '- UI copy: no sentence that explains the interface; subtitles hold data or state only; buttons are short verbs.',
    '',
    '## Check your work',
    '',
    '```bash',
    'npx shadcn@latest add @glaze/check   # once',
    'node scripts/glaze-check.mjs',
    '```',
    '',
    ...rulesTable(rules),
    '',
    `Full rules: ${base}/llms/foundations.md · Colors: ${base}/llms/color-recipes.md · All docs: ${base}/llms.txt`,
    '',
  ].join('\n')
}

/* ---------------------------------------------------------------------------------------------
 * Skill
 * ------------------------------------------------------------------------------------------- */

export function renderSkill({ counts, base, rules, charts, ai, topology }) {
  return `---
name: glaze-ui
description: Build interfaces with the Glaze UI React design system (Base UI 1.10, Tailwind CSS v4, Recharts v3, shadcn Registry). Use whenever creating or modifying pages, dashboards, Bento grids, cards, blocks, charts, AI interfaces, topology graphs, or forms in a project using Glaze (\`@glaze/*\`), choosing between Glaze components, or designing multi-tone pastel Bento card layouts.
---

# Glaze UI Agent Skill

<!-- Generated by \`pnpm run build:registry\` from scripts/build/agent-docs.mjs. Do not edit by hand. -->

Glaze is a React 19 design system built on **Base UI 1.10**, **Tailwind CSS v4**, and **Recharts v3**, distributed via the shadcn CLI (\`@glaze/<slug>\`).

## 1. Look before you build

Search the catalog first, top down. Never write by hand what already exists.

\`\`\`bash
node scripts/search.mjs "bulk edit table"          # ranked matches across all four layers
node scripts/search.mjs --layer card "sparkline"   # one layer: page | block | card | ui
node scripts/search.mjs sheet                      # shadcn/ui names are mapped (sheet → drawer)
\`\`\`

(\`scripts/search.mjs\` is next to this file and reads \`references/catalog-index.json\`; no network needed.)

1. **Pages (${counts.pages})** — whole screens with navigation and a chosen palette. Templates: install, then edit.
2. **Blocks (${counts.blocks})** — a business section such as sign-in, a table with create / edit / delete, pricing, approvals, a chat workbench. Data goes in through props.
3. **Cards (${counts.cards})** — one card of the Bento grid, sizes \`S\` 1×1, \`W\` 2×1, \`T\` 1×2, \`L\` 2×2, \`F\` full width. Each card accepts only the sizes listed for it. Data goes in through props.
4. **UI components (${counts.ui})** — controls, forms, overlays, navigation, ${charts} charts, ${ai} AI parts, ${topology} topology parts. Compose \`<Tile>\` + UI components only when no block or card fits.

Then **read the item's own page before using it**. It has the install command, a working example and every prop:

\`\`\`
${base}/llms/components/<slug>.md
${base}/llms/cards/<slug>.md
${base}/llms/blocks/<slug>.md
${base}/llms/pages/<slug>.md
\`\`\`

\`references/catalog-compact.md\` lists everything in one file; \`references/selection-guide.md\` compares similar components and maps shadcn/ui names to Glaze.

### Install and import

\`\`\`bash
npx shadcn@latest add @glaze/style        # once per project: theme and CSS variables
npx shadcn@latest add @glaze/<slug>       # any UI component, card or block
npx shadcn@latest add @glaze/page-<slug>  # a page
\`\`\`

Import from the single file, never from a barrel: \`@/components/ui/<slug>\`, \`@/components/cards/<slug>\`, \`@/components/blocks/<slug>\`, \`@/components/pages/<file>\`, \`@/lib/tokens\`, \`@/lib/motion\`, \`@/lib/theme\`.

## 2. Data

- Blocks and cards take their data through props; do not edit the installed file to change data. A block renders sample content with no props. A card renders what you pass: its page marks the required props and has a working example.
- Data a block changes itself (rows added, items reordered, requests approved) comes as three props: \`x\` (controlled), \`defaultX\` (initial) and \`onXChange(next, eventDetails)\`. Call \`eventDetails.cancel()\` to reject a change.
- Props a component inherits from Base UI, an HTML element or another library are not repeated in Glaze's tables. Each part links to the upstream page: follow the link.
- The installed source is English. Translate default copy in your own code by passing props or children.

## 3. Card colors

Glaze has 15 \`TileTone\` values (\`white\`, \`accent\`, 9 pastel hues, 4 deep tones). Pick a color mode and one of the 6 \`BENTO_PALETTES\` in \`@/lib/tokens\` (details in \`references/color-recipes.md\`):

| Mode | White share | Palettes | Best for |
| --- | --- | --- | --- |
| Restrained | ~70% | \`monochrome-pro\` | Finance, admin, cloud ops, settings |
| Harmonious | ~55% | \`mineral-cool\`, \`glaze-studio\` | AI studios, engineering workspaces, analytics |
| Expressive | ~40–45% | \`botanical\`, \`warm-editorial\`, \`pastel-bento\` | Personal dashboards, smart home, creator pages |

1. Pastel tones go on small cards (\`S\`, \`W\`). Dense or large cards (\`L\`, \`T\` lists, \`F\` tables, forms, multi-series charts) stay \`tone="white"\`.
2. No two cards of the same pastel tone side by side or stacked. One screen shows at most 3 pastel hues and 1 deep card (\`ink\`, \`*-dark\`); restrained pages may use 2 deep cards, never adjacent.
3. Keep at least 40% white cards.
4. Blocks and reusable sections use \`white\`, \`accent\` and at most one deep card, so they follow the page; another hue only carries status (\`mint\` healthy, \`peach\` warning, \`coral\` failure).
4. Inside a pastel or deep card use \`glaze-glass-60\` / \`glass(0.6)\` for inset areas and read foregrounds from \`useTileTheme()\`. In finance and ops screens \`coral\` / \`mint\` mean down / up or error / ok, never decoration.

\`\`\`tsx
import { BENTO_PALETTES, pickBentoTone } from '@/lib/tokens'

const palette = BENTO_PALETTES['pastel-bento']
// palette.accentClass on the page root; palette.hero for 1–2 anchor cards,
// 'white' for dense cards, pickBentoTone(palette.id, 'highlight', i) for S / W cards.
\`\`\`

## 4. Rules a script checks

Run after writing code (\`npx shadcn@latest add @glaze/check\` once, then \`node scripts/glaze-check.mjs\`):

${rulesTable(rules).join('\n')}

## 5. Rules that need judgment

Read \`references/foundations.md\` for typography, dark mode, motion and Typeset. In short:

- **Base UI 1.10, not Radix**: \`render={<Button />}\`, never \`asChild\`.
- **Parts, not shortcut props**: \`<Drawer>\`, \`<DrawerTrigger>\`, \`<DrawerContent>\`, \`<DrawerHeader>\` … No \`title\` / \`footer\` / \`items\` / \`width\` / \`xxxClassName\` props; customize with \`className\` (merged last, \`import { cn } from 'cn'\`).
- **Cards**: page background \`bg-glaze-canvas\`; \`<Tile>\` draws its own hairline border and has no shadow. Never add \`border-*\` or \`shadow-*\` to it.
- **Colors**: \`bg-glaze-*\` / \`text-glaze-*\`; \`bg-glaze-inverse text-glaze-on-inverse\` for filled buttons and selected states; text on a colored fill goes on \`bg-glaze-<hue>-700 text-glaze-on-inverse\`, never white on a \`500\` fill (text that must sit there is \`text-glaze-on-accent-ink\`; icons and knobs use \`text-glaze-on-accent\`); \`glaze-on-dark\` + \`text-glaze-n0\` on always-dark areas.
- **Icons**: UI icons (controls, rows, inline status; 14–20px) are \`@phosphor-icons/react\` with the \`Icon\` suffix, in \`<ItemIcon>\` when tinted. Feature icons (card hero, empty and result states; 24px+) are Kubai in \`<FeatureIcon>\`: \`import WalletIcon from 'kubai-icons-react/icons/wallet'\`. Names: ${base}/llms/icons.md
- **Providers**: wrap the app root in \`<TooltipProvider>\` and \`<ToastProvider>\`. No \`backdrop-blur\` on dialog or drawer backdrops.
- **Rendered Markdown / AI answers**: wrap in \`<div className="typeset typeset-docs">\` (\`@glaze/typeset\`).
- **Copy**: no sentence that explains the interface; subtitles hold data or state only; buttons are short verbs.

## 6. Bundled files

- \`scripts/search.mjs\` — keyword search over the catalog.
- \`references/catalog-index.json\` — every item with layer, category, summary, keywords and the URL of its page.
- \`references/catalog-compact.md\` — all ${counts.pages} pages, ${counts.blocks} blocks, ${counts.cards} cards and ${counts.ui} UI components, one line each.
- \`references/selection-guide.md\` — which component for which job, shadcn/ui name mapping, keyboard behavior.
- \`references/color-recipes.md\` — color modes, palettes and placement rules.
- \`references/foundations.md\` — typography, dark mode, Base UI conventions, Typeset, copy, motion, accessibility.
- \`references/rules.md\` — the checked rules, with the command to run.
`
}

/** The catalog search bundled with the skill. Plain Node, reads the JSON next to it. */
export const SKILL_SEARCH_SCRIPT = `#!/usr/bin/env node
// Search the Glaze catalog. Generated by the Glaze registry build; do not edit.
//
//   node search.mjs <words…>            ranked matches across pages, blocks, cards and UI components
//   node search.mjs --layer card <…>    one layer: page | block | card | ui
//   node search.mjs --limit 20 <…>      more results (default 8)
//   node search.mjs --json <…>          machine-readable

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const index = JSON.parse(fs.readFileSync(path.join(here, '../references/catalog-index.json'), 'utf8'))

const args = process.argv.slice(2)
const take = (flag) => {
  const i = args.indexOf(flag)
  if (i === -1) return undefined
  const [, value] = args.splice(i, 2)
  return value
}
const layer = take('--layer')
const limit = Number(take('--limit') ?? 8)
const json = args.includes('--json')
const words = args.filter((a) => !a.startsWith('--')).join(' ').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)

if (!words.length) {
  console.error('Usage: node search.mjs [--layer page|block|card|ui] [--limit n] [--json] <words…>')
  process.exit(2)
}

const stem = (w) => w.replace(/(ies)$/, 'y').replace(/(s|ing|ed)$/, '')
const aliasHits = new Map()
for (const [name, entry] of Object.entries(index.aliases ?? {})) {
  const key = name.replace(/-/g, '')
  if (words.includes(name) || words.join('') === key || words.join('-') === name) {
    for (const slug of entry.use) aliasHits.set(slug, name)
  }
}

const ORDER = { page: 0, block: 1, card: 2, ui: 3 }
const scored = []
for (const item of index.items) {
  if (layer && item.layer !== layer) continue
  const slugWords = item.slug.split('-')
  const keywords = item.keywords.map((k) => k.toLowerCase())
  const summary = item.summary.toLowerCase()
  const name = item.exportName.toLowerCase()
  let score = aliasHits.has(item.slug) ? 12 : 0
  let matched = 0
  for (const w of words) {
    const s = stem(w)
    let best = 0
    if (slugWords.includes(w) || slugWords.some((x) => stem(x) === s)) best = 6
    else if (name.includes(w)) best = 5
    else if (keywords.includes(w) || keywords.some((k) => stem(k) === s)) best = 4
    else if (new RegExp('\\\\b' + s).test(summary)) best = 2
    if (best) matched++
    score += best
  }
  if (!score) continue
  if (matched === words.length) score += 4
  scored.push({ item, score })
}
scored.sort((a, b) => b.score - a.score || ORDER[a.item.layer] - ORDER[b.item.layer] || a.item.slug.localeCompare(b.item.slug))
const results = scored.slice(0, limit).map(({ item, score }) => ({ ...item, score, alias: aliasHits.get(item.slug) }))

if (json) {
  console.log(JSON.stringify(results, null, 2))
} else if (!results.length) {
  console.log('No match. Try fewer or broader words, or read references/catalog-compact.md.')
} else {
  for (const r of results) {
    const meta = [r.layer, r.code, r.sizes && 'sizes ' + r.sizes.join('/'), r.category].filter(Boolean).join(' · ')
    console.log(\`\${r.registryName}  (\${meta})\${r.alias ? \`  ← shadcn "\${r.alias}"\` : ''}\`)
    console.log(\`  \${r.summary}\`)
    console.log(\`  add: npx shadcn@latest add @glaze/\${r.registryName}\`)
    console.log(\`  doc: \${r.doc}\`)
  }
  for (const [name, entry] of Object.entries(index.aliases ?? {})) {
    if (entry.note && [...aliasHits.values()].includes(name)) console.log(\`\\nNote on "\${name}": \${entry.note}\`)
  }
}
`
