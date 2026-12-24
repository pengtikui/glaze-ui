/**
 * Build-time reader for the icon packages in node_modules (Node only; used by `/icon-sets/*.json`).
 * Nothing is copied into the repo, so upgrading a package updates the /icons page.
 */
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(process.cwd())
const MODULES = path.join(ROOT, 'node_modules')
const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(MODULES, rel), 'utf8'))
const pascal = (name) =>
  name
    .split('-')
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join('')
const innerSvg = (svg) =>
  svg
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/^[\s\S]*?<svg[^>]*>/, '')
    .replace(/<\/svg>[\s\S]*$/, '')
    .trim()

const byName = (a, b) => a.n.localeCompare(b.n, 'en')

async function phosphorIndex() {
  const { icons } = await import('@phosphor-icons/core')
  return {
    viewBox: '0 0 256 256',
    icons: icons.map((i) => ({
      n: i.name,
      e: i.pascal_name,
      c: i.categories[0],
      t: i.tags.filter((t) => !t.startsWith('*')).join(' '),
    })),
  }
}

function lucideIndex() {
  const tags = readJson('lucide-static/tags.json')
  const lucideCategories = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/docs/data/lucide-categories.json'), 'utf8'))
  const category = new Map()
  for (const [c, names] of Object.entries(lucideCategories)) for (const n of names.split(' ')) category.set(n, c)
  return {
    viewBox: '0 0 24 24',
    icons: Object.keys(readJson('lucide-static/icon-nodes.json'))
      .map((n) => ({ n, e: pascal(n), c: category.get(n) ?? 'other', t: (tags[n] ?? []).join(' ') }))
      .sort(byName),
  }
}

/** Remix files by icon: `add-box` → { line, fill }; editor icons come in a single style */
let remixCache
function remixFiles() {
  if (remixCache) return remixCache
  const root = path.join(MODULES, 'remixicon/icons')
  const exported = fs.readFileSync(path.join(MODULES, '@remixicon/react/index.d.ts'), 'utf8')
  remixCache = new Map()
  for (const category of fs.readdirSync(root)) {
    for (const file of fs.readdirSync(path.join(root, category))) {
      const full = file.replace(/\.svg$/, '')
      if (!exported.includes(`const Ri${pascal(full)}:`)) continue
      const style = /-(line|fill)$/.exec(full)?.[1]
      const name = style ? full.slice(0, -style.length - 1) : full
      const abs = path.join(root, category, file)
      const entry = remixCache.get(name) ?? { category, line: '', fill: '' }
      if (style) entry[style] = abs
      else entry.line = entry.fill = abs
      remixCache.set(name, entry)
    }
  }
  return remixCache
}

function remixIndex() {
  return {
    viewBox: '0 0 24 24',
    icons: [...remixFiles()]
      .map(([n, f]) => ({
        n,
        e: `Ri${pascal(n)}`,
        c: f.category.toLowerCase(),
        t: '',
        // Icons without a line / fill pair export one component without the suffix
        ...(f.line === f.fill ? { single: true } : {}),
      }))
      .sort(byName),
  }
}

const KUBAI_STYLES = { layered: 'icons.json', duotone: 'duotone/icons.json', line: 'line/icons.json' }

/** One entry per icon name; many names exist in more than one style */
function kubaiIndex() {
  const entries = new Map()
  for (const [style, file] of Object.entries(KUBAI_STYLES)) {
    const all = readJson(`kubai-icons/dist/${file}`)
    const badges = new Map()
    for (const i of all) {
      if (i.base && i.badge) badges.set(i.base, [...(badges.get(i.base) ?? []), i.badge])
    }
    for (const i of all) {
      if (i.badge) continue
      const entry = entries.get(i.name) ?? { n: i.name, e: `${pascal(i.name)}Icon`, c: i.category, t: '', s: [] }
      entry.s.push(style)
      entry.t = [...new Set([...entry.t.split(' '), ...i.tags.join(' ').split(' ')])].join(' ').trim()
      if (badges.has(i.name)) entry.b = { ...entry.b, [style]: badges.get(i.name) }
      entries.set(i.name, entry)
    }
  }
  return { viewBox: '0 -3 31 31', icons: [...entries.values()] }
}

export async function iconSetIndex(id) {
  if (id === 'phosphor') return phosphorIndex()
  if (id === 'lucide') return lucideIndex()
  if (id === 'remix') return remixIndex()
  return kubaiIndex()
}

/** @param {import('../src/docs/data/icon-sets').IconSetId} id */
export async function iconSetCount(id) {
  return (await iconSetIndex(id)).icons.length
}

export async function iconSetShapes(id, style) {
  const { icons } = await iconSetIndex(id)
  if (id === 'lucide') {
    const nodes = readJson('lucide-static/icon-nodes.json')
    const attrs = (a) =>
      Object.entries(a)
        .map(([k, v]) => ` ${k}="${v}"`)
        .join('')
    return Object.fromEntries(
      Object.entries(nodes).map(([n, list]) => [n, list.map(([tag, a]) => `<${tag}${attrs(a)}/>`).join('')]),
    )
  }
  const file = (name) => {
    if (id === 'remix') return remixFiles().get(name)[style]
    const suffix = style === 'regular' ? '' : `-${style}`
    return path.join(MODULES, `@phosphor-icons/core/assets/${style}/${name}${suffix}.svg`)
  }
  return Object.fromEntries(
    icons.flatMap((i) => (file(i.n) ? [[i.n, innerSvg(fs.readFileSync(file(i.n), 'utf8'))]] : [])),
  )
}
