// 餐饮（补充）：水果蔬菜、中式餐点、饮品。规范见 SPEC.md。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint, scale } from '../kit.mjs';

// 叶片：两头尖的菱形，绕中心旋转
const leaf = (cx, cy, len, wid, deg) => rot(poly([[cx, cy - len / 2], [cx + wid / 2, cy], [cx, cy + len / 2], [cx - wid / 2, cy]], [0.5, wid * 0.45, 0.5, wid * 0.45]), deg, cx, cy);
const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });
// 半椭圆（平边在上），两个上角倒圆
const half = (cx, top, rx, ry, rc = 1, n = 18) => poly([
  [cx - rx, top], [cx + rx, top],
  ...Array.from({ length: n - 1 }, (_, i) => { const t = ((i + 1) / n) * Math.PI; return [cx + rx * Math.cos(t), top + ry * Math.sin(t)]; }),
], [rc, rc, ...Array(n - 1).fill(0)]);
// 西瓜瓣：尖角朝上，底边是瓜皮的圆弧；k 为以尖角为原点的缩放
const wedge = (k) => {
  const ax = 12, ay = 3, cy = 11.29, r = 9.71, a0 = Math.atan2(15.5 - cy, 8.75), n = 14;
  const sc = ([x, y]) => [ax + (x - ax) * k, ay + (y - ay) * k];
  const arcPts = Array.from({ length: n + 1 }, (_, i) => { const t = a0 + ((Math.PI - 2 * a0) * i) / n; return [12 + r * Math.cos(t), cy + r * Math.sin(t)]; });
  return poly([[ax, ay], ...arcPts].map(sc), [0.75, 1, ...Array(n - 1).fill(0), 1]);
};
// 橙子切面的一瓣：圆心在 (cx, cy)，从 a0 到 a1 度，两瓣之间留 gap
const segment = (cx, cy, r, a0, a1, gap = 1.5, n = 5) => {
  const mid = ((a0 + a1) / 2) * Math.PI / 180, half = ((a1 - a0) / 2) * Math.PI / 180;
  const d = gap / 2 / Math.sin(half), ox = cx + d * Math.cos(mid), oy = cy + d * Math.sin(mid);
  const da = Math.asin(gap / 2 / r);
  const pts = Array.from({ length: n + 1 }, (_, i) => { const t = a0 * Math.PI / 180 + da + ((a1 - a0) * Math.PI / 180 - 2 * da) * i / n; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; });
  return poly([[ox, oy], ...pts], [0.5, 0.75, ...Array(n - 1).fill(0), 0.75]);
};
// 缩放到 k 倍：先把 (fx, fy) 移到 (tx, ty)
const fit = (shape, k, fx, fy, tx = 12, ty = 12) => ({ ...shape, subs: shape.subs.map((seg) => seg.map((c) => { const o = [c[0]]; for (let i = 1; i < c.length; i += 2) o.push(tx + (c[i] - fx) * k, ty + (c[i + 1] - fy) * k); return o; })) });
// 蛋形（窄头朝上）
const egg = (cx, top, bottom, hw) => {
  const mid = top + (bottom - top) * 0.58, k = hw * 0.55;
  return raw(['M', cx, top], ['C', cx + k, top, cx + hw, mid - (mid - top) * 0.5, cx + hw, mid], ['C', cx + hw, mid + (bottom - mid) * 0.55, cx + k, bottom, cx, bottom], ['C', cx - k, bottom, cx - hw, mid + (bottom - mid) * 0.55, cx - hw, mid], ['C', cx - hw, mid - (mid - top) * 0.5, cx - k, top, cx, top]);
};
// 弯成弧形的带子：圆心 (cx, cy)，外半径 R，从 a0 到 a1 度，厚度由 t0 渐变到 t1
const band = (cx, cy, R, a0, a1, t0, t1, rc = [1.5, 1.5, 1, 1], n = 16) => {
  const at = (i) => (a0 + ((a1 - a0) * i) / n) * Math.PI / 180;
  const th = (i) => t0 + ((t1 - t0) * i) / n;
  const out = Array.from({ length: n + 1 }, (_, i) => [cx + R * Math.cos(at(i)), cy + R * Math.sin(at(i))]);
  const inn = Array.from({ length: n + 1 }, (_, i) => [cx + (R - th(i)) * Math.cos(at(i)), cy + (R - th(i)) * Math.sin(at(i))]).reverse();
  const r = [rc[0], ...Array(n - 1).fill(0), rc[1], rc[2], ...Array(n - 1).fill(0), rc[3]];
  return poly([...out, ...inn], r);
};
// 螺旋线：从半径 r0 转到 r1，共 turns 圈
const spiral = (cx, cy, r0, r1, turns, a0 = 0, n = 40) => line(...Array.from({ length: n + 1 }, (_, i) => {
  const t = i / n, a = (a0 + t * turns * 360) * Math.PI / 180, r = r0 + (r1 - r0) * t;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}));
// 可颂的一节：沿圆心 (12, cy)、半径 R 的弧排布，t 为沿弧方向的半宽，r 为沿半径方向的半长
const roll = (deg, t, r, cy = 17.5, R = 6.5) => { const a = deg * Math.PI / 180, cx = 12 + R * Math.cos(a), y = cy + R * Math.sin(a); return rot(ellipse(cx, y, t, r), deg + 90, cx, y); };
// 一缕热气：从下往上的竖向波浪线
const steam = (x, bottom, top, amp = 0.85) => line(...Array.from({ length: 13 }, (_, i) => [x + amp * Math.sin((i / 12) * 2 * Math.PI), bottom - ((bottom - top) * i) / 12]));
// 一根筷子：竖直画好再转 45°，上粗下细
const stick = (x, top, bottom) => rot(poly([[x - 1.5, top], [x + 1.5, top], [x + 0.875, bottom], [x - 0.875, bottom]], [1, 1, 0.8, 0.8]), 45);
// 梨形
const pearShape = (cx, top, bottom, hw) => {
  const h = bottom - top, nw = hw * 0.45, my = top + h * 0.62;
  return raw(['M', cx, top], ['C', cx + nw * 0.9, top, cx + nw, top + h * 0.12, cx + nw * 1.05, top + h * 0.25],
    ['C', cx + nw * 1.15, top + h * 0.4, cx + hw, top + h * 0.45, cx + hw, my],
    ['C', cx + hw, bottom - h * 0.12, cx + hw * 0.55, bottom, cx, bottom],
    ['C', cx - hw * 0.55, bottom, cx - hw, bottom - h * 0.12, cx - hw, my],
    ['C', cx - hw, top + h * 0.45, cx - nw * 1.15, top + h * 0.4, cx - nw * 1.05, top + h * 0.25],
    ['C', cx - nw, top + h * 0.12, cx - nw * 0.9, top, cx, top]);
};

// 火锅（重画）：锅面左半边的清汤，右侧边界是一条 S 形分隔
const brothHalf = (cx, cy, rx, ry, amp = 1, n = 12) => poly([
  ...Array.from({ length: n + 1 }, (_, i) => { const t = (90 + (180 * i) / n) * Math.PI / 180; return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)]; }),
  ...Array.from({ length: n - 1 }, (_, i) => { const t = (i + 1) / n; return [cx + amp * Math.sin(2 * Math.PI * t), cy - ry + 2 * ry * t]; }),
], 0);
// 柠檬（重画）：椭圆两头各鼓出一个小尖，tip 为尖伸出的长度，先横向画在 (cx, cy) 再转 deg 度
const lemonBody = (cx, cy, rx, ry, tip, deg, n = 72) => rot(poly(Array.from({ length: n }, (_, i) => {
  const t = (2 * Math.PI * i) / n, c = Math.cos(t), s = Math.sin(t);
  return [cx + (rx + tip * Math.exp(-(s * s) / 0.035)) * c, cy + ry * s];
}), 0), deg, cx, cy);
// 三明治（第三版）：斜放、略压扁的一份吐司三明治，三层同一外形往下错开（顶片、生菜、底片）
// 吐司外形（上宽下窄、上角圆鼓）按弧长均匀采样，顺时针
const toastPts = (x, y, w, h, rTop, rBot, ear, step = 0.35) => {
  const arcs = (cx, cy, r, a0, a1) => Array.from({ length: 9 }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / 8) * Math.PI) / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
  const yEar = y + rTop * 2;
  const raw = [
    ...arcs(x + rTop, y + rTop, rTop, 180, 270), ...arcs(x + w - rTop, y + rTop, rTop, 270, 360),
    [x + w, yEar - 0.75], [x + w - ear, yEar + 0.25],
    ...arcs(x + w - ear - rBot, y + h - rBot, rBot, 0, 90), ...arcs(x + ear + rBot, y + h - rBot, rBot, 90, 180),
    [x + ear, yEar + 0.25], [x, yEar - 0.75],
  ];
  const out = [];
  for (let i = 0; i < raw.length; i++) {
    const p = raw[i], q = raw[(i + 1) % raw.length], n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / step));
    for (let k = 0; k < n; k++) out.push([p[0] + ((q[0] - p[0]) * k) / n, p[1] + ((q[1] - p[1]) * k) / n]);
  }
  return out;
};
// 沿外法线外扩 d，并叠加波长 wave 的起伏（生菜边）
const grow = (pts, d, amp = 0, wave = 3) => {
  let s = 0;
  return pts.map((p, i) => {
    const a = pts[(i - 1 + pts.length) % pts.length], b = pts[(i + 1) % pts.length];
    const tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1;
    if (i) s += Math.hypot(p[0] - a[0], p[1] - a[1]);
    const k = d + amp * Math.cos((2 * Math.PI * s) / wave);
    return [p[0] - (ty / l) * k, p[1] + (tx / l) * k];
  });
};
// 斜放压扁：绕 (12, 12) 转 deg，再缩放 kx、ky，最后右移 0.4、下移 dy
const lay = (pts, dy = 0, deg = -12, kx = 1.12, ky = 0.66) => move(scale(rot(poly(pts, 0), deg), kx, 12, 12, ky), 0.4, dy);

export default {
  banana: {
    zh: '香蕉', key: 'landscape', cat: 'food', words: ['香蕉', '水果', '芭蕉', '健康', 'banana'],
    layers: [
      L(fit(rot(poly([[18, 10.5], [19.75, 5], [21.75, 5.25], [21.75, 12.25]], [0, 0.75, 0.75, 0]), -28), 0.95, 10.9, 10.2), 'back'),
      L(fit(rot(raw(['M', 2.5, 7], ['C', 2.75, 14.5, 7.5, 19, 13.5, 19], ['C', 17.75, 19, 21, 16.25, 21.75, 11.75], ['L', 18.25, 9.75],
        ['C', 16.75, 11.75, 14.75, 12.5, 12.25, 12.25], ['C', 9, 12, 6.75, 9.75, 6, 7], ['C', 5.5, 5.25, 2.75, 5.25, 2.5, 7]), -28), 0.95, 10.9, 10.2), 'body'),
      L(fit(rot(rr(2.25, 5.5, 3, 2.25, 1), -28), 0.95, 10.9, 10.2), 'back', { sheen: false }),
      tilt(glint(7.25, 14.75, 3, false), 25, 8.75, 15.4),
    ],
  },
  watermelon: {
    zh: '西瓜', key: 'square', cat: 'food', words: ['西瓜', '水果', '夏天', '瓜', 'watermelon'],
    layers: [
      L(wedge(1), 'back'),
      L(wedge(0.84), 'body'),
      L(rot(ellipse(12, 9.25, 0.9, 1.35), 15, 12, 9.25), 'deep'),
      L(rot(ellipse(9.25, 13.5, 0.9, 1.35), 25, 9.25, 13.5), 'deep'),
      L(rot(ellipse(14.75, 12.75, 0.9, 1.35), -25, 14.75, 12.75), 'deep'),
      tilt(glint(10.25, 7, 3), 35, 10.25, 7),
    ],
  },
  lemon: {
    zh: '柠檬', key: 'landscape', cat: 'food', hue: 'lemon', words: ['柠檬', '柠檬片', '水果', '酸', '柠檬水', 'lemon'],
    layers: [
      L(leaf(18.75, 4.75, 5.25, 2.75, 65), 'back', { sheen: false }),
      L(lemonBody(14.9, 10, 6.5, 4.75, 1.25, -25), 'body'),
      L(circ(9, 13, 7), 'back'),
      L(circ(9, 13, 6), 'paper'),
      L(join(...Array.from({ length: 8 }, (_, i) => segment(9, 13, 5.5, i * 45 - 90, i * 45 - 45, 0.9, 4))), 'body'),
      tilt(glint(16.5, 7.5, 2.5, false), -25, 16.5, 7.5),
    ],
  },
  peach: {
    zh: '桃子', key: 'portrait', cat: 'food', words: ['桃子', '水蜜桃', '水果', '寿桃', 'peach'],
    layers: [
      L(leaf(16.75, 4.75, 6, 3.5, 60), 'body', { sheen: false }),
      L(join(poly([[12, 1.75], [18.25, 9.5], [5.75, 9.5]], [0.75, 0, 0]), circ(12, 14, 8)), 'back'),
      L(join(poly([[12, 3], [14, 9], [5, 9]], [0.5, 0, 0]), circ(10.25, 14.5, 6.5)), 'body'),
      glint(6.25, 11.5, 3.5),
    ],
  },
  pear: {
    zh: '梨', key: 'tall', cat: 'food', words: ['梨', '雪梨', '水果', '健康', 'pear'],
    layers: [
      S(line([12, 7], [12.5, 3]), 'back', 1.75),
      L(leaf(16, 4.75, 6, 3.25, 60), 'back', { sheen: false }),
      L(pearShape(12, 5.5, 22, 7), 'back'),
      L(pearShape(11.25, 6.5, 20.5, 5.75), 'body'),
      glint(7.5, 13, 3.5),
    ],
  },
  orange: {
    zh: '橙子', key: 'circle', cat: 'food', words: ['橙子', '橘子', '柑橘', '水果', 'orange'],
    layers: [
      L(circ(12, 12, 10), 'back'),
      L(circ(12, 12, 8.75), 'paper', { cut: [circ(12, 12, 7.25)] }),
      L(join(...[0, 60, 120, 180, 240, 300].map((a) => segment(12, 12, 7.26, a - 90, a - 30))), 'body'),
      tilt(glint(7.5, 9.5, 2.25), 30, 7.5, 9.5),
    ],
  },
  corn: {
    zh: '玉米', key: 'tall', cat: 'food', words: ['玉米', '玉米棒', '粗粮', '蔬菜', 'corn'],
    layers: [
      L(pill(8, 2, 8, 16.5), 'back'),
      L(join(rr(9, 3.25, 2.5, 3, [1.25, 0.75, 0.75, 0.75]), rr(12.5, 3.25, 2.5, 3, [0.75, 1.25, 0.75, 0.75]), rr(9, 7.75, 2.5, 3, 0.75), rr(12.5, 7.75, 2.5, 3, 0.75)), 'body', { sheen: false }),
      L(join(leaf(8.25, 15, 15.5, 6.5, -20), leaf(15.75, 15, 15.5, 6.5, 20)), 'body'),
      tilt(glint(7.25, 12.5, 3), -20, 7.25, 12.5),
    ],
  },
  tomato: {
    zh: '番茄', key: 'landscape', cat: 'food', words: ['番茄', '西红柿', '蔬菜', '水果', 'tomato'],
    layers: [
      L(ellipse(12, 13, 10, 7), 'body'),
      L(join(poly(Array.from({ length: 10 }, (_, i) => {
        const a = ((i % 2 ? [10, 60, 120, 170, 245] : [-10, 35, 90, 145, 190])[i >> 1] * Math.PI) / 180;
        const r = i % 2 ? 1.6 : 1;
        return [12 + Math.cos(a) * (i % 2 ? 1.6 : 5.25), 7 + Math.sin(a) * (i % 2 ? 1.4 : 3)];
      }).reverse(), 0.5), pill(11.1, 4, 1.8, 4)), 'back', { sheen: false }),
      glint(4.75, 11, 3.5),
    ],
  },
  broccoli: {
    zh: '西兰花', key: 'square', cat: 'food', words: ['西兰花', '花椰菜', '蔬菜', '健康', 'broccoli'],
    layers: [
      L(join(circ(12, 6.25, 3.25), circ(7.75, 7.75, 3), circ(16.25, 7.75, 3)), 'back'),
      L(join(poly([[10, 13], [14, 13], [14, 21], [10, 21]], [0, 0, 1.25, 1.25]), rot(pill(13, 10.5, 2.5, 6.5), 40, 14.25, 15), rot(pill(8.5, 10.5, 2.5, 6.5), -40, 9.75, 15)), 'back'),
      L(join(circ(6.25, 11.75, 3.25), circ(10, 9.5, 3.25), circ(14, 9.5, 3.25), circ(17.75, 11.75, 3.25), rr(6.25, 10, 11.5, 5, 0)), 'body'),
      glint(5.25, 10.75, 2.5),
    ],
  },
  pepper: {
    zh: '辣椒', key: 'square', cat: 'food', words: ['辣椒', '辣', '尖椒', '川菜', 'chili pepper'],
    layers: [
      L(raw(['M', 13.25, 7.25], ['C', 10.5, 9.5, 8, 13, 6.25, 16.25], ['C', 5.25, 18, 4.25, 19.5, 3, 20.75],
        ['C', 7, 20.75, 11.5, 18.75, 14.75, 15.75], ['C', 17.25, 13.5, 18.75, 11.25, 18.75, 9.5], ['C', 18.75, 7.75, 15, 6, 13.25, 7.25]), 'body'),
      L(rot(rr(13.5, 5.5, 7, 4, [1.5, 1.5, 2, 2]), 40, 17, 7.5), 'back'),
      S(line([18, 5.75], [19, 4], [20.25, 3.75]), 'back', 1.75),
      tilt(glint(10.75, 11.5, 2.75), 40, 10.75, 11.5),
    ],
  },
  'egg-fried': {
    zh: '煎蛋', key: 'circle', cat: 'food', words: ['煎蛋', '荷包蛋', '早餐', '鸡蛋', 'fried egg'],
    layers: [
      L(join(circ(9.5, 9.5, 7.5), circ(15.5, 13.5, 6.5), circ(10, 16, 6), circ(15, 8, 5)), 'body'),
      L(circ(12.5, 12.25, 4), 'back'),
      glint(4.75, 7.5, 3.5),
    ],
  },
  drumstick: {
    zh: '鸡腿', key: 'square', cat: 'food', words: ['鸡腿', '炸鸡', '烤鸡', '肉', 'drumstick'],
    layers: [
      L(join(rot(pill(12.25, 9, 3, 11.5), -45, 13.75, 14.75), circ(19.25, 16.75, 2.25), circ(16.75, 19.25, 2.25)), 'back'),
      L(rot(egg(10, 2.25, 17.25, 6.5), 135, 10, 10), 'body'),
      tilt(glint(5.5, 7, 3.5), 45, 6.1, 8.75),
    ],
  },
  'hot-dog': {
    zh: '热狗', key: 'square', cat: 'food', words: ['热狗', '香肠', '面包', '快餐', 'hot dog'],
    layers: [
      L(rot(pill(5, 4.25, 14, 8.25), -38), 'body'),
      L(rot(pill(1.75, 9, 20.5, 5.25), -38), 'back'),
      L(rot(rr(4, 12, 16, 6.5, [1, 1, 3.25, 3.25]), -38), 'body'),
      tilt(glint(6, 14, 3, false), -38, 7.5, 14.6),
    ],
  },
  sandwich: {
    zh: '三明治', key: 'square', cat: 'food', words: ['三明治', '吐司', '早餐', '轻食', 'sandwich'],
    layers: [
      L(lay(toastPts(4, 4, 16, 16, 4, 2.5, 1.5), 2.75), 'back'),
      L(lay(grow(toastPts(4, 4, 16, 16, 4, 2.5, 1.5), 1.2, 1, 3.6), -0.25), 'body'),
      L(lay(toastPts(4, 4, 16, 16, 4, 2.5, 1.5), -3.5), 'back'),
      L(lay(toastPts(6, 6, 12, 12, 2.75, 1.25, 1.25), -3.5), 'body'),
      tilt(glint(6.75, 6.5, 3, false), -12, 6.75, 6.5),
    ],
  },
  sushi: {
    zh: '寿司', key: 'wide', cat: 'food', words: ['寿司', '日料', '刺身', '三文鱼', 'sushi'],
    layers: [
      L(pill(3.5, 10, 17.75, 9), 'body'),
      L(poly([[2, 7.5], [21, 5], [22.5, 11.5], [3, 13]], [3, 3, 3, 3]), 'back'),
      S(line([9.5, 7.75], [8.5, 10.5]), 'paper'),
      S(line([14.5, 7.25], [13.5, 10]), 'paper'),
      glint(6, 14.75, 3, false),
    ],
  },
  shrimp: {
    zh: '虾', key: 'square', cat: 'food', words: ['虾', '大虾', '海鲜', '虾仁', 'shrimp'],
    layers: [
      S(join(line([5.25, 7.25], [3.75, 3.75]), line([7.25, 5.75], [7.75, 3.75])), 'back', 1.5),
      L(join(leaf(6.25, 18.25, 6, 3.5, -30), leaf(8.25, 19.25, 6, 3.5, 30), band(12.5, 12, 8.5, -150, 115, 6.5, 3.25)), 'back'),
      L(join(band(12.5, 12, 8.5, -150, -60, 6.5, 5.4, [1.5, 0, 0, 1]), band(12.5, 12, 8.5, -50, 20, 5.3, 4.4, [0, 0, 0, 0]), band(12.5, 12, 8.5, 30, 78, 4.3, 3.8, [0, 0, 0, 0])), 'body'),
      tilt(glint(9, 5.75, 3, false), -20, 10.5, 6.4),
    ],
  },
  croissant: {
    zh: '可颂', key: 'wide', cat: 'food', words: ['可颂', '牛角包', '面包', '早餐', 'croissant'],
    layers: [
      L(join(band(12, 15.75, 9.5, -200, -88, 1.5, 7, [0.75, 0, 0, 0.75]), band(12, 15.75, 9.5, -92, 20, 7, 1.5, [0, 0.75, 0.75, 0])), 'back'),
      L(join(band(12, 15.75, 10.5, -136, -88, 5.75, 8, [3, 0, 0, 1.5]), band(12, 15.75, 10.5, -92, -44, 8, 5.75, [0, 3, 1.5, 0])), 'body'),
      L(band(12, 15.75, 9.5, -186, -150, 3, 5, [1, 0, 0, 1]), 'body'),
      L(band(12, 15.75, 9.5, -30, 6, 5, 3, [0, 1, 1, 0]), 'body'),
      glint(8.75, 7.5, 3, false),
    ],
  },



  lollipop: {
    zh: '棒棒糖', key: 'portrait', cat: 'food', words: ['棒棒糖', '糖果', '甜食', '儿童', 'lollipop'],
    layers: [
      L(rr(11, 16, 2, 6, [0, 0, 1, 1]), 'back'),
      L(circ(12, 10, 8), 'body'),
      S(spiral(12, 10, 0.5, 4.25, 1.6, 90), 'deep'),
      tilt(glint(5.75, 6.75, 2.5), 35, 6.4, 8),
    ],
  },
  juice: {
    zh: '果汁', key: 'tall', cat: 'food', words: ['果汁', '橙汁', '饮料', '鲜榨', 'juice'],
    layers: [
      S(line([9.5, 10], [7.5, 3.25]), 'back', 2.25),
      L(circ(15.5, 8, 3.5), 'back'),
      L(poly([[5, 8], [17.5, 8], [16, 22], [6.5, 22]], [0.5, 0.5, 2.5, 2.5]), 'body'),
      glint(6.75, 10, 3),
    ],
  },
  'rice-bowl': {
    zh: '米饭', key: 'square', cat: 'food', words: ['米饭', '饭碗', '一碗饭', '主食', '吃饭', 'rice bowl'],
    layers: [
      L(join(circ(7.75, 12.5, 4), circ(12, 9.25, 5.25), circ(16.25, 12.5, 4)), 'body'),
      S(join(line([12.75, 9.5], [17.75, 3.875]), line([15.5, 10.5], [20.125, 5.25])), 'back', 1.75),
      L(join(raw(['M', 3, 13], ['L', 21, 13], ['C', 21, 17.25, 17, 19.75, 12, 19.75], ['C', 7, 19.75, 3, 17.25, 3, 13]), rr(8.5, 18.5, 7, 2.5, [0, 0, 1, 1])), 'back'),
      glint(5.5, 10.75, 2.5, false),
    ],
  },
  dumpling: {
    zh: '饺子', key: 'wide', cat: 'food', words: ['饺子', '水饺', '煎饺', '过年', '中餐', 'dumpling'],
    layers: [
      L(join(circ(6.25, 9.75, 2), circ(9, 7.75, 2.1), circ(12, 7, 2.1), circ(15, 7.75, 2.1), circ(17.75, 9.75, 2)), 'back', { sheen: false }),
      L(raw(['M', 2, 14.5], ['C', 4, 10, 7.75, 8.25, 12, 8.25], ['C', 16.25, 8.25, 20, 10, 22, 14.5], ['C', 19.5, 17.75, 16, 19, 12, 19], ['C', 8, 19, 4.5, 17.75, 2, 14.5]), 'body'),
      glint(6, 12.25, 3, false),
    ],
  },
  bao: {
    zh: '包子', key: 'landscape', cat: 'food', words: ['包子', '肉包', '馒头', '早餐', '中餐', 'bao'],
    layers: [
      L(join(ellipse(12, 13, 10, 7.5), rr(2, 13, 20, 6.5, [0, 0, 3, 3])), 'body'),
      L(join(rot(poly([[12, 5], [12.9, 11.75], [11.1, 11.75]], [0.25, 0.75, 0.75]), 58, 12, 5), rot(poly([[12, 5], [12.9, 11.75], [11.1, 11.75]], [0.25, 0.75, 0.75]), 20, 12, 5), rot(poly([[12, 5], [12.9, 11.75], [11.1, 11.75]], [0.25, 0.75, 0.75]), -20, 12, 5), rot(poly([[12, 5], [12.9, 11.75], [11.1, 11.75]], [0.25, 0.75, 0.75]), -58, 12, 5), ellipse(12, 5.25, 2.25, 1.5)), 'back', { sheen: false }),
      glint(4.75, 11, 3.5),
    ],
  },

  'hot-pot': {
    zh: '火锅', key: 'landscape', cat: 'food', words: ['火锅', '鸳鸯锅', '涮锅', '麻辣', '中餐', 'hot pot'],
    layers: [
      S(join(steam(9.25, 8.5, 4.875), steam(14.75, 8.5, 4.875)), 'back', 1.75),
      L(join(rr(2, 12.5, 4, 3.25, 1.25), rr(18, 12.5, 4, 3.25, 1.25)), 'back'),
      L(join(rr(4, 12, 16, 8, [0, 0, 4, 4]), ellipse(12, 12, 8, 4)), 'body'),
      L(ellipse(12, 11.75, 6.5, 2.75), 'back'),
      L(brothHalf(12, 11.75, 6.5, 2.75, 1.5), 'paper'),
      glint(5.5, 15.75, 2.5),
    ],
  },
  'bubble-tea': {
    zh: '奶茶', key: 'tall', cat: 'food', words: ['奶茶', '珍珠奶茶', '波霸', '饮料', 'bubble tea'],
    layers: [
      L(rot(pill(11.5, 1.75, 3, 10.25), 18, 13, 6.5), 'back'),
      L(poly([[5.5, 8], [18.5, 8], [17, 22], [7, 22]], [0, 0, 2.25, 2.25]), 'body'),
      L(rr(5, 6.75, 14, 2.75, 1.25), 'back'),
      L(join(circ(9.5, 19, 1.2), circ(12, 19.25, 1.2), circ(14.5, 19, 1.2), circ(10.75, 16.5, 1.2)), 'deep'),
      glint(7.25, 10.75, 3.5),
    ],
  },
  teacup: {
    zh: '茶', key: 'square', cat: 'food', words: ['茶', '茶杯', '喝茶', '绿茶', '中式', 'tea'],
    layers: [
      S(join(steam(10, 7.75, 3.875), steam(14.5, 7.75, 3.875)), 'back', 1.75),
      L(pill(3, 19, 18, 2), 'back'),
      L(raw(['M', 5, 9.5], ['L', 19, 9.5], ['C', 19, 15.75, 16.25, 19.5, 12, 19.5], ['C', 7.75, 19.5, 5, 15.75, 5, 9.5]), 'body'),
      L(leaf(13, 13.75, 5.5, 3, 40), 'paper'),
      glint(6.75, 11, 2.5),
    ],
  },
  chopsticks: {
    zh: '筷子', key: 'square', cat: 'food', words: ['筷子', '餐具', '中餐', '吃饭', 'chopsticks'],
    layers: [
      L(stick(9.25, 2.5, 21), 'back'),
      L(stick(14.75, 3.5, 22), 'body'),
      tilt(glint(14.1, 5.25, 4.5), 45),
    ],
  },
  wok: {
    zh: '炒锅', key: 'wide', cat: 'food', words: ['炒锅', '炒菜', '铁锅', '厨房', '中餐', 'wok'],
    layers: [
      L(join(rot(rr(5.25, 5.25, 3, 2.5, 0.75), -20, 6.75, 6.5), rot(rr(9.5, 5, 2.5, 2.5, 0.75), 25, 10.75, 6.25), rot(rr(12.75, 5.5, 3, 2.5, 0.75), -10, 14.25, 6.75)), 'body', { sheen: false }),
      L(join(pill(2, 9.5, 16, 2.5), rot(pill(15.5, 9.25, 6.5, 2.5), -14, 16, 10.5)), 'back'),
      L(raw(['M', 2.5, 11.5], ['L', 17.5, 11.5], ['C', 17.5, 16, 14.25, 19, 10, 19], ['C', 5.75, 19, 2.5, 16, 2.5, 11.5]), 'body'),
      glint(4.5, 12.75, 2.5, false),
    ],
  },
};
