import { defineConfig, fontProviders } from 'astro/config'
import cloudflare from '@astrojs/cloudflare'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'
import { glazeExamplesEn } from './scripts/i18n/examples-en.mjs'
import { kubaiModules } from './scripts/kubai-modules.mjs'

const r = (rel) => new URL(rel, import.meta.url).pathname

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
  integrations: [react()],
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
