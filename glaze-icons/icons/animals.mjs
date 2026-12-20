// 动物（第二批）与科学。动物只画剪影，脸上最多眼睛和鼻子。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint, scale } from '../kit.mjs';

// 倾斜一层（釉光跟着物体倾斜时用）
const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });

// 两点之间的胶囊，w 为粗细
const seg = (x1, y1, x2, y2, w) => {
  const len = Math.hypot(x2 - x1, y2 - y1), cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
  return rot(pill(cx - len / 2 - w / 2, cy - w / 2, len + w, w), (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI, cx, cy);
};

// 以 (cx, cy) 为原点、转 deg 度的局部坐标
const local = (cx, cy, deg) => {
  const t = (deg * Math.PI) / 180, c = Math.cos(t), s = Math.sin(t);
  return ([x, y]) => [cx + x * c - y * s, cy + x * s + y * c];
};

// 螺线上的点：半径 r0→r1，角度 a0→a1（度，顺时针为正），sy 为纵向压缩
const spiral = (cx, cy, r0, r1, a0, a1, n = 28, sy = 1) => Array.from({ length: n + 1 }, (_, i) => {
  const t = i / n, r = r0 + (r1 - r0) * t, a = ((a0 + (a1 - a0) * t) * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a) * sy];
});

// 宠物骨头：沿 x 轴的骨头，两端各两个圆
const boneShape = (cx, cy, half, d, r, w) => join(
  rr(cx - half, cy - w / 2, half * 2, w, 0),
  circ(cx - half, cy - d, r), circ(cx - half, cy + d, r), circ(cx + half, cy - d, r), circ(cx + half, cy + d, r),
);

// DNA 双链：x = 12 ± a·sin
const helix = (sign, a, y0, y1, turns, n = 36) => Array.from({ length: n + 1 }, (_, i) => {
  const y = y0 + ((y1 - y0) * i) / n;
  return [12 + sign * a * Math.sin((2 * Math.PI * turns * (y - y0)) / (y1 - y0)), y];
});

const spiderLegs = [
  line([10.75, 8.75], [7.25, 4.75], [4.5, 6.75]),
  line([10.5, 10], [5.25, 9.75], [3.75, 12.5]),
  line([10.5, 11.5], [6.25, 14.25], [4.5, 17.75]),
  line([11, 12.75], [8.5, 17], [8, 20.25]),
];

const galaxyArm = (a0) => line(...spiral(0, 0, 2.5, 10, a0, a0 + 250, 30).map(([x, y]) => local(12, 12, -12)([x, y * 0.7])));

const cometAt = local(8, 16, -45);

// 龙（第三版）：蝙蝠翼。从肩点 s 出发，经过几个翼尖 tips，回到翼根 root；相邻翼尖之间是向内凹的弧（翼膜），sag 为凹进的深度
const wingPts = (s, tips, root, sag, n = 6) => {
  const pts = [s, tips[0]], rs = [0.5, 0.75];
  const chain = [...tips, root];
  for (let i = 0; i < chain.length - 1; i++) {
    const [ax, ay] = chain[i], [bx, by] = chain[i + 1], mx = (ax + bx) / 2, my = (ay + by) / 2;
    // 翼膜向肩点方向凹进
    const dx = s[0] - mx, dy = s[1] - my, l = Math.hypot(dx, dy);
    for (let k = 1; k < n; k++) {
      const t = k / n, bow = Math.sin(Math.PI * t) * sag;
      pts.push([ax + (bx - ax) * t + (dx / l) * bow, ay + (by - ay) * t + (dy / l) * bow]); rs.push(0);
    }
    pts.push(chain[i + 1]); rs.push(i + 1 < chain.length - 1 ? 0.5 : 0);
  }
  return poly(pts, rs);
};
// 龙：三次贝塞尔上的采样点（龙尾）
const bez = (p0, p1, p2, p3, n = 12, skip = 0) => Array.from({ length: n + 1 - skip }, (_, k) => {
  const t = (k + skip) / n, u = 1 - t;
  return [0, 1].map((d) => u * u * u * p0[d] + 3 * u * u * t * p1[d] + 3 * u * t * t * p2[d] + t * t * t * p3[d]);
});
// 黑洞（重画）：向中心卷入的一条旋臂，从外半径 r0 转到内半径 r1，宽度由 w0 变到 w1；点按顺时针排
const swirlArm = (cx, cy, a0, sweep, r0, r1, w0, w1, n = 24) => {
  const at = (t, side) => { const a = ((a0 + sweep * t) * Math.PI) / 180, r = r0 + (r1 - r0) * t + side * (w0 + (w1 - w0) * t) / 2; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
  const pts = [...Array.from({ length: n + 1 }, (_, i) => at(i / n, 1)), ...Array.from({ length: n + 1 }, (_, i) => at(1 - i / n, -1))];
  let a = 0; for (let i = 0; i < pts.length; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[(i + 1) % pts.length]; a += x0 * y1 - x1 * y0; }
  return poly(a >= 0 ? pts : pts.reverse(), 0);
};
// 黑洞：三条旋臂的外框不居中，缩放并移到画布中心
const bhFit = (sh) => move(scale(sh, 1.09, 12.1, 10.9), -0.1, 1.1);
// 生物危害（重画）：圆 (d, r) 减去圆 (d2, r2) 的弯月，沿 deg 方向排布，开口朝外；点按顺时针排
const bioCrescent = (cx, cy, deg, d, r, d2, r2, n = 36) => {
  const x = (r * r - r2 * r2) / (2 * (d2 - d)) + (d + d2) / 2, y = Math.sqrt(r * r - (x - d) ** 2);
  const a = Math.atan2(y, x - d), b = Math.atan2(y, x - d2), u = (deg * Math.PI) / 180;
  const P = (px, py) => [cx + px * Math.cos(u) - py * Math.sin(u), cy + px * Math.sin(u) + py * Math.cos(u)];
  const outer = Array.from({ length: n + 1 }, (_, i) => { const t = a + ((2 * Math.PI - 2 * a) * i) / n; return P(d + r * Math.cos(t), r * Math.sin(t)); });
  const inner = Array.from({ length: n - 1 }, (_, i) => { const t = 2 * Math.PI - b - ((2 * Math.PI - 2 * b) * (i + 1)) / n; return P(d2 + r2 * Math.cos(t), r2 * Math.sin(t)); });
  return poly([...outer, ...inner], [0.5, ...Array(n - 1).fill(0), 0.5, ...Array(n - 1).fill(0)]);
};
// 生物危害：三瓣弯月的外框比高宽，横纵分开缩放填满圆形关键形状
const bioFit = (sh) => move(scale(sh, 1.17, 12, 12.125, 1.24), 0, -0.125);
// 太阳系（重画）：太阳的光芒（圆角三角）
const sunRays = (cx, cy, rIn, rOut, w, n = 8) => join(...Array.from({ length: n }, (_, i) => rot(poly([[cx + rIn, cy - w / 2], [cx + rOut, cy], [cx + rIn, cy + w / 2]], [0.4, 0.6, 0.4]), (360 / n) * i, cx, cy)));
// 太阳系：整体外框偏上，放大并下移到画布中心
const ssFit = (sh) => move(scale(sh, 1.035, 12, 11.69), 0, 0.31);
// 太阳系：倾斜 tilt 度的椭圆轨道上，参数角 th 处的点
const orbitAt = (rx, ry, tilt, th, cx = 12, cy = 12) => {
  const t = (th * Math.PI) / 180, a = (tilt * Math.PI) / 180, x = rx * Math.cos(t), y = ry * Math.sin(t);
  return [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)];
};

export default {
  whale: {
    zh: '鲸鱼', key: 'wide', cat: 'animals', words: ['鲸鱼', '鲸', '海洋', '大海', 'whale'],
    layers: [
      L(join(rot(ellipse(17.5, 7.5, 2.6, 1.3), 30, 17.5, 7.5), rot(ellipse(20.25, 7.25, 2.5, 1.25), -60, 20.25, 7.25)), 'back'),
      L(raw(['M', 2, 14], ['C', 2, 10.6, 4.9, 8.5, 9, 8.5], ['C', 12.9, 8.5, 15, 10.6, 16.6, 12.1], ['C', 17.5, 11.4, 18.2, 10.3, 18.5, 8.75],
        ['L', 20.25, 9.25], ['C', 20.25, 13.75, 17.5, 19, 10, 19], ['C', 5.3, 19, 2, 17.2, 2, 14]), 'body'),
      L(circ(6.5, 13.25, 1.15), 'deep'),
      glint(6.5, 10.25, 3, false),
    ],
  },
  dolphin: {
    zh: '海豚', key: 'wide', cat: 'animals', words: ['海豚', '海洋', '海洋馆', '大海', 'dolphin'],
    layers: [
    ...[
      L(raw(['M', 10, 9.5], ['C', 11.5, 7.5, 12.75, 6, 15.25, 5.25], ['C', 14.5, 6.75, 14.75, 8.5, 15.75, 10]), 'back'),
      L(poly([[17, 12.25], [22, 8.75], [20.5, 12.75], [22, 16.75]], [0.5, 0.75, 0.75, 0.75]), 'back'),
      L(poly([[9.5, 15], [13.5, 15.5], [10, 19.5]], [0.5, 0.5, 0.75]), 'back'),
      L(join(ellipse(12, 12.5, 7.5, 3.75), pill(1.5, 12.75, 7, 2.25)), 'body'),
      L(circ(8.5, 11.25, 1.1), 'deep'),
      glint(10.5, 10, 3.5, false),
    ].map((l) => tilt(l, -12)),
    ],
  },
  octopus: {
    zh: '章鱼', key: 'square', cat: 'animals', words: ['章鱼', '八爪鱼', '海洋', '海鲜', 'octopus'],
    layers: [
      S(join(
        line([7.75, 12.5], [5, 16.5], [4.25, 19.625]),
        line([10.75, 13.5], [9.75, 17], [8.5, 19.625]),
        line([13.25, 13.5], [14.25, 17], [15.5, 19.625]),
        line([16.25, 12.5], [19, 16.5], [19.75, 19.625]),
      ), 'back', 2.75),
      L(ellipse(12, 9.25, 7, 6.25), 'body'),
      L(join(circ(9.5, 10.75, 1.15), circ(14.5, 10.75, 1.15)), 'deep'),
      tilt(glint(7.25, 5.75, 2.5), 40, 7.9, 7),
    ],
  },
  crab: {
    zh: '螃蟹', key: 'wide', cat: 'animals', words: ['螃蟹', '蟹', '海鲜', '海滩', 'crab'],
    layers: [
      S(join(
        line([6.5, 13.75], [2.875, 14.75]), line([7.5, 16.75], [4.5, 18.125]),
        line([17.5, 13.75], [21.125, 14.75]), line([16.5, 16.75], [19.5, 18.125]),
        line([8, 11], [5.5, 9]), line([16, 11], [18.5, 9]),
      ), 'back', 1.75),
      L(join(
        rot(ellipse(4.5, 8, 1.75, 3), -20, 4.5, 8), rot(ellipse(7, 7.75, 1.25, 2.5), 25, 7, 7.75),
        rot(ellipse(19.5, 8, 1.75, 3), 20, 19.5, 8), rot(ellipse(17, 7.75, 1.25, 2.5), -25, 17, 7.75),
      ), 'back'),
      L(ellipse(12, 14, 7, 4.5), 'body'),
      L(join(circ(10, 12.75, 1.15), circ(14, 12.75, 1.15)), 'deep'),
      glint(6.75, 12.5, 2.5),
    ],
  },
  turtle: {
    zh: '乌龟', key: 'wide', cat: 'animals', words: ['乌龟', '海龟', '慢', '爬行动物', 'turtle'],
    layers: [
      L(join(
        ellipse(19.25, 12.25, 2.75, 2.25),
        poly([[1.5, 16.5], [5, 13.5], [5.5, 16.25]], [0.5, 0, 0]),
        rr(6, 15, 3, 4, [0, 0, 1.25, 1.25]), rr(14, 15, 3, 4, [0, 0, 1.25, 1.25]),
      ), 'back'),
      L(circ(19.75, 11.75, 1.1), 'deep'),
      L(pill(3.75, 13.5, 16, 3), 'back'),
      L(raw(['M', 4.25, 14], ['C', 4.25, 8.75, 7.75, 5.5, 12, 5.5], ['C', 16.25, 5.5, 19.75, 8.75, 19.75, 14]), 'body'),
      L(poly([[10, 8], [14, 8], [15.75, 10.25], [14, 12.5], [10, 12.5], [8.25, 10.25]], 0.6), 'back'),
      glint(6.75, 10, 2.5),
    ],
  },
  frog: {
    zh: '青蛙', key: 'landscape', cat: 'animals', words: ['青蛙', '蛙', '池塘', '两栖动物', 'frog'],
    layers: [
      L(join(ellipse(5, 18.25, 3, 1.75), ellipse(19, 18.25, 3, 1.75)), 'back'),
      L(join(ellipse(12, 13.5, 9, 5.75), circ(7, 7.25, 3.25), circ(17, 7.25, 3.25)), 'body'),
      L(join(circ(7, 7.25, 1.25), circ(17, 7.25, 1.25)), 'deep'),
      glint(5, 11.75, 2.5),
    ],
  },
  snail: {
    zh: '蜗牛', key: 'wide', cat: 'animals', words: ['蜗牛', '慢', '缓慢', '花园', 'snail'],
    layers: [
      S(join(line([17, 10], [16.5, 6.25]), line([19.5, 10], [20.75, 6.25])), 'back', 1.75),
      L(join(circ(16.5, 6.25, 1.25), circ(20.75, 6.25, 1.25), pill(2, 15, 19.5, 4), rr(14, 9, 6.5, 8, [3, 3, 0, 0])), 'back'),
      L(circ(9, 11, 6), 'body'),
      S(line(...spiral(9, 11, 0.75, 3.5, 90, 480, 30)), 'deep'),
      tilt(glint(4.75, 8.5, 2.5), 35, 5.4, 9.75),
    ],
  },
  snake: {
    zh: '蛇', key: 'square', cat: 'animals', words: ['蛇', '蟒蛇', '爬行动物', '属蛇', 'snake'],
    layers: [
      S(join(line([18.75, 6.75], [19.5, 6.75]), line([19.5, 6.75], [20.5, 5.75]), line([19.5, 6.75], [20.5, 7.75])), 'back', 1.5),
      S(join(line([8.5, 19.25], [14.5, 19.25]), arc(14.5, 16, 3.25, 90, -90), line([14.5, 12.75], [9.5, 12.75]), arc(9.5, 9.5, 3.25, 90, 270), line([9.5, 6.25], [14, 6.25])), 'body', 3.5),
      L(join(ellipse(16, 6.25, 3.75, 2.75), raw(['M', 2.5, 20.25], ['C', 4.5, 19, 6, 17.5, 8.5, 17.5], ['L', 8.5, 21], ['C', 6, 21, 4.5, 20.75, 2.5, 20.25])), 'body'),
      L(circ(17, 5.75, 1.1), 'deep'),
      glint(10, 12.125, 3, false),
    ],
  },
  ladybug: {
    zh: '瓢虫', key: 'portrait', cat: 'animals', words: ['瓢虫', '甲虫', '昆虫', '花园', 'ladybug'],
    layers: [
      L(ellipse(12, 5.5, 4, 3.5), 'back'),
      L(circ(12, 14, 8), 'body'),
      S(line([12, 8.5], [12, 19.5]), 'deep'),
      L(join(circ(8.75, 13, 1.4), circ(8.5, 17.5, 1.25), circ(15.25, 13, 1.4), circ(15.5, 17.5, 1.25)), 'deep'),
      tilt(glint(6.5, 9.5, 2.5), 45, 7.1, 10.75),
    ],
  },
  spider: {
    zh: '蜘蛛', key: 'square', cat: 'animals', words: ['蜘蛛', '蛛网', '昆虫', '万圣节', 'spider'],
    layers: [
      S(join(line([12, 3.875], [12, 8]), ...spiderLegs, ...spiderLegs.map((l) => flip(l))), 'back', 1.5),
      L(circ(12, 9.5, 2.75), 'back'),
      L(ellipse(12, 15.5, 4.5, 5.5), 'body'),
      glint(9.5, 13, 3),
    ],
  },
  rat: {
    zh: '老鼠', key: 'wide', cat: 'animals', words: ['老鼠', '鼠', '小鼠', '属鼠', 'mouse', 'rat'],
    layers: [
      S(line([17.5, 18.5], [20, 18], [21.125, 16.25], [20.75, 14.25]), 'back', 1.75),
      L(circ(9.5, 8.75, 3.5), 'back'),
      L(raw(['M', 2.25, 16.75], ['C', 4.5, 12, 8.5, 8.5, 12.75, 8.5], ['C', 16.25, 8.5, 18.75, 11.5, 18.75, 15], ['C', 18.75, 17.5, 17.25, 19, 15, 19],
        ['L', 5, 19], ['C', 3.25, 19, 2.25, 18, 2.25, 16.75]), 'body'),
      L(circ(6.75, 14.25, 1.15), 'deep'),
      glint(11.5, 10.25, 3, false),
    ],
  },
  monkey: {
    zh: '猴子', key: 'landscape', cat: 'animals', words: ['猴子', '猴', '猩猩', '属猴', 'monkey'],
    layers: [
      L(join(circ(4.75, 12.75, 2.75), circ(19.25, 12.75, 2.75)), 'back'),
      L(circ(12, 12, 8), 'body'),
      L(join(circ(9.75, 11.25, 2.25), circ(14.25, 11.25, 2.25), ellipse(12, 15, 4.5, 3)), 'paper'),
      L(join(circ(9.75, 11.25, 1.1), circ(14.25, 11.25, 1.1)), 'deep'),
      tilt(glint(7.5, 6, 2.5, false), -40, 8.75, 6.6),
    ],
  },
  dragon: {
    zh: '龙', key: 'wide', cat: 'animals', words: ['龙', '飞龙', '属龙', '神龙', 'dragon'],
    layers: [
      L(wingPts([12.75, 12], [[11.75, 5], [7.5, 5.5], [4.25, 8.75]], [7.75, 12.75], 1.2), 'back'),
      L(poly([[16.25, 7.5], [13.25, 5], [17.5, 6.5]], [0.5, 0.5, 0.5]), 'back'),
      S(line(...bez([6.5, 15.5], [4.25, 16.75], [2.5, 15.25], [3, 12.5], 10)), 'body', 2),
      S(line([13.25, 13], [16.75, 9]), 'body', 3.75),
      L(join(ellipse(10.5, 14.25, 5, 3.25), rr(8, 15.5, 2.25, 3.5, [0, 0, 1, 1]), rr(12.25, 15.5, 2.25, 3.5, [0, 0, 1, 1]),
        ellipse(17.5, 8.5, 2.5, 2.25), rr(17.5, 7.25, 4.5, 3, [0.5, 1.5, 1.5, 0]), poly([[3, 10.25], [4.75, 13.25], [1.75, 13.5]], [0.5, 0.5, 0.5])), 'body'),
      L(circ(18, 8.25, 0.9), 'deep'),
      glint(8, 13, 2.5, false),
    ],
  },
  dinosaur: {
    zh: '恐龙', key: 'wide', cat: 'animals', words: ['恐龙', '侏罗纪', '远古', '化石', 'dinosaur'],
    layers: [
      L(join(rr(8.75, 14, 2.75, 5, [0, 0, 1.25, 1.25]), rr(15.5, 14, 2.75, 5, [0, 0, 1.25, 1.25])), 'back'),
      L(join(
        ellipse(11, 12.75, 6.75, 4.25), seg(15, 11.5, 18.25, 7, 3.5), ellipse(19.5, 6.75, 2.5, 1.75),
        poly([[5.5, 10.5], [6.5, 15.5], [1.25, 15.75]], [0, 0, 0.75]),
        rr(6, 14, 3, 5, [0, 0, 1.5, 1.5]), rr(12.75, 14, 3, 5, [0, 0, 1.5, 1.5]),
      ), 'body'),
      tilt(glint(7, 10.25, 3, false), -15, 8.5, 10.9),
    ],
  },
  bone: {
    zh: '骨头', key: 'square', cat: 'animals', words: ['骨头', '狗骨头', '宠物零食', '狗粮', 'bone'],
    layers: [
      L(rot(boneShape(12.375, 12.375, 6.5, 2.1, 3.1, 4.5), -45, 12.375, 12.375), 'back'),
      L(rot(boneShape(11.625, 11.625, 6.5, 2.1, 2.5, 3.5), -45, 11.625, 11.625), 'body'),
      tilt(glint(9.5, 11, 4, false), -45, 11.5, 11.6),
    ],
  },

  atom: {
    zh: '原子', key: 'circle', cat: 'science', words: ['原子', '物理', '核能', '科学', 'atom'],
    layers: [
      S(join(rot(ellipse(12, 12, 9.25, 3.5), 15), rot(ellipse(12, 12, 9.25, 3.5), 75), rot(ellipse(12, 12, 9.25, 3.5), 135)), 'body', 2),
      L(circ(12, 12, 3), 'back'),
      tilt(glint(10.25, 10, 1.75, false), -45, 11.1, 10.6),
    ],
  },
  dna: {
    zh: 'DNA', key: 'tall', cat: 'science', words: ['DNA', '基因', '双螺旋', '生物', 'dna'],
    layers: [
      S(line(...helix(-1, 5.5, 3.5, 20.5, 1.5)), 'back', 3),
      S(join(...[0.25, 0.75, 1.25].map((t) => { const y = 3.5 + (17 * t) / 1.5; return line([10.4, y], [13.6, y]); })), 'back', 1.75),
      S(line(...helix(1, 5.5, 3.5, 20.5, 1.5)), 'body', 3),
      glint(16.875, 5, 2),
    ],
  },
  microscope: {
    zh: '显微镜', key: 'square', cat: 'science', words: ['显微镜', '实验', '观察', '生物', 'microscope'],
    layers: [
      S(arc(13.25, 12.5, 6, -60, 60), 'back', 3),
      L(rr(3, 18.5, 15.5, 2.5, 1.25), 'body'),
      L(rr(5, 14.5, 12.5, 2.25, 1.1), 'back'),
      L(rot(rr(9, 12, 3, 3.25, [0, 0, 1, 1]), -30, 10.5, 8.5), 'back'),
      L(rot(rr(7.75, 4.75, 5.5, 8, 1), -30, 10.5, 8.5), 'body'),
      L(rot(pill(7.25, 3.5, 6.5, 2.5), -30, 10.5, 8.5), 'back'),
      tilt(glint(9, 6.75, 3.5), -30, 10.5, 8.5),
    ],
  },
  molecule: {
    zh: '分子', key: 'square', cat: 'science', words: ['分子', '化学', '结构', '原子', 'molecule'],
    layers: [
      S(join(line([10.5, 13], [17.75, 6.25]), line([10.5, 13], [17.5, 18]), line([10.5, 13], [5.5, 6])), 'back', 2.5),
      L(join(circ(17.75, 6.25, 3.25), circ(17.5, 18, 3), circ(5.5, 5.5, 2.5)), 'back'),
      L(circ(10.5, 13, 4.5), 'body'),
      tilt(glint(7.75, 11, 2.5), 40, 8.4, 12.25),
    ],
  },
  'petri-dish': {
    zh: '培养皿', key: 'wide', cat: 'science', words: ['培养皿', '细菌培养', '实验', '样本', 'petri dish'],
    layers: [
      L(join(ellipse(12, 13.5, 10, 5.5), rr(2, 10.5, 20, 3, 0), ellipse(12, 10.5, 10, 5.5)), 'back'),
      L(ellipse(12, 10.5, 8.5, 4.25), 'body'),
      L(join(circ(13.5, 11.75, 1.5), circ(16.5, 9.5, 1.1)), 'deep'),
      tilt(glint(6.25, 8.75, 2.5, false), -20, 7.5, 9.4),
    ],
  },
  virus: {
    zh: '病毒', key: 'circle', cat: 'science', words: ['病毒', '细菌', '感染', '传染', 'virus'],
    layers: [
      L(join(...[0, 45, 90, 135, 180, 225, 270, 315].flatMap((a) => [seg(...local(12, 12, a)([5, 0]), ...local(12, 12, a)([8.5, 0]), 1.75), circ(...local(12, 12, a)([8.5, 0]), 1.5)])), 'back'),
      L(circ(12, 12, 6.25), 'body'),
      tilt(glint(8, 9.25, 2.5), 45, 8.6, 10.5),
    ],
  },
  bacteria: {
    zh: '细菌', key: 'square', cat: 'science', words: ['细菌', '微生物', '杆菌', '感染', 'bacteria'],
    layers: [
      S(join(...[[100, -1], [170, 1]].map(([a, k]) => line(...Array.from({ length: 15 }, (_, i) => local(10.25, 13.75, a)([i * 0.5, k * 0.75 * Math.sin((i * 0.5 * Math.PI * 2) / 3.5)]))))), 'back', 1.75),
      L(rot(pill(6.25, 6.5, 15.5, 7), -45, 14, 10), 'body'),
      tilt(glint(11, 7.6, 4, false), -45, 14, 10),
    ],
  },
  satellite: {
    zh: '卫星', key: 'square', cat: 'science', words: ['卫星', '人造卫星', '太空', '信号', 'satellite'],
    layers: [
      ...[
        S(join(line([7.25, 12], [16.75, 12]), line([12, 9], [12, 5.75])), 'back', 1.75),
        L(circ(12, 5, 1.5), 'back'),
        L(join(rr(1.5, 9.5, 5.75, 5, 1), rr(16.75, 9.5, 5.75, 5, 1)), 'back'),
        S(join(line([4.375, 11], [4.375, 13]), line([19.625, 11], [19.625, 13])), 'deep'),
        L(rr(9, 9, 6, 6, 1.5), 'body'),
        glint(10.25, 10.25, 2, false),
      ].map((l) => tilt(l, -45)),
    ],
  },
  comet: {
    zh: '彗星', key: 'square', cat: 'science', words: ['彗星', '流星', '太空', '天文', 'comet'],
    layers: [
      L(join(...[[-3.5, 13], [0, 17], [3.5, 10]].map(([y, x]) => seg(...cometAt([2, y]), ...cometAt([x, y]), 2))), 'back'),
      L(circ(8, 16, 5), 'body'),
      tilt(glint(5, 14, 3), 45, 5.6, 15.5),
    ],
  },
  galaxy: {
    zh: '星系', key: 'wide', cat: 'science', words: ['星系', '银河', '宇宙', '天文', 'galaxy'],
    layers: [
      S(join(galaxyArm(0), galaxyArm(180)), 'body', 3),
      L(rot(ellipse(12, 12, 3.75, 3), -20), 'back'),
      tilt(glint(10, 10.75, 1.75, false), -20),
    ],
  },
  'solar-system': {
    zh: '太阳系', key: 'circle', cat: 'science', words: ['太阳系', '行星', '轨道', '宇宙', 'solar system'],
    layers: [
      S(ssFit(rot(ellipse(12, 12, 9, 7.25), -25)), 'body', 1.75),
      L(ssFit(sunRays(12, 12, 2.25, 5.25, 2.25)), 'back'),
      L(ssFit(circ(12, 12, 3)), 'body'),
      L(ssFit(join(circ(...orbitAt(9, 7.25, -25, -70), 2), circ(...orbitAt(9, 7.25, -25, 150), 2.25), circ(...orbitAt(9, 7.25, -25, 60), 1.75))), 'back'),
      glint(10.25, 10.5, 1.5, false),
    ],
  },
  prism: {
    zh: '棱镜', key: 'landscape', cat: 'science', words: ['棱镜', '光谱', '折射', '光学', 'prism'],
    layers: [
      S(join(line([3, 14], [8, 12.25]), line([12.75, 9], [21, 7]), line([14.25, 12.5], [21, 12.25]), line([15.75, 16], [21, 17.5])), 'back', 2),
      L(poly([[11, 2.5], [18.25, 20], [3.75, 20]], [1.25, 1.25, 1.25]), 'body'),
      tilt(glint(9.75, 7.5, 3.5), 23, 10.4, 9.25),
    ],
  },
  fossil: {
    zh: '化石', key: 'square', cat: 'science', words: ['化石', '菊石', '考古', '远古', 'fossil'],
    layers: [
      L(poly([[3, 7], [9, 3], [17, 3.5], [21, 9], [20, 18], [14, 21], [5, 19.5]], 3), 'back'),
      L(circ(12, 12.25, 6.75), 'body'),
      S(line(...spiral(12, 12.25, 0.75, 3.5, 180, 600, 34)), 'deep'),
      tilt(glint(6.8, 7.665, 2.5, false), -45, 8.05, 8.29),
    ],
  },
  'robot-arm': {
    zh: '机械臂', key: 'square', cat: 'science', words: ['机械臂', '机器人', '自动化', '工业', 'robot arm'],
    layers: [
      L(join(rr(3.5, 18.5, 10, 2.5, [1.25, 1.25, 1, 1]), rr(6, 15.5, 5, 3.5, [1, 1, 0, 0])), 'back'),
      L(join(seg(8.5, 15.5, 10.5, 5.75, 3.5), seg(10.5, 5.75, 17.5, 9.5, 3)), 'body'),
      L(join(rr(15.25, 10.5, 5.75, 2.25, 0.75), rr(15.25, 11.5, 2, 4.5, [0, 0, 1, 1]), rr(19, 11.5, 2, 4.5, [0, 0, 1, 1])), 'back'),
      L(circ(10.5, 5.75, 2.75), 'back'),
      tilt(glint(8.7, 9.75, 1.25 * 0 + 3), 11.6, 9.33, 11.25),
    ],
  },
  biohazard: {
    zh: '生物危害', key: 'circle', cat: 'science', words: ['生物危害', '生化', '感染', '危险', 'biohazard'],
    layers: [
      S(bioFit(circ(12, 12.75, 6.25)), 'body', 1.5),
      L(bioFit(join(...[-90, 30, 150].map((a) => bioCrescent(12, 12.75, a, 3.6, 5.45, 5.45, 3.83)))), 'body'),
      L(circ(12, 12.75, 1.75), 'paper'),
      tilt(glint(7.1, 10.4, 2, false), -70, 7.7, 11),
    ],
  },
  'black-hole': {
    zh: '黑洞', key: 'circle', cat: 'science', words: ['黑洞', '宇宙', '引力', '天文', 'black hole'],
    layers: [
      L(bhFit(join(circ(12, 12, 5.5), ...[25, 145, 265].map((a) => swirlArm(12, 12, a, 115, 9.75, 3, 1, 5)))), 'body'),
      L(bhFit(circ(12, 12, 3.5)), 'deep'),
      tilt(glint(5.5, 9, 2.5, false), -60, 6.75, 9.6),
    ],
  },
  cell: {
    zh: '细胞', key: 'square', cat: 'science', words: ['细胞', '生物', '细胞核', '生命', 'cell'],
    layers: [
      L(rot(ellipse(12, 12, 9.5, 8.25), 40), 'back'),
      L(rot(ellipse(11.5, 11.5, 8, 6.75), 40, 11.5, 11.5), 'body'),
      L(circ(13.75, 10.75, 3.5), 'back'),
      L(rot(pill(7.25, 14.4, 4.5, 2.2), -35, 9.5, 15.5), 'paper'),
      tilt(glint(5.5, 7.5, 2.5, false), -45, 6.75, 8.1),
    ],
  },
};
