// 节日与庆祝，以及一批补充的天气图标。规范见 SPEC.md。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

// 倾斜一层（釉光跟着物体倾斜时用）
const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });
// 把点序整理成顺时针（屏幕坐标），join 在一起的多边形必须同向
const cw = (pts) => {
  let s = 0;
  for (let i = 0; i < pts.length; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[(i + 1) % pts.length]; s += x0 * y1 - x1 * y0; }
  return s >= 0 ? pts : [...pts].reverse();
};
const pt = (cx, cy, r, deg) => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)];

// ---------- 与天气图标一致的几何（同 icons/weather.mjs） ----------
const cloud = (ox, oy, k = 1) => {
  const p = (x, y) => [ox + x * k, oy + y * k];
  const c = (x, y, r) => circ(...p(x, y), r * k);
  return {
    puff: c(14.5, 5, 5),
    main: join(c(8, 6.5, 5.5), pill(...p(0, 7), 20 * k, 7 * k)),
    get all() { return join(this.puff, this.main); },
  };
};
const sunRays = (cx, cy, rIn, rOut, w, n = 8, start = 0, skip = []) =>
  join(...Array.from({ length: n }, (_, i) => start + (360 / n) * i).filter((a) => !skip.includes(((a % 360) + 360) % 360))
    .map((a) => rot(poly([[cx + rIn, cy - w / 2], [cx + rOut, cy], [cx + rIn, cy + w / 2]], [0.6, 0.6, 0.6]), a, cx, cy)));
const crescent = (cx, cy, R, x2, y2, r) => {
  const dx = x2 - cx, dy = y2 - cy, d = Math.hypot(dx, dy);
  const phi = Math.atan2(dy, dx) * 180 / Math.PI;
  const alpha = Math.acos((R * R - r * r + d * d) / (2 * d * R)) * 180 / Math.PI;
  const a0 = phi + alpha, a1 = phi + 360 - alpha;
  const p = (a) => [cx + R * Math.cos(a * Math.PI / 180), cy + R * Math.sin(a * Math.PI / 180)];
  const ang = (q) => Math.atan2(q[1] - y2, q[0] - x2) * 180 / Math.PI;
  const s = ang(p(a1)), e = ang(p(a0)), m = phi + 180;
  const norm = (v) => ((v % 360) + 360) % 360;
  const sw = norm(e - s);
  const end = norm(m - s) < sw ? s + sw : s - (360 - sw);
  return raw(...arc(cx, cy, R, a0, a1).subs[0], ...arc(x2, y2, r, s, end).subs[0].slice(1));
};
// 水滴：尖头朝上，底部是半径 r 的圆
const drop = (cx, top, bottom, r) => {
  const cy = bottom - r, k = 0.5523 * r, h = cy - top;
  return raw(
    ['M', cx, top],
    ['C', cx + r * 0.3, top + h * 0.35, cx + r, cy - r * 0.75, cx + r, cy],
    ['C', cx + r, cy + k, cx + k, cy + r, cx, cy + r],
    ['C', cx - k, cy + r, cx - r, cy + k, cx - r, cy],
    ['C', cx - r, cy - r * 0.75, cx - r * 0.3, top + h * 0.35, cx, top],
  );
};
const streak = (x, y, len) => rot(pill(x, y, 2.25, len), 18, x + 1.125, y + len / 2);
const C = cloud(3.5, 3, 0.85); // 带雨、雪、雹的云：17×11.9，y 3..14.9
const Cg = (deg = -40) => tilt(glint(6.6, 7.25, 2.25, false), deg, 7.7, 7.85);

// 温度计：管身（主体）、液柱和底球（后片）。x0 为管身左边，level 为液柱顶端
const thermo = (x0, level) => [
  L(pill(x0, 3, 5, 13), 'body'),
  L(join(circ(x0 + 2.5, 17.5, 3.5), rr(x0 + 1.375, level, 2.25, 17.5 - level, [1.125, 1.125, 0, 0])), 'back'),
  glint(x0 + 0.75, 4.25, 2.25),
];

// 小火苗：圆角菱形
const flameDrop = (cx, top, h) => poly([[cx, top], [cx + h * 0.42, top + h * 0.62], [cx, top + h], [cx - h * 0.42, top + h * 0.62]], [0.5, h * 0.3, h * 0.3, h * 0.3]);
// 五角星
const star5 = (cx, cy, ro, ri, r = 0.5) => poly(Array.from({ length: 10 }, (_, i) => pt(cx, cy, i % 2 ? ri : ro, -90 + 36 * i)), r);
// 蛋形
const egg = (cx, top, bottom, hw) => {
  const mid = top + (bottom - top) * 0.58, k = hw * 0.55;
  return raw(['M', cx, top], ['C', cx + k, top, cx + hw, mid - (mid - top) * 0.5, cx + hw, mid], ['C', cx + hw, mid + (bottom - mid) * 0.55, cx + k, bottom, cx, bottom], ['C', cx - k, bottom, cx - hw, mid + (bottom - mid) * 0.55, cx - hw, mid], ['C', cx - hw, mid - (mid - top) * 0.5, cx - k, top, cx, top]);
};
// 心形：两个圆加一块菱形，d 控制大小（d = 7.456 时与 heart 图标同大）
const heart = (cx, c, d) => {
  const r = d / Math.SQRT2;
  return join(circ(cx - d / 2, c - d / 2, r), circ(cx + d / 2, c - d / 2, r), poly([[cx - d, c], [cx, c - d], [cx + d, c], [cx, c + d * 1.341]], [0, 0, 0, 1.5]));
};
// 环形扇区：外半径 ro 从 a0 到 a1，内半径 ri 从 b1 回到 b0（角度为度，顺时针）
const sector = (cx, cy, ro, ri, a0, a1, b0 = a0, b1 = a1) => raw(...arc(cx, cy, ro, a0, a1).subs[0], ...arc(cx, cy, ri, b1, b0).subs[0].map((c, i) => (i ? c : ['L', c[1], c[2]])));
// 三角面上的一条横带：apex 为顶点，a、b 为两条边的底端，在 y0..y1 之间截出四边形
const band = (apex, a, b, y0, y1) => {
  const at = (q, y) => [apex[0] + (q[0] - apex[0]) * (y - apex[1]) / (q[1] - apex[1]), y];
  return poly(cw([at(a, y0), at(b, y0), at(b, y1), at(a, y1)]), 0);
};
// 彩旗：绳子的弧度与挂在绳上的三角旗
const sag = (x) => 5.875 + (x - 2.875) * 0.25 + 1.5 * (1 - ((x - 12) / 9.125) ** 2);
const flag = (c, w, len) => poly([[c - w / 2, sag(c - w / 2)], [c + w / 2, sag(c + w / 2)], [c, sag(c) + len]], [0, 0, 0.75]);
// 锯齿线
const zigzag = (x0, x1, y, h, n) => line(...Array.from({ length: n + 1 }, (_, i) => [x0 + ((x1 - x0) * i) / n, y + (i % 2 ? -h / 2 : h / 2)]));
// 鞭炮（第三版）：挂在中线上的一节炮仗，side 为 -1（向左）或 1（向右），外端下垂 deg 度；(x, y) 为靠绳的一端
// cap > 0 时只画外端长 cap 的一段（纸封）
const cracker = (x, y, side, len, w, deg, cap = 0) => {
  const r = side < 0 ? [1.25, 0, 0, 1.25] : [0, 1.25, 1.25, 0], l = cap || len;
  return rot(rr(side < 0 ? x - len : x + len - l, y - w / 2, l, w, r), side * deg, x, y);
};
// 鞭炮：引线头上的火花
const fuseSpark = (cx, cy, R, r, n = 4) => poly(Array.from({ length: n * 2 }, (_, i) => pt(cx, cy, i % 2 ? r : R, -90 + (180 / n) * i)), 0.5);

export default {
  // ================= 节日与庆祝 =================
  'birthday-cake': {
    zh: '生日蛋糕', key: 'square', cat: 'celebration', words: ['生日蛋糕', '生日', '蛋糕', '蜡烛', 'birthday cake'],
    layers: [
      L(join(...[7.75, 12, 16.25].map((x) => rr(x - 0.75, 5.75, 1.5, 4.25, [0.5, 0.5, 0, 0]))), 'body', { sheen: false }),
      L(join(...[7.75, 12, 16.25].map((x) => flameDrop(x, 3, 3.25))), 'back', { sheen: false }),
      L(rr(5.5, 9.5, 13, 5.5, [2, 2, 0, 0]), 'back'),
      L(rr(3, 14.5, 18, 6.5, [1.5, 1.5, 3.25, 3.25]), 'body'),
      glint(5, 16.5, 4, false),
    ],
  },
  fireworks: {
    zh: '烟花', key: 'circle', cat: 'celebration', words: ['烟花', '烟火', '焰火', '跨年', '庆典', 'fireworks'],
    layers: [
      L(join(...[45, 135, 225, 315].map((a) => rot(pill(10.75, 3.5, 2.5, 5), a))), 'back'),
      L(join(...[0, 90, 180, 270].map((a) => rot(pill(10.625, 2, 2.75, 7), a))), 'body'),
      L(circ(12, 12, 1.75), 'back', { sheen: false }),
      glint(11.375, 3.25, 2.75),
    ],
  },
  'red-envelope': {
    zh: '红包', key: 'portrait', cat: 'celebration', words: ['红包', '利是', '压岁钱', '春节', 'red envelope'],
    layers: [
      L(rr(4, 2, 16, 20, 3.5), 'body'),
      L(join(rr(4, 2, 16, 7.5, [3.5, 3.5, 0, 0]), raw(['M', 4, 9], ['L', 20, 9], ['C', 17.5, 11.5, 14.8, 12.75, 12, 12.75], ['C', 9.2, 12.75, 6.5, 11.5, 4, 9])), 'back'),
      L(circ(12, 12.75, 2.25), 'paper'),
      glint(6.25, 14.5, 4),
    ],
  },
  'chinese-lantern': {
    zh: '灯笼', key: 'tall', cat: 'celebration', words: ['灯笼', '红灯笼', '元宵', '春节', 'chinese lantern'],
    layers: [
      L(pill(11, 2, 2, 3), 'back', { sheen: false }),
      L(ellipse(12, 11.75, 7, 6.25), 'body'),
      L(join(ellipse(12, 11.75, 3, 6.25), rr(8, 4, 8, 2.5, [1, 1, 0, 0]), rr(8, 17, 8, 2.5, [0, 0, 1, 1])), 'back'),
      L(poly([[11, 19], [13, 19], [14, 22], [10, 22]], [0, 0, 0.75, 0.75]), 'body', { sheen: false }),
      glint(6.5, 9.75, 3.5),
    ],
  },
  firecracker: {
    zh: '鞭炮', key: 'tall', cat: 'celebration', words: ['鞭炮', '爆竹', '挂鞭', '春节', '过年', 'firecracker'],
    layers: [
      S(raw(['M', 12, 16.5], ['C', 12, 18.5, 13, 19.5, 14.5, 19.75]), 'back', 1.5),
      L(fuseSpark(16, 19.75, 2.5, 1.05, 6), 'back', { sheen: false }),
      L(join(...[4, 9.75, 15.5].map((y) => cracker(12.75, y, -1, 7.25, 4, 16))), 'body'),
      L(join(...[6.875, 12.625].map((y) => cracker(11.25, y, 1, 7.25, 4, 16))), 'back'),
      L(join(...[4, 9.75, 15.5].map((y) => cracker(12.75, y, -1, 7.25, 4, 16, 1.75))), 'back'),
      L(join(...[6.875, 12.625].map((y) => cracker(11.25, y, 1, 7.25, 4, 16, 1.75))), 'body'),
      tilt(glint(8.25, 4.5, 2.5, false), -16, 8.25, 4.5),
    ],
  },
  mooncake: {
    zh: '月饼', key: 'circle', cat: 'celebration', words: ['月饼', '中秋', '中秋节', '团圆', 'mooncake'],
    layers: [
      L(join(circ(12, 12, 8.25), ...Array.from({ length: 12 }, (_, i) => circ(...pt(12, 12, 8.25, i * 30), 1.75))), 'back'),
      L(circ(12, 12, 7), 'body'),
      L(join(...[0, 90, 180, 270].map((a) => circ(...pt(12, 12, 1.75, a), 1.6))), 'back'),
      tilt(glint(5.75, 10.1, 2.5), 45, 6.375, 11.35),
    ],
  },
  zongzi: {
    zh: '粽子', key: 'square', cat: 'celebration', hue: 'mint', words: ['粽子', '端午', '端午节', '粽叶', 'zongzi'],
    layers: [
      L(poly([[10.75, 8], [12.5, 4.5], [16.5, 3], [14.25, 7.5]], [0.5, 1, 0.5, 0.5]), 'back'),
      L(poly([[11.75, 5.75], [22.25, 15.5], [14.5, 22]], [1.25, 2.5, 2.5]), 'back'),
      L(poly([[11.75, 5.75], [14.5, 22], [1.5, 18.75]], [1.25, 2.5, 2.5]), 'body'),
      L(poly([[8.75, 9.25], [12.2, 7.6], [12.65, 10.25], [7.1, 11.6]], 0), 'back'),
      L(poly([[14, 17.5], [20.3, 13.75], [21.35, 14.75], [14.25, 19.25]], 0), 'body'),
      S(line([7, 14], [13.3, 15.25], [17.5, 12.75]), 'paper', 1.75),
      tilt(glint(6.25, 17, 2.5, false), 14, 6.25, 17),
    ],
  },
  'dragon-boat': {
    zh: '龙舟', key: 'wide', cat: 'celebration', words: ['龙舟', '赛龙舟', '端午', '划船', 'dragon boat'],
    layers: [
      L(join(poly(cw([[1.5, 6.75], [5, 5], [8.5, 5.5], [8, 13], [4.25, 13], [4.5, 10.25], [1.75, 10], [4.25, 8.5]]), [0.75, 1.5, 1, 0, 0, 0.75, 0.75, 0.4]), poly(cw([[7.5, 6.5], [10.25, 5.5], [8, 9.5]]), [0.5, 0.6, 0.5])), 'back'),
      L(poly(cw([[17, 13], [20.5, 7], [22, 6.25], [21.75, 9], [20.5, 13]]), [0, 1, 0.75, 1, 0]), 'back'),
      L(poly([[2, 12.5], [22, 12.5], [19, 17.5], [5, 17.5]], [1, 1, 2.5, 2.5]), 'body'),
      S(join(line([11, 10.5], [8.75, 18.125]), line([15.5, 10.5], [13.25, 18.125])), 'back', 1.75),
      glint(5.5, 13.75, 3, false),
    ],
  },
  'christmas-tree': {
    zh: '圣诞树', key: 'tall', cat: 'celebration', words: ['圣诞树', '圣诞', '圣诞节', '节日', 'christmas tree'],
    layers: [
      L(rr(10, 17.5, 4, 4.5, [0, 0, 1.25, 1.25]), 'back'),
      L(join(
        poly([[12, 5], [16.75, 10.5], [7.25, 10.5]], [0.6, 1, 1]),
        poly([[12, 7.5], [18.75, 14.25], [5.25, 14.25]], [0.6, 1, 1]),
        poly([[12, 10.5], [20, 18.25], [4, 18.25]], [0.6, 1, 1]),
      ), 'body'),
      L(star5(12, 5.1, 3.25, 1.45), 'back', { sheen: false }),
      L(join(circ(9, 16, 1.2), circ(14.5, 12.5, 1.2)), 'paper'),
      tilt(glint(8.75, 11.5, 2.25), 40, 9.375, 12.625),
    ],
  },
  champagne: {
    zh: '香槟', key: 'tall', cat: 'celebration', words: ['香槟', '开香槟', '庆祝', '起泡酒', 'champagne'],
    layers: [
      L(join(rot(pill(6, 3, 2, 4), -35, 7, 5), rot(pill(16, 3, 2, 4), 35, 17, 5)), 'back', { sheen: false }),
      L(rr(10.5, 2, 3, 3, 1), 'back', { sheen: false }),
      L(poly([[10.25, 6.5], [13.75, 6.5], [13.75, 10.5], [18, 14.5], [18, 22], [6, 22], [6, 14.5], [10.25, 10.5]], [1, 1, 2, 2.5, 2.5, 2.5, 2.5, 2]), 'body'),
      L(rr(10.25, 6.5, 3.5, 4.5, [1, 1, 0, 0]), 'back'),
      L(rr(9.5, 15, 7, 4.5, 1.5), 'paper'),
      glint(7.25, 14.75, 3),
    ],
  },
  pumpkin: {
    zh: '南瓜灯', key: 'landscape', cat: 'celebration', words: ['南瓜灯', '南瓜', '万圣节', '鬼节', 'jack-o-lantern', 'halloween'],
    layers: [
      L(rot(rr(11, 4, 2.5, 4.5, [1, 1, 0, 0]), 12, 12.25, 8.5), 'back', { sheen: false }),
      L(join(ellipse(7.5, 13.5, 5.5, 6.5), ellipse(16.5, 13.5, 5.5, 6.5)), 'back'),
      L(ellipse(12, 13.25, 6.25, 6.75), 'body'),
      L(join(poly([[8.25, 13], [9.75, 10.5], [11, 13]], 0.5), poly([[13, 13], [14.25, 10.5], [15.75, 13]], 0.5), poly([[8.5, 15.25], [15.5, 15.25], [14.75, 17.25], [9.25, 17.25]], 0.75)), 'deep'),
      tilt(glint(7.75, 8.25, 2.25, false), -35, 8.875, 8.875),
    ],
  },
  'candy-cane': {
    zh: '拐杖糖', key: 'tall', cat: 'celebration', words: ['拐杖糖', '圣诞', '糖果', '圣诞节', 'candy cane'],
    layers: [
      S(join(line([7.25, 19.75], [7.25, 9]), arc(12, 9, 4.75, 180, 360), line([16.75, 9], [16.75, 10.75])), 'body', 4.5),
      L(join(
        ...[9, 12.75, 16.25].map((y) => poly([[5, y + 1.75], [9.5, y], [9.5, y + 1.75], [5, y + 3.5]], 0))
      ), 'back'),
      glint(5.75, 13.75, 2),
    ],
  },
  ornament: {
    zh: '彩球', key: 'portrait', cat: 'celebration', words: ['彩球', '圣诞球', '挂饰', '装饰', 'ornament'],
    layers: [
      S(arc(12, 4.5, 1.5, 180, 360), 'back', 1.75),
      L(circ(12, 14, 8), 'body'),
      L(rr(9.5, 4.25, 5, 2.75, [1, 1, 0, 0]), 'back'),
      S(zigzag(6.75, 17.25, 15, 2, 6), 'deep'),
      tilt(glint(6.25, 10.25, 3, false), -45, 7.75, 10.875),
    ],
  },
  wreath: {
    zh: '花环', key: 'circle', cat: 'celebration', words: ['花环', '圣诞花环', '花圈', '装饰', 'wreath'],
    layers: [
      L(join(...Array.from({ length: 12 }, (_, i) => circ(...pt(12, 11.75, 7.5, i * 30 + 15), 2.5))), 'back'),
      L(join(...Array.from({ length: 12 }, (_, i) => circ(...pt(12, 11.75, 6.75, i * 30), 2.25))), 'body'),
      L(join(poly(cw([[12, 18.25], [6.75, 15], [6.5, 21.75]]), 1), poly(cw([[12, 18.25], [17.25, 15], [17.5, 21.75]]), 1), circ(12, 18.25, 2)), 'back'),
      tilt(glint(5.25, 7.25, 2.5, false), -50, 6.5, 7.875),
    ],
  },
  'wedding-rings': {
    zh: '婚戒', key: 'landscape', cat: 'celebration', words: ['婚戒', '戒指', '结婚', '求婚', 'wedding rings'],
    layers: [
      S(arc(15.5, 13.625, 5, 0, 360), 'back', 2.75),
      S(arc(8.5, 13.625, 5, 0, 360), 'body', 2.75),
      S(arc(15.5, 13.625, 5, 100, 172), 'back', 2.75),
      L(poly([[6, 5.75], [7.25, 4], [9.75, 4], [11, 5.75], [8.5, 9]], [0.5, 0.5, 0.5, 0.5, 0.75]), 'back'),
      tilt(glint(3.96, 9.465, 2, false), -45, 4.96, 10.09),
    ],
  },
  'heart-arrow': {
    zh: '一箭穿心', key: 'square', cat: 'celebration', words: ['一箭穿心', '丘比特', '情人节', '爱情', 'heart arrow'],
    layers: [
      L(move(rot(join(pill(1.5, 11.25, 16, 2), poly(cw([[1, 9], [4, 9], [6.5, 12.25], [4, 15.5], [1, 15.5], [3.5, 12.25]]), [0.5, 0.5, 0.5, 0.5, 0.5, 0.5])), -45, 12.25, 12.25), 0, -1), 'back'),
      L(heart(12, 11.5, 5.5), 'body'),
      L(move(rot(poly([[19, 8.75], [24.25, 12.25], [19, 15.75]], [0.75, 0.75, 0.75]), -45, 12.25, 12.25), 0, -1), 'back'),
      tilt(glint(6.5, 7, 2.5), 40, 7.125, 8.25),
    ],
  },
  'disco-ball': {
    zh: '迪斯科球', key: 'portrait', cat: 'celebration', words: ['迪斯科球', '舞会', '派对', '夜店', 'disco ball'],
    layers: [
      S(line([12, 2.875], [12, 6.5]), 'back', 1.75),
      L(circ(12, 14, 8), 'back'),
      L(join(...[-2, -1, 0, 1, 2].flatMap((i) => [-2, -1, 0, 1, 2].map((j) => [12 + i * 3.25, 14 + j * 3.25]))
        .filter(([x, y]) => Math.hypot(Math.abs(x - 12) + 1.375, Math.abs(y - 14) + 1.375) <= 7.6)
        .map(([x, y]) => rr(x - 1.375, y - 1.375, 2.75, 2.75, 0.5))), 'body'),
      glint(7.6, 10.75, 3),
    ],
  },
  'party-hat': {
    zh: '派对帽', key: 'tall', cat: 'celebration', words: ['派对帽', '生日帽', '派对', '生日', 'party hat'],
    layers: [
      L(poly([[12, 5], [19.8, 22], [4.2, 22]], [1, 1.5, 1.5]), 'body'),
      L(join(...[0.48, 0.76].map((a) => {
        const Lp = (t) => [12 - 7 * t, 5 + 17 * t], Rp = (t) => [12 + 7 * t, 5 + 17 * t];
        return poly([Lp(a), Rp(a - 0.14), Rp(a), Lp(a + 0.14)], 0);
      })), 'back'),
      L(circ(12, 4.25, 2.25), 'back', { sheen: false }),
      tilt(glint(10.675, 9.6, 2), 22, 11.3, 10.6),
    ],
  },
  cheers: {
    zh: '干杯', key: 'square', cat: 'celebration', words: ['干杯', '碰杯', '庆祝', '聚会', 'cheers', 'toast'],
    layers: [
      ...((g) => [L(flip(g), 'back'), L(g, 'body')])(rot(join(rr(2.25, 3.25, 8, 10.25, [0.75, 0.75, 3.75, 3.75]), rr(5.5, 13, 1.5, 6, 0), rr(3.25, 18.75, 6, 2, 1)), 10, 6.25, 20)),
      tilt(glint(3.5, 5.5, 3.5), 10, 6.25, 20),
    ],
  },
  bunting: {
    zh: '彩旗', key: 'wide', cat: 'celebration', words: ['彩旗', '拉旗', '派对', '装饰', 'bunting'],
    layers: [
      S(line(...Array.from({ length: 13 }, (_, i) => { const x = 2.875 + (18.25 * i) / 12; return [x, sag(x)]; })), 'back', 1.75),
      L(join(...[5.25, 18.75].map((c) => flag(c, 5, 9.5))), 'body'),
      L(flag(12, 5, 9.5), 'back'),
      glint(4.625, sag(5.25) + 1, 2),
    ],
  },
  'easter-egg': {
    zh: '彩蛋', key: 'tall', cat: 'celebration', words: ['彩蛋', '复活节', '惊喜', '隐藏', 'easter egg'],
    layers: [
      L(egg(12, 2, 22, 7), 'back'),
      L(egg(11.4, 2.7, 20.6, 6.1), 'body'),
      S(join(zigzag(7.75, 15, 9.25, 1.75, 4), zigzag(7, 15.75, 16.25, 1.75, 5)), 'deep'),
      glint(6.75, 11.9, 1.75),
    ],
  },
  bow: {
    zh: '蝴蝶结', key: 'wide', cat: 'celebration', words: ['蝴蝶结', '缎带', '丝带', '礼物', 'bow', 'ribbon'],
    layers: [
      L(join(poly(cw([[10, 13], [11.5, 13.5], [9.75, 19.25], [7.25, 18.5]]), [0, 0, 0.5, 0.5]), poly(cw([[14, 13], [12.5, 13.5], [14.25, 19.25], [16.75, 18.5]]), [0, 0, 0.5, 0.5])), 'back'),
      L(join(poly(cw([[11, 10], [4.5, 4.6], [2, 6.25], [2, 15.5], [4.5, 17], [11, 14]]), [0, 2, 2, 2, 2, 0]), poly(cw([[13, 10], [19.5, 4.6], [22, 6.25], [22, 15.5], [19.5, 17], [13, 14]]), [0, 2, 2, 2, 2, 0])), 'body'),
      L(rr(9.75, 9.25, 4.5, 5.5, 1.75), 'back'),
      tilt(glint(3.5, 8.5, 3), 0, 4, 10),
    ],
  },

  // ================= 天气 =================
  haze: {
    zh: '雾霾', key: 'square', cat: 'weather', words: ['雾霾', '霾', '空气污染', 'PM2.5', 'haze'],
    layers: [
      L(circ(12, 9, 6), 'back'),
      L(join(pill(3, 10, 14.5, 2.75), pill(6.5, 14.25, 14.5, 2.75), pill(3, 18.5, 14.5, 2.75)), 'body'),
      glint(4.5, 10.75, 4, false),
    ],
  },
  'cloud-hail': {
    zh: '冰雹', key: 'square', cat: 'weather', words: ['冰雹', '雹子', '冰粒', '强对流', 'hail'],
    layers: [
      L(C.puff, 'back'),
      L(C.main, 'body'),
      L(join(circ(6.25, 18.25, 1.85), circ(12, 19.15, 1.85), circ(17.75, 18.25, 1.85)), 'back'),
      Cg(),
    ],
  },
  'cloud-drizzle': {
    zh: '小雨', key: 'square', cat: 'weather', words: ['小雨', '毛毛雨', '细雨', '零星小雨', 'drizzle'],
    layers: [
      L(join(streak(6, 14.25, 3), streak(11, 14.25, 3), streak(16, 14.25, 3), streak(8, 18.75, 2.25), streak(13, 18.75, 2.25)), 'back'),
      L(C.puff, 'back'),
      L(C.main, 'body'),
      Cg(),
    ],
  },
  hurricane: {
    zh: '台风', key: 'circle', cat: 'weather', words: ['台风', '飓风', '热带气旋', '风暴', 'hurricane', 'typhoon'],
    layers: [
      S(join(arc(15.75, 12, 8, 180, 300), arc(8.25, 12, 8, 0, 120)), 'back', 3.75),
      L(circ(12, 12, 5.25), 'body', { cut: [circ(12, 12, 2.25)] }),
      tilt(glint(8.26, 8.635, 2, false), -45, 9.26, 9.26),
    ],
  },
  'thermometer-sun': {
    zh: '高温', key: 'square', cat: 'weather', words: ['高温', '炎热', '酷暑', '气温', 'heat'],
    layers: [
      L(sunRays(16, 8.1, 3.5, 5.5, 2.5, 8, 22.5), 'back'),
      L(circ(16, 8.1, 2.5), 'body'),
      ...thermo(4, 7),
    ],
  },
  'thermometer-snowflake': {
    zh: '低温', key: 'square', cat: 'weather', words: ['低温', '寒冷', '严寒', '降温', 'cold'],
    layers: [
      L(join(pill(15.5, 3, 2, 10), rot(pill(15.5, 3, 2, 10), 60, 16.5, 8), rot(pill(15.5, 3, 2, 10), 120, 16.5, 8)), 'back'),
      ...thermo(4, 13),
    ],
  },
  windsock: {
    zh: '风向袋', key: 'square', cat: 'weather', words: ['风向袋', '风向', '风速', '机场', 'windsock'],
    layers: [
      L(rr(3, 3, 2, 18, 1), 'back'),
      L(join(...[[5, 9.5], [12.5, 15.5], [18.5, 21]].map(([a, b]) => {
        const top = (x) => 4 + (x - 5) * 0.19, bot = (x) => 11 - (x - 5) * 0.08;
        return poly([[a, top(a)], [b, top(b)], [b, bot(b)], [a, bot(a)]], b === 21 ? [0, 0.75, 0.75, 0] : 0);
      })), 'body'),
      L(join(...[[9.5, 12.5], [15.5, 18.5]].map(([a, b]) => {
        const top = (x) => 4 + (x - 5) * 0.19, bot = (x) => 11 - (x - 5) * 0.08;
        return poly([[a, top(a)], [b, top(b)], [b, bot(b)], [a, bot(a)]], 0);
      })), 'back'),
      glint(6, 5.5, 3),
    ],
  },
  humidity: {
    zh: '湿度', key: 'tall', cat: 'weather', words: ['湿度', '相对湿度', '潮湿', '加湿', 'humidity'],
    layers: [
      L(drop(12, 2, 22, 7), 'body'),
      L(join(circ(11, 14.25, 1.35), circ(15, 18.25, 1.35)), 'paper'),
      S(line([15, 13.75], [11, 18.75]), 'paper', 1.75),
      glint(7.25, 12.5, 3),
    ],
  },
  'sun-moon': {
    zh: '昼夜', key: 'square', cat: 'weather', words: ['昼夜', '日夜', '白天黑夜', '深浅色', 'day and night'],
    layers: [
      L(sunRays(9.75, 9.75, 5.25, 7.25, 2.75, 8, 0, [0, 45, 90]), 'back'),
      L(circ(9.75, 9.75, 4), 'body'),
      L(crescent(16, 16, 5, 13.5, 13.5, 4.25), 'body'),
      tilt(glint(7.25, 7.875, 2, false), -45, 8.25, 8.5),
    ],
  },
  'cloud-moon-rain': {
    zh: '夜间阵雨', key: 'square', cat: 'weather', words: ['夜间阵雨', '夜雨', '阵雨', '夜晚', 'night showers'],
    layers: [
      L(crescent(16, 8, 5, 19.5, 5.75, 4), 'back'),
      L(join(streak(6, 12, 9), streak(10.5, 12, 9), streak(15, 12, 7.5)), 'back'),
      L(cloud(3, 7.25, 0.7).all, 'body'),
      tilt(glint(5.75, 10.5, 2, false), -40, 6.75, 11.1),
    ],
  },
};
