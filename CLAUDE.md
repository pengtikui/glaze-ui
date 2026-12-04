# CLAUDE.md

This repository is **Glaze（釉）Design System** — a shadcn Registry + Documentation Site built on **Base UI 1.9 (`@base-ui/react`)**, **Tailwind CSS v4**, **Recharts v3**, and **Phosphor Icons (`@phosphor-icons/react`)**.

Read [AGENTS.md](./AGENTS.md) for the complete architecture, strict design rules, and workflow instructions.

## Key Commands

- `pnpm run build:registry` — Regenerate `registry.json`, `public/r/*.json`, `src/docs/generated/{components,cards,blocks,pages}-api.json`, `public/llms.txt`, `public/llms-full.txt`, and `public/llms/*.md`.
- `pnpm run typecheck` — Run `astro sync`, `astro check`, and `tsc --noEmit` across `src/` and `registry/`.
- `pnpm run build` — Run `build:registry` + `astro build` (output: `dist/client`, prerendered for Cloudflare Workers).
- `pnpm run deploy` — Build and `wrangler deploy`. Pushes to `main` deploy automatically via Cloudflare Workers Builds (Git integration configured in the Cloudflare dashboard; there is no CI workflow in the repo).
- `pnpm dev` — Start the Astro docs site (`http://localhost:4321`).

## Critical Rules

1. **Source of truth**: All publishable artifacts live in `registry/glaze/{styles,lib,ui,cards,blocks,pages}/`. Never duplicate registry code inside `src/`.
2. **Direct imports**: Always import from `@/components/ui/<slug>`, `@/components/cards/<slug>`, `@/components/blocks/<slug>`, `@/lib/tokens`, `@/lib/motion` (never barrel imports inside `registry/`).
3. **Base UI v1.9 only**: Never use Radix `asChild`; use Base UI `render` prop or Glaze's `trigger` prop.
4. **Glaze aesthetics**: `bg-glaze-canvas` canvas (`#F2F4F8` light / `#0D0F13` dark), borderless & shadowless `<Tile>` cards, `rounded-full` `44px` single-line controls, no `backdrop-blur` on modal/drawer backdrops.
5. **Dark mode**: Class-driven (`.dark` on `<html>`, controller in `@/lib/theme`, `<ThemeToggle />`). Never hard-code hex or `bg-white` in class names — use token utilities (`bg-glaze-n25`, `text-glaze-n900`, `bg-glaze-sky-100`, `bg-glaze-inverse text-glaze-on-inverse`, `bg-glaze-raised`, `bg-glaze-scrim`) or `var(--glaze-*)`. Surfaces that stay dark in both themes get `glaze-on-dark`; glass on pastel tiles uses `glass()` / `glaze-glass-NN`. See AGENTS.md §3.5.
6. **Docs performance**: Islands must not import `@/docs/data/catalog` (the full ~1.6 MB catalog) — it is build-time only. Pass trimmed data as props from `.astro` files and import constants/types from `@/docs/data/site`. Keep one island per file in `src/docs/islands/`, prefer prerendered islands (`client:load` / `client:visible`) over `client:only`, and render static widgets (code blocks, install commands) with the `.astro` components in `src/components/`.
7. **Standalone previews**: `/view/cards/:slug`, `/view/blocks/:slug`, and `/view/pages/:slug` render outside the docs site layout shell.
