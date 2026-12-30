/**
 * Runs the rules of scripts/rules/rules.mjs over source text. No dependencies and no imports:
 * the registry build inlines this file into the `@glaze/check` script that user projects run.
 */

const SIZE_RANK = ['2xs', 'xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl', '7xl', '8xl', '9xl']
const SIZE_CLASS = /^text-(2xs|xs|sm|base|lg|xl|[2-9]xl)$/

/** Comments replaced by spaces, so positions and line numbers stay the same. */
export function blankComments(text) {
  let out = ''
  let i = 0
  let quote = null
  while (i < text.length) {
    const ch = text[i]
    const next = text[i + 1]
    if (quote) {
      out += ch
      if (ch === '\\') {
        out += next ?? ''
        i += 2
        continue
      }
      if (ch === quote || (ch === '\n' && quote !== '`')) quote = null
      i++
      continue
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      quote = ch
      out += ch
      i++
      continue
    }
    if (ch === '/' && next === '/' && text[i - 1] !== ':') {
      while (i < text.length && text[i] !== '\n') {
        out += ' '
        i++
      }
      continue
    }
    if (ch === '/' && next === '*') {
      const end = text.indexOf('*/', i + 2)
      const stop = end === -1 ? text.length : end + 2
      for (; i < stop; i++) out += text[i] === '\n' ? '\n' : ' '
      continue
    }
    out += ch
    i++
  }
  return out
}

function position(text, index) {
  let line = 1
  let last = -1
  for (let i = text.indexOf('\n'); i !== -1 && i < index; i = text.indexOf('\n', i + 1)) {
    line++
    last = i
  }
  return { line, col: index - last }
}

/** Quoted runs on one line: where class lists live. */
function classLists(code) {
  const lists = []
  const re = /(["'`])((?:(?!\1)[^\\\n])*)\1/g
  for (let m = re.exec(code); m; m = re.exec(code)) {
    if (m[2].includes(' ') || m[2].includes('-')) lists.push({ index: m.index + 1, value: m[2] })
  }
  return lists
}

/** Classes of one list by variant prefix: `''` for plain classes, `sm`, `data-[active]`, `[&_h3]` … */
function variantGroups(value) {
  const groups = new Map()
  for (const word of value.split(/\s+/)) {
    if (!word) continue
    let depth = 0
    let cut = -1
    for (let i = 0; i < word.length; i++) {
      const ch = word[i]
      if (ch === '[' || ch === '(') depth++
      else if (ch === ']' || ch === ')') depth--
      else if (ch === ':' && depth === 0) cut = i
    }
    const variant = cut === -1 ? '' : word.slice(0, cut)
    if (!groups.has(variant)) groups.set(variant, [])
    groups.get(variant).push(cut === -1 ? word : word.slice(cut + 1))
  }
  return groups
}

/** Where a whole class starts in its list. */
function wordIndex(value, word) {
  const at = ` ${value} `.indexOf(` ${word} `)
  return at === -1 ? Math.max(0, value.indexOf(word)) : at
}

const CHECKS = {
  /**
   * `font-semibold` / `font-bold` on a size that is too small for it, inside one class list.
   * Classes are compared per variant (`sm:`, `data-[active]:`, `[&_h3]:`); a variant with a weight
   * and no size of its own is measured against the unprefixed size.
   */
  'font-weight'(code) {
    const hits = []
    for (const list of classLists(code)) {
      const groups = variantGroups(list.value)
      const sizeOf = (words) => {
        const sizes = (words ?? []).filter((w) => SIZE_CLASS.test(w))
        return sizes.length === 1 ? sizes[0] : null
      }
      const base = sizeOf(groups.get(''))
      for (const [variant, words] of groups) {
        const heavy = words.find((w) => w === 'font-bold' || w === 'font-semibold')
        const size = sizeOf(words) ?? (variant ? base : null)
        if (!heavy || !size) continue
        const rank = SIZE_RANK.indexOf(size.slice(5))
        if (rank <= SIZE_RANK.indexOf('xs') || (heavy === 'font-bold' && rank < SIZE_RANK.indexOf('3xl'))) {
          const word = variant ? `${variant}:${heavy}` : heavy
          hits.push({ index: list.index + wordIndex(list.value, word), match: `${size} ${word}` })
        }
      }
    }
    return hits
  },
  /**
   * `text-glaze-n500` as the color of text at `text-sm` or larger, inside one class list: it is the meta
   * color for 12px and smaller. Lighter steps are left alone: inside `glaze-on-dark` they are the muted
   * text color.
   */
  'muted-text'(code) {
    const hits = []
    for (const list of classLists(code)) {
      const words = variantGroups(list.value).get('') ?? []
      if (!words.some((w) => SIZE_CLASS.test(w) && w !== 'text-xs' && w !== 'text-2xs')) continue
      const faint = words.find((w) => w === 'text-glaze-n500')
      if (faint) hits.push({ index: list.index + wordIndex(list.value, faint), match: faint })
    }
    return hits
  },
  /** A clickable element with a fixed height under 44px and no `glaze-hit-area`, inside one class list. */
  'hit-area'(code) {
    const hits = []
    for (const list of classLists(code)) {
      const words = variantGroups(list.value).get('') ?? []
      if (!words.includes('cursor-pointer') || words.includes('glaze-hit-area')) continue
      const small = words.find((w) => {
        const m = w.match(/^(?:h|size)-(\d+(?:\.5)?)$/)
        return m && Number(m[1]) <= 10
      })
      if (small) hits.push({ index: list.index + wordIndex(list.value, small), match: `${small} cursor-pointer` })
    }
    return hits
  },
  /** `backdrop-blur` in the same class list as a scrim. */
  'overlay-blur'(code) {
    const hits = []
    for (const list of classLists(code)) {
      if (!/(?<![\w-])backdrop-blur/.test(list.value)) continue
      if (/(?<![\w-])bg-glaze-scrim|(?<![\w-])bg-black\/\d+/.test(list.value)) {
        hits.push({ index: list.index + list.value.indexOf('backdrop-blur'), match: 'backdrop-blur' })
      }
    }
    return hits
  },
  /** Named imports from Phosphor that do not end in `Icon`. */
  'phosphor-imports'(code, options) {
    const hits = []
    const keep = new Set(options.phosphorNonIcons ?? [])
    const re = /import\s+(?:type\s+)?\{([^}]*)\}\s*from\s*['"]@phosphor-icons\/react['"]/g
    for (let m = re.exec(code); m; m = re.exec(code)) {
      const start = m.index + m[0].indexOf('{') + 1
      const spec = /(?:type\s+)?([A-Za-z_$][\w$]*)(?:\s+as\s+[A-Za-z_$][\w$]*)?/g
      for (let s = spec.exec(m[1]); s; s = spec.exec(m[1])) {
        if (s[1].endsWith('Icon') || keep.has(s[1])) continue
        hits.push({ index: start + s.index + s[0].indexOf(s[1]), match: s[1] })
      }
    }
    return hits
  },
}

/**
 * Problems found in one file.
 * @param {string} text file contents
 * @param {string} file path used for `ignore` and in the result
 * @param {object[]} rules entries of RULES
 * @param {{ scope: 'registry' | 'app', phosphorNonIcons?: string[] }} options
 */
export function lintText(text, file, rules, options) {
  const problems = []
  let blanked
  for (const rule of rules) {
    if (!rule.scope.includes(options.scope)) continue
    if (rule.ignore?.some((source) => new RegExp(source).test(file))) continue
    const code = rule.keepComments ? text : (blanked ??= blankComments(text))
    const hits = []
    if (rule.check) hits.push(...CHECKS[rule.check](code, options))
    for (const source of rule.patterns ?? []) {
      const re = new RegExp(source, 'g')
      for (let m = re.exec(code); m; m = re.exec(code)) {
        hits.push({ index: m.index, match: m[0] })
        if (m[0] === '') re.lastIndex++
      }
    }
    for (const hit of hits) {
      const { line, col } = position(text, hit.index)
      problems.push({ file, line, col, rule: rule.id, match: hit.match.slice(0, 80), message: rule.message })
    }
  }
  return problems.sort((a, b) => a.line - b.line || a.col - b.col)
}
