// 全部动效：读取本目录下的每个 .mjs（每个文件导出一个 { 图标名: 动效 } 对象）。
// 带徽标的图标也可以在这里写自己的动效，写了就不再沿用原图标的。
// 文件名与 icons/ 下的图形文件一一对应。带徽标的图标（icons/badged.mjs）没写自己的动效时沿用原图标的：
// 徽标追加在最上面，留在原处不动；原图标的层号按 remap() 对回。
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import { ICONS } from '../icons/index.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const files = readdirSync(here).filter((f) => f.endsWith('.mjs') && f !== 'index.mjs').sort();

export const MOTIONS = {};
export const MOTION_SOURCE = {};
export const MOTION_BROKEN = [];
for (const f of files) {
  try {
    const mod = (await import(`./${f}`)).default;
    for (const [name, m] of Object.entries(mod)) {
      if (MOTIONS[name]) console.warn(`[glaze-icons] ${name} 的动效在 ${MOTION_SOURCE[name]} 和 ${f} 里重复定义`);
      MOTIONS[name] = m;
      MOTION_SOURCE[name] = f;
    }
  } catch (e) {
    MOTION_BROKEN.push(f);
    console.warn(`[glaze-icons] 跳过 motions/${f}：${e.message}`);
  }
}

/** 某个图标的动效（带徽标的沿用原图标），没有返回 null */
export function motionOf(name) {
  if (MOTIONS[name]) return MOTIONS[name];
  const icon = ICONS[name], base = icon?.base;
  if (!base || !MOTIONS[base]) return null;
  return remap(MOTIONS[base], ICONS[base], icon);
}

// 加徽标时，原图标里被空隙整层挖掉的层会去掉，后面的层号前移；徽标层追加在最后，不动。
// 按每层记下的 from 把原图标的层号换成新层号，去掉的层不再出现在动效里。
function remap(m, baseIcon, icon) {
  const at = (i) => icon.layers.findIndex((l) => l.from === i);
  const moves = {};
  for (const [key, p] of Object.entries(m.moves || {})) {
    const ks = key === 'all'
      ? baseIcon.layers.map((_, i) => at(i)).filter((i) => i >= 0)
      : key.split(',').map((k) => k.trim()).flatMap((k) => (/^\d+$/.test(k) ? [at(+k)].filter((i) => i >= 0) : [k]));
    if (ks.length) moves[ks.join(',')] = p;
  }
  const kept = icon.layers.filter((l) => l.from !== undefined).length;
  const extra = m.extra?.map((e) => {
    const pos = icon.layers.findIndex((l) => l.from !== undefined && l.from >= (e.at ?? baseIcon.layers.length));
    return { ...e, at: pos < 0 ? kept : pos };
  });
  // 动的部件全被空隙挖掉了：这个带徽标的图标要在 motions/ 里写自己的动效
  if (!Object.keys(moves).length) return null;
  return { ...m, moves, ...(extra ? { extra } : {}) };
}
