declare module 'virtual:kubai-icons' {
  import type { KubaiIconComponent } from 'kubai-icons-react'
  /** Category id → loader for the live components of that category, keyed by icon name */
  export const KUBAI_CATEGORIES: Record<string, () => Promise<{ default: Record<string, KubaiIconComponent> }>>
}
