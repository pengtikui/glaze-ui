/**
 * Kubai icons for the /icons page. Each icon is its own ES module that carries its hover motion, so
 * the page needs the real components rather than SVG strings. One chunk per icon would mean 3000
 * requests, one chunk for all of them several MB; this plugin groups them by style and category:
 *
 *   import { KUBAI_CATEGORIES } from 'virtual:kubai-icons'
 *   const { default: icons } = await KUBAI_CATEGORIES.line.files()   // { archive: ArchiveIcon, … }
 */
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const ROOT_ID = 'virtual:kubai-icons'
const PREFIX = `${ROOT_ID}/`

/** Style → folder inside `kubai-icons` and `kubai-icons-react`; layered icons sit at the package root */
const STYLE_DIRS = { layered: '', duotone: 'duotone/', line: 'line/' }

/** @returns {import('vite').Plugin} */
export function kubaiModules() {
  /** Badged variants (wallet-plus, wallet-check…) share the shape of their base icon and stay out of the grid. */
  const icons = Object.fromEntries(
    Object.entries(STYLE_DIRS).map(([style, dir]) => [
      style,
      require(`kubai-icons/${dir}icons.json`).filter((i) => !i.badge),
    ]),
  )
  return {
    name: 'glaze-kubai-modules',
    resolveId(id) {
      if (id === ROOT_ID || id.startsWith(PREFIX)) return `\0${id}`
    },
    load(id) {
      if (id === `\0${ROOT_ID}`) {
        const styles = Object.entries(icons).map(([style, list]) => {
          const loaders = [...new Set(list.map((i) => i.category))].map(
            (c) => `    ${JSON.stringify(c)}: () => import(${JSON.stringify(`${PREFIX}${style}/${c}`)}),`,
          )
          return `  ${style}: {\n${loaders.join('\n')}\n  },`
        })
        return `export const KUBAI_CATEGORIES = {\n${styles.join('\n')}\n}\n`
      }
      if (id.startsWith(`\0${PREFIX}`)) {
        const [style, category] = id.slice(PREFIX.length + 1).split('/')
        const list = icons[style].filter((i) => i.category === category)
        const imports = list.map(
          (i, n) => `import i${n} from 'kubai-icons-react/${STYLE_DIRS[style]}icons/${i.name}'`,
        )
        const map = list.map((i, n) => `  ${JSON.stringify(i.name)}: i${n},`)
        return `${imports.join('\n')}\nexport default {\n${map.join('\n')}\n}\n`
      }
    },
  }
}
