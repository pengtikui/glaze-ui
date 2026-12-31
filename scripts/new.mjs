/**
 * `pnpm run new`: start a registry item with every file it needs, so nothing is left out.
 *
 *   pnpm run new ui <slug> --category <id> [--after <slug>]
 *   pnpm run new card <slug> --size <s|w|t|l|f>[,<other sizes>] --domain <id>   the first size is the default
 *   pnpm run new block <slug> --category <id> [--after <slug>]
 *   pnpm run new page <slug> --category <id>
 *
 * Writes the source, its `.meta.json`, the example or preview, the English dictionaries and the
 * entry in `scripts/catalog/order.json`. Text left as `TODO` in the metadata fails
 * `pnpm run build:registry` until it is filled in. Existing files are never overwritten.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'))
const site = readJson('scripts/catalog/site.json')

const pascal = (slug) => slug.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join('')
const ids = (list) => list.map((c) => c.id).filter((id) => id !== 'all')

function fail(message) {
  console.error(`new: ${message}`)
  process.exit(1)
}

function parseArgs(argv) {
  const [kind, name, ...rest] = argv
  const flags = {}
  for (let i = 0; i < rest.length; i++) {
    if (!rest[i].startsWith('--')) fail(`unexpected argument "${rest[i]}"`)
    flags[rest[i].slice(2)] = rest[++i]
  }
  return { kind, name, flags }
}

function oneOf(flag, value, allowed) {
  if (!allowed.includes(value)) fail(`--${flag} must be one of: ${allowed.join(', ')}`)
  return value
}

const written = []
function write(rel, content) {
  const abs = path.join(ROOT, rel)
  if (fs.existsSync(abs)) fail(`${rel} already exists`)
  fs.mkdirSync(path.dirname(abs), { recursive: true })
  fs.writeFileSync(abs, content.endsWith('\n') ? content : `${content}\n`, 'utf8')
  written.push(rel)
}
const json = (value) => JSON.stringify(value, null, 2)

/** Put the slug into a list of `order.json`, after `--after` when given, otherwise at the end. */
function addToOrder(pick, slug, after) {
  const rel = 'scripts/catalog/order.json'
  const order = readJson(rel)
  const list = pick(order)
  const at = after ? list.indexOf(after) : list.length - 1
  if (after && at === -1) fail(`--after "${after}" is not in that list of ${rel}`)
  list.splice(at + 1, 0, slug)
  fs.writeFileSync(path.join(ROOT, rel), `${json(order)}\n`, 'utf8')
  return after ? `after "${after}"` : 'at the end: move it next to its closest sibling'
}

const KINDS = {
  ui({ name: slug, flags }) {
    const category = oneOf('category', flags.category, ids(site.componentCategories))
    const Name = pascal(slug)
    write(
      `registry/glaze/ui/${slug}.tsx`,
      `import * as React from 'react'
import { cn } from 'cn'

export interface ${Name}Props extends React.ComponentProps<'div'> {
  /** Control height and padding */
  size?: 'sm' | 'md'
}

export function ${Name}({ size = 'md', className, ...props }: ${Name}Props) {
  return (
    <div
      data-slot="${slug}"
      data-size={size}
      className={cn('rounded-inner bg-glaze-n0 text-sm text-glaze-n900', size === 'sm' ? 'p-3' : 'p-4', className)}
      {...props}
    />
  )
}`,
    )
    write(
      `registry/glaze/ui/${slug}.meta.json`,
      json({
        title: Name,
        cnTitle: 'TODO',
        category,
        kind: 'primitive',
        description: { zh: 'TODO', en: 'TODO' },
        parts: [Name],
        dataAttributes: [{ attr: 'data-size', zh: '尺寸（sm | md）', en: 'Size preset (sm | md)' }],
        cssVars: [],
      }),
    )
    write(
      `src/docs/examples/demos/${slug}.tsx`,
      `import { ${Name} } from '@/components/ui/${slug}'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <${Name}>内容</${Name}>,
    code: \`import { ${Name} } from '@/components/ui/${slug}'

export function Example() {
  return <${Name}>内容</${Name}>
}\`,
  },
  examples: [],
}

export default demo`,
    )
    write(`scripts/i18n/examples-en/demos/${slug}.json`, json({ 内容: 'Content' }))
    const where = addToOrder((order) => (order.ui[category] ??= []), slug, flags.after)
    return [
      `Position in scripts/catalog/order.json → ui.${category}: ${where}.`,
      `Fill in the TODO text of registry/glaze/ui/${slug}.meta.json. Built on a Base UI component? Set "kind": "base-ui", "baseUiSlug" and "baseUiPackage" as a neighbour does.`,
      `Every prop gets a one-line English JSDoc; add its Chinese to scripts/i18n/api-zh.json (\`pnpm run i18n:check\` lists what is missing).`,
      `Examples: every \`code\` in src/docs/examples/demos/${slug}.tsx is a whole module that compiles (\`node scripts/check-examples.mjs components/${slug}\`).`,
    ]
  },

  card({ name, flags }) {
    const slug = name.endsWith('-card') ? name : `${name}-card`
    const allSizes = ['s', 'w', 't', 'l', 'f']
    const picked = String(flags.size ?? '').split(',').map((s) => oneOf('size', s || undefined, allSizes))
    const size = picked[0]
    const sizes = allSizes.filter((s) => picked.includes(s))
    const domain = oneOf('domain', flags.domain, ids(site.cardDomains))
    const Name = pascal(slug)
    const letter = size.toUpperCase()
    const taken = fs
      .readdirSync(path.join(ROOT, 'registry/glaze/cards'))
      .filter((n) => n.endsWith('.meta.json'))
      .map((n) => readJson(`registry/glaze/cards/${n}`).code)
      .filter((code) => code.startsWith(letter))
      .map((code) => Number(code.slice(1)))
    const code = `${letter}${Math.max(0, ...taken) + 1}`
    write(
      `registry/glaze/cards/${slug}.tsx`,
      `import * as React from 'react'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface ${Name}Props extends CardTileProps<${sizes.map((s) => `'${s}'`).join(' | ')}> {
  /** Name of the figure */
  label: string
  /** The figure itself */
  value: string | number
  /** Card background */
  tone?: TileTone
}

export function ${Name}({ label, value, tone = 'white', size = '${size}', className, ...props }: ${Name}Props) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size={size} tone={tone} data-slot="${slug}" className={className} {...props}>
      <span className="text-sm font-medium" style={{ color: theme.soft }}>
        {label}
      </span>
      <span className="font-glaze-display text-5xl font-bold tracking-tight">{value}</span>
    </Tile>
  )
}`,
    )
    write(
      `registry/glaze/cards/${slug}.meta.json`,
      json({ code, sizes, componentName: Name, name: { zh: 'TODO', en: 'TODO' }, slots: { zh: 'TODO', en: 'TODO' }, domain }),
    )
    write(
      `src/docs/examples/card-previews/${slug}.tsx`,
      `import { ${Name} } from '@/components/cards/${slug}'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => <${Name} label="今日订单" value="128" />

export default preview`,
    )
    write(`scripts/i18n/examples-en/card-previews/${slug}.json`, json({ 今日订单: 'Orders today' }))
    return [
      `Code ${code} (the next free one for size ${letter}).`,
      `Sizes: ${sizes.join(', ')}. List a size only when the card fills it: no clipped text, no large blank area. Change "sizes" in the meta file and CardTileProps<…> together.`,
      `Fill in the TODO text of registry/glaze/cards/${slug}.meta.json: "name" without a size word, "slots" as "A · B · C".`,
      `Chinese default copy inside the card goes to scripts/i18n/examples-en/cards/${slug}.json.`,
      `The preview may import registry code and npm packages only; it is published as the card's example.`,
    ]
  },

  block({ name, flags }) {
    const slug = name.endsWith('-block') ? name : `${name}-block`
    const category = oneOf('category', flags.category, ids(site.blockCategories))
    const Name = pascal(slug)
    const Item = `${pascal(slug.replace(/-block$/, ''))}Item`
    write(
      `registry/glaze/blocks/${slug}.tsx`,
      `import * as React from 'react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Tile } from '@/components/ui/tile'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'

export interface ${Name}Props extends Omit<React.ComponentProps<'section'>, 'title'> {
  /** Heading above the list */
  title?: string
  /** Items in the list; pass it together with onItemsChange to control the list */
  items?: ${Item}[]
  /** Items the block starts with when it manages the list itself */
  defaultItems?: ${Item}[]
  /** Called with the next list when an item is removed */
  onItemsChange?: (items: ${Item}[], eventDetails: ${Name}ChangeEventDetails) => void
}

export type ${Name}ChangeEventDetails = ChangeEventDetails<'item-press'>

export interface ${Item} {
  /** Identifies the item */
  id: string
  /** Text of the row */
  label: string
}

const DEFAULT_ITEMS: ${Item}[] = [
  { id: 'a', label: '第一项' },
  { id: 'b', label: '第二项' },
]

export function ${Name}({
  title = '清单',
  items: itemsProp,
  defaultItems = DEFAULT_ITEMS,
  onItemsChange,
  className,
  ...props
}: ${Name}Props) {
  const [items, setItems] = useControllableState<${Item}[], ${Name}ChangeEventDetails>(itemsProp, defaultItems, onItemsChange)
  return (
    <section data-slot="${slug}" className={cn('flex flex-col gap-4', className)} {...props}>
      <h2 className="m-0 text-xl font-semibold tracking-tight text-glaze-n900">{title}</h2>
      <Tile tone="white" size="f" className="flex flex-col gap-2">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between gap-3 text-sm text-glaze-n900">
            <span>{item.label}</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={(event) =>
                setItems(
                  items.filter((other) => other.id !== item.id),
                  createChangeEventDetails('item-press', event),
                )
              }
            >
              移除
            </Button>
          </div>
        ))}
      </Tile>
    </section>
  )
}`,
    )
    write(
      `registry/glaze/blocks/${slug}.meta.json`,
      json({
        exportName: Name,
        title: { zh: 'TODO', en: 'TODO' },
        category,
        tone: 'white',
        description: { zh: 'TODO', en: 'TODO' },
        highlights: [{ zh: 'TODO', en: 'TODO' }],
      }),
    )
    write(`scripts/i18n/examples-en/blocks/${slug}.json`, json({ 第一项: 'First item', 第二项: 'Second item', 清单: 'List', 移除: 'Remove' }))
    const where = addToOrder((order) => order.blocks, slug, flags.after)
    return [
      `Position in scripts/catalog/order.json → blocks: ${where}.`,
      `Fill in the TODO text of registry/glaze/blocks/${slug}.meta.json.`,
      `Keep the data contract the template shows: sample data is the default of a prop; data the block changes comes as x / defaultX / onXChange; actions that leave the block call an onXxx prop.`,
    ]
  },

  page({ name: slug, flags }) {
    if (slug.endsWith('-page')) fail('give the page slug without "-page" (the file gets the suffix)')
    const category = oneOf('category', flags.category, ids(site.pageCategories))
    const Name = `${pascal(slug)}Page`
    const indexes = fs
      .readdirSync(path.join(ROOT, 'registry/glaze/pages'))
      .filter((n) => n.endsWith('.meta.json'))
      .map((n) => Number(readJson(`registry/glaze/pages/${n}`).index))
    const index = String(Math.max(0, ...indexes) + 1).padStart(2, '0')
    write(
      `registry/glaze/pages/${slug}-page.tsx`,
      `import { Tile } from '@/components/ui/tile'

export function ${Name}() {
  return (
    <div className="glaze-accent-periwinkle flex min-h-screen flex-col gap-6 bg-glaze-canvas p-6 text-glaze-n900">
      <h1 className="m-0 text-4xl font-semibold tracking-tight">概览</h1>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <Tile tone="white" size="s">
          <span className="text-sm font-medium text-glaze-n700">今日订单</span>
          <span className="text-5xl font-bold tracking-tight">128</span>
        </Tile>
      </div>
    </div>
  )
}`,
    )
    write(
      `registry/glaze/pages/${slug}-page.meta.json`,
      json({
        slug,
        exportName: Name,
        index,
        title: { zh: 'TODO', en: 'TODO' },
        badge: slug.toUpperCase().replace(/-/g, '.'),
        tone: 'periwinkle',
        colorMode: 'restrained',
        palette: 'monochrome-pro',
        category,
        fullBleed: true,
        description: { zh: 'TODO', en: 'TODO' },
        highlights: [{ zh: 'TODO', en: 'TODO' }],
      }),
    )
    write(`scripts/i18n/examples-en/pages/${slug}-page.json`, json({ 概览: 'Overview', 今日订单: 'Orders today' }))
    return [
      `Index ${index}. Fill in the TODO text of registry/glaze/pages/${slug}-page.meta.json; "colorMode" and "palette" must be what the page really uses (see BENTO_PALETTES in registry/glaze/lib/tokens.ts).`,
      `Add \`case '${slug}':\` with a small wireframe to src/docs/components/MiniThumb.tsx (the build fails without it).`,
      `Open /view/pages/${slug}?lang=en when the page is done and look for truncated or wrapped English.`,
    ]
  },
}

const { kind, name, flags } = parseArgs(process.argv.slice(2))
if (!KINDS[kind] || !name) {
  fail('usage: pnpm run new <ui|card|block|page> <slug> [--category <id>] [--size <s|w|t|l|f>[,…]] [--domain <id>] [--after <slug>]')
}
if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name)) fail(`"${name}" must be kebab-case`)

const notes = KINDS[kind]({ name, flags })
console.log(`Created:\n${written.map((rel) => `  ${rel}`).join('\n')}\n\nNext:`)
for (const note of notes) console.log(`  - ${note}`)
console.log('  - pnpm run check && pnpm run typecheck   (regenerates the registry and the docs, then runs every check)')
