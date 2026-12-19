#!/usr/bin/env node
// 从 registry/glaze/styles/glaze.css 读出 9 种颜色的明暗两套色阶，生成 palette.mjs。
// 改了 glaze.css 的颜色后重新运行：node glaze-icons/tools/sync-tokens.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('..', import.meta.url);
const css = readFileSync(new URL('../registry/glaze/styles/glaze.css', root), 'utf8');
const HUES = ['sky', 'mint', 'peach', 'lilac', 'rose', 'lemon', 'aqua', 'periwinkle', 'coral'];
const STEPS = [50, 100, 300, 500, 700, 900];

// 取第一个以 selector 开头的块里的变量
function block(selectorStart) {
  const i = css.indexOf(selectorStart);
  if (i < 0) throw new Error(`glaze.css 里没有 ${selectorStart}`);
  const body = css.slice(css.indexOf('{', i) + 1, css.indexOf('\n}', i));
  return Object.fromEntries([...body.matchAll(/--(glaze-[a-z0-9-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
}
const light = block(':root,\n.light,\n.glaze-on-dark {');
const dark = block('\n.dark {');

const out = {};
for (const hue of HUES) {
  out[hue] = { light: {}, dark: {} };
  for (const s of STEPS) {
    const l = light[`glaze-${hue}-${s}`], d = dark[`glaze-${hue}-${s}`];
    if (!l || !d) throw new Error(`缺少 --glaze-${hue}-${s}`);
    out[hue].light[s] = l.toUpperCase();
    out[hue].dark[s] = d.toUpperCase();
  }
}
writeFileSync(new URL('palette.mjs', root), `// 由 tools/sync-tokens.mjs 从 registry/glaze/styles/glaze.css 生成，不要手改\nexport const PALETTE = ${JSON.stringify(out, null, 1)};\n`);
console.log('palette.mjs:', Object.keys(out).join(' '));
