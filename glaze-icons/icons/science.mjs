// 科学与实验。玻璃器皿统一用主体画玻璃、后片画液体和口沿。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

const shift = (dx, dy, layers) => layers.map((l) => ({ ...l, shape: move(l.shape, dx, dy) }));
const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });
const drop = (cx, top, h) => poly([[cx, top], [cx + h * 0.42, top + h * 0.62], [cx, top + h], [cx - h * 0.42, top + h * 0.62]], [0.5, h * 0.3, h * 0.3, h * 0.3]);

// 扇形叶片：内外两段圆弧，四角倒圆。
const blade = (cx, cy, r0, r1, mid, half) => {
  const pts = [], rs = [], n = 10;
  for (let i = 0; i <= n; i++) {
    const a = ((mid - half + (2 * half * i) / n) * Math.PI) / 180;
    pts.push([cx + r1 * Math.cos(a), cy + r1 * Math.sin(a)]);
    rs.push(i === 0 || i === n ? 0.9 : 0);
  }
  for (let i = n; i >= 0; i--) {
    const a = ((mid - half + (2 * half * i) / n) * Math.PI) / 180;
    pts.push([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a)]);
    rs.push(i === 0 || i === n ? 0.6 : 0);
  }
  return poly(pts, rs);
};

// 试管：竖直，口沿在上，液体在下。
const tube = (x, y, w, h, level) => [
  L(rr(x, y + 1, w, h - 1, [0, 0, w / 2, w / 2]), 'body'),
  L(rr(x, y + h - level, w, level, [0, 0, w / 2, w / 2]), 'back'),
  L(pill(x - 1, y, w + 2, 2.5), 'back'),
];

// 倾斜 45° 的行星环：外椭圆挖去内椭圆；前半段再画一次盖住行星。
const ellPts = (rx, ry, a0, a1, n = 16) => [...Array(n + 1)].map((_, i) => {
  const t = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
  return [12 + rx * Math.cos(t), 12 + ry * Math.sin(t)];
});
const ring = rot(ellipse(12, 12, 12.6, 6.4), -45);
const ringHole = rot(ellipse(12, 12, 10.8, 4.6), -45);
const ringFront = rot(poly([...ellPts(12.6, 6.4, 0, 180), ...ellPts(10.8, 4.6, 180, 0)]), -45);

export default {
  beaker: {
    zh: '烧杯', key: 'tall', cat: 'science', words: ['烧杯', '量杯', '化学', '实验', 'beaker'],
    layers: [
      L(rr(6.5, 3.5, 11.5, 18.5, [0, 0, 3.5, 3.5]), 'body'),
      L(rr(6.5, 13.5, 11.5, 8.5, [0, 0, 3.5, 3.5]), 'back'),
      L(poly([[4.4, 2], [19, 2], [19, 5], [6.5, 5]], [0.6, 1.25, 1.25, 0.5]), 'back'),
      S(line([13.5, 9.5], [15.75, 9.5]), 'deep'),
      glint(8.25, 7, 4),
    ],
  },
  flask: {
    zh: '锥形瓶', key: 'tall', cat: 'science', words: ['锥形瓶', '烧瓶', '药水', '化学', 'flask'],
    layers: [
      L(poly([[10, 4], [14, 4], [14, 9.5], [19, 19.5], [17, 22], [7, 22], [5, 19.5], [10, 9.5]], [0, 0, 1.5, 1.5, 1.25, 1.25, 1.5, 1.5]), 'back'),
      L(poly([[10, 4], [14, 4], [14, 9.5], [16.75, 15], [7.25, 15], [10, 9.5]], [0, 0, 1.5, 0, 0, 1.5]), 'body'),
      L(pill(8.5, 2, 7, 3), 'back'),
      L(join(circ(10, 18.5, 1.1), circ(13.75, 17.5, 1.1)), 'paper'),
      glint(10.75, 6.25, 3),
    ],
  },
  'test-tube': {
    zh: '试管', key: 'square', cat: 'science', words: ['试管', '样本', '化验', '实验', 'test tube'],
    layers: shift(-0.5, 0.5, tube(9.25, 1.25, 5.5, 21.25, 8).map((l) => tilt(l, 45)).concat([tilt(glint(10.75, 5.25, 4.5), 45)])),
  },
  'test-tubes': {
    zh: '试管架', key: 'square', cat: 'science', words: ['试管架', '多个试管', '样本', '化验', 'test tubes'],
    layers: [
      L(rr(5.75, 4, 4.5, 11, 0), 'body'),
      L(rr(13.75, 6.5, 4.5, 8.5, 0), 'body'),
      L(join(rr(5.75, 9.5, 4.5, 5.5, 0), rr(13.75, 10.5, 4.5, 4.5, 0)), 'back'),
      L(join(pill(4.75, 3, 6.5, 2.5), pill(12.75, 5.5, 6.5, 2.5)), 'back'),
      L(rr(3, 13.5, 18, 7.5, [1.5, 1.5, 3, 3]), 'body'),
      S(line([6.5, 17.25], [17.5, 17.25]), 'deep'),
      glint(7, 6, 2.5),
    ],
  },
  'bunsen-burner': {
    zh: '酒精灯', key: 'tall', cat: 'science', words: ['本生灯', '酒精灯', '火焰', '加热', 'bunsen burner'],
    layers: [
      L(rr(9.5, 9.5, 5, 10, 0), 'body'),
      L(rr(8.75, 13.5, 6.5, 2.5, 0.75), 'back'),
      L(rr(5, 19, 14, 3, [1.5, 1.5, 1.25, 1.25]), 'back'),
      L(raw(['M', 12, 11.25], ['C', 9.4, 11.25, 7.9, 9.5, 8.1, 7.25], ['C', 8.25, 5.9, 8.9, 5.05, 9.55, 4.55], ['C', 9.75, 5.6, 10.1, 6.1, 10.65, 6.45],
        ['C', 10.8, 4.5, 11.65, 3.1, 13.1, 2], ['C', 13.7, 4, 16, 5.5, 16, 8], ['C', 16, 9.9, 14.5, 11.25, 12, 11.25]), 'body'),
      L(drop(12.5, 5.75, 4.5), 'back', { sheen: false }),
      glint(10.5, 12.25, 2.5),
    ],
  },
  orbit: {
    zh: '行星轨道', key: 'circle', cat: 'science', words: ['行星', '轨道', '土星', '天文', 'orbit'],
    layers: [
      L(ring, 'back', { cut: [ringHole] }),
      L(circ(12, 12, 6.75), 'body'),
      L(ringFront, 'back'),
      glint(8, 8.25, 3),
    ],
  },
  pi: {
    zh: '圆周率', key: 'square', cat: 'symbols', words: ['圆周率', '派', '数学', '常数', 'pi'],
    layers: [
      L(rr(6.5, 5, 3.75, 16, [0, 0, 1.875, 1.875]), 'back'),
      L(poly([[13.75, 5], [17.5, 5], [17.5, 16], [18.5, 17.25], [20.25, 17.25], [21, 18.25], [21, 21], [17.25, 21], [13.75, 17.75]], [0, 0, 1.5, 0.75, 0.75, 0, 1.5, 3, 2.5]), 'back'),
      L(pill(3, 3, 18, 4), 'body'),
      glint(5, 4.4, 4, false),
    ],
  },
  sigma: {
    zh: '求和', key: 'square', cat: 'symbols', words: ['求和', '总和', '西格玛', '公式', 'sigma'],
    layers: [
      L(join(rr(5, 3, 16, 3.75, [0, 1.875, 1.875, 0]), rr(5, 17.25, 16, 3.75, [0, 1.875, 1.875, 0])), 'back'),
      L(poly([[2.5, 3], [8.25, 3], [14.25, 12], [8.25, 21], [2.5, 21], [9, 12]], [1, 0.5, 1, 0.5, 1, 1]), 'body'),
      tilt(glint(7.125, 5.4, 2.5), -33.7, 7.75, 6.65),
    ],
  },
  radiation: {
    zh: '辐射', key: 'circle', cat: 'science', words: ['辐射', '核辐射', '放射性', '危险', 'radiation'],
    layers: [
      L(circ(12, 12, 10), 'back'),
      L(join(blade(12, 12, 3.75, 8.25, -150, 30), blade(12, 12, 3.75, 8.25, -30, 30), blade(12, 12, 3.75, 8.25, 90, 30)), 'body'),
      L(circ(12, 12, 2), 'body', { sheen: false }),
      glint(4.75, 8.75, 2.25),
    ],
  },
  telescope: {
    zh: '望远镜', key: 'square', cat: 'science', words: ['望远镜', '天文', '观测', '星空', 'telescope'],
    layers: [
      S(join(line([11.75, 11.5], [7.5, 19.875]), line([11.75, 11.5], [16, 19.875])), 'back', 2.25),
      ...[
        L(rr(2.5, 10.5, 3.5, 3.5, [1, 0, 0, 1]), 'back'),
        L(poly([[5.5, 10], [16, 8.75], [16, 15.25], [5.5, 14]], [0, 0, 0, 0]), 'body'),
        L(rr(15.5, 7.75, 5, 8.5, [0, 1.5, 1.5, 0]), 'back'),
        glint(7.5, 10.75, 4, false),
      ].map((l) => ({ ...tilt(l, -28, 11.5, 12), shape: move(rot(l.shape, -28, 11.5, 12), 0, -1.5) })),
    ],
  },
  ufo: {
    zh: '飞碟', key: 'wide', cat: 'science', words: ['飞碟', '外星人', '不明飞行物', '太空', 'ufo'],
    layers: [
      L(rr(7.25, 5, 9.5, 8, [4.75, 4.75, 0, 0]), 'back'),
      L(rr(8, 15, 8, 4, [0, 0, 2, 2]), 'back'),
      L(ellipse(12, 13.5, 10, 4.25), 'body'),
      L(join(circ(8, 14.25, 1.1), circ(12, 14.75, 1.1), circ(16, 14.25, 1.1)), 'deep'),
      glint(4, 12.25, 2, false),
    ],
  },
};
