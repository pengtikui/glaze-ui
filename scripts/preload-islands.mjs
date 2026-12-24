/*
 * Astro integration: adds `<link rel="modulepreload">` for everything a page's islands import.
 *
 * Astro only names an island's entry chunk in the HTML. The browser then finds the rest of the
 * import chain one level per round trip, and nothing hydrates until the last level is in. With
 * the whole chain listed in <head>, every file is requested as soon as the HTML arrives.
 */
import { readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * `load` and `only` islands hydrate at once: their chain is fetched at normal priority.
 * `idle` and `visible` islands can wait for the first paint: theirs is fetched at low priority,
 * which still spares them the level-by-level discovery.
 */
const URGENT_DIRECTIVES = new Set(['load', 'only'])
const DEFERRED_DIRECTIVES = new Set(['idle', 'visible'])

const STATIC_IMPORT = /(?:^|[;}\s])(?:import|export)\s*(?:[\w$\s{},*]+?\s*from\s*)?["'](\.{1,2}\/[^"']+?\.js)["']/g
const ISLAND_TAG = /<astro-island\b[^>]*>/g
const MODULE_SCRIPT = /<script\b[^>]*\btype="module"[^>]*\bsrc="([^"]+)"/g
const attribute = (tag, name) => new RegExp(`\\b${name}="([^"]*)"`).exec(tag)?.[1]

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name)
    if (entry.isDirectory()) yield* htmlFiles(file)
    else if (entry.name.endsWith('.html')) yield file
  }
}

export function preloadIslands() {
  return {
    name: 'glaze:preload-islands',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir)
        const importsOf = new Map()

        /** Static imports of a built chunk, as site-absolute URLs. */
        const readImports = async (url) => {
          if (importsOf.has(url)) return importsOf.get(url)
          const pending = readFile(path.join(root, url), 'utf8').then(
            (source) =>
              [...source.matchAll(STATIC_IMPORT)].map((m) => path.posix.join(path.posix.dirname(url), m[1])),
            () => [],
          )
          importsOf.set(url, pending)
          return pending
        }

        /** Breadth-first, so a capped list keeps the files nearest the entry. */
        const collect = async (entries) => {
          const seen = new Set(entries)
          let level = [...seen]
          while (level.length) {
            const next = []
            for (const imports of await Promise.all(level.map(readImports))) {
              for (const url of imports) {
                if (!seen.has(url)) {
                  seen.add(url)
                  next.push(url)
                }
              }
            }
            level = next
          }
          return [...seen]
        }

        let pages = 0
        let largest = { count: 0, file: '' }
        for await (const file of htmlFiles(root)) {
          const html = await readFile(file, 'utf8')
          const headEnd = html.indexOf('</head>')
          if (headEnd === -1) continue

          const urgent = new Set()
          const deferred = new Set()
          for (const [tag] of html.matchAll(ISLAND_TAG)) {
            const directive = attribute(tag, 'client')
            const entries = URGENT_DIRECTIVES.has(directive) ? urgent : DEFERRED_DIRECTIVES.has(directive) ? deferred : null
            if (!entries) continue
            for (const name of ['renderer-url', 'component-url']) {
              const url = attribute(tag, name)
              if (url?.startsWith('/')) entries.add(url)
            }
          }
          for (const [, url] of html.matchAll(MODULE_SCRIPT)) {
            if (url.startsWith('/')) urgent.add(url)
          }
          if (!urgent.size && !deferred.size) continue

          const urgentUrls = await collect([...urgent])
          const deferredUrls = (await collect([...deferred])).filter((url) => !urgentUrls.includes(url))
          // No cap: a list cut short leaves the deepest levels to be found one round trip at a time.
          const links = [
            ...urgentUrls.map((url) => `<link rel="modulepreload" href="${url}">`),
            ...deferredUrls.map((url) => `<link rel="modulepreload" href="${url}" fetchpriority="low">`),
          ].join('')
          const count = urgentUrls.length + deferredUrls.length
          if (count > largest.count) largest = { count, file: path.relative(root, file) }
          await writeFile(file, html.slice(0, headEnd) + links + html.slice(headEnd))
          pages++
        }
        logger.info(`modulepreload links added to ${pages} pages, most on ${largest.file} (${largest.count})`)
      },
    },
  }
}
