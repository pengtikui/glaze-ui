# Glaze Multi-Tone Bento Color Recipes for AI Agents

> Glaze's signature look combines crisp `white` tiles, 9 luminous pastel hues, and 4 deep anchor tiles. Do NOT invent random rainbow palettes — pick a **Color Mode**, select one of the **6 curated palettes** from `BENTO_PALETTES` in `@/lib/tokens`, and follow the role and spatial rules below.

## 1. Choose a Color Mode by Product Domain

| Mode | White Share | Pastel Tiles | Deep Anchor Tiles | Best For |
| --- | --- | --- | --- | --- |
| `restrained` | ~70% | `accent` only (~20%) | 1–2 (`ink` or matching `*-dark`) | Finance terminals, enterprise admin, cloud ops, audit & settings |
| `harmonious` | ~55% | 2–3 analogous hues (~30–35%) | 1 matching `*-dark` | AI studios, engineering workspaces, SaaS analytics, creative tools |
| `expressive` | ~35–45% | 4–5 coordinated pastel hues (~45–55%) | 1–2 (`ink` or `aqua-dark`) | Personal life OS, smart home consoles, creator hubs, Bento landing showcases |

## 2. Six Curated Palettes (`BENTO_PALETTES` in `@/lib/tokens`)

| Palette ID | Mode | Root Accent Class | Coordinated Pastel Tones | Hero Deep Tone | White Share | Target Scenarios |
| --- | --- | --- | --- | --- | --- | --- |
| `monochrome-pro` | `restrained` | `glaze-accent-periwinkle` (or any hue) | `accent` | `ink` | 70% | Finance terminals, enterprise admin, cloud observability, settings |
| `mineral-cool` | `harmonious` | `glaze-accent-sky` | `sky`, `aqua`, `periwinkle` | `sky-dark` | 55% | DevOps consoles, homelab dashboards, analytics, technical productivity |
| `glaze-studio` | `harmonious` | `glaze-accent-lilac` | `lilac`, `periwinkle`, `sky`, `peach` | `lilac-dark` | 55% | AI studios, engineering workspaces, creative SaaS, product showcases |
| `botanical` | `expressive` | `glaze-accent-aqua` | `mint`, `aqua`, `lemon`, `peach` | `aqua-dark` | 40% | Smart home consoles, solar & energy monitoring, health & wellness |
| `warm-editorial` | `expressive` | `glaze-accent-coral` | `peach`, `lemon`, `rose`, `coral` | `ink` | 40% | Creator hubs, social profiles, lifestyle apps, editorial landing pages |
| `pastel-bento` | `expressive` | `glaze-accent-periwinkle` | `sky`, `peach`, `mint`, `lilac`, `lemon` | `ink` | 35% | Personal life OS, multi-topic daily dashboards, expressive Bento portfolios |

## 3. Assign Card Tones by Semantic Role

| Card Role | Typical Sizes | Tone Assignment | Why |
| --- | --- | --- | --- |
| **Hero / Primary Anchor** | `W`, `L`, `F` (1–2 per page) | `palette.hero` (`ink`, `sky-dark`, `lilac-dark`, `aqua-dark`) | Grounds the grid with high contrast and clear visual entry |
| **Dense Information** (tables, forms, long lists, chats, multi-series charts) | `L`, `T`, `F`, `W` | **Always `white`** | Preserves scanability and prevents visual fatigue |
| **Highlight / Feature Tiles** (single KPI, weather, habit, toggle, countdown, note, quick action) | `S`, `W` | Cycle through `palette.tones` | Delivers Glaze's multi-tone Bento rhythm |
| **True Alert / Risk Banner** | `W`, `S` | `coral` (error) or `peach` (warning) | Reserved for real status attention; avoid decorative `coral`/`mint` in ops or finance screens so status and market trends stay unambiguous |

### Optional Semantic Affinity Hints (for Expressive / Harmonious Modes)
- Weather, network, travel, info → `sky` / `aqua`
- Health, battery, savings, eco, security armed → `mint` / `aqua`
- Focus, study, AI, creative, calendar → `lilac` / `periwinkle`
- Lighting, notes, ratings, sunny forecast → `lemon`
- Climate/warmth, daily date, streak, social highlights → `peach` / `rose` / `coral`

## 4. Four Spatial & Composition Rules (Prevent Visual Clutter)

1. **Area-Inverse Saturation**: Put pastel tones on smaller tiles (`S` 1×1, `W` 2×1); keep large tiles (`L` 2×2, `T` 1×2 dense lists, `F` full-width tables) on `white`. The winning rhythm is **calm white anchors + crisp pastel accents**.
2. **No Adjacent Same-Tone Touching**: In the 4-column `<Grid>`, avoid placing two tiles with the same pastel `tone` next to each other horizontally or vertically. Never place two deep tiles adjacent — limit deep tiles to 1–2 per page and separate them diagonally or across sections.
3. **White Breathing Floor**: Even in `expressive` mode, keep at least **35% `white` tiles** and never pack an entire 4-column row with dark tiles.
4. **Inner-Card Restraint**: Inside a pastel or deep `<Tile>`, never stack unrelated saturated `HueTag` clusters or `DATAVIZ_PALETTES.categorical` rainbows. Use `glaze-glass-60` / `glass(0.6)` for inner blocks and let text/charts inherit `useTileTheme()`.

## 5. Usage in Code

```tsx
import { BENTO_PALETTES, pickBentoTone } from '@/lib/tokens'

const palette = BENTO_PALETTES['pastel-bento']

export function DailyDashboard() {
  return (
    <div className={`${palette.accentClass} flex flex-col gap-8`}>
      <Grid>
        <MiniCalendarDayCard tone={pickBentoTone(palette.id, 'highlight', 1)} />
        <ClockCard tone={pickBentoTone(palette.id, 'dense')} />
        <WaterIntakeCard tone={pickBentoTone(palette.id, 'highlight', 0)} />
        <HealthPulseCard tone={pickBentoTone(palette.id, 'highlight', 2)} />
        <FlightRouteCard tone={palette.hero} />
        <ChecklistCard tone="white" />
      </Grid>
    </div>
  )
}
```

## 6. Live Benchmark References in This Registry

- **Expressive (`pastel-bento`)**: `PersonalOsDemoPage` (`@glaze/page-personal-os`, `/view/pages/personal-os`)
- **Expressive (`botanical`)**: `SmartHomeDemoPage` (`@glaze/page-smart-home`, `/view/pages/smart-home`)
- **Harmonious (`glaze-studio`)**: `WorkspaceDemoPage` (`@glaze/page-workspace`, `/view/pages/workspace`)
- **Expressive Showcase Block**: `SocialLandingShowcaseBlock` (`@glaze/social-landing-showcase-block`, `/view/blocks/social-landing-showcase-block`)
- **Restrained (`monochrome-pro`)**: `CloudOpsDemoPage` (`@glaze/page-cloud-ops`), `StockTerminalPage` (`@glaze/page-stock-terminal`), `AdminShellDemoPage` (`@glaze/page-admin-shell`)
