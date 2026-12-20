// 文本排版补充与符号、数学。规范见 SPEC.md 第 1.1 节。
// 文本类沿用 text.mjs：横线是高 3 的胶囊，文字用主体，标记（箭头、加号、连线）用后片。
// 符号做成填充的面：笔画粗 3 到 4.5，主体是最重要的一笔，后片做背后或次要的一笔。
// 天生窄长的字形（!、§）填不满任何关键形状，按字形本身的比例画，用 allow 说明。
import { L, S, rr, pill, circ, poly, raw, rot, move, scale, flip, join, line, arc, glint } from '../kit.mjs';

const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });
// 以 (cx, cy) 为中心的釉光，deg 为倾斜角度
const gH = (cx, cy, len, deg = 0) => tilt(glint(cx - len / 2, cy - 0.625, len, false), deg, cx, cy);
const gV = (cx, cy, len, deg = 0) => tilt(glint(cx - 0.625, cy - len / 2, len), deg, cx, cy);
// 两点之间的胶囊，粗 w
const seg = ([x0, y0], [x1, y1], w) => {
  const len = Math.hypot(x1 - x0, y1 - y0) + w, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  return rot(pill(cx - len / 2, cy - w / 2, len, w), (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI, cx, cy);
};
const deg = (r) => (r * 180) / Math.PI;
const pt = (c, r, a) => [c[0] + r * Math.cos((a * Math.PI) / 180), c[1] + r * Math.sin((a * Math.PI) / 180)];
// 从点 p 到圆 (c, r) 的两个切点角度
const tangents = (p, c, r) => {
  const phi = deg(Math.atan2(p[1] - c[1], p[0] - c[0])), beta = deg(Math.acos(r / Math.hypot(p[0] - c[0], p[1] - c[1])));
  return [phi - beta, phi + beta];
};

// ---- 文本
const bar = (x, y, w, h = 3) => pill(x, y, w, h);

// 字母 A：一个整形，两腿之间从底部挖到横杠下沿，横杠上方挖出三角形的字怀。
// A = { x0, y0, w, h, s 腿宽（水平方向）, a 顶宽, bar 横杠顶边离字顶的距离, t 横杠粗 }
const aGlyph = ({ x0, y0, w, h, s, a, bar, t }, tone = 'body') => {
  const cx = x0 + w / 2, k = h - (h * (w / 2 - s)) / (w / 2 - a / 2);
  const inner = (y) => cx - ((y - y0 - k) / (h - k)) * (cx - x0 - s); // 左腿内沿
  const yt = y0 + bar, yb = yt + t;
  return L(poly(
    [[cx - a / 2, y0], [cx + a / 2, y0], [x0 + w, y0 + h], [x0 + w - s, y0 + h], [2 * cx - inner(yb), yb], [inner(yb), yb], [x0 + s, y0 + h], [x0, y0 + h]],
    [1.25, 1.25, 1, 1, 0.5, 0.5, 1, 1],
  ), tone, { cut: [poly([[cx, y0 + k], [2 * cx - inner(yt), yt], [inner(yt), yt]], [1.25, 0.5, 0.5])] });
};
// A 左腿上的釉光，顺着腿的斜度
const aGlint = ({ x0, y0, w, h, a }, len, at = 0.3) => {
  const cx = x0 + w / 2, lean = cx - a / 2 - x0, th = Math.atan(lean / h);
  const y = y0 + at * h + len / 2, xo = cx - a / 2 - (lean * (y - y0)) / h;
  return gV(xo + 1.5 / Math.cos(th), y, len, deg(th));
};

// 数字（标题级别）：笔画 2.5，放在 x 13.5..21
const NW = 2.5;
const two = () => {
  const c = [17.25, 10.85], r = 2.25;
  const end = pt(c, r, 340);
  return join(arc(c[0], c[1], r, 195, 340), line(end, [14.85, 19.75], [19.9, 19.75]));
};
const three = () => {
  const r1 = 2.3, r2 = 2.7, cx = 17.1;
  const c1 = [cx, 8.5 + NW / 2 + r1], c2 = [cx, 21 - NW / 2 - r2];
  return join(arc(c1[0], c1[1], r1, 205, 450), arc(c2[0], c2[1], r2, 270, 515));
};
// H：两根竖干（主体）加横杠（后片），宽 3..12
const letterH = () => [
  L(rr(5.5, 10.25, 4, 3.5, 0), 'back'),
  L(join(rr(3, 3, 3, 18, 1.25), rr(9, 3, 3, 18, 1.25)), 'body'),
];

// 小写 a：圆环加右侧竖干，笔画 2.5
const smallA = (cx, cy, r) => S(join(circ(cx, cy, r), line([cx + r, cy - r + 0.25], [cx + r, cy + r - 0.25])), 'back', 2.5);

// 双向箭头：横向放在 y=cy，从 x0 到 x1
const hArrow = (x0, x1, cy, shaft = 2.5, head = 4.5, half = 3) => join(
  rr(x0 + head - 0.5, cy - shaft / 2, x1 - x0 - 2 * head + 1, shaft, 0),
  poly([[x0, cy], [x0 + head, cy - half], [x0 + head, cy + half]], 0.75),
  poly([[x1, cy], [x1 - head, cy + half], [x1 - head, cy - half]], 0.75),
);
const vArrow = (y0, y1, cx, shaft = 2.5, head = 4.5, half = 3) => join(
  rr(cx - shaft / 2, y0 + head - 0.5, shaft, y1 - y0 - 2 * head + 1, 0),
  poly([[cx, y0], [cx + half, y0 + head], [cx - half, y0 + head]], 0.75),
  poly([[cx, y1], [cx - half, y1 - head], [cx + half, y1 - head]], 0.75),
);

const A_SPACING = { x0: 6, y0: 3, w: 12, h: 11, s: 3, a: 3, bar: 7.25, t: 2 };
const A_BASE = { x0: 6, y0: 3, w: 12, h: 15.75, s: 3.25, a: 3, bar: 10.5, t: 2.25 };
const A_CASE = { x0: 3, y0: 3, w: 10.5, h: 18, s: 3, a: 3, bar: 11.7, t: 2.75 };
const A_DROP = { x0: 3, y0: 3, w: 9.5, h: 13, s: 3, a: 2.5, bar: 9.5, t: 2.25 };
const A_COLOR = { x0: 3, y0: 3, w: 11, h: 13.5, s: 3.25, a: 3, bar: 8.75, t: 2.25 };

// ---- 符号
// 积分号：先画竖直的 ∫（竖干 x=12，上钩圆心在右上、下钩是它的中心对称），再整体右倾，最后缩放进 tall
const INT = { w: 3.25, r: 3, half: 4.5, ball: 2.1, lean: 14, sx: 0.78, sy: 1.22 };
const integralLayers = () => {
  const { w, r, half, ball, lean, sx, sy } = INT;
  const fit = (shape) => scale(rot(shape, lean), sx, 12, 12, sy);
  const hookT = arc(12 + r, 12 - half, r, 180, 330), endT = pt([12 + r, 12 - half], r, 330);
  const stroke = join(line([12, 12 + half], [12, 12 - half]), hookT, rot(hookT, 180));
  const balls = join(circ(...endT, ball), circ(24 - endT[0], 24 - endT[1], ball));
  return [
    S(fit(stroke), 'body', w),
    L(fit(balls), 'back'),
    // 釉光顺着竖干，取竖干上 y=10.25 的点
    (() => {
      const dx = Math.sin((lean * Math.PI) / 180) * sx, dy = Math.cos((lean * Math.PI) / 180) * sy, t = 1.75 / dy;
      return gV(12 + dx * t, 12 - 1.75, 3.5, deg(Math.atan2(dx, dy)));
    })(),
  ];
};
// 无穷：两个圆环，中间交叉。主体是一笔连下来的环与一条斜线，后片是压在下面的另一条斜线
const INF = { w: 3, r: 3.4, h: 0 }; // 线宽、环半径、环直边的一半
const infinity = () => {
  const { r, h, w } = INF, xL = 2 + w / 2 + r, P = [12, 12];
  const cT = [xL, 12 - h], cB = [xL, 12 + h];
  const aT = tangents(P, cT, r)[0]; // 左环上弧的切点（偏上）
  const tT = pt(cT, r, aT), tB = [tT[0], 24 - tT[1]];
  const aB = -aT;
  const rB = [24 - tT[0], 24 - tT[1]], rT = [24 - tB[0], 24 - tB[1]]; // 右环下、上切点（与左环中心对称）
  const front = join(
    arc(cB[0], cB[1], r, aB, 180), line([xL - r, 12 + h], [xL - r, 12 - h]), arc(cT[0], cT[1], r, 180, aT + 360),
    line(tT, rB),
    arc(24 - cB[0], cB[1], r, 180 - aB, 0), line([24 - xL + r, 12 + h], [24 - xL + r, 12 - h]), arc(24 - cT[0], cT[1], r, 360, 180 - aT),
  );
  return { front, back: line(tB, rT) };
};

// 和号 &：上环、下碗、右上的短臂是主体，一笔斜下的尾巴是后片
const ampersand = () => {
  const w = 3, loop = [11, 6.4], r1 = 2.9, bowl = [10.1, 16.6], r2 = 3.9;
  const tail = [17.9, 20.4];
  const aTail = tangents(tail, loop, r1)[1]; // 上环左侧的切点
  // 上环右侧到下碗左侧的内公切线
  const D = [loop[0] - bowl[0], loop[1] - bowl[1]], d = Math.hypot(...D), psi = Math.atan2(D[1], D[0]);
  const t = psi - Math.acos((r1 + r2) / d);
  const n = [Math.cos(t), Math.sin(t)];
  const T1 = [loop[0] - r1 * n[0], loop[1] - r1 * n[1]], T2 = [bowl[0] + r2 * n[0], bowl[1] + r2 * n[1]];
  const a1 = deg(Math.atan2(T1[1] - loop[1], T1[0] - loop[0])), a2 = deg(Math.atan2(T2[1] - bowl[1], T2[0] - bowl[0]));
  const armFrom = pt(bowl, r2, -25);
  return {
    front: join(arc(loop[0], loop[1], r1, aTail, a1 + 360), line(T1, T2), arc(bowl[0], bowl[1], r2, a2 + 360, -25), line(armFrom, [17.5, 12.75])),
    back: line(pt(loop, r1, aTail), tail),
    w,
  };
};

// 章节符 §：两个 S 交叠，中间合成一个环
// w 为线宽，dy 为两个 S 上下错开的距离；r 由总高 20 推出
const SEC = { w: 2.75, dy: 4.25 };
const SEC_R = (20 - SEC.w - SEC.dy) / 4;
const sectionS = () => {
  const r = SEC_R, c1 = [12, 2 + SEC.w / 2 + r], c2 = [12, c1[1] + 2 * r];
  return join(arc(c1[0], c1[1], r, 345, 90), arc(c2[0], c2[1], r, 270, 500));
};

// 太极：左半边（主体）由大圆左半、上小圆右半、下小圆左半围成
const yinPart = () => {
  const a = arc(12, 12, 10, 270, 90).subs[0];
  const b = arc(12, 17, 5, 90, 270).subs[0];
  const c = arc(12, 7, 5, 90, -90).subs[0];
  return raw(...a, ...b.slice(1), ...c.slice(1));
};

export default {
  // ---------------- 文本 ----------------
  subscript: {
    zh: '下标', key: 'square', cat: 'text', words: ['下标', '脚注', '化学式', '角标', 'subscript'],
    layers: [
      L(join(rot(pill(9 - 7.4, 9 - 1.875, 14.8, 3.75), 45, 9, 9), rot(pill(9 - 7.4, 9 - 1.875, 14.8, 3.75), -45, 9, 9)), 'body'),
      S(join(arc(18.25, 16.15, 1.9, 200, 350), line([20.12, 15.82], [16.5, 20], [20, 20])), 'back', 2),
      tilt(glint(5.375, 4.5, 3), -45, 6, 6),
    ],
  },
  'letter-spacing': {
    zh: '字间距', key: 'square', cat: 'text', words: ['字间距', '字距', '间距', '排版', 'letter spacing', 'tracking'],
    layers: [
      aGlyph(A_SPACING),
      L(hArrow(2.4, 21.6, 18.25, 2.5, 4.5, 2.75), 'back'),
      aGlint(A_SPACING, 2.5, 0.25),
    ],
  },
  'line-height': {
    zh: '行高', key: 'square', cat: 'text', words: ['行高', '行距', '行间距', '排版', 'line height', 'leading'],
    layers: [
      L(join(bar(11.5, 4, 9.5), bar(11.5, 10.5, 9.5), bar(11.5, 17, 9.5)), 'body'),
      L(vArrow(3, 21, 6.25, 2.5, 4.5, 3.5), 'back'),
      gH(15, 5.5, 4),
    ],
  },
  // 基线：A 站在一条通栏的虚线上（排版参考线），和文字颜色的实心色块区分
  baseline: {
    zh: '基线', key: 'square', cat: 'text', words: ['基线', '文字基线', '对齐', '排版', 'baseline'],
    layers: [
      L(join(pill(3, 18.75, 4.75, 2.25), pill(9.625, 18.75, 4.75, 2.25), pill(16.25, 18.75, 4.75, 2.25)), 'back'),
      aGlyph(A_BASE),
      aGlint(A_BASE, 3.5),
    ],
  },
  'list-plus': {
    zh: '添加列表项', key: 'square', cat: 'text', words: ['添加列表项', '新增条目', '列表', '添加', 'list plus', 'add item'],
    layers: [
      L(join(bar(3, 3, 18), bar(3, 8, 18), bar(3, 13, 8.5), bar(3, 18, 8.5)), 'body'),
      L(join(pill(13.5, 15.75, 7.5, 3), pill(15.75, 13.5, 3, 7.5)), 'back'),
      gH(8, 4.5, 5),
    ],
  },
  'list-tree': {
    zh: '树形列表', key: 'square', cat: 'text', words: ['树形列表', '层级', '大纲', '目录树', 'list tree', 'tree view'],
    layers: [
      S(join(line([5.25, 7], [5.25, 18.75], [10, 18.75]), line([5.25, 12], [10, 12])), 'back', 2),
      L(join(circ(5.25, 5.25, 2.25), circ(11.25, 12, 2.25), circ(11.25, 18.75, 2.25)), 'back'),
      L(join(bar(9.5, 3.75, 11.5), bar(15, 10.5, 6), bar(15, 17.25, 6)), 'body'),
      gH(14, 5.25, 4),
    ],
  },
  'case-sensitive': {
    zh: '区分大小写', key: 'square', cat: 'text', words: ['区分大小写', '大小写', '字母', '匹配', 'case sensitive', 'Aa'],
    layers: [
      aGlyph(A_CASE),
      smallA(17.75, 17.5, 2.25),
      aGlint(A_CASE, 4),
    ],
  },
  'text-select': {
    zh: '选中文本', key: 'square', cat: 'text', words: ['选中文本', '选择', '高亮', '划选', 'text select', 'selection'],
    layers: [
      L(rr(3, 8.5, 14.5, 7, 2), 'back'),
      L(pill(5, 10.5, 9.5, 3), 'paper'),
      L(join(bar(3, 3, 9.5), bar(3, 18, 9.5), rr(16.25, 4, 2.5, 16, 0), pill(14.25, 3, 6.5, 2.5), pill(14.25, 18.5, 6.5, 2.5)), 'body'),
      gH(6.5, 4.5, 4),
    ],
  },
  'text-search': {
    zh: '查找文本', key: 'square', cat: 'text', words: ['查找文本', '查找', '搜索文字', '检索', 'find text', 'text search'],
    layers: [
      L(join(bar(3, 3, 18), bar(3, 8, 7.25), bar(3, 13, 5.25), bar(3, 18, 5.25)), 'body'),
      L(join(circ(14.75, 14.75, 5.25), seg([14.75, 14.75], [19.6, 19.6], 3.5)), 'back'),
      L(circ(14.75, 14.75, 3.5), 'body'),
      gH(8, 4.5, 5),
    ],
  },
  'heading-2': {
    zh: '二级标题', key: 'square', cat: 'text', words: ['二级标题', '标题二', '小标题', 'heading 2', 'h2'],
    layers: [...letterH(), S(two(), 'back', NW), glint(3.875, 5, 4)],
  },
  'heading-3': {
    zh: '三级标题', key: 'square', cat: 'text', words: ['三级标题', '标题三', '小标题', 'heading 3', 'h3'],
    layers: [...letterH(), S(three(), 'back', NW), glint(3.875, 5, 4)],
  },
  'drop-cap': {
    zh: '首字下沉', key: 'square', cat: 'text', words: ['首字下沉', '首字放大', '段落', '排版', 'drop cap'],
    layers: [
      L(join(bar(14, 3, 7), bar(14, 8, 7), bar(14, 13, 7), bar(3, 18, 18)), 'body'),
      aGlyph(A_DROP, 'back'),
      gH(16.5, 4.5, 2.5),
    ],
  },
  // 文字颜色：左上一个 A，压在右下一块横放的调色板上（腰子形，右下有拇指缺口），板上露出三团颜料。
  // 颜色靠调色板表达，不画笔和刷子（会认成编辑、签字）
  'text-color': {
    zh: '文字颜色', key: 'square', cat: 'text', words: ['文字颜色', '字体颜色', '颜色', '着色', 'text color', 'font color'],
    layers: [
      L(raw(['M', 14.25, 10], ['C', 18.3, 10, 21, 12.2, 21, 14.6], ['C', 21, 16.1, 20, 16.7, 18.9, 16.7],
        ['C', 17.6, 16.7, 17.1, 17.7, 17.5, 18.7], ['C', 17.9, 19.9, 16.9, 21, 13.75, 21], ['C', 8.4, 21, 5, 19, 5, 16.25],
        ['C', 5, 14, 7.5, 12.6, 10, 12.4], ['C', 11, 11, 12.4, 10, 14.25, 10]), 'back'),
      aGlyph(A_COLOR),
      L(join(circ(15.6, 13, 1.25), circ(12.5, 18.4, 1.2)), 'paper'),
      L(circ(18.6, 13.9, 1.2), 'deep'),
      aGlint(A_COLOR, 3.5),
    ],
  },

  // ---------------- 符号与数学 ----------------
  equal: {
    zh: '等于', key: 'wide', cat: 'symbols', words: ['等于', '等号', '相等', '计算', 'equal', 'equals'],
    layers: [
      L(pill(2, 14.25, 20, 4.75), 'back'),
      L(pill(2, 5, 20, 4.75), 'body'),
      gH(5.5, 6.75, 3.5),
    ],
  },
  'not-equal': {
    zh: '不等于', key: 'square', cat: 'symbols', words: ['不等于', '不等号', '不相等', '比较', 'not equal'],
    layers: [
      L(join(pill(3, 6.25, 18, 4), pill(3, 13.75, 18, 4)), 'back'),
      L(seg([15.75, 5], [8.25, 19], 4), 'body'),
      gV(14.5, 7.25, 2.5, 28.2),
    ],
  },
  divide: {
    zh: '除号', key: 'square', cat: 'symbols', words: ['除号', '除以', '除法', '计算', 'divide', 'division'],
    layers: [
      L(join(circ(12, 5.5, 2.5), circ(12, 18.5, 2.5)), 'back'),
      L(pill(3, 9.75, 18, 4.5), 'body'),
      gH(6, 11.2, 3),
    ],
  },
  'plus-minus': {
    zh: '正负', key: 'square', cat: 'symbols', words: ['正负', '加减', '误差', '正负号', 'plus minus'],
    layers: [
      L(pill(3, 17.25, 18, 3.75), 'back'),
      L(join(pill(3, 7.375, 18, 3.75), pill(10.125, 3, 3.75, 12.5)), 'body'),
      gH(6, 8.95, 3),
    ],
  },
  infinity: {
    zh: '无穷', key: 'wide', cat: 'symbols', words: ['无穷', '无限', '无穷大', '循环', 'infinity'],
    allow: { keyline: '∞ 由两个圆环组成，宽 20 高约 10；拉高成竖长的环就不像 ∞ 了' },
    layers: (() => {
      const { front, back } = infinity();
      return [S(back, 'back', INF.w), S(front, 'body', INF.w), gV(3.5, 12, 2.5)];
    })(),
  },
  function: {
    zh: '函数', key: 'square', cat: 'symbols', words: ['函数', '公式', '计算', 'fx', 'function'],
    layers: [
      L(pill(7, 9.25, 10.5, 3), 'back'),
      S(rot(join(arc(15.5, 7.1, 3.5, 330, 180), line([12, 7.1], [12, 16.9]), arc(8.5, 16.9, 3.5, 0, 150)), 12, 12, 12), 'body', 3),
      gV(12.83, 8.4, 2.5, 12),
    ],
  },
  radical: {
    zh: '根号', key: 'square', cat: 'symbols', words: ['根号', '平方根', '开方', '数学', 'radical', 'square root'],
    layers: [
      S(line([4.5, 13.5], [8, 19.5]), 'back', 3),
      S(line([8, 19.5], [13, 4.5], [19.5, 4.5]), 'body', 3),
      gV(10.5, 12, 3, 18.4),
    ],
  },
  lambda: {
    zh: 'λ', key: 'square', cat: 'symbols', words: ['兰姆达', '拉姆达', '函数', '希腊字母', 'lambda'],
    layers: [
      L(poly([[10, 10.5], [12.75, 14.5], [7.75, 21], [3, 21]], [0.5, 0.5, 1.25, 1.25]), 'back'),
      L(poly([[3, 3], [8.5, 3], [21.9, 21], [17.15, 21], [6.25, 6.25], [3, 6.25]], [1.25, 2, 1.25, 1.25, 1.5, 1.25]), 'body'),
      gV(10.6, 9.5, 3, -34.8),
    ],
  },
  omega: {
    zh: 'Ω', key: 'square', cat: 'symbols', words: ['欧米伽', '欧姆', '电阻', '希腊字母', 'omega', 'ohm'],
    layers: [
      S(join(line([9.25, 19], pt([12, 10.75], 6.25, 130)), arc(12, 10.75, 6.25, 130, 410), line(pt([12, 10.75], 6.25, 50), [14.75, 19])), 'body', 3.5),
      L(join(pill(3, 17.5, 7.5, 3.5), pill(13.5, 17.5, 7.5, 3.5)), 'back'),
      gV(6.25, 9.25, 3, 22),
    ],
  },
  approximately: {
    zh: '约等于', key: 'wide', cat: 'symbols', words: ['约等于', '近似', '大约', '估算', 'approximately'],
    layers: (() => {
      const w = 3.5, th = 45, r = (20 - w) / (4 * Math.sin((th * Math.PI) / 180));
      const amp = 2 * r * (1 - Math.cos((th * Math.PI) / 180));
      const wave = (yc) => {
        const k = r * Math.cos((th * Math.PI) / 180), x1 = 2 + w / 2 + r * Math.sin((th * Math.PI) / 180);
        const x2 = x1 + 2 * r * Math.sin((th * Math.PI) / 180);
        return join(arc(x1, yc + k, r, 270 - th, 270 + th), arc(x2, yc - k, r, 90 + th, 90 - th));
      };
      const y1 = 5 + w / 2 + amp / 2, y2 = 19 - w / 2 - amp / 2;
      return [S(wave(y2), 'back', w), S(wave(y1), 'body', w), gH(2 + w / 2 + r * Math.sin((th * Math.PI) / 180), y1 + r * Math.cos((th * Math.PI) / 180) - r, 3)];
    })(),
  },
  'greater-than': {
    zh: '大于', key: 'square', cat: 'symbols', words: ['大于', '大于号', '比较', '右尖括号', 'greater than'],
    layers: [
      L(seg([5.25, 18.75], [18.75, 12], 4.5), 'back'),
      L(seg([5.25, 5.25], [18.75, 12], 4.5), 'body'),
      gH(8.5, 7, 3.5, 26.6),
    ],
  },
  'less-than': {
    zh: '小于', key: 'square', cat: 'symbols', words: ['小于', '小于号', '比较', '左尖括号', 'less than'],
    layers: [
      L(flip(seg([5.25, 18.75], [18.75, 12], 4.5)), 'back'),
      L(flip(seg([5.25, 5.25], [18.75, 12], 4.5)), 'body'),
      gH(15.5, 7, 3.5, -26.6),
    ],
  },
  parentheses: {
    zh: '括号', key: 'square', cat: 'symbols', words: ['括号', '圆括号', '小括号', '分组', 'parentheses'],
    layers: [
      S(flip(arc(14.25, 12, 9.5, 132, 228)), 'back', 3.5),
      S(arc(14.25, 12, 9.5, 132, 228), 'body', 3.5),
      gV(5.1, 10, 3, 8),
    ],
  },
  asterisk: {
    zh: '星号', key: 'square', cat: 'symbols', words: ['星号', '必填', '备注', '通配符', 'asterisk'],
    layers: [
      L(join(rot(pill(9.75, 2.5, 4.5, 19), 60), rot(pill(9.75, 2.5, 4.5, 19), -60)), 'back'),
      L(pill(9.75, 2.5, 4.5, 19), 'body'),
      gV(11.375, 6, 3),
    ],
  },
  ampersand: {
    zh: '和号', key: 'tall', cat: 'symbols', words: ['和号', '与', '并且', '连接符', 'ampersand', 'and'],
    layers: (() => {
      const { front, back, w } = ampersand();
      return [S(back, 'back', w), S(front, 'body', w), gV(6.2, 16.3, 2.5, 0)];
    })(),
  },
  'question-mark': {
    zh: '问号', key: 'tall', cat: 'symbols', words: ['问号', '疑问', '帮助', '未知', 'question mark'],
    layers: [
      S(join(arc(12, 8.5, 4.75, 180, 400), line(pt([12, 8.5], 4.75, 40), [12, 12.75], [12, 14])), 'body', 3.5),
      L(circ(12, 19.75, 2.25), 'back'),
      gV(7.25, 8, 2.5, 15),
    ],
  },
  'exclamation-mark': {
    zh: '感叹号', key: 'tall', cat: 'symbols', words: ['感叹号', '惊叹号', '注意', '提醒', 'exclamation mark'],
    allow: { keyline: '感叹号是一笔竖画加一个点，宽度只有 6，按字形比例画在 tall 的高度里' },
    layers: [
      L(poly([[9, 2], [15, 2], [14, 15.5], [10, 15.5]], [2.5, 2.5, 1.75, 1.75]), 'body'),
      L(circ(12, 19.25, 2.75), 'back'),
      gV(10.75, 5.75, 3.5, -3.7),
    ],
  },
  copyright: {
    zh: '版权', key: 'circle', cat: 'symbols', words: ['版权', '版权所有', '著作权', '版权声明', 'copyright'],
    layers: [
      S(arc(12, 12, 3.75, 45, 315), 'back', 3),
      L(circ(12, 12, 10), 'body', { cut: [circ(12, 12, 7.25)] }),
      gH(5.9, 5.9, 2.5, -45),
    ],
  },
  section: {
    zh: '章节符', key: 'tall', cat: 'symbols', words: ['章节符', '条款', '段落', '法律条文', 'section'],
    allow: { keyline: '§ 是两个交叠的 S，宽约为高的一半，按字形比例画在 tall 的高度里' },
    layers: [
      S(rot(sectionS(), 180), 'back', SEC.w),
      S(sectionS(), 'body', SEC.w),
      gV(12 - SEC_R, 2 + SEC.w / 2 + SEC_R, 2, 0),
    ],
  },
  // 积分 ∫：斜着的一笔，上钩向右、下钩向左，两头收成圆点，整体中心对称（转 180° 不变），和字母 J、拐杖区分
  integral: {
    zh: '积分', key: 'tall', cat: 'symbols', words: ['积分', '微积分', '数学', '求积', 'integral'],
    layers: integralLayers(),
  },
  peace: {
    zh: '和平', key: 'circle', cat: 'symbols', words: ['和平', '反战', '和平标志', '友爱', 'peace'],
    layers: [
      S(join(line([12, 3.5], [12, 20.5]), line([12, 13], [6, 18]), line([12, 13], [18, 18])), 'back', 2.75),
      L(circ(12, 12, 10), 'body', { cut: [circ(12, 12, 7.25)] }),
      gH(5.9, 5.9, 2.5, -45),
    ],
  },
  'yin-yang': {
    zh: '太极', key: 'circle', cat: 'symbols', words: ['太极', '阴阳', '平衡', '道', 'yin yang'],
    layers: [
      L(circ(12, 12, 10), 'back'),
      L(yinPart(), 'body'),
      L(circ(12, 7, 1.75), 'back', { sheen: false }),
      L(circ(12, 17, 1.75), 'body', { sheen: false }),
      gH(5.9, 6.5, 3, -50),
    ],
  },
  'gender-male': {
    zh: '男性', key: 'square', cat: 'symbols', words: ['男性', '男', '雄性', '性别', 'male'],
    layers: [
      L(join(seg([10, 14], [18, 6], 3), poly([[11.75, 3], [21, 3], [21, 12.25]], [1, 1.25, 1])), 'back'),
      L(circ(9.75, 14.25, 6.75), 'body', { cut: [circ(9.75, 14.25, 4)] }),
      gH(5.95, 10.45, 2.5, -45),
    ],
  },
  'gender-female': {
    zh: '女性', key: 'tall', cat: 'symbols', words: ['女性', '女', '雌性', '性别', 'female'],
    layers: [
      L(join(rr(10.5, 14, 3, 8, [0, 0, 1.5, 1.5]), pill(7, 16.75, 10, 3)), 'back'),
      L(circ(12, 8.75, 6.75), 'body', { cut: [circ(12, 8.75, 4)] }),
      gH(8.2, 4.95, 2.5, -45),
    ],
  },
};
