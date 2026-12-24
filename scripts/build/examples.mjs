// Usage examples for the AI-facing docs and the registry, read from the docs site's own examples so
// there is one place to write them:
//
//   src/docs/examples/demos/<slug>.tsx          → examples of a UI component (`hero.code`, `examples[].code`)
//   src/docs/examples/card-previews/<slug>.tsx  → the example of a card (the preview, as a module)
//
// Everything returned is English: the file's dictionary (scripts/i18n/examples-en) is applied first.

import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { applyDict, loadDict } from '../i18n/examples-en.mjs'

const require = createRequire(import.meta.url)
const ts = require('typescript')

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const DEMOS_DIR = path.join(ROOT, 'src/docs/examples/demos')
const PREVIEWS_DIR = path.join(ROOT, 'src/docs/examples/card-previews')
const CJK = /[\u3000-\u303f\u3400-\u4dbf\u4e00-\u9fff\uff00-\uffef]/

const parsed = new Map()
function parseEnglish(absFile) {
  if (!parsed.has(absFile)) {
    const code = applyDict(fs.readFileSync(absFile, 'utf8'), loadDict(absFile))
    const sf = ts.createSourceFile(absFile, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
    parsed.set(absFile, { code, sf })
  }
  return parsed.get(absFile)
}

/** Value of a string-like expression; follows identifiers to top-level consts, here or in `./shared-*`. */
function stringValue(node, absFile, depth = 0) {
  const { sf } = parseEnglish(absFile)
  if (!node || depth > 4) return null
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text
  if (ts.isTemplateExpression(node)) {
    let out = node.head.text
    for (const span of node.templateSpans) {
      const value = stringValue(span.expression, absFile, depth + 1)
      if (value === null) return null
      out += value + span.literal.text
    }
    return out
  }
  if (ts.isAsExpression(node) || ts.isSatisfiesExpression(node) || ts.isParenthesizedExpression(node)) {
    return stringValue(node.expression, absFile, depth + 1)
  }
  if (ts.isIdentifier(node)) {
    const name = node.text
    for (const stmt of sf.statements) {
      if (ts.isVariableStatement(stmt)) {
        for (const decl of stmt.declarationList.declarations) {
          if (ts.isIdentifier(decl.name) && decl.name.text === name) return stringValue(decl.initializer, absFile, depth + 1)
        }
      }
      if (ts.isImportDeclaration(stmt) && stmt.importClause?.namedBindings && ts.isNamedImports(stmt.importClause.namedBindings)) {
        const el = stmt.importClause.namedBindings.elements.find((e) => e.name.text === name)
        const spec = stmt.moduleSpecifier.text
        if (!el || !spec.startsWith('.')) continue
        const target = ['.tsx', '.ts'].map((ext) => path.resolve(path.dirname(absFile), spec) + ext).find((f) => fs.existsSync(f))
        if (!target) return null
        const other = parseEnglish(target).sf
        const exported = (el.propertyName ?? el.name).text
        for (const s of other.statements) {
          if (!ts.isVariableStatement(s)) continue
          for (const decl of s.declarationList.declarations) {
            if (ts.isIdentifier(decl.name) && decl.name.text === exported) return stringValue(decl.initializer, target, depth + 1)
          }
        }
      }
    }
  }
  return null
}

const propOf = (obj, name) =>
  obj.properties.find((p) => ts.isPropertyAssignment(p) && p.name.getText() === name)?.initializer

/**
 * Examples of a UI component.
 * @returns {{ id: string, title: string, description?: string, code: string }[]} hero first (`id: 'usage'`)
 */
export function readDemoExamples(slug) {
  const absFile = path.join(DEMOS_DIR, `${slug}.tsx`)
  if (!fs.existsSync(absFile)) throw new Error(`Component "${slug}" has no examples: add src/docs/examples/demos/${slug}.tsx`)
  const { sf } = parseEnglish(absFile)
  const rel = path.relative(ROOT, absFile)

  let group = null
  const visit = (node) => {
    if (group) return
    if (ts.isObjectLiteralExpression(node) && propOf(node, 'hero') && propOf(node, 'examples')) group = node
    else ts.forEachChild(node, visit)
  }
  visit(sf)
  if (!group) throw new Error(`${rel}: no object with \`hero\` and \`examples\` found`)

  const out = []
  const read = (obj, fallbackId) => {
    const code = stringValue(propOf(obj, 'code'), absFile)
    const id = stringValue(propOf(obj, 'id'), absFile) ?? fallbackId
    if (code === null) throw new Error(`${rel}: \`code\` of "${id}" must be a string the build can read (a literal, or a const of one)`)
    if (CJK.test(code)) throw new Error(`${rel}: example "${id}" still has Chinese after translation; run \`node scripts/i18n/examples-en.mjs report ${rel}\``)
    const title = stringValue(propOf(obj, 'title'), absFile)
    const description = stringValue(propOf(obj, 'description'), absFile)
    out.push({ id, ...(title ? { title } : {}), ...(description ? { description } : {}), code: code.trim() })
  }
  const hero = propOf(group, 'hero')
  if (!ts.isObjectLiteralExpression(hero)) throw new Error(`${rel}: \`hero\` must be an object literal`)
  read(hero, 'usage')
  const examples = propOf(group, 'examples')
  if (!ts.isArrayLiteralExpression(examples)) throw new Error(`${rel}: \`examples\` must be an array literal`)
  for (const el of examples.elements) {
    if (!ts.isObjectLiteralExpression(el)) throw new Error(`${rel}: every entry of \`examples\` must be an object literal`)
    read(el, `example-${out.length}`)
  }
  return out
}

function dedent(text) {
  const lines = text.replace(/\t/g, '  ').split('\n')
  const indents = lines.slice(1).filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length)
  const min = indents.length ? Math.min(...indents) : 0
  return [lines[0].trimStart(), ...lines.slice(1).map((l) => l.slice(Math.min(min, l.match(/^ */)[0].length)))]
}

/** The preview of a card as a standalone module: its imports, then `export function Example()`. */
export function readCardExample(slug) {
  const absFile = path.join(PREVIEWS_DIR, `${slug}.tsx`)
  if (!fs.existsSync(absFile)) throw new Error(`Card "${slug}" has no preview: add src/docs/examples/card-previews/${slug}.tsx`)
  const { sf, code } = parseEnglish(absFile)
  const rel = path.relative(ROOT, absFile)

  const imports = []
  const helpers = []
  let fn = null
  for (const stmt of sf.statements) {
    if (ts.isImportDeclaration(stmt)) {
      const spec = stmt.moduleSpecifier.text
      if (spec === '@/docs/examples/types') continue
      if (spec.startsWith('@/docs/') || spec.startsWith('.')) {
        throw new Error(`${rel}: a card preview may only import registry code and npm packages, not "${spec}"`)
      }
      imports.push(stmt.getText(sf))
    } else if (ts.isVariableStatement(stmt)) {
      const decl = stmt.declarationList.declarations[0]
      const init = decl.initializer
      if (decl.name.getText(sf) === 'preview' && init && ts.isArrowFunction(init)) fn = init
      else helpers.push(stmt.getText(sf))
    } else if (!ts.isExportAssignment(stmt)) {
      helpers.push(stmt.getText(sf))
    }
  }
  if (!fn) throw new Error(`${rel}: expected \`const preview: CardPreview = (…) => …\``)

  const used = new Set()
  const param = fn.parameters[0]
  if (param && ts.isObjectBindingPattern(param.name)) for (const el of param.name.elements) used.add(el.name.getText(sf))
  const setup = []
  if (used.has('toast')) {
    imports.push("import { useToast } from '@/components/ui/toast'")
    setup.push('  const toast = useToast()')
  }
  if (used.has('demoSwitch') || used.has('setDemoSwitch')) {
    if (!imports.some((line) => /from 'react'/.test(line))) imports.unshift("import * as React from 'react'")
    setup.push('  const [demoSwitch, setDemoSwitch] = React.useState(false)')
  }

  const lines = [...imports.sort((a, b) => Number(/from '@\//.test(a)) - Number(/from '@\//.test(b))), '']
  if (helpers.length) lines.push(...helpers, '')
  lines.push('export function Example() {', ...setup)
  let body = fn.body
  while (ts.isParenthesizedExpression(body)) body = body.expression
  if (ts.isBlock(body)) {
    lines.push(...dedent(code.slice(body.statements.pos, body.statements.end).replace(/^\n+/, '')).map((l) => (l ? `  ${l}` : l)))
  } else {
    const jsx = dedent(body.getText(sf))
    if (jsx.length === 1) lines.push(`  return ${jsx[0]}`)
    else lines.push('  return (', ...jsx.map((l) => (l ? `    ${l}` : l)), '  )')
  }
  lines.push('}')
  const out = lines.join('\n')
  if (CJK.test(out)) throw new Error(`${rel}: still has Chinese after translation; run \`node scripts/i18n/examples-en.mjs report ${rel}\``)
  return out
}
