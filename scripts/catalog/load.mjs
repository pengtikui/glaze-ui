/**
 * Catalog metadata for the registry build.
 *
 * Every item keeps its metadata next to its source, Chinese and English side by side:
 *
 *   registry/glaze/ui/<slug>.meta.json       title, category, description, parts, data attributes,
 *                                            when to use, alternatives, keyboard, reduced motion
 *   registry/glaze/cards/<slug>.meta.json    code (S12, W3 …), sizes, component name, name, slots, domain
 *   registry/glaze/blocks/<slug>.meta.json   export name, title, category, description, highlights
 *   registry/glaze/pages/<file>.meta.json    slug, export name, index, title, palette, description
 *
 * Shared data lives in this folder: `site.json` (site constants and category lists),
 * `order.json` (display order of UI components per category, and of blocks),
 * `selection-groups.json` and `runtime-contracts.json` (the selection guide).
 * Cards are ordered by code and pages by index, so neither needs an entry in `order.json`.
 *
 * Bilingual text is `{ "zh": "…", "en": "…" }`. The English half is what the registry and the
 * llms docs publish; the build fails when it is missing.
 */
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(new URL('../..', import.meta.url).pathname)
const REG = path.join(ROOT, 'registry/glaze')
const HERE = path.join(ROOT, 'scripts/catalog')

const rel = (file) => path.relative(ROOT, file)

function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'))
  } catch (err) {
    throw new Error(`${rel(file)}: ${err.code === 'ENOENT' ? 'file is missing' : `invalid JSON (${err.message})`}`)
  }
}

/** Longest Chinese description an item may have, in characters (AGENTS.md §8). */
const MAX_INTRO = 30

/** Source files of a registry folder paired with their metadata; both must exist. */
function readFolder(folder) {
  const dir = path.join(REG, folder)
  const names = fs.readdirSync(dir)
  const sources = names.filter((n) => n.endsWith('.tsx')).map((n) => n.slice(0, -4))
  const metas = names.filter((n) => n.endsWith('.meta.json')).map((n) => n.slice(0, -'.meta.json'.length))
  const problems = [
    ...sources.filter((s) => !metas.includes(s)).map((s) => `registry/glaze/${folder}/${s}.tsx has no ${s}.meta.json`),
    ...metas.filter((m) => !sources.includes(m)).map((m) => `registry/glaze/${folder}/${m}.meta.json has no ${m}.tsx`),
  ]
  if (problems.length) throw new Error(`Catalog metadata out of sync:\n  ${problems.join('\n  ')}`)
  return sources.sort().map((base) => {
    const file = path.join(dir, `${base}.meta.json`)
    const meta = readJson(file)
    const todo = findTodo(meta)
    if (todo) throw new Error(`${rel(file)}: "${todo}" is still TODO (left by \`pnpm run new\`). Write the text.`)
    const intro = meta.description?.zh
    if (typeof intro === 'string' && [...intro].length > MAX_INTRO) {
      throw new Error(`${rel(file)}: description.zh has ${[...intro].length} characters, the limit is ${MAX_INTRO}. Say what it is in one sentence.`)
    }
    return { base, file: rel(file), meta }
  })
}

/** Path of the first value the scaffold left as `TODO`, if any. */
function findTodo(value, at = '') {
  if (typeof value === 'string') return /^TODO\b/.test(value) ? at : null
  if (!value || typeof value !== 'object') return null
  for (const [key, child] of Object.entries(value)) {
    const found = findTodo(child, at ? `${at}.${key}` : key)
    if (found) return found
  }
  return null
}

function need(entry, ...keys) {
  for (const key of keys) {
    if (entry.meta[key] === undefined) throw new Error(`${entry.file}: "${key}" is required`)
  }
}

const zh = (text) => text?.zh
const en = (text) => text?.en

function toKebab(name) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .toLowerCase()
}

// ── Shared data ──────────────────────────────────────────────────────────────
const site = readJson(path.join(HERE, 'site.json'))
const order = readJson(path.join(HERE, 'order.json'))

export const SITE_META = site.site
export const COMPONENT_CATEGORIES = site.componentCategories
export const CARD_DOMAIN_CATEGORIES = site.cardDomains
export const BLOCK_CATEGORIES = site.blockCategories
export const PAGE_CATEGORIES = site.pageCategories

/** Items in the order `order.json` lists them; every item must be listed exactly once. */
function inOrder(entries, slugs, label) {
  const byBase = new Map(entries.map((e) => [e.base, e]))
  const seen = new Set()
  const out = []
  for (const slug of slugs) {
    if (seen.has(slug)) throw new Error(`scripts/catalog/order.json: "${slug}" is listed twice in ${label}`)
    seen.add(slug)
    const entry = byBase.get(slug)
    if (!entry) throw new Error(`scripts/catalog/order.json: "${slug}" in ${label} has no registry file`)
    out.push(entry)
  }
  const unlisted = entries.filter((e) => !seen.has(e.base)).map((e) => e.base)
  if (unlisted.length) {
    throw new Error(`scripts/catalog/order.json: add ${unlisted.map((s) => `"${s}"`).join(', ')} to ${label} (the position is the display order)`)
  }
  return out
}

// ── UI components ────────────────────────────────────────────────────────────
const uiEntries = readFolder('ui')
for (const entry of uiEntries) {
  need(entry, 'title', 'cnTitle', 'category', 'kind', 'description', 'parts', 'dataAttributes', 'cssVars')
  if (!COMPONENT_CATEGORIES.some((c) => c.id === entry.meta.category)) {
    throw new Error(`${entry.file}: unknown category "${entry.meta.category}"`)
  }
}
for (const cat of Object.keys(order.ui)) {
  if (!COMPONENT_CATEGORIES.some((c) => c.id === cat)) throw new Error(`scripts/catalog/order.json: unknown category "${cat}" in ui`)
}
const uiOrdered = COMPONENT_CATEGORIES.flatMap((cat) => {
  const members = uiEntries.filter((e) => e.meta.category === cat.id)
  const listed = order.ui[cat.id] ?? []
  const stray = listed.filter((slug) => !members.some((e) => e.base === slug))
  if (stray.length) {
    throw new Error(`scripts/catalog/order.json: ${stray.map((s) => `"${s}"`).join(', ')} listed under ui.${cat.id}, but the meta file says another category (or the file is missing)`)
  }
  return inOrder(members, listed, `ui.${cat.id}`)
})

export const COMPONENTS_CATALOG = uiOrdered.map(({ base, meta }) => ({
  slug: base,
  title: meta.title,
  cnTitle: meta.cnTitle,
  category: meta.category,
  kind: meta.kind,
  ...(meta.baseUiSlug ? { baseUiSlug: meta.baseUiSlug, baseUiPackage: meta.baseUiPackage } : {}),
  description: zh(meta.description),
  parts: meta.parts,
  ...(meta.devDependencies ? { devDependencies: meta.devDependencies } : {}),
  dataAttributes: meta.dataAttributes.map((da) => ({ attr: da.attr, desc: da.zh })),
  cssVars: meta.cssVars,
}))

export const COMPONENTS_EN = Object.fromEntries(
  uiOrdered.map(({ base, meta }) => [
    base,
    {
      description: en(meta.description),
      dataAttributes: Object.fromEntries(meta.dataAttributes.filter((da) => da.en !== undefined).map((da) => [da.attr, da.en])),
    },
  ]),
)

const hasGuidance = (meta) => meta.whenToUse || meta.alternatives || meta.keyboard || meta.reducedMotion

export const COMPONENT_GUIDANCE = Object.fromEntries(
  uiOrdered
    .filter(({ meta }) => hasGuidance(meta))
    .map(({ base, meta }) => [
      base,
      {
        ...(meta.whenToUse ? { whenToUse: meta.whenToUse.map(zh) } : {}),
        ...(meta.alternatives ? { alternatives: meta.alternatives.map((alt) => ({ slug: alt.slug, when: alt.zh })) } : {}),
        ...(meta.keyboard || meta.reducedMotion
          ? {
              accessibility: {
                ...(meta.keyboard ? { keys: meta.keyboard.map((kb) => ({ key: kb.key, desc: kb.zh })) } : {}),
                ...(meta.reducedMotion ? { reducedMotion: zh(meta.reducedMotion) } : {}),
              },
            }
          : {}),
      },
    ]),
)

export const COMPONENT_GUIDANCE_EN = Object.fromEntries(
  uiOrdered
    .filter(({ meta }) => hasGuidance(meta))
    .map(({ base, meta }) => [
      base,
      {
        ...(meta.whenToUse ? { whenToUse: meta.whenToUse.map(en).filter((v) => v !== undefined) } : {}),
        ...(meta.alternatives
          ? { alternatives: Object.fromEntries(meta.alternatives.filter((alt) => alt.en !== undefined).map((alt) => [alt.slug, alt.en])) }
          : {}),
        ...(meta.keyboard || meta.reducedMotion
          ? {
              accessibility: {
                ...(meta.keyboard
                  ? { keys: Object.fromEntries(meta.keyboard.filter((kb) => kb.en !== undefined).map((kb) => [kb.key, kb.en])) }
                  : {}),
                ...(meta.reducedMotion ? { reducedMotion: en(meta.reducedMotion) } : {}),
              },
            }
          : {}),
      },
    ]),
)

// ── Cards (ordered by code: S, W, T, L, F, then the number) ───────────────────
const SIZE_RANK = { S: 0, W: 1, T: 2, L: 3, F: 4 }
const CARD_SIZES = ['s', 'w', 't', 'l', 'f']
const cardEntries = readFolder('cards')

/**
 * `sizes` lists every grid size the card's layout works at. The source says the same thing twice more,
 * as the type of `size` and as its default, so all three are compared here.
 */
function checkCardSizes({ base, file, meta }) {
  const { code, sizes } = meta
  const canonical = CARD_SIZES.filter((s) => sizes.includes(s))
  if (sizes.length !== canonical.length || sizes.some((s, i) => s !== canonical[i])) {
    throw new Error(`${file}: "sizes" must list each of ${CARD_SIZES.join(', ')} at most once, in that order`)
  }
  const defaultSize = code[0].toLowerCase()
  if (!sizes.includes(defaultSize)) throw new Error(`${file}: "sizes" must include "${defaultSize}", the default size of ${code}`)
  const source = fs.readFileSync(path.join(REG, 'cards', `${base}.tsx`), 'utf8')
  const type = `CardTileProps<${sizes.map((s) => `'${s}'`).join(' | ')}>`
  if (!source.includes(type)) throw new Error(`registry/glaze/cards/${base}.tsx: the props must extend ${type}, to match "sizes" in ${base}.meta.json`)
  if (!source.includes(`size = '${defaultSize}'`)) throw new Error(`registry/glaze/cards/${base}.tsx: "size" must default to '${defaultSize}', to match code ${code}`)
}
const cardCodes = new Map()
for (const entry of cardEntries) {
  need(entry, 'code', 'sizes', 'componentName', 'name', 'slots', 'domain')
  const { code, componentName, domain } = entry.meta
  if (!/^[SWTLF][1-9]\d*$/.test(code)) throw new Error(`${entry.file}: code "${code}" must be S, W, T, L or F followed by a number`)
  if (cardCodes.has(code)) throw new Error(`${entry.file}: code "${code}" is already used by ${cardCodes.get(code)}`)
  cardCodes.set(code, entry.file)
  checkCardSizes(entry)
  if (toKebab(componentName) !== entry.base) {
    throw new Error(`${entry.file}: componentName "${componentName}" must match the file name (${toKebab(componentName)}.tsx)`)
  }
  if (!CARD_DOMAIN_CATEGORIES.some((d) => d.id === domain && d.id !== 'all')) throw new Error(`${entry.file}: unknown domain "${domain}"`)
}
cardEntries.sort(
  (a, b) => SIZE_RANK[a.meta.code[0]] - SIZE_RANK[b.meta.code[0]] || Number(a.meta.code.slice(1)) - Number(b.meta.code.slice(1)),
)

export const CARDS_CATALOG_RAW = cardEntries.map(({ meta }) => [meta.code, meta.componentName, zh(meta.name), zh(meta.slots), meta.domain, meta.sizes])
export const CARDS_EN = Object.fromEntries(
  cardEntries.map(({ meta }) => [meta.componentName, { enName: en(meta.name), slots: en(meta.slots) }]),
)

// ── Blocks ───────────────────────────────────────────────────────────────────
const blockEntries = readFolder('blocks')
for (const entry of blockEntries) {
  need(entry, 'exportName', 'title', 'category', 'tone', 'description', 'highlights')
  if (!BLOCK_CATEGORIES.some((c) => c.id === entry.meta.category && c.id !== 'all')) {
    throw new Error(`${entry.file}: unknown category "${entry.meta.category}"`)
  }
}
const blocksOrdered = inOrder(blockEntries, order.blocks, 'blocks')

export const BLOCKS_CATALOG = blocksOrdered.map(({ base, meta }) => ({
  slug: base,
  exportName: meta.exportName,
  title: zh(meta.title),
  enTitle: en(meta.title),
  category: meta.category,
  tone: meta.tone,
  description: zh(meta.description),
  highlights: meta.highlights.map(zh),
}))
export const BLOCKS_EN = Object.fromEntries(
  blocksOrdered.map(({ base, meta }) => [
    base,
    { description: en(meta.description), highlights: meta.highlights.map(en).filter((v) => v !== undefined) },
  ]),
)

// ── Pages (ordered by index) ─────────────────────────────────────────────────
const pageEntries = readFolder('pages')
const pageIndexes = new Map()
for (const entry of pageEntries) {
  need(entry, 'slug', 'exportName', 'index', 'title', 'badge', 'tone', 'colorMode', 'palette', 'category', 'fullBleed', 'description', 'highlights')
  if (pageIndexes.has(entry.meta.index)) throw new Error(`${entry.file}: index "${entry.meta.index}" is already used by ${pageIndexes.get(entry.meta.index)}`)
  pageIndexes.set(entry.meta.index, entry.file)
  if (!PAGE_CATEGORIES.some((c) => c.id === entry.meta.category && c.id !== 'all')) {
    throw new Error(`${entry.file}: unknown category "${entry.meta.category}"`)
  }
}
pageEntries.sort((a, b) => (a.meta.index < b.meta.index ? -1 : 1))

export const PAGES_CATALOG = pageEntries.map(({ base, meta }) => ({
  slug: meta.slug,
  registryName: `page-${meta.slug}`,
  file: `${base}.tsx`,
  exportName: meta.exportName,
  index: meta.index,
  title: zh(meta.title),
  enTitle: en(meta.title),
  badge: meta.badge,
  tone: meta.tone,
  colorMode: meta.colorMode,
  palette: meta.palette,
  category: meta.category,
  fullBleed: meta.fullBleed,
  description: zh(meta.description),
  highlights: meta.highlights.map(zh),
}))
export const PAGES_EN = Object.fromEntries(
  pageEntries.map(({ meta }) => [
    meta.slug,
    { badge: meta.badge, description: en(meta.description), highlights: meta.highlights.map(en).filter((v) => v !== undefined) },
  ]),
)

// ── Selection guide ──────────────────────────────────────────────────────────
const selectionGroups = readJson(path.join(HERE, 'selection-groups.json'))

export const SELECTION_GROUPS = selectionGroups.map((group) => ({
  id: group.id,
  title: zh(group.title),
  enTitle: en(group.title),
  items: group.items.map((item) => ({ slug: item.slug, bestFor: zh(item.bestFor), avoidWhen: zh(item.avoidWhen) })),
}))
export const SELECTION_GROUPS_EN = Object.fromEntries(
  selectionGroups.map((group) => [
    group.id,
    {
      items: Object.fromEntries(
        group.items
          .filter((item) => en(item.bestFor) !== undefined || en(item.avoidWhen) !== undefined)
          .map((item) => [item.slug, { bestFor: en(item.bestFor), avoidWhen: en(item.avoidWhen) }]),
      ),
    },
  ]),
)

const runtimeContracts = readJson(path.join(HERE, 'runtime-contracts.json'))

export const RUNTIME_CONTRACTS = runtimeContracts.map(({ en: _en, ...rest }) => rest)
export const RUNTIME_CONTRACTS_EN = Object.fromEntries(runtimeContracts.map((rc) => [rc.id, rc.en]))
