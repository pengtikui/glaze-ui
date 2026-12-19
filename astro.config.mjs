import { defineConfig } from 'astro/config'
import cloudflare from '@astrojs/cloudflare'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'

const r = (rel) => new URL(rel, import.meta.url).pathname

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
        { find: /^@\/components\/icons\/(.*)$/, replacement: r('./registry/glaze/icons/$1') },
        { find: /^@\/lib\/(.*)$/, replacement: r('./registry/glaze/lib/$1') },
        { find: /^@\/styles\/(.*)$/, replacement: r('./registry/glaze/styles/$1') },
        { find: /^@\/registry\/(.*)$/, replacement: r('./registry/$1') },
        { find: /^@\/(.*)$/, replacement: r('./src/$1') },
      ],
    },
  },
})
