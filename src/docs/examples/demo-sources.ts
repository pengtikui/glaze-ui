import type { ComponentDemoGroup } from '@/docs/examples/types'

export type DemoMap = Record<string, ComponentDemoGroup>

/**
 * One lazily loaded chunk per demo file. A component page only downloads the file that
 * holds its own demos (a Button page no longer pulls in Recharts, React Flow, ELK, …).
 *
 * The eager, build-time view of the same data is `COMPONENT_DEMOS` in `./component-demos`.
 */
export const DEMO_SOURCES = {
  primitives: () => import('./demos/primitives').then((m): DemoMap => m.PRIMITIVES_DEMOS),
  inputs: () => import('./demos/inputs').then((m): DemoMap => m.INPUTS_DEMOS),
  calendar: () => import('./demos/calendar').then((m): DemoMap => ({ calendar: m.CALENDAR_DEMO })),
  questionnaire: () => import('./demos/questionnaire').then((m): DemoMap => ({ questionnaire: m.QUESTIONNAIRE_DEMO })),
  selection: () => import('./demos/selection').then((m): DemoMap => m.SELECTION_DEMOS),
  overlays: () => import('./demos/overlays').then((m): DemoMap => m.OVERLAYS_DEMOS),
  lightbox: () => import('./demos/lightbox').then((m): DemoMap => ({ lightbox: m.LIGHTBOX_DEMO })),
  navigation: () => import('./demos/navigation').then((m): DemoMap => m.NAVIGATION_DEMOS),
  resizable: () => import('./demos/resizable').then((m): DemoMap => ({ resizable: m.RESIZABLE_DEMO })),
  charts: () => import('./demos/charts').then((m): DemoMap => m.CHARTS_DEMOS),
  ai: () => import('./demos/ai').then((m): DemoMap => m.AI_DEMOS),
  topology: () => import('./demos/topology').then((m): DemoMap => m.TOPOLOGY_DEMOS),
} satisfies Record<string, () => Promise<DemoMap>>

export type DemoSource = keyof typeof DEMO_SOURCES
