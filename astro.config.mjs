import { readdirSync, readFileSync } from 'node:fs'
import { defineConfig, fontProviders } from 'astro/config'
import cloudflare from '@astrojs/cloudflare'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'
import { glazeExamplesEn } from './scripts/i18n/examples-en.mjs'
import { kubaiModules } from './scripts/kubai-modules.mjs'
import { preloadIslands } from './scripts/preload-islands.mjs'

const r = (rel) => new URL(rel, import.meta.url).pathname

// Client chunking. The site has about 1,100 lazy entries (every demo, card, block and page, each
// in two languages). Left alone, Rolldown gives every module its own file per set of entries
// that share it: a page ends up fetching 40 to 150 files, most of them under 4 KB.
//
// The groups below go from "every page" to "one library". A group also takes what its modules
// import, unless a group with a higher priority has claimed it, so the order matters:
//
// - `react`, `astro`, `utils`: needed by every island.
// - `shell`: the header islands and everything they use. Every page loads exactly this, so it
//   is one file instead of thirty.
// - `app`: the docs site's own shared components (providers, copy button, CLI command, filters).
//   Every page with a content island loads it.
// - `core`: registry modules and small libraries that at least CORE_MIN_SHARE_COUNT entries use.
// - `d3`, `charts`, `flow`: libraries that load as a whole wherever they are used.
//
// What is left is specific to a page (the icons and components it shows) and stays split, so a
// page never downloads another page's code. Measured alternatives that were worse: a lower
// `core` threshold (60 adds 70 KB gzip to every page for two or three fewer files), merging
// small chunks by entry set (`entriesAwareMergeThreshold`: more files and twice the bytes), and
// a group rooted at the home island (its charts and cards then load on every page).
const CORE_MIN_SHARE_COUNT = 150
// A docs component joins `app` once this many entries use it. Each page island exists twice
// (zh-CN and en), so 4 means "more than one kind of page".
const APP_MIN_SHARE_COUNT = 4

// A registry file only qualifies for `core` when nothing it imports, directly or not, reaches a
// library outside CORE_PACKAGES, so the chunk never drags charts, the flow canvas or pickers
// onto a text page.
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
    { name: 'react', test: pkg('react|react-dom|scheduler'), priority: 40 },
    // Astro's island runtime, view transitions and prefetch, plus Vite's dynamic-import helper.
    { name: 'astro', test: /[\\/]node_modules[\\/](?:astro|@astrojs)[\\/]|astro:|vite[\\/]preload-helper/, priority: 39 },
    // Tiny helpers that Base UI, Recharts and the registry all import. Claimed here so that no
    // library group below absorbs one of them and becomes a dependency of every page.
    { name: 'utils', test: pkg('cn|clsx|tailwind-merge|reselect|use-sync-external-store|tabbable'), priority: 35 },
    // Motion and the Kubai icon runtime keep their automatic split (`entriesAware`). Claimed
    // before `app`, whose providers use a small part of Motion: without this the whole library
    // would follow that part into `app`.
    {
      name: 'motion',
      test: pkg('motion|framer-motion|motion-dom|motion-utils|kubai-icons|kubai-icons-react'),
      priority: 34,
      entriesAware: true,
    },
    { name: 'shell', test: /[\\/]src[\\/]docs[\\/]islands[\\/](?:HeaderActionsIsland|MobileNavIsland)\.tsx$/, priority: 33 },
    {
      name: 'app',
      test: /[\\/]src[\\/]docs[\\/](?:(?:components|lib|i18n|data)[\\/]|router\.tsx$)/,
      priority: 32,
      minShareCount: APP_MIN_SHARE_COUNT,
    },
    { name: 'core', test: isCoreModule, priority: 30, minShareCount: CORE_MIN_SHARE_COUNT },
    // d3 is shared by charts and the flow canvas.
    { name: 'd3', test: pkg('d3-[^\\\\/]+|internmap'), priority: 20 },
    { name: 'charts', test: pkg('recharts|victory-vendor|decimal\\.js-light'), priority: 10 },
    { name: 'flow', test: pkg('@xyflow'), priority: 10 },
  ],
}

// `entriesAware` names each part after the entries that use it, which gives file names of a
// hundred characters. Those are shortened to `motion.<hash>.js`; every other chunk keeps the
// name Astro would give it.
const clientChunkFileNames = (chunk) =>
  `_astro/${chunk.name.startsWith('motion~') ? 'motion' : chunk.name.replace(/[^\w.-]/g, '_')}.[hash].js`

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
        build: {
          rolldownOptions: {
            output: { codeSplitting: clientCodeSplitting, chunkFileNames: clientChunkFileNames },
          },
        },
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
