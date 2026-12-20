#!/usr/bin/env node
// 导出：
//   registry/glaze/icons/<名字>.tsx   每个图标一个 React 组件（XxxIcon），发布为 @glaze/icon-<名字>
//   src/docs/generated/glaze-icons.json  文档站图标库的数据（含悬停动效，构建时由 Vite 输出带 hash 的静态资源）
//   --svg dir                          另外导出写死颜色的独立 SVG（light/、dark/）
// 只导出 manifest.json 里列出且已经画好的图标；还没画的会列出来。
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, toD, hasSheen } from './kit.mjs';
import { ICONS, BROKEN } from './icons/index.mjs';
import { CATEGORIES, hueOf } from './categories.mjs';
import { motionOf, MOTION_BROKEN } from './motions/index.mjs';

const ROOT = new URL('..', import.meta.url).pathname;
const arg = (k) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : null; };
const manifest = JSON.parse(readFileSync(new URL('manifest.json', import.meta.url), 'utf8'));

if (MOTION_BROKEN.length) { console.error(`[glaze-icons] 这些动效文件加载失败：${MOTION_BROKEN.join('、')}`); process.exit(1); }
if (BROKEN.length) { console.error(`[glaze-icons] 这些文件加载失败：${BROKEN.join('、')}`); process.exit(1); }

const pascal = (name) => name.split('-').map((p) => p[0].toUpperCase() + p.slice(1)).join('');
export const exportNameOf = (name) => `${pascal(name)}Icon`;

// 一层的紧凑数据：[色调, 路径, 选项]。选项 w 线宽、e 奇偶填充、s 釉面过渡、k 受徽标空隙影响
function packLayer(l) {
  const d = toD(l.shape) + (l.cut ? l.cut.map(toD).join('') : '');
  const o = {};
  if (l.kind === 'stroke') o.w = l.width;
  if (l.cut) o.e = 1;
  if (hasSheen(l)) o.s = 1;
  if (l.knock) o.k = l.knock === 2 ? 2 : 1;
  return Object.keys(o).length ? [l.tone, d, o] : [l.tone, d];
}

// 徽标空隙：knock 用于主体和后片，knockWide 用于细节、纸面和釉光
// 动效：moves 原样带上，extra 部件打包成层，并记下插入位置
const motionData = (name) => {
  const m = motionOf(name);
  if (!m) return {};
  const icon = ICONS[name];
  return {
    motion: {
      moves: m.moves,
      ...(m.ms ? { ms: m.ms } : {}),
      ...(m.extra?.length ? { extra: m.extra.map((e) => ({ at: e.at ?? icon.layers.length, layer: packLayer(e.layer) })) } : {}),
    },
  };
};

const knockData = (i) => (i.knock?.length ? { knock: i.knock.map(toD).join(''), knockWide: (i.knockWide || i.knock).map(toD).join('') } : {});

const names = manifest.map((m) => m.name).filter((n) => ICONS[n]);
const missing = manifest.map((m) => m.name).filter((n) => !ICONS[n]);
const extra = Object.keys(ICONS).filter((n) => !manifest.some((m) => m.name === n));

// ---- registry/glaze/icons/*.tsx
const iconDir = resolve(ROOT, 'registry/glaze/icons');
mkdirSync(iconDir, { recursive: true });
for (const f of readdirSync(iconDir)) if (f.endsWith('.tsx')) rmSync(resolve(iconDir, f));
for (const name of names) {
  const icon = ICONS[name];
  const data = { name, hue: hueOf(icon), layers: icon.layers.map(packLayer), ...knockData(icon), ...motionData(name) };
  const src = `// ${icon.zh}。由 glaze-icons/export.mjs 生成，不要手改；图形源文件在 glaze-icons/icons/。
import { createGlazeIcon } from '@/lib/glaze-icon'

export const ${exportNameOf(name)} = createGlazeIcon(${JSON.stringify(data)})
`;
  writeFileSync(resolve(iconDir, `${name}.tsx`), src);
}

// ---- src/docs/generated/glaze-icons.json
const gallery = {
  categories: Object.entries(CATEGORIES).map(([id, c]) => ({ id, cn: c.zh, en: c.en, hue: c.hue })),
  icons: names.map((name) => {
    const i = ICONS[name];
    return {
      name, exportName: exportNameOf(name), zh: i.zh, category: i.cat, words: i.words,
      ...(i.hue ? { hue: i.hue } : {}),
      ...(i.badge ? { base: i.base, badge: i.badge } : {}),
      layers: i.layers.map(packLayer),
      ...knockData(i),
      ...motionData(name),
      ...(motionOf(name)?.say ? { say: motionOf(name).say } : {}),
    };
  }),
};
mkdirSync(resolve(ROOT, 'src/docs/generated'), { recursive: true });
writeFileSync(resolve(ROOT, 'src/docs/generated/glaze-icons.json'), JSON.stringify(gallery));

// ---- 可选：独立 SVG
const svgOut = arg('svg');
if (svgOut) {
  for (const theme of ['light', 'dark']) {
    mkdirSync(resolve(svgOut, theme), { recursive: true });
    for (const name of names) writeFileSync(resolve(svgOut, theme, `${name}.svg`), render(ICONS[name], { mode: 'flat', hue: hueOf(ICONS[name]), theme, id: `gi-${name}` }) + '\n');
  }
}

console.log(`[glaze-icons] ${names.length} 个图标 → registry/glaze/icons/、src/docs/generated/glaze-icons.json${svgOut ? `、${svgOut}` : ''}`);
if (missing.length) console.warn(`[glaze-icons] manifest 里还有 ${missing.length} 个没画：${missing.slice(0, 20).join('、')}${missing.length > 20 ? '……' : ''}`);
if (extra.length) console.warn(`[glaze-icons] 这些图标不在 manifest.json 里，没有导出：${extra.join('、')}`);
