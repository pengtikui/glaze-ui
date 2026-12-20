// 悬停动效：数据格式、姿态计算和自检。
// 播放用的运行时在 registry/glaze/lib/glaze-icon.tsx，两边的常量和曲线必须一致。
// 动作曲线、关键帧分段和时长的算法参考了 Kubai Icons 的运行时（MIT），见 NOTICE.md。
//
// 一个图标的动效：{ say, moves, extra?, ms? }
//   say    一句话说明动作
//   moves  { 层: 姿态 }。层写层号（icon.layers 的下标），几层一起动写 '0,2,5'，整个图标写 'all'，
//          extra 里的部件写 'e0'、'e1'……
//   姿态   x、y 平移，r 旋转（度，顺时针为正），s、sx、sy 缩放，a 不透明度，w 描边画出的比例（只对描边层），
//          o 旋转和缩放的中心（默认 [12, 12]），rest 静止姿态（例如只在悬停时出现的部件写 rest: { a: 0 }）。
//          每个键可以是悬停时停留的值，也可以是一组关键帧（最后一个是停留值）。
//   extra  只在动效里出现的部件：[{ layer, at? }]，layer 用 kit.mjs 的 L / S 画，at 是插到第几层之前（默认最上面）。
//          必须配 rest: { a: 0 } 或 rest: { w: 0 }，静止时看不到。
//   ms     悬停动作的总时长，默认 480 + 每多一个关键帧 110。

export const DURATION = 480, STEP = 110, BACK = 360;
export const REST = { x: 0, y: 0, r: 0, s: 1, sx: 1, sy: 1, a: 1, w: 1 };
export const KEYS = Object.keys(REST);
export const ORIGIN = [12, 12];

function bezier(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sx = (t) => ((ax * t + bx) * t + cx) * t, sy = (t) => ((ay * t + by) * t + cy) * t, dx = (t) => (3 * ax * t + 2 * bx) * t + cx;
  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) { const e = sx(t) - x; if (Math.abs(e) < 1e-5) break; const d = dx(t); if (Math.abs(d) < 1e-6) break; t -= e / d; }
    return sy(t);
  };
}
// 悬停：略过头再回弹；移开：直接退回
export const EASE = bezier(0.34, 1.56, 0.64, 1), EASE_BACK = bezier(0.33, 1, 0.68, 1);
const inOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const restOf = (p) => ({ ...REST, ...(p.rest || {}) });

// 关键帧按时间均分；同一方向的连续几段连成一段，只在掉头或停住的地方减速。
function track(from, v, q, ease) {
  const pts = [from, ...(Array.isArray(v) ? v : [v])], m = pts.length - 1;
  if (m === 1) return from + (pts[1] - from) * ease(q);
  const k = Math.min(m - 1e-9, Math.max(0, q * m)), way = (j) => Math.sign(pts[j + 1] - pts[j]);
  let a = Math.floor(k), b = a + 1;
  const d = way(a);
  if (d) { while (a > 0 && way(a - 1) === d) a--; while (b < m && way(b) === d) b++; }
  const t = (k - a) / (b - a);
  return pts[a] + (pts[b] - pts[a]) * (b === m ? ease(t) : inOut(t));
}
const frames = (p) => Math.max(1, ...KEYS.filter((k) => Array.isArray(p[k])).map((k) => p[k].length));
export const durationOf = (m) => m.ms ?? DURATION + STEP * (Math.max(1, ...Object.values(m.moves || {}).map(frames)) - 1);

/** 姿态 p 在进度 q（0 静止，1 停留）时各键的值 */
export function valuesAt(p, q, from = null, on = true) {
  const r = restOf(p), o = {};
  for (const k of KEYS) if (k in p || (p.rest && k in p.rest)) o[k] = track((from || r)[k] ?? r[k], on ? (k in p ? p[k] : r[k]) : r[k], q, on ? EASE : EASE_BACK);
  return o;
}

const n = (v) => Math.round(v * 1000) / 1000;
const get = (v, k) => (k in v ? v[k] : REST[k]);
export function transformOf(p, v) {
  const [ox, oy] = p.o || ORIGIN;
  const s = get(v, 's');
  return `translate(${n(get(v, 'x') + ox)} ${n(get(v, 'y') + oy)}) rotate(${n(get(v, 'r'))}) scale(${n(s * get(v, 'sx'))} ${n(s * get(v, 'sy'))}) translate(${-ox} ${-oy})`;
}
/** 把一点按姿态变换（与 transformOf 相同的矩阵） */
export function applyPoint(p, v, x, y) {
  const [ox, oy] = p.o || ORIGIN;
  const s = get(v, 's'), kx = s * get(v, 'sx'), ky = s * get(v, 'sy');
  const t = (get(v, 'r') * Math.PI) / 180, c = Math.cos(t), sn = Math.sin(t);
  const dx = (x - ox) * kx, dy = (y - oy) * ky;
  return [ox + get(v, 'x') + dx * c - dy * sn, oy + get(v, 'y') + dx * sn + dy * c];
}
const unit = (v) => n(Math.min(1, Math.max(0, v)));
/** 渲染用的属性：transform、opacity、描边画出比例 */
export function attrsOf(p, v) {
  const a = { transform: transformOf(p, v) };
  if ('a' in v) a.opacity = unit(v.a);
  if ('w' in v) { a.dash = unit(v.w); }
  return a;
}

/** 层号键展开：'0,2' → ['0', '2'] */
export const keysOf = (key) => String(key).split(',').map((s) => s.trim()).filter(Boolean);

/**
 * 图标加上动效后的全部层，按绘制顺序：[{ key, layer }]，key 是层号或 'e0'……
 * 静态导出只用 icon.layers，不含 extra。
 */
export function motionLayers(icon, motion) {
  const list = icon.layers.map((layer, i) => ({ key: String(i), layer }));
  const extra = motion?.extra || [];
  // 从后往前插，at 始终指原始层号；同一位置插多个时 e0 在 e1 下面
  const withAt = extra.map((e, i) => ({ i, layer: e.layer, at: e.at ?? icon.layers.length })).sort((a, b) => b.at - a.at || a.i - b.i);
  for (const e of withAt) {
    const pos = list.findIndex((l) => !l.key.startsWith('e') && +l.key >= e.at);
    list.splice(pos < 0 ? list.length : pos, 0, { key: `e${e.i}`, layer: e.layer });
  }
  return list;
}

/** 每层在进度 q 时的属性：{ 层号: attrs }（展开组合键），q = 0 为静止姿态 */
export function poseAt(motion, q) {
  const out = {};
  for (const [key, p] of Object.entries(motion?.moves || {})) {
    const a = attrsOf(p, valuesAt(p, q));
    for (const k of keysOf(key)) out[k] = a;
  }
  return out;
}
/** 静止姿态里需要写进标记的属性（只有带 rest 的层） */
export function restPose(motion) {
  const out = {};
  for (const [key, p] of Object.entries(motion?.moves || {})) {
    if (!p.rest) continue;
    const a = attrsOf(p, restOf(p));
    for (const k of keysOf(key)) out[k] = a;
  }
  return out;
}

// ---------- 自检 ----------

function points(shape) {
  const pts = [];
  for (const seg of shape.subs) for (const c of seg) for (let i = 1; i < c.length; i += 2) pts.push([c[i], c[i + 1]]);
  return pts;
}

/**
 * 检查一个图标的动效，返回 [{ rule, text }]：
 *   motion  引用的层不存在、键名写错、extra 没有藏起来
 *   reach   某一帧部件超出画布（0.5–23.5）
 */
export function checkMotion(name, icon, motion) {
  const found = [];
  if (!motion) return found;
  const bad = (text) => found.push({ rule: 'motion', text });
  if (!motion.say) bad('缺少 say（一句话说明动作）');
  const moves = motion.moves || {};
  if (!Object.keys(moves).length) bad('moves 是空的');
  const extra = motion.extra || [];
  const valid = new Set(['all', ...icon.layers.map((_, i) => String(i)), ...extra.map((_, i) => `e${i}`)]);
  const seen = new Set();
  for (const [key, p] of Object.entries(moves)) {
    for (const k of keysOf(key)) {
      if (!valid.has(k)) bad(`层 ${k} 不存在（共 ${icon.layers.length} 层，0–${icon.layers.length - 1}${extra.length ? `，extra e0–e${extra.length - 1}` : ''}）`);
      if (seen.has(k)) bad(`层 ${k} 在 moves 里出现了两次`);
      seen.add(k);
    }
    for (const prop of Object.keys(p)) if (!KEYS.includes(prop) && prop !== 'o' && prop !== 'rest') bad(`${key}：不认识的键 ${prop}`);
    for (const prop of Object.keys(p.rest || {})) if (!KEYS.includes(prop)) bad(`${key}.rest：不认识的键 ${prop}`);
    if ('w' in p || p.rest?.w !== undefined) {
      for (const k of keysOf(key)) {
        const layer = k === 'all' ? null : k.startsWith('e') ? extra[+k.slice(1)]?.layer : icon.layers[+k];
        if (layer && layer.kind !== 'stroke') bad(`${key}：w 只能用在描边层，层 ${k} 是填充层`);
      }
    }
  }
  if (seen.has('all') && seen.size > 1) bad('all 和单独的层不能同时写（嵌套变换不好预测），把 all 拆到各层');
  extra.forEach((e, i) => {
    const p = Object.entries(moves).find(([k]) => keysOf(k).includes(`e${i}`))?.[1];
    if (!p || !(p.rest && (p.rest.a === 0 || p.rest.w === 0))) bad(`extra e${i} 静止时要藏起来：写 rest: { a: 0 } 或 rest: { w: 0 }`);
  });
  if (found.length) return found;

  // reach：逐帧检查
  const all = motionLayers(icon, motion);
  const half = (l) => (l.kind === 'stroke' ? l.width / 2 : 0);
  let worst = null;
  for (let f = 0; f <= 40; f++) {
    const q = f / 40;
    for (const [key, p] of Object.entries(moves)) {
      const v = valuesAt(p, q);
      if ('a' in v && v.a < 0.05) continue;
      const ks = keysOf(key).includes('all') ? all.map((l) => l.key) : keysOf(key);
      for (const k of ks) {
        const layer = all.find((l) => l.key === k)?.layer;
        if (!layer) continue;
        const h = half(layer);
        for (const [x, y] of points(layer.shape)) {
          const [px, py] = applyPoint(p, v, x, y);
          const over = Math.max(0.5 - (px - h), (px + h) - 23.5, 0.5 - (py - h), (py + h) - 23.5);
          if (over > 0.05 && (!worst || over > worst.over)) worst = { over, k, q };
        }
      }
    }
  }
  if (worst) found.push({ rule: 'reach', text: `层 ${worst.k} 在动作 ${Math.round(worst.q * 100)}% 处超出画布 ${n(worst.over)}，减小幅度，或把靠边的停留值写成关键帧` });
  return found;
}
