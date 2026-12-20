import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

// 倾斜一层（釉光跟着物体倾斜时用）
const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });

// 叶片：从 a 到 b 的两头尖的叶子，w 为最宽处的半宽。
const leafShape = (ax, ay, bx, by, w) => {
  const dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy);
  const nx = -dy / d, ny = dx / d, h = w / 0.75;
  const p = (t, s) => [ax + dx * t + nx * h * s, ay + dy * t + ny * h * s];
  return raw(['M', ax, ay], ['C', ...p(0.2, 1), ...p(0.8, 1), bx, by], ['C', ...p(0.8, -1), ...p(0.2, -1), ax, ay]);
};

// 水波：从 x0 起 n 段 90° 圆弧交替起伏，每段弦长 c。
const wave = (x0, y, n, c) => {
  const r = c / Math.SQRT2, o = r * Math.SQRT1_2;
  return join(...Array.from({ length: n }, (_, i) => {
    const xc = x0 + c * i + c / 2;
    return i % 2 ? arc(xc, y - o, r, 135, 45) : arc(xc, y + o, r, 225, 315);
  }));
};

// 三叶草的一片心形叶，尖朝圆心，朝上
const heartLeaf = join(circ(9.6, 6, 3), circ(14.4, 6, 3), poly([[6.75, 7.25], [17.25, 7.25], [12, 12.75]], [0.5, 0.5, 0.5]));

export default {
  bee: {
    zh: '蜜蜂', key: 'wide', cat: 'animals', words: ['蜜蜂', '蜂', '昆虫', '勤劳', 'bee'],
    layers: [
      L(join(rot(ellipse(10, 8.25, 2.75, 3.5), -20, 10, 8.25), rot(ellipse(15, 8.25, 2.75, 3.5), 20, 15, 8.25)), 'back'),
      L(poly([[18, 11.25], [22.6, 14], [18, 16.75]], [0.5, 0.75, 0.5]), 'back'),
      L(ellipse(12.75, 14, 7, 5), 'body'),
      S(join(line([12.75, 10.5], [12.75, 17.5]), line([16, 11.25], [16, 16.75])), 'deep'),
      L(circ(5.5, 13.5, 3.5), 'back'),
      glint(9.5, 10.75, 2.5),
    ],
  },
  beehive: {
    zh: '蜂箱', key: 'square', cat: 'nature', words: ['蜂巢', '蜂箱', '蜂蜜', '养蜂', 'beehive'],
    layers: [
      L(raw(['M', 4, 18.5], ['C', 4, 9.5, 7, 3, 12, 3], ['C', 17, 3, 20, 9.5, 20, 18.5]), 'body'),
      S(join(line([7, 9.5], [17, 9.5]), line([5.75, 14], [18.25, 14])), 'deep'),
      L(raw(...arc(12, 18.5, 2.5, 180, 360).subs[0]), 'deep'),
      L(pill(3, 18.5, 18, 2.5), 'back'),
      glint(8, 5.25, 2.5, false),
    ],
  },
  birdhouse: {
    zh: '鸟屋', key: 'portrait', cat: 'nature', words: ['鸟屋', '鸟窝', '鸟巢', '花园', 'birdhouse'],
    layers: [
      L(rr(11, 17, 2, 5, 0), 'back'),
      L(rr(6, 8.5, 12, 10, [0, 0, 2.5, 2.5]), 'body'),
      L(circ(12, 13.25, 2.25), 'deep'),
      L(poly([[12, 2], [21, 10], [3, 10]], [1.25, 1, 1]), 'back'),
      glint(7.6, 11.25, 3),
    ],
  },
  butterfly: {
    zh: '蝴蝶', key: 'square', cat: 'animals', words: ['蝴蝶', '昆虫', '春天', '花园', 'butterfly'],
    layers: [
      L(join(rot(ellipse(8.5, 17.1, 3, 3.9), 35, 8.5, 17.1), rot(ellipse(15.5, 17.1, 3, 3.9), -35, 15.5, 17.1)), 'back'),
      L(join(rot(ellipse(8, 9.25, 4.25, 5.6), -45, 8, 9.25), rot(ellipse(16, 9.25, 4.25, 5.6), 45, 16, 9.25)), 'body'),
      S(join(line([11.4, 7.5], [9.25, 4]), line([12.6, 7.5], [14.75, 4])), 'back'),
      L(pill(10.9, 6.75, 2.2, 12.5), 'back'),
      tilt(glint(6.6, 7.25, 3), -45, 7.2, 8.75),
    ],
  },
  cactus: {
    zh: '仙人掌', key: 'tall', cat: 'nature', words: ['仙人掌', '多肉', '沙漠', '绿植', 'cactus'],
    layers: [
      L(join(pill(5, 6.5, 3, 8), rr(5, 11.5, 6, 3, [0, 0, 1.5, 1.5])), 'back'),
      L(join(pill(16, 4, 3, 7), rr(13, 8, 6, 3, [0, 0, 1.5, 1.5])), 'back'),
      L(rr(9.5, 2, 5, 16, [2.5, 2.5, 0, 0]), 'body'),
      L(poly([[6.5, 17], [17.5, 17], [16.5, 22], [7.5, 22]], [0.75, 0.75, 1.25, 1.25]), 'back'),
      glint(10.6, 4.5, 4),
    ],
  },
  cat: {
    zh: '猫', key: 'landscape', cat: 'animals', words: ['猫', '小猫', '猫咪', '宠物', 'cat'],
    layers: [
      L(join(poly([[3, 12], [4.5, 3.4], [11, 8]], [0.75, 1, 0.75]), poly([[13, 8], [19.5, 3.4], [21, 12]], [0.75, 1, 0.75])), 'back'),
      L(ellipse(12, 13.5, 9.5, 6.5), 'body'),
      L(join(pill(7.25, 11.25, 2, 3.25), pill(14.75, 11.25, 2, 3.25)), 'deep'),
      L(poly([[10.4, 15.25], [13.6, 15.25], [12, 17.5]], [0.5, 0.5, 0.5]), 'deep'),
      tilt(glint(4.75, 11, 2.5), 20, 5.4, 12.25),
    ],
  },
  clover: {
    zh: '四叶草', key: 'square', cat: 'nature', words: ['四叶草', '幸运', '三叶草', '好运', 'clover'],
    layers: [
      S(line([12, 12], [16.5, 16.5], [18.75, 20]), 'back', 2),
      L(join(rot(heartLeaf, 90), rot(heartLeaf, 270)), 'back'),
      L(join(heartLeaf, rot(heartLeaf, 180)), 'body'),
      glint(8, 4.5, 2.5, false),
    ],
  },
  dog: {
    zh: '狗', key: 'landscape', cat: 'animals', words: ['狗', '小狗', '狗狗', '宠物', 'dog'],
    layers: [
      L(rr(5, 4.5, 14, 15.5, 6.5), 'body'),
      L(join(rot(ellipse(5, 10.5, 2.75, 5.5), 18, 5, 10.5), rot(ellipse(19, 10.5, 2.75, 5.5), -18, 19, 10.5)), 'back'),
      L(ellipse(12, 16, 4, 3), 'paper'),
      L(join(circ(9.25, 11, 1.15), circ(14.75, 11, 1.15), ellipse(12, 14.75, 1.6, 1.15)), 'deep'),
      glint(8.5, 6, 2.5, false),
    ],
  },
  fish: {
    zh: '鱼', key: 'wide', cat: 'animals', words: ['鱼', '金鱼', '海鲜', '水族', 'fish'],
    layers: [
      L(poly([[15.5, 12], [22, 4.25], [22, 19.75]], [0.5, 1.25, 1.25]), 'back'),
      L(ellipse(10.5, 12, 8.5, 6.75), 'body'),
      L(circ(6.75, 10.75, 1.15), 'deep'),
      S(line([11.25, 9.5], [11.25, 14.5]), 'deep'),
      glint(6.5, 7.5, 3.5, false),
    ],
  },
  flame: {
    zh: '火焰', key: 'portrait', cat: 'nature', words: ['火', '火焰', '热门', '燃烧', '连续', 'fire'],
    layers: [
      L(raw(
        ['M', 12, 22],
        ['C', 7.5, 22, 4, 18.75, 4, 14.5],
        ['C', 4, 10.75, 5, 7.75, 6.75, 5.5],
        ['C', 7.25, 7.75, 8.25, 9.5, 9.75, 10.25],
        ['C', 9.5, 6.75, 11.25, 4, 14, 2],
        ['C', 14.25, 5, 16, 6.75, 17.75, 9],
        ['C', 19.25, 10.75, 20, 12.5, 20, 14.5],
        ['C', 20, 18.75, 16.5, 22, 12, 22],
      ), 'body'),
      L(raw(
        ['M', 12, 20.25],
        ['C', 9.75, 20.25, 8.5, 18.75, 8.5, 17],
        ['C', 8.5, 15, 10.25, 13.75, 12.5, 11.75],
        ['C', 14.25, 13.75, 15.5, 15.25, 15.5, 17],
        ['C', 15.5, 18.75, 14.25, 20.25, 12, 20.25],
      ), 'paper'),
      tilt(glint(6.5, 11.5, 3), 25, 7.1, 13),
    ],
  },
  'flower-tulip': {
    zh: '郁金香', key: 'portrait', cat: 'nature', words: ['郁金香', '花', '春天', '鲜花', '送花', 'tulip'],
    layers: [
      L(join(leafShape(12, 21.9, 4, 13.5, 2.25), leafShape(12, 21.9, 20, 15, 2.25)), 'back'),
      S(line([12, 12], [12, 20.75]), 'back', 2.25),
      L(poly([[8.75, 7], [12, 1.75], [15.25, 7]], [0.5, 0.6, 0.5]), 'back'),
      L(poly([[6, 2], [12, 6.75], [18, 2], [18, 9], [12, 13.5], [6, 9]], [0.6, 0.5, 0.6, 4, 4, 4]), 'body'),
      glint(7.5, 5.5, 3),
    ],
  },
  flower: {
    zh: '花', key: 'square', cat: 'nature', words: ['花', '花朵', '开花', '春天', '花园', 'flower'],
    layers: [
      L(join(...[0, 72, 144, 216, 288].map((a) => rot(circ(12, 7.25, 4.25), a, 12, 12.5))), 'body'),
      L(circ(12, 12.5, 3), 'back'),
      glint(9.4, 5, 2.5),
    ],
  },
  leaf: {
    zh: '叶子', key: 'square', cat: 'nature', words: ['叶子', '环保', '绿色', '植物', '有机', 'leaf'],
    layers: [
      S(line([4.1, 19.9], [7.5, 16.5]), 'back', 2.25),
      L(leafShape(6.5, 17.5, 21, 3, 4.5), 'body'),
      S(line([9.5, 14.5], [16, 8]), 'deep'),
      tilt(glint(10.41, 7.785, 3, false), -45, 11.91, 8.41),
    ],
  },
  mountain: {
    zh: '山', key: 'landscape', cat: 'nature', words: ['山', '山峰', '登山', '户外', '风景', 'mountain'],
    layers: [
      L(poly([[10, 20], [16.25, 8.5], [22.6, 20]], [0, 1.25, 1]), 'body'),
      L(poly([[2, 20], [9, 2.4], [16.5, 20]], [1, 1.25, 0]), 'back'),
      L(poly([[2, 20], [9, 2.4], [10.75, 20]], [1, 1.25, 0]), 'body'),
      tilt(glint(6.25, 10.5, 3.5), 24, 6.9, 12.25),
    ],
  },
  mushroom: {
    zh: '蘑菇', key: 'square', cat: 'nature', words: ['蘑菇', '菌菇', '森林', '毒蘑菇', 'mushroom'],
    layers: [
      L(rr(8.5, 11, 7, 10, [0, 0, 3, 3]), 'back'),
      L(raw(['M', 3, 12], ['C', 3, 6.75, 7, 3, 12, 3], ['C', 17, 3, 21, 6.75, 21, 12], ['C', 21, 13.25, 20.25, 14, 19, 14], ['L', 5, 14], ['C', 3.75, 14, 3, 13.25, 3, 12]), 'body'),
      glint(6.5, 7, 2.5, false),
    ],
  },
  paw: {
    zh: '爪印', key: 'square', cat: 'animals', words: ['爪印', '宠物', '猫爪', '狗爪', 'paw'],
    layers: [
      L(join(ellipse(5.1, 10.4, 2.1, 2.6), ellipse(9.1, 6, 2.2, 3), ellipse(14.9, 6, 2.2, 3), ellipse(18.9, 10.4, 2.1, 2.6)), 'back'),
      L(raw(['M', 12, 12], ['C', 14.75, 12, 17.75, 15.5, 17.75, 18], ['C', 17.75, 20, 16.25, 21, 14.75, 21], ['C', 13.5, 21, 13, 20.5, 12, 20.5], ['C', 11, 20.5, 10.5, 21, 9.25, 21], ['C', 7.75, 21, 6.25, 20, 6.25, 18], ['C', 6.25, 15.5, 9.25, 12, 12, 12]), 'body'),
      glint(9, 15, 2.5),
    ],
  },
  planet: {
    zh: '星球', key: 'wide', cat: 'nature', words: ['星球', '土星', '宇宙', '太空', '天文', 'planet'],
    layers: [
      L(raw(...arc(12, 12, 7, -20, 160).subs[0]), 'body'),
      L(rot(ellipse(12, 12, 10.5, 3.25), -20), 'back', { cut: [rot(ellipse(12, 12, 8.25, 1.6), -20)] }),
      L(raw(...arc(12, 12, 7, 160, 340).subs[0]), 'body'),
      tilt(glint(7.75, 7.5, 2.5, false), -45, 9, 8.1),
    ],
  },
  rabbit: {
    zh: '兔子', key: 'portrait', cat: 'animals', words: ['兔子', '小兔', '宠物', '复活节', 'rabbit'],
    layers: [
      L(join(rot(pill(6.75, 2, 4.5, 11), -12, 9, 12), rot(pill(12.75, 2, 4.5, 11), 12, 15, 12)), 'back'),
      L(ellipse(12, 15.5, 8, 6.5), 'body'),
      L(join(circ(9, 15, 1.15), circ(15, 15, 1.15), ellipse(12, 17.5, 1.25, 0.95)), 'deep'),
      glint(5.75, 13.5, 2.5),
    ],
  },
  sprout: {
    zh: '幼苗', key: 'square', cat: 'nature', words: ['幼苗', '发芽', '成长', '环保', '新手', 'sprout'],
    layers: [
      S(line([12, 19.9], [12, 11]), 'back', 2.25),
      L(leafShape(12, 13, 3, 6.5, 3), 'back'),
      L(leafShape(12, 11.5, 21, 3, 4), 'body'),
      tilt(glint(14, 7, 3, false), -43, 15.5, 7.6),
    ],
  },
  'tree-pine': {
    zh: '松树', key: 'tall', cat: 'nature', words: ['松树', '圣诞树', '常青树', '森林', 'pine'],
    layers: [
      L(rr(10.5, 16, 3, 6, [0, 0, 1, 1]), 'back'),
      L(join(
        poly([[12, 1.5], [16.75, 8.5], [7.25, 8.5]], [0.6, 1, 1]),
        poly([[12, 5.25], [18.5, 12.75], [5.5, 12.75]], [0.6, 1, 1]),
        poly([[12, 9], [20.25, 17.25], [3.75, 17.25]], [0.6, 1, 1]),
      ), 'body'),
      tilt(glint(8.5, 13.5, 2.5), 40, 9.1, 14.75),
    ],
  },
  tree: {
    zh: '树', key: 'portrait', cat: 'nature', words: ['树', '树木', '公园', '森林', '自然', 'tree'],
    layers: [
      L(join(rr(10.5, 12, 3, 10, [0, 0, 1, 1]), rot(rr(12.5, 14, 2, 4, 1), 45, 13.5, 16)), 'back'),
      L(join(circ(12, 7.75, 5.75), circ(8, 11.75, 4), circ(16, 11.75, 4)), 'body'),
      tilt(glint(7.75, 5.5, 2.5, false), -45, 9, 6.1),
    ],
  },
  trees: {
    zh: '树林', key: 'square', cat: 'nature', words: ['树林', '森林', '树木', '公园', 'trees'],
    layers: [
      L(join(circ(15.5, 8.5, 5.5), rr(14.375, 12, 2.25, 9, [0, 0, 1, 1])), 'back'),
      L(rr(7.375, 14, 2.25, 7, [0, 0, 1, 1]), 'back'),
      L(join(circ(8.5, 10.5, 5.5)), 'body'),
      tilt(glint(5, 8.5, 2.5, false), -45, 6.25, 9.1),
    ],
  },
  volcano: {
    zh: '火山', key: 'landscape', cat: 'nature', words: ['火山', '喷发', '岩浆', '灾害', 'volcano'],
    layers: [
      L(poly([[1.4, 20], [8.5, 10.5], [15.5, 10.5], [22.6, 20]], [0.75, 1.5, 1.5, 0.75]), 'body'),
      L(join(rr(8.25, 10.5, 7.5, 2.5, [1.25, 1.25, 0, 0]), pill(9.25, 10.5, 2.5, 5.5), pill(12.75, 10.5, 2.5, 4)), 'back'),
      L(join(circ(10.25, 6.75, 2), circ(13.75, 6.25, 2.25), pill(7.75, 6.5, 8.75, 2.25)), 'back'),
      tilt(glint(5.25, 15.25, 3), 34, 5.9, 16.75),
    ],
  },
  waves: {
    zh: '海浪', key: 'landscape', cat: 'nature', words: ['海浪', '水', '大海', '海边', '游泳', 'waves'],
    layers: [
      S(wave(3.375, 6.1, 5, 3.45), 'body', 2.75),
      S(wave(3.375, 12, 5, 3.45), 'back', 2.75),
      S(wave(3.375, 17.9, 5, 3.45), 'body', 2.75),
      glint(4.375, 4.76, 1.5, false),
    ],
  },
  'wind-turbine': {
    zh: '风力发电', key: 'tall', cat: 'energy', words: ['风车', '风力发电', '风电', '新能源', 'wind turbine'],
    layers: [
      L(poly([[11, 10], [13, 10], [14, 22], [10, 22]], [0, 0, 0.5, 0.5]), 'back'),
      L(join(...[0, 120, 240].map((a) => rot(ellipse(12, 6, 1.75, 4), a, 12, 10))), 'body'),
      L(circ(12, 10, 2), 'back'),
      glint(11.375, 3.5, 2.5),
    ],
  },
};
