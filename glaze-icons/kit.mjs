// Glaze Icons · 几何与渲染工具
// 图标不是手写 SVG，而是用这里的函数在 24 网格上拼出来的数据。
// 新图标只调用这些函数，不要修改本文件。
// 画法与工具参考了 Kubai Icons（MIT），见 NOTICE.md。

export const GRID = 24;
export const LIVE = { min: 2, max: 22 };

// 关键形状：图标整体轮廓应正好填满其中一种
export const KEYLINES = {
  circle: { x: 2, y: 2, w: 20, h: 20, round: true },
  square: { x: 3, y: 3, w: 18, h: 18 },
  landscape: { x: 2, y: 4, w: 20, h: 16 },
  portrait: { x: 4, y: 2, w: 16, h: 20 },
  wide: { x: 2, y: 5, w: 20, h: 14 },
  tall: { x: 5, y: 2, w: 14, h: 20 },
};

// 常用数值
export const R = { body: 4, part: 2.5, small: 1.5, tiny: 1 }; // 圆角
export const LINE = 1.75; // 细节线宽
export const MIN_DETAIL = 1.5; // 细节最小边长

const n = (v) => Math.round(v * 1000) / 1000;

// ---------- 形状：一组闭合子路径，每条是 [['M',x,y],['L',x,y],['C',x1,y1,x2,y2,x,y]…] ----------

// 连续曲率圆角：曲线从距角 1.5r 处开始，并经过同半径圆弧的顶点。
function corner(seg, cx, cy, ux, uy, vx, vy, r, limitIn, limitOut, first) {
  if (r <= 0.001) {
    seg.push([first ? 'M' : 'L', cx, cy]);
    return;
  }
  const a = Math.min(1.5 * r, limitIn, limitOut);
  const c = Math.max(0, (2.343 * r - a) / 3);
  seg.push([first ? 'M' : 'L', cx - ux * a, cy - uy * a]);
  seg.push(['C', cx - ux * c, cy - uy * c, cx + vx * c, cy + vy * c, cx + vx * a, cy + vy * a]);
}

/** 圆角多边形。pts 顺时针，r 为数字或每个顶点一个半径。 */
export function poly(pts, r = 0) {
  const k = pts.length;
  const rs = Array.isArray(r) ? r : pts.map(() => r);
  const seg = [];
  for (let i = 0; i < k; i++) {
    const p0 = pts[(i + k - 1) % k], p = pts[i], p1 = pts[(i + 1) % k];
    const li = Math.hypot(p[0] - p0[0], p[1] - p0[1]);
    const lo = Math.hypot(p1[0] - p[0], p1[1] - p[1]);
    const ux = (p[0] - p0[0]) / li, uy = (p[1] - p0[1]) / li;
    const vx = (p1[0] - p[0]) / lo, vy = (p1[1] - p[1]) / lo;
    // 夹角越尖，切线长度越长，保证看起来仍是给定的半径
    const dot = Math.max(-0.999, Math.min(0.999, -(ux * vx + uy * vy)));
    const half = Math.acos(dot) / 2;
    const scale = Math.min(2.2, 1 / Math.tan(half));
    corner(seg, p[0], p[1], ux, uy, vx, vy, rs[i] * scale, li / 2, lo / 2, i === 0);
  }
  return { subs: [seg] };
}

/** 圆角矩形。r 为数字或 [左上, 右上, 右下, 左下]。 */
export function rr(x, y, w, h, r = 0) {
  const m = Math.min(w, h) / 2;
  const rs = (Array.isArray(r) ? r : [r, r, r, r]).map((v) => Math.min(v, m));
  return poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], rs);
}

/** 胶囊。 */
export const pill = (x, y, w, h) => rr(x, y, w, h, Math.min(w, h) / 2);

/** 圆。 */
export function circ(cx, cy, r) {
  const k = 0.5523 * r;
  return {
    subs: [[
      ['M', cx, cy - r],
      ['C', cx + k, cy - r, cx + r, cy - k, cx + r, cy],
      ['C', cx + r, cy + k, cx + k, cy + r, cx, cy + r],
      ['C', cx - k, cy + r, cx - r, cy + k, cx - r, cy],
      ['C', cx - r, cy - k, cx - k, cy - r, cx, cy - r],
    ]],
  };
}

/** 椭圆。 */
export function ellipse(cx, cy, rx, ry) {
  return map(circ(0, 0, 1), (x, y) => [cx + x * rx, cy + y * ry]);
}

/** 折线（不闭合），只用于描边层。 */
export function line(...pts) {
  return { subs: [pts.map((p, i) => [i ? 'L' : 'M', p[0], p[1]])], open: true };
}

/** 圆弧（不闭合），角度为度，0 在右侧，顺时针为正。 */
export function arc(cx, cy, r, a0, a1) {
  const seg = [];
  const steps = Math.max(1, Math.ceil(Math.abs(a1 - a0) / 90));
  const da = ((a1 - a0) / steps) * (Math.PI / 180);
  const k = (4 / 3) * Math.tan(da / 4) * r;
  let t = a0 * (Math.PI / 180);
  seg.push(['M', cx + r * Math.cos(t), cy + r * Math.sin(t)]);
  for (let i = 0; i < steps; i++) {
    const t1 = t + da;
    seg.push(['C',
      cx + r * Math.cos(t) - k * Math.sin(t), cy + r * Math.sin(t) + k * Math.cos(t),
      cx + r * Math.cos(t1) + k * Math.sin(t1), cy + r * Math.sin(t1) - k * Math.cos(t1),
      cx + r * Math.cos(t1), cy + r * Math.sin(t1)]);
    t = t1;
  }
  return { subs: [seg], open: true };
}

/** 自由轮廓：直接给出 M、L、C 命令，自动闭合。只在圆角矩形、圆和多边形拼不出来时使用（如蛋形、碗底）。 */
export const raw = (...cmds) => ({ subs: [cmds] });

/** 把几个形状并成一个（同一层里一起填充）。 */
export const join = (...shapes) => ({ subs: shapes.flatMap((s) => s.subs), open: shapes.some((s) => s.open) });

function map(shape, f) {
  return {
    ...shape,
    subs: shape.subs.map((seg) => seg.map((c) => {
      const out = [c[0]];
      for (let i = 1; i < c.length; i += 2) out.push(...f(c[i], c[i + 1]));
      return out;
    })),
  };
}

/** 绕 (cx, cy) 旋转，角度为度，顺时针为正。 */
export function rot(shape, deg, cx = 12, cy = 12) {
  const t = (deg * Math.PI) / 180, s = Math.sin(t), c = Math.cos(t);
  return map(shape, (x, y) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]);
}

/** 平移。 */
export const move = (shape, dx, dy) => map(shape, (x, y) => [x + dx, y + dy]);

/** 以 (cx, cy) 为中心缩放，k 为横向倍数，ky 为纵向倍数（默认同 k）。倍数须为正，负数会让形状反向、并入 join 时变成空洞。 */
export const scale = (shape, k, cx = 12, cy = 12, ky = k) => map(shape, (x, y) => [cx + (x - cx) * k, cy + (y - cy) * ky]);

/** 左右镜像，默认以画布中线为轴。 */
export function flip(shape, cx = 12) {
  const m = map(shape, (x, y) => [2 * cx - x, y]);
  return m;
}

export function toD(shape) {
  return shape.subs
    .map((seg) => seg.map((c) => c[0] + c.slice(1).map(n).join(' ')).join('') + (shape.open ? '' : 'Z'))
    .join('');
}

// ---------- 层 ----------
// 色调：back 后片（-500），body 主体（-300），deep 细节（-700），paper 纸面（白），glint 釉光（白，半透明）

export const TONES = ['back', 'body', 'deep', 'paper', 'glint'];

/** 填充层。opts.cut 为要挖掉的形状数组；opts.sheen=false 关闭主体上的釉面过渡。 */
export function L(shape, tone = 'body', opts = {}) {
  return { kind: 'fill', shape, tone, ...opts };
}

/** 描边层，圆头圆角。只用于提手、弧线这类本身是线的部件。 */
export function S(shape, tone = 'deep', width = LINE, opts = {}) {
  return { kind: 'stroke', shape, tone, width, ...opts };
}

/** 釉光：主体左上方的一小段高光。x、y 为左上角，len 为长度，vertical 为竖向。 */
export function glint(x, y, len = 4, vertical = true) {
  const t = 1.25;
  return { kind: 'fill', shape: vertical ? pill(x, y, t, len) : pill(x, y, len, t), tone: 'glint' };
}

// ---------- 配色 ----------

// Glaze 的 9 种颜色，由 tools/sync-tokens.mjs 从 registry/glaze/styles/glaze.css 生成。
import { PALETTE } from './palette.mjs';
import { motionLayers } from './motion.mjs';
export { PALETTE };
export const HUES = Object.keys(PALETTE);

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => '#' + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * t).toString(16).padStart(2, '0')).join('').toUpperCase();

// 色调与色阶的对应。两种主题下明度顺序相同：纸面 > 主体 > 后片 > 细节。
// 浅色：主体取 -300 略向 -500 靠 18%，在浅色底上更站得住。
export const BODY_MIX = 0.18;

/** 某个色相在某个主题下的色调。 */
export function tonesFor(hue, theme) {
  const p = PALETTE[hue][theme];
  return theme === 'dark'
    ? { back: p[300], body: p[500], deep: p[50], paper: p[900], ground: p[100] }
    : { back: p[500], body: mix(p[300], p[500], BODY_MIX), deep: p[700], paper: '#FFFFFF', ground: p[100] };
}

// 釉面：主体顶部提亮、底部压暗的不透明度，以及釉光的不透明度
export const GLAZE = {
  light: { top: 0.42, bottom: 0.12, glint: 0.72 },
  dark: { top: 0.24, bottom: 0.3, glint: 0.42 },
};

// ---------- 渲染 ----------

/** 这一层是否叠釉面过渡：主体和后片默认叠，sheen 可以关掉或打开。 */
export const hasSheen = (layer) => layer.kind === 'fill' && layer.tone !== 'glint' && (layer.sheen ?? (layer.tone === 'body' || layer.tone === 'back'));

let uid = 0;

/**
 * 渲染成 SVG 字符串。
 * mode 'vars'：颜色取 --gi-* 变量（配合 glaze.css 的 .glaze-icon，随颜色和主题变化）；
 * mode 'flat'：按 hue 和 theme 写死颜色，文件可独立使用。
 * texture=false 时不画釉面过渡和釉光（16px 及以下使用）。
 * motion + pose：画动效的某一帧（motion 带上 extra 部件，pose 是 motion.mjs 的 poseAt / restPose 结果）。
 */
export function render(icon, { size = 24, mode = 'vars', hue = 'sky', theme = 'light', texture = true, id, glaze, motion, pose } = {}) {
  const key = id || `gi${++uid}`;
  const flat = mode === 'flat' ? tonesFor(hue, theme) : null;
  const g = glaze || GLAZE[theme];
  const fill = (tone) => (flat ? `fill="${flat[tone]}"` : `style="fill:var(--gi-${tone})"`);
  const stroke = (tone) => (flat ? `stroke="${flat[tone]}"` : `style="stroke:var(--gi-${tone})"`);
  const stop = (offset, kind, on) => {
    if (flat) return `<stop offset="${offset}" stop-color="${kind === 'top' ? '#FFFFFF' : flat.deep}" stop-opacity="${on ? g[kind] : 0}"/>`;
    return `<stop offset="${offset}" style="stop-color:var(--gi-sheen-${kind})${on ? '' : ';stop-opacity:0'}"/>`;
  };
  const maskDef = (id, shapes) => `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24"><rect width="24" height="24" fill="#fff"/><path d="${shapes.map(toD).join('')}" fill="#000"/></mask>`;
  const knock = icon.knock?.length ? maskDef(`${key}-k`, icon.knock) + maskDef(`${key}-w`, icon.knockWide || icon.knock) : '';
  const gradient = texture
    ? `<linearGradient id="${key}-s" gradientUnits="userSpaceOnUse" x1="0" y1="2" x2="0" y2="22">${stop(0, 'top', true)}${stop(0.5, 'top', false)}${stop(0.6, 'bottom', false)}${stop(1, 'bottom', true)}</linearGradient>`
    : '';
  const defs = gradient || knock ? `<defs>${gradient}${knock}</defs>` : '';
  const layers = motion ? motionLayers(icon, motion) : icon.layers.map((layer, i) => ({ key: String(i), layer }));
  const out = [];
  for (const { key: lk, layer } of layers) {
    const d = toD(layer.shape) + (layer.cut ? layer.cut.map(toD).join('') : '');
    const rule = layer.cut ? ' fill-rule="evenodd"' : '';
    const a = pose?.[lk];
    const dash = a && a.dash !== undefined ? ` pathLength="1" stroke-dasharray="${a.dash} 2"${a.dash < 0.01 ? ' stroke-opacity="0"' : ''}` : '';
    const parts = [];
    if (layer.kind === 'stroke') {
      parts.push(`<path d="${d}" fill="none" ${stroke(layer.tone)} stroke-width="${layer.width}" stroke-linecap="round" stroke-linejoin="round"${rule}${dash}/>`);
    } else if (layer.tone === 'glint') {
      if (texture) parts.push(flat ? `<path d="${d}" fill="#FFFFFF" fill-opacity="${g.glint}"${rule}/>` : `<path d="${d}" style="fill:var(--gi-glint)"${rule}/>`);
    } else {
      parts.push(`<path d="${d}" ${fill(layer.tone)}${rule}/>`);
      if (texture && hasSheen(layer)) parts.push(`<path d="${d}" fill="url(#${key}-s)"${rule}/>`);
    }
    if (!parts.length) continue;
    // 变换包在内层，徽标空隙的蒙版包在外层：部件移动时空隙留在原处
    let body = parts.join('');
    if (a) body = `<g transform="${a.transform}"${a.opacity !== undefined ? ` opacity="${a.opacity}"` : ''}>${body}</g>`;
    if (layer.knock && knock) body = `<g mask="url(#${key}-${layer.knock === 2 ? 'w' : 'k'})">${body}</g>`;
    out.push(body);
  }
  let content = out.join('');
  const all = pose?.all;
  if (all) content = `<g transform="${all.transform}"${all.opacity !== undefined ? ` opacity="${all.opacity}"` : ''}>${content}</g>`;
  return `<svg class="gi" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" aria-hidden="true">${defs}${content}</svg>`;
}

// 页面里的样式（色调绑定到 --glaze-<颜色>-* 变量）写在 registry/glaze/styles/glaze.css 的 .glaze-icon 里，
// 运行时组件在 registry/glaze/lib/glaze-icon.tsx。两处的数值都取自上面的 BODY_MIX 和 GLAZE。
