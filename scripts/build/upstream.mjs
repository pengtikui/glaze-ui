// Where the props a component inherits are documented. Glaze does not copy upstream prop tables:
// every `extends …` in a registry file is resolved to a link here, and the build fails when a type
// comes from a package that has no entry below.
//
//   node scripts/build/upstream.mjs verify    request every URL the current API data links to

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')

const BASE_UI = 'https://base-ui.com/react'
/** `@base-ui/react/<slug>` entries that are documented under /utils instead of /components. */
const BASE_UI_UTILS = new Set(['use-render', 'merge-props', 'direction-provider', 'csp-provider', 'merge-refs'])

/**
 * npm packages whose types appear in `extends` clauses → the page that documents them.
 * `url` may be a function of the imported name when the package has one page per export.
 */
export const UPSTREAM_PACKAGES = {
  recharts: { title: 'Recharts', url: (name) => `https://recharts.github.io/en-US/api/${name.replace(/Props$/, '')}/` },
  'react-day-picker': { title: 'React DayPicker', url: 'https://daypicker.dev/api/interfaces/PropsBase' },
  '@tanstack/react-table': { title: 'TanStack Table', url: 'https://tanstack.com/table/latest/docs/api/core/table' },
  '@tanstack/react-form': { title: 'TanStack Form', url: 'https://tanstack.com/form/latest/docs/framework/react/reference/index' },
  '@xyflow/react': { title: 'React Flow', url: 'https://reactflow.dev/api-reference' },
  'react-resizable-panels': { title: 'react-resizable-panels', url: 'https://github.com/bvaughn/react-resizable-panels#readme' },
  'embla-carousel-react': { title: 'Embla Carousel', url: 'https://www.embla-carousel.com/api/options/' },
  cmdk: { title: 'cmdk', url: 'https://github.com/pacocoursey/cmdk#readme' },
  'emoji-picker-react': { title: 'emoji-picker-react', url: 'https://github.com/ealush/emoji-picker-react#props' },
  'react-phone-number-input': { title: 'react-phone-number-input', url: 'https://catamphetamine.gitlab.io/react-phone-number-input/docs/' },
  lightbox3: { title: 'lightbox3', url: 'https://github.com/lokesh/lightbox3#readme' },
  etiket: { title: 'etiket', url: 'https://github.com/productdevbook/etiket#readme' },
  cobe: { title: 'COBE', url: 'https://cobe.vercel.app/docs/api' },
  'canvas-confetti': { title: 'canvas-confetti', url: 'https://github.com/catdad/canvas-confetti#options' },
  motion: { title: 'Motion', url: 'https://motion.dev/docs/react-motion-component' },
  '@dnd-kit/react': { title: 'dnd kit', url: 'https://next.dndkit.com/react' },
  '@phosphor-icons/react': { title: 'Phosphor Icons', url: 'https://github.com/phosphor-icons/react#props' },
  '@shadcn/react': { title: 'shadcn primitives', url: 'https://ui.shadcn.com/docs' },
  'kubai-icons-react': { title: 'Kubai Icons', url: 'https://icons.kubai.design/' },
}

const MDN = 'https://developer.mozilla.org/en-US/docs/Web'
const SVG_TAGS = new Set(['svg', 'path', 'g', 'circle', 'rect', 'line', 'polyline', 'polygon', 'text', 'ellipse', 'defs', 'use'])

function elementLink(tag) {
  if (/^h[1-6]$/.test(tag)) return { kind: 'html', label: `<${tag}>`, url: `${MDN}/HTML/Reference/Elements/Heading_Elements` }
  return SVG_TAGS.has(tag)
    ? { kind: 'html', label: `<${tag}>`, url: `${MDN}/SVG/Reference/Element/${tag}` }
    : { kind: 'html', label: `<${tag}>`, url: `${MDN}/HTML/Reference/Elements/${tag}` }
}
const GLOBAL_ATTRIBUTES = { kind: 'html', label: 'HTML attributes', url: `${MDN}/HTML/Reference/Global_attributes` }
const SVG_ATTRIBUTES = { kind: 'html', label: 'SVG attributes', url: `${MDN}/SVG/Reference/Attribute` }

/** `HTMLButtonElement` → `button` for the element interfaces whose name is not the tag. */
const ELEMENT_INTERFACE_TAGS = {
  Anchor: 'a', Paragraph: 'p', Image: 'img', UList: 'ul', OList: 'ol', LI: 'li', TableRow: 'tr',
  TableCell: 'td', TableSection: 'tbody', TextArea: 'textarea', Heading: 'h2', DList: 'dl', Quote: 'blockquote',
}
const tagOfInterface = (name) => (name ? (ELEMENT_INTERFACE_TAGS[name] ?? name.toLowerCase()) : null)

/** Entry points documented on another component's page. */
const BASE_UI_PAGES = { radio: 'radio-group' }

export function baseUiUrl(slug) {
  const page = BASE_UI_PAGES[slug] ?? slug
  return `${BASE_UI}/${BASE_UI_UTILS.has(page) ? 'utils' : 'components'}/${page}`
}

const TS_BUILTINS = new Set([
  'Omit', 'Pick', 'Partial', 'Required', 'Readonly', 'Record', 'Exclude', 'Extract', 'NonNullable', 'ReturnType',
  'Parameters', 'typeof', 'keyof', 'infer', 'extends', 'string', 'number', 'boolean', 'unknown', 'any', 'never',
  'null', 'undefined', 'void', 'object', 'true', 'false', 'Array', 'Promise', 'Map', 'Set',
])

const kebab = (name) =>
  name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .toLowerCase()

/**
 * Turn the `extends` text of an API section into links.
 *
 * @param extendsText  e.g. `Omit<React.ComponentProps<typeof BaseDialog.Popup>, 'title'>`
 * @param ctx.imports  local name → { spec, name } for every import of the file
 * @param ctx.locals   names declared in the file (interfaces, type aliases, components)
 * @param ctx.typeParams  generic parameter names in scope (ignored)
 * @param ctx.where    used in error messages
 * @returns [{ kind: 'html' | 'base-ui' | 'glaze' | 'package' | 'local', label, url?, slug? }]
 */
export function resolveInherits(extendsText, ctx) {
  if (!extendsText) return []
  const out = []
  const seen = new Set()
  const add = (link) => {
    const key = `${link.kind}:${link.label}:${link.url ?? ''}`
    if (!seen.has(key)) {
      seen.add(key)
      out.push(link)
    }
  }

  let text = extendsText

  // React.ComponentProps<'div'>, useRender.ComponentProps<'button'>
  text = text.replace(/(?:React\.|useRender\.)?ComponentProps(?:WithRef|WithoutRef)?<\s*'([\w-]+)'\s*(?:,[^>]*)?>/g, (m, tag) => {
    if (m.startsWith('useRender.')) {
      add({ kind: 'base-ui', label: 'useRender (`render` prop)', url: baseUiUrl('use-render') })
    }
    add(elementLink(tag))
    return ' '
  })
  // React.ButtonHTMLAttributes<HTMLButtonElement>, React.HTMLAttributes<HTMLDivElement>
  text = text.replace(/React\.(\w*)HTMLAttributes<\s*HTML(\w*)Element\s*>/g, (_m, _kind, iface) => {
    const tag = tagOfInterface(iface)
    add(tag ? elementLink(tag) : GLOBAL_ATTRIBUTES)
    return ' '
  })
  text = text.replace(/React\.(?:SVGProps|SVGAttributes)<\s*SVG(\w*)Element\s*>/g, (_m, iface) => {
    const tag = iface ? iface.toLowerCase() : 'svg'
    add(SVG_TAGS.has(tag) ? elementLink(tag) : SVG_ATTRIBUTES)
    return ' '
  })

  // What is left: type references. Drop string literal unions (the keys of Omit / Pick) first.
  text = text.replace(/'[^']*'/g, ' ')
  for (const match of text.matchAll(/[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g)) {
    const chain = match[0].split('.')
    const root = chain[0]
    if (TS_BUILTINS.has(root) || root === 'React' || ctx.typeParams?.has(root)) continue
    const imported = ctx.imports.get(root)
    const tail = chain.slice(1).filter((part) => part !== 'Props' && part !== 'State')

    if (imported) {
      const { spec, name } = imported
      const base = name === '*' || name === 'default' ? [] : [name]
      const label = [...base, ...tail].join('.') || root
      if (spec.startsWith('@base-ui/react')) {
        const slug = spec === '@base-ui/react' ? kebab(name) : spec.slice('@base-ui/react/'.length)
        add({ kind: 'base-ui', label: `Base UI ${label.replace(/Props$/, '')}`, url: baseUiUrl(slug) })
      } else if (/^@\/components\/(ui|cards|blocks)\//.test(spec)) {
        const [, layer, slug] = spec.match(/^@\/components\/(ui|cards|blocks)\/([\w-]+)$/)
        add({ kind: 'glaze', label: label.replace(/Props$/, ''), layer, slug })
      } else if (spec.startsWith('@/lib/')) {
        add({ kind: 'glaze', label, layer: 'lib', slug: spec.slice('@/lib/'.length) })
      } else if (spec === 'react') {
        continue
      } else {
        const pkg = spec.startsWith('@') ? spec.split('/').slice(0, 2).join('/') : spec.split('/')[0]
        const entry = UPSTREAM_PACKAGES[pkg]
        if (!entry) {
          throw new Error(
            `${ctx.where}: props inherited from "${pkg}" (${match[0]}) have no docs link. Add the package to UPSTREAM_PACKAGES in scripts/build/upstream.mjs.`,
          )
        }
        add({
          kind: 'package',
          label: `${entry.title} ${label}`,
          package: pkg,
          url: typeof entry.url === 'function' ? entry.url(label.split('.')[0]) : entry.url,
        })
      }
      continue
    }

    if (ctx.locals.has(root)) {
      add({ kind: 'local', label: [root, ...tail].join('.').replace(/Props$/, '') })
      continue
    }
    throw new Error(
      `${ctx.where}: cannot tell where "${match[0]}" in \`${extendsText}\` comes from. Import it, or declare it in the file.`,
    )
  }
  return out
}

/* ---------------------------------------------------------------------------------------------
 * CLI: check that the links answer
 * ------------------------------------------------------------------------------------------- */

async function verify() {
  const urls = new Map()
  for (const name of ['components', 'cards', 'blocks']) {
    const file = path.join(ROOT, 'src/docs/generated', `${name}-api.json`)
    const data = JSON.parse(fs.readFileSync(file, 'utf8'))
    for (const item of Array.isArray(data) ? data : Object.values(data)) {
      if (item.baseUiUrl && !urls.has(`${item.baseUiUrl}.md`)) urls.set(`${item.baseUiUrl}.md`, `${item.slug} (baseUiSlug)`)
      for (const sec of item.api?.sections ?? []) {
        for (const link of sec.inherits ?? []) {
          if (!link.url) continue
          const url = link.kind === 'base-ui' ? `${link.url}.md` : link.url
          if (!urls.has(url)) urls.set(url, `${item.slug}/${sec.name}`)
        }
      }
    }
  }
  let failed = 0
  const queue = [...urls]
  await Promise.all(
    Array.from({ length: 8 }, async () => {
      while (queue.length) {
        const [url, where] = queue.pop()
        try {
          const res = await fetch(url, { redirect: 'follow', headers: { 'user-agent': 'docs-link-check' } })
          if (!res.ok) {
            failed++
            console.log(`${res.status}  ${url}  (first used by ${where})`)
          }
        } catch (err) {
          failed++
          console.log(`ERR  ${url}  (${err.message}; first used by ${where})`)
        }
      }
    }),
  )
  console.log(`${urls.size} links checked, ${failed} failed`)
  if (failed) process.exit(1)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv[2] === 'verify') await verify()
  else console.error('Usage: node scripts/build/upstream.mjs verify')
}
