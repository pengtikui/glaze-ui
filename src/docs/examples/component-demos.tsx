import { AI_DEMOS } from '@/docs/examples/demos/ai'
import { CALENDAR_DEMO } from '@/docs/examples/demos/calendar'
import { CHARTS_DEMOS } from '@/docs/examples/demos/charts'
import { CODES_DEMOS } from '@/docs/examples/demos/codes'
import { DATE_PICKERS_DEMOS } from '@/docs/examples/demos/date-pickers'
import { EMOJI_PICKER_DEMOS } from '@/docs/examples/demos/emoji-picker'
import { GLOBE_DEMOS } from '@/docs/examples/demos/globe'
import { INPUTS_DEMOS } from '@/docs/examples/demos/inputs'
import { INTERACTIONS_DEMOS } from '@/docs/examples/demos/interactions'
import { LIGHTBOX_DEMO } from '@/docs/examples/demos/lightbox'
import { NAVIGATION_DEMOS } from '@/docs/examples/demos/navigation'
import { OVERLAYS_DEMOS } from '@/docs/examples/demos/overlays'
import { PAYMENT_DEMOS } from '@/docs/examples/demos/payment'
import { PHONE_FIELD_DEMOS } from '@/docs/examples/demos/phone-field'
import { PICKERS_DEMOS } from '@/docs/examples/demos/pickers'
import { PRIMITIVES_DEMOS } from '@/docs/examples/demos/primitives'
import { QUESTIONNAIRE_DEMO } from '@/docs/examples/demos/questionnaire'
import { RESIZABLE_DEMO } from '@/docs/examples/demos/resizable'
import { SELECTION_DEMOS } from '@/docs/examples/demos/selection'
import { TOPOLOGY_DEMOS } from '@/docs/examples/demos/topology'
import type { DemoMap, DemoSource } from '@/docs/examples/demo-sources'
import type { ComponentDemoGroup } from '@/docs/examples/types'

export type { ComponentDemoGroup, ComponentDemoHero, ComponentDemoItem, PreviewSurface } from '@/docs/examples/types'

/**
 * Every demo, imported eagerly. Build-time only (`.astro` frontmatter and server rendering):
 * the browser loads demos one file at a time through `DEMO_SOURCES` in `./demo-sources`,
 * whose keys this map must mirror.
 */
const DEMOS_BY_SOURCE: Record<DemoSource, DemoMap> = {
  primitives: PRIMITIVES_DEMOS,
  inputs: INPUTS_DEMOS,
  calendar: { calendar: CALENDAR_DEMO },
  datePickers: DATE_PICKERS_DEMOS,
  pickers: PICKERS_DEMOS,
  payment: PAYMENT_DEMOS,
  phone: PHONE_FIELD_DEMOS,
  emoji: EMOJI_PICKER_DEMOS,
  interactions: INTERACTIONS_DEMOS,
  codes: CODES_DEMOS,
  globe: GLOBE_DEMOS,
  questionnaire: { questionnaire: QUESTIONNAIRE_DEMO },
  selection: SELECTION_DEMOS,
  overlays: OVERLAYS_DEMOS,
  lightbox: { lightbox: LIGHTBOX_DEMO },
  navigation: NAVIGATION_DEMOS,
  resizable: { resizable: RESIZABLE_DEMO },
  charts: CHARTS_DEMOS,
  ai: AI_DEMOS,
  topology: TOPOLOGY_DEMOS,
}

export const COMPONENT_DEMOS: Record<string, ComponentDemoGroup> = Object.assign(
  {},
  ...Object.values(DEMOS_BY_SOURCE),
)

/** Which lazily loaded demo file (`DEMO_SOURCES` key) holds a component's demos. */
export const DEMO_SOURCE_BY_SLUG: Record<string, DemoSource> = Object.fromEntries(
  (Object.entries(DEMOS_BY_SOURCE) as [DemoSource, DemoMap][]).flatMap(([source, demos]) =>
    Object.keys(demos).map((slug) => [slug, source]),
  ),
)
