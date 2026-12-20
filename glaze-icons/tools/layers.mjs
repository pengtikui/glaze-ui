#!/usr/bin/env node
// 列出图标的层，写动效时对照层号用：node glaze-icons/tools/layers.mjs bell,mail
import { ICONS, SOURCE } from '../icons/index.mjs';
import { motionOf } from '../motions/index.mjs';

const names = (process.argv[2] || '').split(',').filter(Boolean);
if (!names.length) { console.error('用法：node glaze-icons/tools/layers.mjs 名字[,名字…]'); process.exit(2); }
const r = (v) => Math.round(v * 100) / 100;
for (const name of names) {
  const icon = ICONS[name];
  if (!icon) { console.log(`${name}：没有这个图标\n`); continue; }
  console.log(`${name}（${icon.zh}）· ${SOURCE[name]}${icon.base ? ` · 徽标图标，原图标 ${icon.base}` : ''}${motionOf(name) ? ' · 已有动效' : ''}`);
  icon.layers.forEach((l, i) => {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, n = 0;
    for (const seg of l.shape.subs) for (const c of seg) for (let k = 1; k < c.length; k += 2) { x0 = Math.min(x0, c[k]); x1 = Math.max(x1, c[k]); y0 = Math.min(y0, c[k + 1]); y1 = Math.max(y1, c[k + 1]); }
    n = l.shape.subs.length;
    console.log(`  ${String(i).padStart(2)}  ${l.tone.padEnd(5)} ${l.kind === 'stroke' ? `描边 ${l.width}` : '填充'.padEnd(6)}  x ${r(x0)}–${r(x1)}  y ${r(y0)}–${r(y1)}  ${n} 段${l.cut ? ' · 有挖空' : ''}${l.knock ? ' · 受徽标空隙影响' : ''}`);
  });
  console.log('');
}
