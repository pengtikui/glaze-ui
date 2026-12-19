#!/usr/bin/env node
// 覆盖检查：manifest.json 里的图标是否都画了、分类是否一致。
//   node glaze-icons/tools/coverage.mjs             全部
//   node glaze-icons/tools/coverage.mjs --cat media 只看某些分类
import { readFileSync } from 'node:fs';
import { ICONS, BROKEN } from '../icons/index.mjs';

const arg = (k) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : null; };
const only = arg('cat')?.split(',').filter(Boolean);
const manifest = JSON.parse(readFileSync(new URL('../manifest.json', import.meta.url), 'utf8')).filter((m) => !only || only.includes(m.cat));

let bad = 0;
const byCat = {};
for (const m of manifest) {
  const icon = ICONS[m.name];
  byCat[m.cat] ??= { done: 0, total: 0, missing: [] };
  byCat[m.cat].total++;
  if (!icon) { byCat[m.cat].missing.push(m.name); bad++; continue; }
  byCat[m.cat].done++;
  if (icon.cat !== m.cat) { console.log(`${m.name}：分类写成了 ${icon.cat}，应为 ${m.cat}`); bad++; }
}
for (const [cat, s] of Object.entries(byCat)) console.log(`${cat.padEnd(14)} ${String(s.done).padStart(3)}/${s.total}${s.missing.length ? `  缺：${s.missing.join(' ')}` : ''}`);
if (BROKEN.length) { console.log(`加载失败的文件：${BROKEN.join('、')}`); bad++; }
const done = manifest.filter((m) => ICONS[m.name]).length;
console.log(`共 ${done}/${manifest.length}，${bad} 处问题`);
process.exit(bad ? 1 : 0);
