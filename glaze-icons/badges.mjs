// 徽标：在已有图标的右下角加一个小圆标（加号、对勾、叉……），或者整体划一道斜杠（off）。
// 带徽标的图标不单独画，在 icons/badged.mjs 里写 base 和 badge，由这里拼出来：
// 原图标在徽标四周挖出 1.5 的空隙（knock），徽标画在最上面。
import { L, S, circ, pill, poly, raw, rot, join, line, arc } from './kit.mjs';
import { mask, area } from './lib/raster.mjs';

const C = 17.5; // 圆标圆心
const R = 4.5; // 圆标半径：17.5 ± 4.5 → 13..22
const GAP = 1.5;
const WIDE = 1.5; // 细节和纸面再多退一些，免得被挖开的边露在轮廓上

// 原图标的各层套上空隙：主体、后片用普通空隙（knock: 1），细节、纸面用更宽的空隙（knock: 2）。
// 釉光碰到空隙就去掉；细节、纸面被挖掉大半的也去掉。
function knockLayers(layers, knock, wide) {
  const fill = (shapes) => mask({ kind: 'fill', shape: { subs: shapes.flatMap((s) => s.subs) } });
  const wideMask = fill(wide);
  const out = [];
  // from 记下原图标的层号：碰到空隙被去掉的层会让后面的层号前移，动效靠它对回原来的层
  for (const [i, original] of layers.entries()) {
    const l = { ...original, from: i };
    const m = mask(l);
    const total = area(m);
    let hit = 0;
    for (let p = 0; p < m.length; p++) if (m[p] && wideMask[p]) hit++;
    const lost = total ? hit / 64 / total : 0;
    if (l.tone === 'glint') { if (lost === 0) out.push({ ...l, knock: 2 }); continue; }
    if (l.tone === 'deep' || l.tone === 'paper') {
      // 由几块拼成的细节（日历格子、列表横线）：碰到空隙的那几块整块去掉，不留碎片
      if (l.kind === 'fill' && !l.cut && l.shape.subs.length > 1) {
        const keep = l.shape.subs.filter((sub) => {
          const sm = mask({ kind: 'fill', shape: { subs: [sub] } });
          for (let p = 0; p < sm.length; p++) if (sm[p] && wideMask[p]) return false;
          return true;
        });
        if (keep.length) out.push({ ...l, shape: { ...l.shape, subs: keep }, knock: 2 });
        continue;
      }
      if (lost < 0.6) out.push({ ...l, knock: 2 });
      continue;
    }
    out.push({ ...l, knock: 1 });
  }
  return out;
}

const plusShape = join(pill(C - 0.875, C - 2.75, 1.75, 5.5), pill(C - 2.75, C - 0.875, 5.5, 1.75));

// 每种徽标：圆标上的符号（纸面色）
const GLYPHS = {
  plus: () => [L(plusShape, 'paper')],
  minus: () => [L(pill(C - 2.75, C - 0.875, 5.5, 1.75), 'paper')],
  x: () => [L(rot(plusShape, 45, C, C), 'paper')],
  check: () => [S(line([C - 2.2, C + 0.1], [C - 0.6, C + 1.6], [C + 2.2, C - 1.4]), 'paper')],
  up: () => [S(join(line([C, C + 2.4], [C, C - 2.2]), line([C - 2, C - 0.3], [C, C - 2.3], [C + 2, C - 0.3])), 'paper')],
  down: () => [S(join(line([C, C - 2.4], [C, C + 2.2]), line([C - 2, C + 0.3], [C, C + 2.3], [C + 2, C + 0.3])), 'paper')],
  clock: () => [S(line([C, C - 2.4], [C, C], [C + 1.8, C + 1.2]), 'paper')],
  lock: () => [
    S(arc(C, C - 0.5, 1.35, 180, 360), 'paper', 1.5),
    L(poly([[C - 2.25, C - 0.6], [C + 2.25, C - 0.6], [C + 2.25, C + 2.4], [C - 2.25, C + 2.4]], 0.7), 'paper'),
  ],
  search: () => [S(join(arc(C - 0.4, C - 0.4, 1.7, 0, 360), line([C + 0.9, C + 0.9], [C + 2.1, C + 2.1])), 'paper', 1.5)],
  sparkle: () => [L(poly([[C, C - 3], [C + 0.95, C - 0.95], [C + 3, C], [C + 0.95, C + 0.95], [C, C + 3], [C - 0.95, C + 0.95], [C - 3, C], [C - 0.95, C - 0.95]], [0.35, 0.2, 0.35, 0.2, 0.35, 0.2, 0.35, 0.2]), 'paper')],
  heart: () => [L(raw(['M', C, C + 2.6], ['C', C - 1.2, C + 1.7, C - 2.8, C + 0.6, C - 2.8, C - 0.9], ['C', C - 2.8, C - 2.1, C - 1.9, C - 2.8, C - 1.1, C - 2.8], ['C', C - 0.6, C - 2.8, C - 0.2, C - 2.5, C, C - 2.1], ['C', C + 0.2, C - 2.5, C + 0.6, C - 2.8, C + 1.1, C - 2.8], ['C', C + 1.9, C - 2.8, C + 2.8, C - 2.1, C + 2.8, C - 0.9], ['C', C + 2.8, C + 0.6, C + 1.2, C + 1.7, C, C + 2.6]), 'paper')],
  alert: () => [L(join(pill(C - 0.875, C - 3, 1.75, 3.6), circ(C, C + 2, 1.1)), 'paper')],
  star: () => [L(poly(Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 ? 1.35 : 3.1, a = ((i * 36 - 90) * Math.PI) / 180;
    return [C + r * Math.cos(a), C + 0.2 + r * Math.sin(a)];
  }), Array.from({ length: 10 }, (_, i) => (i % 2 ? 0.15 : 0.35))), 'paper')],
};

// 原图标已经通过自检；拼上徽标后外框和主体占比的变化是有意为之
const ALLOW = { keyline: '徽标改变了外框', tones: '徽标空隙挖掉了一部分主体' };

export const BADGES = [...Object.keys(GLYPHS), 'off'];

/** 由原图标和徽标拼出新图标。meta 里是 zh、words，cat 默认沿用原图标。 */
export function withBadge(base, badge, meta = {}) {
  if (badge === 'off') {
    const len = 24.04, w = 2;
    const band = (g) => rot(pill(12 - len / 2 - g, 12 - w / 2 - g, len + g * 2, w + g * 2), 45);
    const knock = [band(GAP)], knockWide = [band(GAP + WIDE)];
    return {
      ...base, ...meta, badge,
      layers: [...knockLayers(base.layers, knock, knockWide), L(band(0), 'back', { sheen: false })],
      knock, knockWide,
      allow: { ...base.allow, ...ALLOW, glint: '斜杠穿过了原图标釉光的位置', ...meta.allow },
    };
  }
  const glyph = GLYPHS[badge];
  if (!glyph) throw new Error(`没有这个徽标：${badge}，可选：${BADGES.join('、')}`);
  const knock = [circ(C, C, R + GAP)], knockWide = [circ(C, C, R + GAP + WIDE)];
  return {
    ...base, ...meta, badge,
    layers: [...knockLayers(base.layers, knock, knockWide), L(circ(C, C, R), 'back', { sheen: false }), ...glyph()],
    knock, knockWide,
    allow: { ...base.allow, ...ALLOW, ...meta.allow },
  };
}
