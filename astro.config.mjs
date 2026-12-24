import { readdirSync, readFileSync } from 'node:fs'
import { defineConfig, fontProviders } from 'astro/config'
import cloudflare from '@astrojs/cloudflare'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'
import { glazeExamplesEn } from './scripts/i18n/examples-en.mjs'
import { kubaiModules } from './scripts/kubai-modules.mjs'
import { preloadIslands } from './scripts/preload-islands.mjs'

const r = (rel) => new URL(rel, import.meta.url).pathname

// A module joins the `core` chunk once this many entries use it. There are about 1,400 entries
// (every lazy demo, card, block and page, each in two languages): lower values grow the chunk
// that every page loads, higher values leave more small files for the header to fetch.
const CORE_MIN_SHARE_COUNT = 150

// Client chunking. The site has several hundred lazy entries (demos, cards, blocks, pages, icon
// categories), so automatic chunking alone gives every widely shared module its own file: about
// 1,400 chunks and a six-level import chain before anything can hydrate.
//
// `core` collects the registry modules and small libraries that most entries need. A registry
// file only qualifies when nothing it imports, directly or not, reaches a library outside
// CORE_PACKAGES, so the chunk never drags charts, the flow canvas or pickers onto a text page.
const CORE_PACKAGES = /^(?:react|react-dom|scheduler|cn|clsx|tailwind-merge|tabbable|reselect|use-sync-external-store|@base-ui\/|@floating-ui\/|@phosphor-icons\/)/
const REGISTRY_DIR = r('./registry/glaze/')
const IMPORT_RE = /(?:import|export)\s+(?:type\s+)?(?:[^'"]*?\sfrom\s+)?['"]([^'"]+)['"]/g

function findCoreRegistryFiles() {
  const imports = new Map()
  for (const dir of ['ui', 'lib']) {
    for (const file of readdirSync(REGISTRY_DIR + dir)) {
      if (!/\.tsx?$/.test(file) || file === 'index.ts') continue
      const source = readFileSync(`${REGISTRY_DIR}${dir}/${file}`, 'utf8')
      const specifiers = [...source.matchAll(IMPORT_RE)]
        .filter((m) => !/^import\s+type\s/.test(m[0]))
        .map((m) => m[1])
      imports.set(`${dir}/${file.replace(/\.tsx?$/, '')}`, specifiers)
    }
  }
  const light = new Map()
  const isLight = (key) => {
    if (light.has(key)) return light.get(key)
    light.set(key, true) // import cycles: assume light until a heavy import says otherwise
    const ok = (imports.get(key) ?? []).every((specifier) => {
      const local = /^@\/(?:components\/ui|lib)\/(.+)$/.exec(specifier)
      if (local) {
        const target = `${specifier.startsWith('@/lib/') ? 'lib' : 'ui'}/${local[1]}`
        return imports.has(target) && isLight(target)
      }
      return CORE_PACKAGES.test(specifier)
    })
    light.set(key, ok)
    return ok
  }
  return new Set([...imports.keys()].filter(isLight))
}

const CORE_REGISTRY_FILES = findCoreRegistryFiles()
const pkg = (names) => new RegExp(`[\\\\/]node_modules[\\\\/](?:${names})[\\\\/]`)
const CORE_PACKAGE_ID = pkg('@base-ui|@floating-ui|@phosphor-icons')
const REGISTRY_ID = /[\\/]registry[\\/]glaze[\\/]((?:ui|lib)[\\/][^\\/.]+)(?:\.en)?\.tsx?$/

const isCoreModule = (id) => {
  if (CORE_PACKAGE_ID.test(id)) return true
  const file = REGISTRY_ID.exec(id.split('?')[0])
  return file ? CORE_REGISTRY_FILES.has(file[1].replace(/\\/g, '/')) : false
}

const clientCodeSplitting = {
  groups: [
    // Needed by every island: one file each.
    { name: 'react', test: pkg('react|react-dom|scheduler'), priority: 40 },
    // Tiny helpers that Base UI, Recharts and the registry all import. Claimed here so that no
    // library group below absorbs one of them and becomes a dependency of every page.
    { name: 'utils', test: pkg('cn|clsx|tailwind-merge|reselect|use-sync-external-store|tabbable'), priority: 35 },
    { name: 'core', test: isCoreModule, priority: 30, minShareCount: CORE_MIN_SHARE_COUNT },
    // Libraries that load as a whole wherever they are used. d3 is shared by charts and the flow canvas.
    { name: 'd3', test: pkg('d3-[^\\\\/]+|internmap'), priority: 20 },
    { name: 'charts', test: pkg('recharts|victory-vendor|decimal\\.js-light'), priority: 10 },
    { name: 'flow', test: pkg('@xyflow'), priority: 10 },
  ],
}

// Latin fonts are downloaded at build time via Astro's Fonts API and self-hosted from our own
// origin (no render-blocking request to fonts.googleapis.com).
// Noto Sans SC is NOT configured here: its ~100 unicode-range slices would inline ~94 KB of
// @font-face rules into every HTML page. BaseLayout loads it from @fontsource-variable instead
// as one cacheable, non-blocking stylesheet. Stacks are composed in src/styles/docs.css, so
// no generic fallback is appended here (it would shadow Noto Sans SC for CJK glyphs).
const latinFont = (name, cssVariable, weights, styles = ['normal']) => ({
  provider: fontProviders.google(),
  name,
  cssVariable,
  weights,
  styles,
  subsets: ['latin'],
  fallbacks: [],
  optimizedFallbacks: false,
})

export default defineConfig({
  site: 'https://github.com/pengtikui/glaze-ui',
  i18n: {
    locales: ['zh-CN', 'en'],
    defaultLocale: 'zh-CN',
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  // Every docs route is prerendered and served from Cloudflare's edge asset store;
  // the Worker only runs for requests that match no asset (404s, future on-demand routes).
  output: 'static',
  adapter: cloudflare({
    // Shiki + the registry catalog are prerendered with Node APIs.
    prerenderEnvironment: 'node',
    // No astro:assets images — skip the Cloudflare Images binding.
    imageService: 'passthrough',
  }),
  // No sessions: keeps the KV binding and session runtime out of the Worker.
  session: false,
  integrations: [react(), preloadIslands()],
  // Keep the floating dev toolbar out of the docs and standalone previews.
  devToolbar: { enabled: false },
  fonts: [
    latinFont('IBM Plex Sans', '--font-ibm-plex-sans', ['400 700']),
    latinFont('IBM Plex Mono', '--font-ibm-plex-mono', [400, 500, 600], ['normal', 'italic']),
  ],
  // Prefetch every internal link on hover/focus (viewport prefetching would fetch all 80+
  // sidebar links at once).
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  markdown: {
    shikiConfig: {
      theme: 'one-dark-pro',
      wrap: false,
    },
  },
  vite: {
    // `glazeExamplesEn` serves `<module>.en` twins of demos, cards, blocks, and pages with English sample data.
    // `kubaiModules` groups the Kubai icon modules by category for the /icons page.
    plugins: [glazeExamplesEn(), kubaiModules(), tailwindcss()],
    environments: {
      client: {
        build: { rolldownOptions: { output: { codeSplitting: clientCodeSplitting } } },
      },
    },
    optimizeDeps: {
      // One ES module per icon: pre-bundling would re-run for every icon a page adds.
      exclude: ['kubai-icons', 'kubai-icons-react'],
    },
    resolve: {
      alias: [
        { find: /^@\/components\/ui$/, replacement: r('./registry/glaze/ui/index.ts') },
        { find: /^@\/components\/ui\/(.*)$/, replacement: r('./registry/glaze/ui/$1') },
        { find: /^@\/components\/cards$/, replacement: r('./registry/glaze/cards/index.ts') },
        { find: /^@\/components\/cards\/(.*)$/, replacement: r('./registry/glaze/cards/$1') },
        { find: /^@\/components\/blocks$/, replacement: r('./registry/glaze/blocks/index.ts') },
        { find: /^@\/components\/blocks\/(.*)$/, replacement: r('./registry/glaze/blocks/$1') },
        { find: /^@\/lib\/(.*)$/, replacement: r('./registry/glaze/lib/$1') },
        { find: /^@\/styles\/(.*)$/, replacement: r('./registry/glaze/styles/$1') },
        { find: /^@\/registry\/(.*)$/, replacement: r('./registry/$1') },
        { find: /^@\/(.*)$/, replacement: r('./src/$1') },
      ],
    },
  },
})
