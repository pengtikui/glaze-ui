// 基础几何与补充图表。规范见 SPEC.md。
// 平面形状统一画成一块有厚度的板：后片是完整轮廓，主体是以顶端为锚点缩小 0.875 的同一形状，
// 后片在两侧和底部露出一圈由薄到厚的边。立体形状用主体做受光面、后片做背光面或顶面。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, join, line, arc, glint } from '../kit.mjs';

const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });
// 以 (cx, cy) 为中心、与水平方向成 deg 度的釉光
const glintAt = (cx, cy, len, deg) => tilt(glint(cx - len / 2, cy - 0.625, len, false), deg, cx, cy);

// 逐点变换形状
const mapPts = (shape, f) => ({
  ...shape,
  subs: shape.subs.map((seg) => seg.map((c) => {
    const out = [c[0]];
    for (let i = 1; i < c.length; i += 2) out.push(...f(c[i], c[i + 1]));
    return out;
  })),
});
// 以 (ax, ay) 为锚点等比缩放
const scaleAt = (shape, k, ax, ay) => mapPts(shape, (x, y) => [ax + (x - ax) * k, ay + (y - ay) * k]);

// 板：后片是完整形状，主体以顶端 (ax, ay) 为锚点缩小
const K = 0.875;
const slab = (shape, ax, ay, k = K) => [L(shape, 'back'), L(scaleAt(shape, k, ax, ay), 'body')];

// 椭圆弧（不闭合），角度同 arc
const earc = (cx, cy, rx, ry, a0, a1) => mapPts(arc(0, 0, 1, a0, a1), (x, y) => [cx + x * rx, cy + y * ry]);
// 把开放路径的命令接到 raw 里（去掉开头的 M）
const tail = (shape) => shape.subs[0].slice(1);
const head = (shape) => shape.subs[0][0];

// 环形扇区：圆心 (cx, cy)，内外半径 r0..r1，角度 a0..a1
const sector = (cx, cy, r0, r1, a0, a1) => {
  const o = arc(cx, cy, r1, a0, a1).subs[0];
  const i = arc(cx, cy, r0, a1, a0).subs[0];
  return raw(...o, ['L', i[0][1], i[0][2]], ...i.slice(1));
};

// 左侧竖轴加底部横轴（与 charts.mjs 相同）
const axis = (w = 2.5) => join(rr(3, 3, w, 18, [w / 2, w / 2, 0, w / 2]), rr(3, 21 - w, 18, w, [0, w / 2, w / 2, w / 2]));

// ---------- 形状 ----------
const triShape = poly([[12, 1.6], [21.9, 20.9], [2.1, 20.9]], [1.5, 1.5, 1.5]);
const diamondShape = poly([[12, 1.4], [20.4, 12], [12, 22.6], [3.6, 12]], [1.5, 1.5, 1.5, 1.5]);
const hexShape = poly([[12, 1.6], [20, 6.75], [20, 17.25], [12, 22.4], [4, 17.25], [4, 6.75]], 1.5);
const pentShape = poly([[12, 2.4], [21.3, 9.6], [17.6, 21], [6.4, 21], [2.7, 9.6]], 1.5);
const octShape = poly([[8.27, 3], [15.73, 3], [21, 8.27], [21, 15.73], [15.73, 21], [8.27, 21], [3, 15.73], [3, 8.27]], 1);
const crossShape = poly(
  [[8.5, 3], [15.5, 3], [15.5, 8.5], [21, 8.5], [21, 15.5], [15.5, 15.5], [15.5, 21], [8.5, 21], [8.5, 15.5], [3, 15.5], [3, 8.5], [8.5, 8.5]],
  [2, 2, 1, 2, 2, 1, 2, 2, 1, 2, 2, 1],
);
const paraShape = poly([[7, 5], [22.2, 5], [17, 19], [1.8, 19]], [2, 1.5, 2, 1.5]);
const trapShape = poly([[7, 5], [17, 5], [22.2, 19], [1.8, 19]], [2, 2, 1.5, 1.5]);
const polyShape = poly([[9, 3], [18.5, 5.5], [21, 14], [14.5, 21], [4.5, 18.5], [3, 9.5]], [2, 2, 2, 2, 2, 2]);
const blobShape = raw(
  ['M', 11, 2.6],
  ['C', 15, 2, 19.2, 3.6, 20.8, 7.4],
  ['C', 22.4, 11.2, 20.6, 14.2, 19.6, 17],
  ['C', 18.4, 20.4, 14.8, 21.8, 11.4, 21.2],
  ['C', 7.6, 20.6, 6, 17.6, 4, 15.6],
  ['C', 1.8, 13.4, 1.8, 9.4, 3.8, 6.8],
  ['C', 5.6, 4.4, 7.8, 3.1, 11, 2.6],
);

// 半圆：前脸是圆顶，下方露出厚度
const domeShape = (r, cx, cy) => raw(...arc(cx, cy, r, 180, 360).subs[0]);

// 虚线方框：四个角是主体，四边中段是后片
const DW = 2.75;
const cornerPiece = poly([[3, 3], [9.5, 3], [9.5, 3 + DW], [3 + DW, 3 + DW], [3 + DW, 9.5], [3, 9.5]], [4, 1.25, 1.25, 0.5, 1.25, 1.25]);
const sideDash = rr(11 - 0, 3, 2, DW, 1.25);

// 螺旋：上半圈以 (c, cy) 为圆心，下半圈以 (c - p/2, cy) 为圆心，半径每半圈加 p/2
const spiralArcs = (c, cy, r0, p, halves, start = 180) => {
  const out = [];
  let r = r0;
  for (let i = 0; i < halves; i++) {
    out.push(i % 2 === 0 ? arc(c, cy, r, i ? 180 : start, 360) : arc(c - p / 2, cy, r, 0, 180));
    r += p / 2;
  }
  return out;
};
const spiralPath = (arcs) => ({ subs: [[head(arcs[0]), ...arcs.flatMap(tail)]], open: true });
const SP = spiralArcs(14.3, 10.85, 1.6, 4.6, 4, 235).map((a) => mapPts(a, (x, y) => [x, 12 + (y - 12) * (20 / 17.7)]));

// 圆锥
const CONE = { cx: 12, cy: 18.75, rx: 8, ry: 3.25, apex: 2 };
const coneTan = (() => {
  const h = CONE.cy - CONE.apex;
  return (Math.asin(-CONE.ry / h) * 180) / Math.PI; // 切点角度（右侧）
})();
const conePt = (a) => [CONE.cx + CONE.rx * Math.cos((a * Math.PI) / 180), CONE.cy + CONE.ry * Math.sin((a * Math.PI) / 180)];
const coneShape = (() => {
  const [rx0, ry0] = conePt(coneTan), [lx0, ly0] = conePt(180 - coneTan);
  const { cx, apex } = CONE;
  const t = 0.12; // 顶点圆角
  const a = [cx + (lx0 - cx) * t, apex + (ly0 - apex) * t], b = [cx + (rx0 - cx) * t, apex + (ry0 - apex) * t];
  return raw(['M', a[0], a[1]], ['C', cx - 0.25, apex - 0.1, cx + 0.25, apex - 0.1, b[0], b[1]], ['L', rx0, ry0],
    ...tail(earc(CONE.cx, CONE.cy, CONE.rx, CONE.ry, coneTan, 180 - coneTan)));
})();
const coneShade = (() => {
  const [rx0, ry0] = conePt(coneTan);
  const { cx, apex } = CONE;
  const t = 0.12;
  const b = [cx + (rx0 - cx) * t, apex + (ry0 - apex) * t];
  const split = conePt(62);
  return raw(['M', b[0], b[1]], ['L', rx0, ry0], ...tail(earc(CONE.cx, CONE.cy, CONE.rx, CONE.ry, coneTan, 62)), ['L', split[0], split[1]]);
})();

// 图表用的带子（桑基图）：从 (x0, y0) 到 (x1, y1)，粗 h
const band = (x0, y0, x1, y1, h) => {
  const m = (x0 + x1) / 2;
  return raw(['M', x0, y0], ['C', m, y0, m, y1, x1, y1], ['L', x1, y1 + h], ['C', m, y1 + h, m, y0 + h, x0, y0 + h]);
};

export default {
  // ===== 平面形状 =====
  circle: {
    zh: '圆形', key: 'circle', cat: 'shapes', words: ['圆形', '圆', '圆圈', '几何', 'circle'],
    layers: [...slab(circ(12, 12, 10), 12, 2), glintAt(6.6, 6.4, 3, -45)],
  },
  square: {
    zh: '正方形', key: 'square', cat: 'shapes', words: ['正方形', '方形', '方块', '几何', 'square'],
    layers: [...slab(rr(3, 3, 18, 18, 4.5), 12, 3), glint(5.6, 6.5, 3.5)],
  },
  triangle: {
    zh: '三角形', key: 'square', cat: 'shapes', words: ['三角形', '三角', '几何', 'triangle'],
    layers: [...slab(triShape, 12, 1.6), glintAt(9.4, 10.6, 3, -62.9)],
  },
  diamond: {
    zh: '菱形', key: 'portrait', cat: 'shapes', words: ['菱形', '方块', '钻石形', '几何', 'diamond', 'rhombus'],
    layers: [...slab(diamondShape, 12, 1.4), glintAt(8.4, 8.2, 3, -51.6)],
  },
  hexagon: {
    zh: '六边形', key: 'portrait', cat: 'shapes', words: ['六边形', '六角形', '蜂窝', '几何', 'hexagon'],
    layers: [...slab(hexShape, 12, 1.6), glint(6, 8.5, 4)],
  },
  pentagon: {
    zh: '五边形', key: 'square', cat: 'shapes', words: ['五边形', '五角形', '几何', 'pentagon'],
    layers: [...slab(pentShape, 12, 2.4), glintAt(8.7, 7.5, 3, -37.7)],
  },
  octagon: {
    zh: '八边形', key: 'square', cat: 'shapes', words: ['八边形', '八角形', '几何', 'octagon'],
    layers: [...slab(octShape, 12, 3), glintAt(7.1, 7.3, 3, -45)],
  },
  rectangle: {
    zh: '横向矩形', key: 'wide', cat: 'shapes', words: ['矩形', '长方形', '横向', '几何', 'rectangle'],
    layers: [...slab(rr(2, 5, 20, 14, 3.75), 12, 5), glint(4.5, 7.5, 3)],
  },
  'rectangle-vertical': {
    zh: '竖向矩形', key: 'tall', cat: 'shapes', words: ['竖向矩形', '长方形', '竖条', '几何', 'rectangle vertical'],
    layers: [...slab(rr(5, 2, 14, 20, 3.75), 12, 2), glint(7.25, 5, 4)],
  },
  oval: {
    zh: '椭圆', key: 'wide', cat: 'shapes', words: ['椭圆', '椭圆形', '蛋形', '几何', 'oval', 'ellipse'],
    layers: [...slab(ellipse(12, 12, 10, 7), 12, 5), glintAt(6, 8, 3, -30)],
  },
  semicircle: {
    zh: '半圆', key: 'wide', cat: 'shapes', words: ['半圆', '半圆形', '拱形', '几何', 'semicircle'],
    layers: [
      L(join(domeShape(10, 12, 15), rr(2, 14, 20, 5, [0, 0, 2, 2])), 'back'),
      L(domeShape(10, 12, 15), 'body'),
      glintAt(6.4, 9.4, 3, -45),
    ],
  },
  cross: {
    zh: '十字形', key: 'square', cat: 'shapes', words: ['十字形', '十字', '加号形', '几何', 'cross'],
    layers: [...slab(crossShape, 12, 3), glint(10.25, 5.5, 3)],
  },
  parallelogram: {
    zh: '平行四边形', key: 'wide', cat: 'shapes', words: ['平行四边形', '斜方形', '几何', 'parallelogram'],
    layers: [...slab(paraShape, 12, 5), glintAt(7.7, 9.4, 3, -69.6)],
  },
  trapezoid: {
    zh: '梯形', key: 'wide', cat: 'shapes', words: ['梯形', '几何', 'trapezoid'],
    layers: [...slab(trapShape, 12, 5), glintAt(7.5, 10, 3, -69.6)],
  },
  polygon: {
    zh: '多边形', key: 'square', cat: 'shapes', words: ['多边形', '不规则多边形', '几何', 'polygon'],
    layers: [...slab(polyShape, 12, 3), glintAt(6.4, 8.4, 3, -70)],
  },
  blob: {
    zh: '不规则形', key: 'circle', cat: 'shapes', words: ['不规则形', '异形', '色块', '自由形状', 'blob'],
    layers: [...slab(scaleAt(blobShape, 1.035, 11.6, 11.6), 12, 2.6), glintAt(6.6, 7.2, 3, -50)],
  },
  'square-dashed': {
    zh: '虚线框', key: 'square', cat: 'shapes', words: ['虚线框', '虚线方框', '选区', '框选', 'square dashed', 'selection'],
    layers: [
      L(join(rot(sideDash, 90), rot(sideDash, 270), sideDash, rot(sideDash, 180)), 'back'),
      L(join(cornerPiece, rot(cornerPiece, 90), rot(cornerPiece, 180), rot(cornerPiece, 270)), 'body'),
      glint(3.75, 5.75, 2),
    ],
  },
  'circle-dashed': {
    zh: '虚线圆', key: 'circle', cat: 'shapes', words: ['虚线圆', '虚线圆圈', '草稿', '待定', 'circle dashed'],
    layers: [
      L(join(...[0, 2, 4, 6].map((i) => sector(12, 12, 7, 10, i * 45 - 14, i * 45 + 14))), 'back'),
      L(join(...[1, 3, 5, 7].map((i) => sector(12, 12, 7, 10, i * 45 - 14, i * 45 + 14))), 'body'),
      glintAt(5.99, 5.99, 2, -45),
    ],
  },
  'circle-half': {
    zh: '半填充圆', key: 'circle', cat: 'shapes', words: ['半填充圆', '对比度', '半圆', '明暗', 'circle half', 'contrast'],
    layers: [
      L(raw(...arc(12, 12, 10, 270, 450).subs[0]), 'back'),
      L(raw(...arc(12, 12, 10, 90, 270).subs[0]), 'body'),
      glint(4.75, 8, 4),
    ],
  },
  spiral: {
    zh: '螺旋', key: 'circle', cat: 'shapes', words: ['螺旋', '漩涡', '螺旋线', '旋转', 'spiral'],
    layers: [
      S(spiralPath(SP.slice(0, 2)), 'back', 3),
      S(spiralPath(SP.slice(2)), 'body', 3),
      glintAt(14.3, 3.7, 2.5, 0),
    ],
  },

  // ===== 立体 =====
  cone: {
    zh: '圆锥', key: 'portrait', cat: 'shapes', words: ['圆锥', '锥体', '立体', '几何体', 'cone'],
    layers: [L(coneShape, 'body'), L(coneShade, 'back'), glintAt(8.4, 12.5, 3.5, -64)],
  },
  cylinder: {
    zh: '圆柱', key: 'tall', cat: 'shapes', words: ['圆柱', '圆柱体', '立体', '几何体', 'cylinder'],
    layers: [
      L(join(rr(5, 5.25, 14, 13.5), ellipse(12, 18.75, 7, 3.25)), 'body'),
      L(ellipse(12, 5.25, 7, 3.25), 'back'),
      glint(7.25, 10, 5),
    ],
  },
  sphere: {
    zh: '球体', key: 'circle', cat: 'shapes', words: ['球体', '球', '圆球', '立体', '几何体', 'sphere'],
    layers: [L(circ(12, 12, 10), 'back'), L(circ(10.75, 10.75, 8.25), 'body'), glintAt(6.4, 6.6, 3, -45)],
  },

  // ===== 图表 =====
  'chart-treemap': {
    zh: '矩形树图', key: 'square', cat: 'charts', words: ['矩形树图', '树图', '占比', '层级', 'treemap'],
    layers: [
      L(join(rr(3, 3, 9.5, 18, 2), rr(14, 14.5, 7, 6.5, 2)), 'body'),
      L(join(rr(14, 3, 7, 10, 2)), 'back'),
      glint(4.75, 5, 4),
    ],
  },
  // 瀑布图：左边一根短柱落在底轴上，中间两根悬空的柱子一级级往上接，最右一根总计柱从底轴直到顶。
  // 悬空的柱子错开高度，不并排放在同一高度，否则像一双眼睛；高柱放右边，不和底轴拼成散点图那样的 L 形坐标轴
  'chart-waterfall': {
    zh: '瀑布图', key: 'landscape', cat: 'charts', words: ['瀑布图', '增减', '盈亏', '财务分析', 'waterfall chart'],
    layers: [
      L(join(
        rr(2.25, 12, 3.75, 6, [1.25, 1.25, 0, 0]),
        rr(7.5, 8.25, 3.75, 6, 1.25),
        rr(12.75, 4, 3.75, 6.5, 1.25),
        rr(18, 4, 3.75, 14, [1.25, 1.25, 0, 0]),
      ), 'body'),
      L(rr(2, 17.25, 20, 2.75, 1.375), 'back'),
      glint(13.875, 5.5, 3.5),
    ],
  },
  'chart-spline': {
    zh: '曲线图', key: 'square', cat: 'charts', words: ['曲线图', '平滑折线', '趋势', '走势', 'spline chart'],
    layers: [
      L(axis(), 'back'),
      S({ subs: [[['M', 8.75, 15], ['C', 11, 7.5, 13.5, 7.5, 14.5, 11.5], ['C', 15.5, 15, 17.5, 9, 19.25, 4.75]]], open: true }, 'body', 3.25),
      glintAt(10.3, 10.6, 2, -68),
    ],
  },
  'chart-area-stacked': {
    zh: '堆叠面积图', key: 'square', cat: 'charts', words: ['堆叠面积图', '面积图', '累计', '构成', 'stacked area chart'],
    layers: [
      L(axis(), 'back'),
      L(poly([[7, 8.5], [11, 5.5], [15, 8], [21, 3], [21, 18.5], [7, 18.5]], [1, 1, 1, 1, 0, 0]), 'back'),
      L(poly([[7, 13], [11, 10.5], [15, 13], [21, 9], [21, 18.5], [7, 18.5]], [0, 1, 1, 0, 0, 0]), 'body'),
      glint(8.5, 14.25, 2.5),
    ],
  },
  'chart-bubble': {
    zh: '气泡图', key: 'square', cat: 'charts', words: ['气泡图', '气泡', '分布', '多维对比', 'bubble chart'],
    layers: [
      L(axis(), 'back'),
      L(join(circ(16, 8, 5), circ(9.5, 14.5, 2.5), circ(15.5, 15.75, 1.25)), 'body'),
      glintAt(13.6, 5.6, 2.5, -45),
    ],
  },
  'chart-histogram': {
    zh: '直方图', key: 'square', cat: 'charts', words: ['直方图', '频数分布', '分布', '统计', 'histogram'],
    layers: [
      L(join(rr(3, 16, 3, 5, [1.25, 0, 0, 1.5]), rr(9, 3, 3, 18, [1.25, 1.25, 0, 0]), rr(15, 10, 3, 11, [0, 1.25, 0, 0])), 'body'),
      L(join(rr(6, 10.5, 3, 10.5, [1.25, 0, 0, 0]), rr(12, 5.5, 3, 15.5, [0, 1.25, 0, 0]), rr(18, 15, 3, 6, [0, 1.25, 1.5, 0])), 'back'),
      glint(9.9, 5, 4),
    ],
  },
  'chart-sankey': {
    zh: '桑基图', key: 'square', cat: 'charts', words: ['桑基图', '流向', '流量分布', '转化路径', 'sankey diagram'],
    layers: [
      L(join(band(5.5, 5, 18.5, 3, 6), band(5.5, 12.5, 18.5, 14, 6.5)), 'body'),
      L(join(rr(3, 5, 2.5, 14, 1.25), rr(18.5, 3, 2.5, 6, 1.25), rr(18.5, 12.5, 2.5, 8.5, 1.25)), 'back'),
      glintAt(9.5, 6.2, 3, -10),
    ],
  },
  'chart-network': {
    zh: '关系图', key: 'square', cat: 'charts', words: ['关系图', '网络图', '知识图谱', '节点', 'network graph'],
    layers: [
      S(join(line([5.75, 6], [11.5, 12.75]), line([11.5, 12.75], [18, 7.5]), line([5.75, 6], [18, 7.5]), line([11.5, 12.75], [6.5, 18.25]), line([11.5, 12.75], [18.25, 18.25]), line([18, 7.5], [18.25, 18.25])), 'back', 2),
      L(join(circ(5.75, 6, 2.75), circ(18, 7.5, 2.75), circ(11.5, 12.75, 3.75), circ(6.5, 18.25, 2.75), circ(18.25, 18.25, 2.75)), 'body'),
      glintAt(9.75, 11, 2, -45),
    ],
  },
  'chart-boxplot': {
    zh: '箱线图', key: 'square', cat: 'charts', words: ['箱线图', '盒须图', '分布', '统计', 'box plot'],
    layers: [
      S(join(line([7, 3.75], [7, 20.25]), line([5, 3.75], [9, 3.75]), line([5, 20.25], [9, 20.25]),
        line([17, 3.75], [17, 15.5]), line([15, 3.75], [19, 3.75]), line([15, 15.5], [19, 15.5])), 'back', 2),
      L(join(rr(3.25, 7.5, 7.5, 9, 1.75), rr(13.25, 6, 7.5, 7, 1.75)), 'body'),
      S(join(line([5.25, 12.5], [8.75, 12.5]), line([15.25, 10], [18.75, 10])), 'paper', 2),
      glint(4.6, 9, 2),
    ],
  },
  // 涨跌波动：一条上下起伏的折线（主体），左上一个上涨三角、右下一个下跌三角（后片），
  // 不画两支交叉的箭头，否则像随机播放
  'trending-up-down': {
    zh: '涨跌波动', key: 'square', cat: 'charts', words: ['波动', '涨跌', '起伏', '震荡', 'trending up down'],
    layers: [
      L(join(poly([[6.5, 2.2], [10, 8], [3, 8]], 1), poly([[14, 16], [21, 16], [17.5, 21.8]], 1)), 'back'),
      S(line([4.5, 15.5], [8.5, 11], [12, 14.5], [15.75, 9], [19.5, 12.5]), 'body', 3),
      glintAt(6.4, 13.5, 2.5, -48),
    ],
  },
};
