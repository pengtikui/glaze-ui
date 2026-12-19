// 全部图标：读取本目录下的每个 .mjs（每个文件导出一个 { 名字: 图标 } 对象），再拼出带徽标的图标。
// 新增文件不用改这里。某个文件有语法错误时跳过它并给出提示，不影响其他文件。
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import { withBadge } from '../badges.mjs';
import BADGED from './badged.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const files = readdirSync(here).filter((f) => f.endsWith('.mjs') && f !== 'index.mjs' && f !== 'badged.mjs').sort();

export const ICONS = {};
export const BROKEN = [];
export const SOURCE = {}; // 名字 → 文件
for (const f of files) {
  try {
    const mod = (await import(`./${f}`)).default;
    for (const [name, icon] of Object.entries(mod)) {
      if (ICONS[name]) console.warn(`[glaze-icons] ${name} 在 ${SOURCE[name]} 和 ${f} 里重复定义`);
      ICONS[name] = icon;
      SOURCE[name] = f;
    }
  } catch (e) {
    BROKEN.push(f);
    console.warn(`[glaze-icons] 跳过 icons/${f}：${e.message}`);
  }
}
for (const [name, [base, badge, zh, words]] of Object.entries(BADGED)) {
  if (!ICONS[base]) continue;
  ICONS[name] = withBadge(ICONS[base], badge, { zh, words, base });
  SOURCE[name] = 'badged.mjs';
}
