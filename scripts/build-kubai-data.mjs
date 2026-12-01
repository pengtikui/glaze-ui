#!/usr/bin/env node
/**
 * Compiles MIT-licensed Kubai Icons metadata & SVG definitions from
 * `node_modules/kubai-icons/dist` into compact static JSON catalogs under
 * `public/data/kubai-*.json` for the Docs `/docs/icons` gallery.
 */
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const ROOT = path.resolve(new URL('..', import.meta.url).pathname)
const KUBAI_DIST = path.join(ROOT, 'node_modules/kubai-icons/dist')
const OUT_DIR = path.join(ROOT, 'public/data')

const CATEGORY_CN = {
  files: '文件与文档',
  text: '文本与编辑',
  interface: '通用界面',
  layout: '布局与视图',
  arrows: '箭头与方向',
  communication: '沟通与消息',
  people: '人物与角色',
  security: '安全与权限',
  devices: '设备与硬件',
  media: '影音与媒体',
  charts: '图表与数据',
  commerce: '商业与金融',
  time: '时间与日程',
  weather: '天气与气象',
  nature: '自然与植物',
  home: '家居与生活',
  food: '餐饮与饮品',
  travel: '旅行与地图',
  transport: '交通与出行',
  tools: '工具与维护',
  development: '开发与代码',
  science: '科学与实验',
  education: '教育与学习',
  health: '健康与医疗',
  sports: '运动与游戏',
  shapes: '基础几何',
}

function toPascal(slug) {
  return slug
    .split('-')
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join('')
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'))
}

async function loadStyle(metaList, subdir, style) {
  const items = []
  for (const meta of metaList) {
    const modPath = path.join(KUBAI_DIST, subdir, `${meta.name}.js`)
    if (!fs.existsSync(modPath)) continue
    const mod = await import(pathToFileURL(modPath).href)
    const def = mod.default
    if (!def || typeof def.markup !== 'string') continue

    const entry = {
      name: meta.name,
      exportName: toPascal(meta.name),
      category: meta.category || 'interface',
      tags: Array.isArray(meta.tags) ? meta.tags : [],
      markup: def.markup,
      viewBox: def.viewBox || (style === 'duotone' ? '0 0 16 16' : style === 'line' ? '0 0 24 24' : '0 -3 31 31'),
      style,
    }
    if (style === 'duotone' && def.moves) {
      entry.moves = def.moves
      if (def.ms) entry.ms = def.ms
    }
    if (def.tone) entry.tone = def.tone
    if (meta.badge) entry.badge = meta.badge
    if (meta.base) entry.base = meta.base
    items.push(entry)
  }
  return items
}

export async function buildKubaiData() {
  if (!fs.existsSync(KUBAI_DIST)) {
    console.warn('[build-kubai-data] kubai-icons not found in node_modules, skipping.')
    return
  }

  fs.mkdirSync(OUT_DIR, { recursive: true })

  const categoriesRaw = readJson(path.join(KUBAI_DIST, 'categories.json'))
  const categories = categoriesRaw.map((c) => ({
    id: c.id,
    en: c.en,
    cn: CATEGORY_CN[c.id] || c.en,
  }))

  const duotoneMeta = readJson(path.join(KUBAI_DIST, 'duotone/icons.json'))
  const lineMeta = readJson(path.join(KUBAI_DIST, 'line/icons.json'))
  const layeredMeta = readJson(path.join(KUBAI_DIST, 'icons.json'))

  const [duotone, line, layered] = await Promise.all([
    loadStyle(duotoneMeta, 'duotone/icons', 'duotone'),
    loadStyle(lineMeta, 'line/icons', 'line'),
    loadStyle(layeredMeta, 'icons', 'layered'),
  ])

  const metaOut = {
    version: readJson(path.join(ROOT, 'node_modules/kubai-icons/package.json')).version,
    license: 'MIT',
    counts: {
      duotone: duotone.length,
      line: line.length,
      layered: layered.length,
      total: duotone.length + line.length + layered.length,
    },
    categories,
  }

  fs.writeFileSync(path.join(OUT_DIR, 'kubai-meta.json'), JSON.stringify(metaOut))
  fs.writeFileSync(path.join(OUT_DIR, 'kubai-duotone.json'), JSON.stringify(duotone))
  fs.writeFileSync(path.join(OUT_DIR, 'kubai-line.json'), JSON.stringify(line))
  fs.writeFileSync(path.join(OUT_DIR, 'kubai-layered.json'), JSON.stringify(layered))

  console.log(
    `[build-kubai-data] Generated Kubai Icons catalogs: duotone=${duotone.length}, line=${line.length}, layered=${layered.length} (total=${metaOut.counts.total})`,
  )
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  await buildKubaiData()
}
