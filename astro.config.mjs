import { defineConfig, fontProviders } from 'astro/config'
import cloudflare from '@astrojs/cloudflare'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'

const r = (rel) => new URL(rel, import.meta.url).pathname

// Latin fonts: Allo is self-hosted from `allo-font` (Friendly variable font, ROND 50,
// optical size 9–32, weights 100–900 + true obliques); JetBrains Mono is downloaded at
// build time via Astro's Fonts API and served from our own origin.
// Noto Sans SC is NOT configured here: its ~100 unicode-range slices would inline ~94 KB of
// @font-face rules into every page. BaseLayout loads it from @fontsource-variable instead,
// as one cacheable, non-blocking stylesheet. Stacks are composed in src/styles/docs.css, so
// no generic fallback is appended here (it would shadow Noto Sans SC for CJK glyphs).
const latinFont = (name, cssVariable, weights) => ({
  provider: fontProviders.google(),
  name,
  cssVariable,
  weights: [weights],
  styles: ['normal'],
  subsets: ['latin'],
  fallbacks: [],
  optimizedFallbacks: false,
})

const alloFont = {
  provider: fontProviders.local(),
  name: 'Allo',
  cssVariable: '--font-allo',
  fallbacks: [],
  optimizedFallbacks: false,
  options: {
    variants: [
      {
        src: ['allo-font/fonts/webfonts/AlloVariableFriendly.woff2'],
        weight: '100 900',
        style: 'normal',
      },
      { src: ['allo-font/fonts/webfonts/Allo-ThinOblique.woff2'], weight: '100', style: 'italic' },
      { src: ['allo-font/fonts/webfonts/Allo-ExtraLightOblique.woff2'], weight: '200', style: 'italic' },
      { src: ['allo-font/fonts/webfonts/Allo-LightOblique.woff2'], weight: '300', style: 'italic' },
      { src: ['allo-font/fonts/webfonts/Allo-Oblique.woff2'], weight: '400', style: 'italic' },
      { src: ['allo-font/fonts/webfonts/Allo-MediumOblique.woff2'], weight: '500', style: 'italic' },
      { src: ['allo-font/fonts/webfonts/Allo-SemiBoldOblique.woff2'], weight: '600', style: 'italic' },
      { src: ['allo-font/fonts/webfonts/Allo-BoldOblique.woff2'], weight: '700', style: 'italic' },
      { src: ['allo-font/fonts/webfonts/Allo-ExtraBoldOblique.woff2'], weight: '800', style: 'italic' },
      { src: ['allo-font/fonts/webfonts/Allo-BlackOblique.woff2'], weight: '900', style: 'italic' },
    ],
  },
}

export default defineConfig({
  site: 'https://github.com/pengtikui/glaze-ui',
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
    alloFont,
    latinFont('JetBrains Mono', '--font-jetbrains-mono', '400 600'),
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
    plugins: [tailwindcss()],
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
