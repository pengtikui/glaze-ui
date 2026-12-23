/**
 * Kubai icons for the /icons page. Each layered icon is its own ES module that carries its hover
 * motion, so the page needs the real components rather than SVG strings. One chunk per icon would
 * mean 1000 requests, one chunk for all of them several MB; this plugin groups them by category:
 *
 *   import { KUBAI_CATEGORIES } from 'virtual:kubai-icons'
 *   const { default: icons } = await KUBAI_CATEGORIES.files()   // { archive: ArchiveIcon, … }
 */
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const ROOT_ID = 'virtual:kubai-icons'
const PREFIX = `${ROOT_ID}/`

/** @returns {import('vite').Plugin} */
export function kubaiModules() {
  /** Badged variants (wallet-plus, wallet-check…) share the shape of their base icon and stay out of the grid. */
  const icons = require('kubai-icons/icons.json').filter((i) => !i.badge)
  const categories = [...new Set(icons.map((i) => i.category))]
  return {
    name: 'glaze-kubai-modules',
    resolveId(id) {
      if (id === ROOT_ID || id.startsWith(PREFIX)) return `\0${id}`
    },
    load(id) {
      if (id === `\0${ROOT_ID}`) {
        const entries = categories.map((c) => `  ${JSON.stringify(c)}: () => import(${JSON.stringify(PREFIX + c)}),`)
        return `export const KUBAI_CATEGORIES = {\n${entries.join('\n')}\n}\n`
      }
      if (id.startsWith(`\0${PREFIX}`)) {
        const list = icons.filter((i) => i.category === id.slice(PREFIX.length + 1))
        const imports = list.map((i, n) => `import i${n} from 'kubai-icons-react/icons/${i.name}'`)
        const map = list.map((i, n) => `  ${JSON.stringify(i.name)}: i${n},`)
        return `${imports.join('\n')}\nexport default {\n${map.join('\n')}\n}\n`
      }
    },
  }
}
