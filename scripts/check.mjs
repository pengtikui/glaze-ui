/**
 * `pnpm run check`: every rule a script can verify, with `file:line` for each problem.
 *
 *   node scripts/check.mjs                      everything
 *   node scripts/check.mjs registry/glaze/cards one folder or file (several allowed)
 *   node scripts/check.mjs --rule props-jsdoc   one rule (comma-separated for several)
 *   node scripts/check.mjs --list               rule ids with their message
 *
 * Text rules live in scripts/rules/rules.mjs (shared with `@glaze/check`). The rules below need
 * the TypeScript parser and only apply to this repository. `guidance-refs` reads the metadata
 * instead of one source file, so it runs when no file is named (or with `--rule guidance-refs`).
 */
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { RULES, PHOSPHOR_NON_ICONS } from './rules/rules.mjs'
import { lintText } from './rules/engine.mjs'

const require = createRequire(import.meta.url)
const ts = require('typescript')
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const CJK = /[\u3000-\u303f\u3400-\u4dbf\u4e00-\u9fff\uff00-\uffef]/

/** Where the text rules run. Generated files are skipped. */
const LINT_ROOTS = ['registry/glaze', 'src']
const LINT_SKIP = /^src\/docs\/generated\/|\.d\.ts$|\.meta\.json$/

export const AST_RULES = [
  {
    id: 'registry-imports',
    message:
      'Registry files import each other only through `@/components/{ui,cards,blocks}/<slug>` and `@/lib/<name>`: no relative paths, no docs-site code.',
  },
  {
    id: 'layer-imports',
    message:
      'Imports go down the layers: pages → blocks → cards → ui → lib. Cards do not import cards, blocks do not import blocks: move the shared part to `ui/`.',
  },
  { id: 'english-comments', message: 'Comments and JSDoc in registry files are written in English.' },
  {
    id: 'props-jsdoc',
    message: 'Every prop needs a one-line English JSDoc. It becomes the description in the API table.',
  },
  {
    id: 'style-props',
    message: 'No style props (`xxxClassName`, `classNames`, `bodyStyle`, `maxWidth`, `width`, `color`). Style a part through its own `className` or `style`.',
  },
  { id: 'prop-names', message: 'Boolean props have no `is` prefix: `active`, not `isActive`.' },
  {
    id: 'text-props',
    message:
      'Text a component shows goes in `children` (a node, or a function that gets the status), or in a part of its own: no `xxxLabel` / `xxxText` props.',
  },
  {
    id: 'change-details',
    message:
      'A change callback takes `eventDetails` as its second parameter (`createChangeEventDetails` from `@/lib/controllable`), so the change can be canceled.',
  },
  { id: 'data-slot', message: 'Each part root carries `data-slot="<component>-<part>"`.' },
  {
    id: 'block-data-props',
    message:
      'Data a block changes comes as `x` / `defaultX` / `onXChange(next, eventDetails)`. Read-only data is one prop named `x`, not `defaultX`.',
  },
  {
    id: 'guidance-refs',
    message:
      'A component, hook or prop named in the guidance text of a `.meta.json` (or in selection-groups.json) must exist. Fix the name, or the text.',
  },
]

/** What a file of each registry folder may import. Only `ui` and `lib` import from their own folder. */
const LAYER_IMPORTS = {
  lib: ['lib'],
  ui: ['ui', 'lib'],
  cards: ['ui', 'lib'],
  blocks: ['cards', 'ui', 'lib'],
  pages: ['blocks', 'cards', 'ui', 'lib'],
}
/** The parts the date pickers share are built around `Calendar`. */
const LAYER_IMPORTS_ALLOWED = new Set(['date-picker-root.tsx → ui/calendar', 'date-picker-grid.tsx → ui/calendar'])

/** `Calendar` and `DataTable` keep the API of the library underneath (react-day-picker, TanStack Table). */
const STYLE_PROPS_IGNORE = /registry\/glaze\/ui\/(data-table|calendar)\.tsx$/
/** A `color` or `height` there is the data being shown (a swatch, a series), or the chart library's own option. */
const STYLE_VALUE_IGNORE = /registry\/glaze\/ui\/([a-z-]*chart|topology-[a-z-]+|color-(swatch|picker))\.tsx$/
/** These keep the callback signatures of the library underneath (React Flow, Recharts, react-day-picker, TanStack, react-phone-number-input, @shadcn/react). */
const CHANGE_DETAILS_IGNORE =
  /registry\/glaze\/ui\/(topology-[a-z-]+|[a-z-]*chart|calendar|resizable|data-table|form|phone-field|questionnaire)\.tsx$/
/** Callbacks that only report a derived value: there is no state to cancel. */
const NOTIFY_ONLY = new Set(['TriggerMenuProps.onQueryChange'])
/** Charts and topology name their axes, series and totals through props like the library underneath; `Form` and `DataTable` follow TanStack. */
const TEXT_PROPS_IGNORE = /registry\/glaze\/ui\/([a-z-]*chart|topology-[a-z-]+|calendar|resizable|data-table|form)\.tsx$/
/** An accessible name with no part to put it in, and the error a tool call returned (data, not a label). */
const TEXT_PROPS_ALLOWED = new Set(['ToastProviderProps.closeLabel', 'AiToolCallOutputProps.errorText'])
/** Charts render through Recharts, the pickers through `@/lib/date-picker-root`, `Tile` and the provider have no parts. */
const DATA_SLOT_IGNORE =
  /registry\/glaze\/ui\/((area|bar|composed|line|pie|radar|scatter|spark)-chart|(month|quarter|year)-picker|direction-provider|tile)\.tsx$/

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, out)
    else if (/\.(tsx?|astro)$/.test(entry.name)) out.push(full)
  }
  return out
}

function hasJsDoc(node, text) {
  return (ts.getLeadingCommentRanges(text, node.pos) ?? []).some((r) => text.startsWith('/**', r.pos))
}

function astProblems(rel, text) {
  const problems = []
  const sf = ts.createSourceFile(rel, text, ts.ScriptTarget.Latest, true, rel.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS)
  const at = (node, rule, match) => {
    const { line, character } = sf.getLineAndCharacterOfPosition(typeof node === 'number' ? node : node.getStart(sf))
    problems.push({ file: rel, line: line + 1, col: character + 1, rule, match })
  }
  const kind = rel.match(/^registry\/glaze\/(ui|cards|blocks|pages|lib)\//)?.[1]

  // registry-imports, layer-imports
  for (const stmt of sf.statements) {
    if (!ts.isImportDeclaration(stmt) && !ts.isExportDeclaration(stmt)) continue
    const spec = stmt.moduleSpecifier && ts.isStringLiteral(stmt.moduleSpecifier) ? stmt.moduleSpecifier.text : null
    if (!spec || (!spec.startsWith('.') && !spec.startsWith('@/'))) continue
    const target = spec.match(/^@\/(?:components\/(ui|cards|blocks)|(lib))\/([\w-]+)$/)
    if (!target) {
      at(stmt.moduleSpecifier, 'registry-imports', spec)
      continue
    }
    const layer = target[1] ?? target[2]
    if (!kind || LAYER_IMPORTS[kind].includes(layer)) continue
    if (LAYER_IMPORTS_ALLOWED.has(`${path.basename(rel)} → ${layer}/${target[3]}`)) continue
    at(stmt.moduleSpecifier, 'layer-imports', `${kind} imports ${spec}`)
  }

  // english-comments
  const seen = new Set()
  const scanComments = (ranges) => {
    for (const r of ranges ?? []) {
      if (seen.has(r.pos)) continue
      seen.add(r.pos)
      const comment = text.slice(r.pos, r.end)
      const hit = comment.search(CJK)
      if (hit !== -1) at(r.pos + hit, 'english-comments', comment.slice(hit, hit + 24).split('\n')[0])
    }
  }
  const visitComments = (node) => {
    scanComments(ts.getLeadingCommentRanges(text, node.pos))
    scanComments(ts.getTrailingCommentRanges(text, node.end))
    ts.forEachChild(node, visitComments)
  }
  visitComments(sf)

  if (kind === 'ui' || kind === 'cards' || kind === 'blocks') {
    const exported = (stmt) => stmt.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)
    const checkMembers = (members, owner) => {
      for (const member of members) {
        if (!ts.isPropertySignature(member) || !member.name) continue
        const name = member.name.getText(sf)
        if (/Props$/.test(owner) && !hasJsDoc(member, text)) at(member, 'props-jsdoc', `${owner}.${name}`)
        if (/Props$/.test(owner) && /^is[A-Z]/.test(name)) at(member, 'prop-names', `${owner}.${name}`)
        if (kind === 'ui' && /Props$/.test(owner) && /^on[A-Z]\w*(Change|Committed)$/.test(name) && !CHANGE_DETAILS_IGNORE.test(rel) && !NOTIFY_ONLY.has(`${owner}.${name}`)) {
          const fn = member.type && ts.isParenthesizedTypeNode(member.type) ? member.type.type : member.type
          if (fn && ts.isFunctionTypeNode(fn) && fn.parameters.length < 2) at(member, 'change-details', `${owner}.${name}`)
        }
        if (kind === 'ui' && /Props$/.test(owner) && /^[a-z]\w*(Label|Text)$/.test(name) && !TEXT_PROPS_IGNORE.test(rel) && !TEXT_PROPS_ALLOWED.has(`${owner}.${name}`)) {
          // A function that reads a label out of an item is not text the component draws
          const type = member.type && ts.isParenthesizedTypeNode(member.type) ? member.type.type : member.type
          if (!type || !ts.isFunctionTypeNode(type)) at(member, 'text-props', `${owner}.${name}`)
        }
        if (!STYLE_PROPS_IGNORE.test(rel) && /^([a-z]\w*ClassName|classNames|bodyStyle|maxWidth)$/.test(name) && /Props$/.test(owner)) {
          at(member, 'style-props', `${owner}.${name}`)
        }
        if (!STYLE_VALUE_IGNORE.test(rel) && /^(color|width|height|minWidth|maxHeight)$/.test(name) && /Props$/.test(owner)) {
          at(member, 'style-props', `${owner}.${name}`)
        }
      }
    }
    for (const stmt of sf.statements) {
      if (!exported(stmt)) continue
      if (ts.isInterfaceDeclaration(stmt)) checkMembers(stmt.members, stmt.name.text)
      else if (ts.isTypeAliasDeclaration(stmt) && ts.isTypeLiteralNode(stmt.type)) checkMembers(stmt.type.members, stmt.name.text)
      else if (ts.isFunctionDeclaration(stmt) && stmt.name && stmt.parameters[0]?.type) {
        const type = stmt.parameters[0].type
        const literals = ts.isTypeLiteralNode(type) ? [type] : ts.isIntersectionTypeNode(type) ? type.types.filter(ts.isTypeLiteralNode) : []
        for (const literal of literals) checkMembers(literal.members, `${stmt.name.text}Props`)
      }
    }
  }

  if (kind === 'ui' && !DATA_SLOT_IGNORE.test(rel) && !text.includes('data-slot=')) at(0, 'data-slot', path.basename(rel))

  if (kind === 'blocks') {
    for (const stmt of sf.statements) {
      const exported = stmt.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)
      if (!exported || !ts.isInterfaceDeclaration(stmt) || !/Props$/.test(stmt.name.text)) continue
      const props = new Map(stmt.members.filter((m) => ts.isPropertySignature(m) && m.name).map((m) => [m.name.getText(sf), m]))
      for (const [name, member] of props) {
        const change = name.match(/^on([A-Z]\w*)Change$/)
        const value = change && change[1][0].toLowerCase() + change[1].slice(1)
        if (change && props.has(value)) {
          if (!props.has(`default${change[1]}`)) at(member, 'block-data-props', `${value} and ${name} need default${change[1]}`)
          const params = member.type && ts.isFunctionTypeNode(member.type) ? member.type.parameters : null
          if (params && params[1]?.name.getText(sf) !== 'eventDetails') at(member, 'block-data-props', `${name}: the second parameter is eventDetails`)
        }
        const initial = name.match(/^default([A-Z]\w*)$/)
        const list = initial && member.type && /\[\]$/.test(member.type.getText(sf).trim())
        if (list && !props.has(initial[1][0].toLowerCase() + initial[1].slice(1))) {
          at(member, 'block-data-props', `${name} is a list: name it without "default", or add the controlled prop and on${initial[1]}Change`)
        }
      }
    }
  }

  return problems
}

/** Product names that look like identifiers. */
const GUIDANCE_KNOWN_NAMES = new Set(['DeepSeek', 'TanStack', 'JavaScript', 'TypeScript', 'GitHub'])

/** Names a registry file exports, and the prop names its interfaces and type literals declare. */
function surfaceOf(abs) {
  const text = fs.readFileSync(abs, 'utf8')
  const sf = ts.createSourceFile(abs, text, ts.ScriptTarget.Latest, true, abs.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS)
  const exports = new Set()
  const props = new Set()
  for (const stmt of sf.statements) {
    const exported = stmt.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)
    if (ts.isExportDeclaration(stmt) && stmt.exportClause && ts.isNamedExports(stmt.exportClause)) {
      for (const el of stmt.exportClause.elements) exports.add(el.name.text)
    } else if (exported && ts.isVariableStatement(stmt)) {
      for (const decl of stmt.declarationList.declarations) if (ts.isIdentifier(decl.name)) exports.add(decl.name.text)
    } else if (exported && stmt.name) exports.add(stmt.name.text)
  }
  const visit = (node) => {
    if (ts.isPropertySignature(node) && node.name) props.add(node.name.getText(sf))
    ts.forEachChild(node, visit)
  }
  visit(sf)
  return { exports, props }
}

/** Prop names of every exported component of the given files, inherited ones included (needs the type checker). */
function resolvedPropsOf(files) {
  const config = ts.getParsedCommandLineOfConfigFile(path.join(ROOT, 'tsconfig.json'), {}, {
    ...ts.sys,
    onUnRecoverableConfigFileDiagnostic: (d) => {
      throw new Error(ts.flattenDiagnosticMessageText(d.messageText, '\n'))
    },
  })
  const program = ts.createProgram({ rootNames: [...files, ...config.fileNames.filter((f) => f.endsWith('.d.ts'))], options: config.options })
  const checker = program.getTypeChecker()
  const out = new Map()
  for (const file of files) {
    const names = new Set()
    const sf = program.getSourceFile(file)
    const add = (type) => {
      for (const part of type.isUnion() ? type.types : [type]) {
        for (const prop of checker.getPropertiesOfType(checker.getApparentType(part))) names.add(prop.getName())
      }
    }
    for (const stmt of sf.statements) {
      if (ts.isFunctionDeclaration(stmt) && stmt.parameters[0]) add(checker.getTypeAtLocation(stmt.parameters[0]))
    }
    out.set(file, names)
  }
  return out
}

/** Identifiers in the English guidance text that no longer exist in the code. */
function guidanceProblems() {
  const uiDir = path.join(ROOT, 'registry/glaze/ui')
  const libDir = path.join(ROOT, 'registry/glaze/lib')
  const surfaces = new Map()
  const exportFile = new Map()
  for (const dir of [uiDir, libDir]) {
    for (const name of fs.readdirSync(dir).filter((n) => /\.tsx?$/.test(n))) {
      const abs = path.join(dir, name)
      const surface = surfaceOf(abs)
      surfaces.set(abs, surface)
      for (const id of surface.exports) if (!exportFile.has(id)) exportFile.set(id, abs)
    }
  }

  // text → where it is written
  const texts = []
  const lineOf = (raw, text) => raw.slice(0, Math.max(0, raw.indexOf(JSON.stringify(text).slice(1, -1)))).split('\n').length
  for (const name of fs.readdirSync(uiDir).filter((n) => n.endsWith('.meta.json'))) {
    const abs = path.join(uiDir, name)
    const raw = fs.readFileSync(abs, 'utf8')
    const meta = JSON.parse(raw)
    const slug = name.slice(0, -'.meta.json'.length)
    const entries = [...(meta.whenToUse ?? []), ...(meta.alternatives ?? []), ...(meta.keyboard ?? []), ...(meta.reducedMotion ? [meta.reducedMotion] : [])]
    for (const entry of entries) {
      if (entry?.en) texts.push({ rel: `registry/glaze/ui/${name}`, line: lineOf(raw, entry.en), text: entry.en, slug })
    }
  }
  const groupsRel = 'scripts/catalog/selection-groups.json'
  const groupsRaw = fs.readFileSync(path.join(ROOT, groupsRel), 'utf8')
  for (const group of JSON.parse(groupsRaw)) {
    for (const item of group.items) {
      for (const text of [item.bestFor?.en, item.avoidWhen?.en]) {
        if (text) texts.push({ rel: groupsRel, line: lineOf(groupsRaw, text), text, slug: item.slug })
      }
    }
  }

  const problems = []
  const pending = []
  for (const entry of texts) {
    const own = path.join(uiDir, `${entry.slug}.tsx`)
    const tokens = new Set(entry.text.match(/\b(?:[A-Z][a-z0-9]+(?:[A-Z][a-z0-9]*)+|[a-z][a-z0-9]*[A-Z]\w*)\b/g) ?? [])
    const mentioned = [...tokens].filter((t) => /^[A-Z]/.test(t) && exportFile.has(t)).map((t) => exportFile.get(t))
    for (const token of tokens) {
      if (exportFile.has(token) || GUIDANCE_KNOWN_NAMES.has(token)) continue
      if (/^[A-Z]|^use[A-Z]/.test(token)) {
        problems.push({ file: entry.rel, line: entry.line, col: 1, rule: 'guidance-refs', match: `${token} is not exported by any ui or lib file` })
        continue
      }
      // a prop: of this component, or of a component the same sentence names
      const files = [own, ...mentioned].filter((f) => surfaces.has(f))
      if (files.some((f) => surfaces.get(f).props.has(token))) continue
      pending.push({ entry, token, files })
    }
  }
  if (pending.length) {
    const resolved = resolvedPropsOf([...new Set(pending.flatMap((p) => p.files))])
    for (const { entry, token, files } of pending) {
      if (files.some((f) => resolved.get(f)?.has(token))) continue
      const where = files.map((f) => path.basename(f)).join(', ')
      problems.push({ file: entry.rel, line: entry.line, col: 1, rule: 'guidance-refs', match: `${token} is not a prop in ${where}` })
    }
  }
  return problems
}

export function checkFile(rel, text, only) {
  const wants = (id) => !only || only.has(id)
  const problems = []
  if (!LINT_SKIP.test(rel)) {
    const rules = RULES.filter((r) => wants(r.id))
    problems.push(...lintText(text, rel, rules, { scope: 'registry', phosphorNonIcons: PHOSPHOR_NON_ICONS }))
  }
  if (/^registry\/glaze\/.*\.tsx?$/.test(rel) && AST_RULES.some((r) => wants(r.id))) {
    problems.push(...astProblems(rel, text).filter((p) => wants(p.rule)))
  }
  return problems
}

function main() {
  const args = process.argv.slice(2)
  const messages = new Map([...RULES, ...AST_RULES].map((r) => [r.id, r.message]))
  if (args.includes('--list')) {
    for (const [id, message] of messages) console.log(`${id}\n  ${message}`)
    return
  }
  let only = null
  const targets = []
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--rule') {
      only = new Set(args[++i].split(','))
      for (const id of only) if (!messages.has(id)) throw new Error(`Unknown rule "${id}". Run with --list.`)
    } else targets.push(args[i])
  }

  const files = (targets.length ? targets : LINT_ROOTS).flatMap((target) => {
    const abs = path.resolve(ROOT, target)
    return fs.statSync(abs).isDirectory() ? walk(abs) : [abs]
  })

  const problems = files.flatMap((abs) => {
    const rel = path.relative(ROOT, abs).split(path.sep).join('/')
    return checkFile(rel, fs.readFileSync(abs, 'utf8'), only)
  })
  if (only ? only.has('guidance-refs') : !targets.length) problems.push(...guidanceProblems())

  let current = ''
  for (const p of problems) {
    if (p.file !== current) console.log(`\n${(current = p.file)}`)
    console.log(`  ${p.line}:${p.col}  ${p.rule}  ${p.match ?? ''}`)
  }
  const counts = new Map()
  for (const p of problems) counts.set(p.rule, (counts.get(p.rule) ?? 0) + 1)
  if (problems.length) {
    console.log(`\n${problems.length} problems in ${new Set(problems.map((p) => p.file)).size} files`)
    for (const [id, n] of counts) console.log(`  ${id} (${n}): ${messages.get(id)}`)
    process.exit(1)
  }
  console.log(`check: ${files.length} files, no problems`)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main()
