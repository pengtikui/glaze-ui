// 家居与生活（补充）。规范见 SPEC.md。
import { L, S, rr, pill, circ, ellipse, poly, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });
const drop = (cx, top, h) => poly([[cx, top], [cx + h * 0.42, top + h * 0.62], [cx, top + h], [cx - h * 0.42, top + h * 0.62]], [0.5, h * 0.3, h * 0.3, h * 0.3]);
// 竖向的波浪线：n 段半圆，半径 r，从 (x, y) 开始向下
const wave = (x, y, n = 2, r = 1.5, flipped = false) => join(...Array.from({ length: n }, (_, i) => {
  const right = (i % 2 === 0) !== flipped;
  return arc(x, y + r * (2 * i + 1), r, -90, right ? 90 : -270);
}));
// 火苗（与 home.mjs 同形），k 缩放，dx/dy 平移
const flame = (dx = 0, dy = 0, k = 1) => ({ subs: [[['M', 12, 8.75], ['C', 14.4, 8.75, 15.2, 6.6, 14.3, 4.9], ['C', 13.9, 5.9, 13.3, 6.2, 12.8, 6.1], ['C', 13.4, 4.6, 12.9, 3, 11, 2], ['C', 11.2, 3.8, 9, 4.8, 9, 6.6], ['C', 9, 7.9, 10.3, 8.75, 12, 8.75]].map(([c, ...v]) => [c, ...v.map((t, i) => (i % 2 ? 2 + (t - 2) * k + dy : 12 + (t - 12) * k + dx))])] });
// 一缕向上飘的气流：从 (x, bottom) 到 (x + dx, top)，中段轻轻摆动
const breeze = (x, bottom, top, dx) => {
  const h = bottom - top;
  return { subs: [[['M', x, bottom], ['C', x + 1.1, bottom - h * 0.4, x + dx - 1.1, top + h * 0.4, x + dx, top]]], open: true };
};
const nd = (shape) => move(rot(shape, 45), -0.35, 0.28);
const picket = (x) => poly([[x + 1.75, 3.5], [x + 3.5, 6.75], [x + 3.5, 20], [x, 20], [x, 6.75]], [0.75, 0.5, 0.75, 0.75, 0.5]);
const pillow = (y, h) => poly([[2, y], [12, y + 1.75], [22, y], [20.75, y + h / 2], [22, y + h], [12, y + h - 1.75], [2, y + h], [3.25, y + h / 2]], [1, 8, 1, 8, 1, 8, 1, 8]);
const curtain = poly([[3, 4.5], [10.5, 4.5], [7.25, 13], [10.5, 21], [3, 21]], [0, 0, 4, 1, 1]);

export default {
  faucet: {
    zh: '水龙头', key: 'square', cat: 'home', words: ['水龙头', '龙头', '自来水', '用水', 'faucet', 'tap'],
    layers: [
      L(join(pill(6.5, 3, 8, 2.5), rr(9.5, 5, 2, 4.5, 0)), 'back'),
      L(rr(3, 7.5, 2.5, 7, [1.25, 0, 0, 1.25]), 'back'),
      L(poly([[5, 8.5], [21, 8.5], [21, 16], [16.5, 16], [16.5, 13], [5, 13]], [0, 3.5, 0.75, 0.75, 1.5, 0]), 'body'),
      L(drop(18.75, 17.5, 3.5), 'back', { sheen: false }),
      glint(6.5, 9.25, 4, false),
    ],
  },
  sink: {
    zh: '水槽', key: 'landscape', cat: 'home', words: ['水槽', '洗手池', '洗菜池', '厨房', 'sink'],
    layers: [
      S(join(line([9, 11.5], [9, 8.25]), arc(12, 8.25, 3, 180, 360)), 'back', 2.25),
      L(poly([[3.5, 12.5], [20.5, 12.5], [18.5, 20], [5.5, 20]], [0, 0, 2.5, 2.5]), 'body'),
      L(rr(2, 11, 20, 2.75, 1.375), 'back'),
      glint(5.25, 15, 3.5, false),
    ],
  },
  broom: {
    zh: '扫帚', key: 'square', cat: 'home', words: ['扫帚', '扫地', '打扫', '清洁', 'broom'],
    layers: [
      L(move(rot(join(pill(11, 2, 2, 11), rr(9, 12, 6, 2.75, 1)), 45), 1.62, -1.62), 'back'),
      L(move(rot(poly([[9.25, 14], [14.75, 14], [18, 22], [6, 22]], [0, 0, 1, 1]), 45), 1.62, -1.62), 'body'),
      S(move(rot(line([12, 17.5], [12, 20.25]), 45), 1.62, -1.62), 'deep'),
      { ...glint(10.5, 14.75, 3, false), shape: move(rot(glint(10.5, 14.75, 3, false).shape, 45), 1.62, -1.62) },
    ],
  },
  dishwasher: {
    zh: '洗碗机', key: 'square', cat: 'home', words: ['洗碗机', '洗碗', '餐具', '厨房电器', 'dishwasher'],
    layers: [
      L(rr(3, 3, 18, 18, 3.5), 'body'),
      L(rr(3, 3, 18, 4.5, [3.5, 3.5, 0, 0]), 'back'),
      L(pill(8, 4.375, 8, 1.75), 'deep'),
      L(rr(6, 9.5, 12, 9, 1.5), 'back'),
      L(join(rot(ellipse(9, 14, 1.5, 3), -12, 9, 17), rot(ellipse(12.75, 13.5, 1.5, 3.5), -12, 12.75, 17), rot(ellipse(16.25, 14.25, 1.25, 2.5), -12, 16.25, 17)), 'paper'),
      glint(3.75, 9.5, 3.5),
    ],
  },
  curtains: {
    zh: '窗帘', key: 'square', cat: 'home', words: ['窗帘', '布帘', '遮光', '窗户', 'curtains'],
    layers: [
      L(curtain, 'body'),
      L(flip(curtain), 'body'),
      L(rr(3, 12, 5.25, 2.25, 1.125), 'back'),
      L(rr(15.75, 12, 5.25, 2.25, 1.125), 'back'),
      L(pill(3, 3, 18, 2.5), 'back'),
      glint(4.5, 6.25, 4),
    ],
  },
  crib: {
    zh: '婴儿床', key: 'landscape', cat: 'home', words: ['婴儿床', '儿童床', '宝宝', '育儿', 'crib'],
    layers: [
      L(join(rr(2, 4, 3, 16, [1.5, 1.5, 0.75, 0.75]), rr(19, 4, 3, 16, [1.5, 1.5, 0.75, 0.75])), 'back'),
      L(join(rr(5, 6.5, 14, 2, 0), rr(7, 8, 2, 5.5, 0), rr(11, 8, 2, 5.5, 0), rr(15, 8, 2, 5.5, 0), rr(5, 13, 14, 3.5, 0)), 'body'),
      glint(6, 14.125, 4, false),
    ],
  },
  'rocking-chair': {
    zh: '摇椅', key: 'square', cat: 'home', words: ['摇椅', '躺椅', '椅子', '休闲', 'rocking chair'],
    layers: [
      S(arc(12, -4.125, 24, 109.15, 70.85), 'back', 2.25),
      L(join(rr(6.5, 13, 2, 6.75, 0), rr(15.5, 13, 2, 6.75, 0)), 'back'),
      L(join(poly([[3.25, 3.75], [6.5, 3], [9.75, 12], [6.25, 13]], [1.5, 1.5, 0, 0]), rr(6, 11.5, 12.5, 2.75, [0, 1.375, 1.375, 1])), 'body'),
      tilt(glint(5.1, 5, 3.5), -20, 5.7, 6.75),
    ],
  },
  stairs: {
    zh: '楼梯', key: 'square', cat: 'home', words: ['楼梯', '台阶', '阶梯', '上楼', 'stairs'],
    layers: [
      L(poly([[3, 16.5], [7.5, 16.5], [7.5, 12], [12, 12], [12, 7.5], [16.5, 7.5], [16.5, 3], [21, 3], [21, 21], [3, 21]], [1, 0, 1, 0, 1, 0, 1, 1.5, 1.5, 1.5]), 'body'),
      L(join(rr(3, 16.5, 4.5, 2, [1, 0, 0, 0]), rr(7.5, 12, 4.5, 2, [1, 0, 0, 0]), rr(12, 7.5, 4.5, 2, [1, 0, 0, 0]), rr(16.5, 3, 4.5, 2, [1, 1.5, 0, 0])), 'back'),
      glint(13.25, 10.25, 4),
    ],
  },
  fence: {
    zh: '篱笆', key: 'landscape', cat: 'home', words: ['篱笆', '栅栏', '围栏', '院子', 'fence'],
    layers: [
      L(join(picket(2), picket(7.5), picket(13), picket(18.5)), 'body'),
      L(join(rr(2, 8.5, 20, 2.5, 0.75), rr(2, 15, 20, 2.5, 0.75)), 'back'),
      glint(2.75, 11.75, 2.5),
    ],
  },
  'brick-wall': {
    zh: '砖墙', key: 'landscape', cat: 'home', words: ['砖墙', '砖块', '墙', '防火墙', 'brick wall'],
    layers: [
      L(rr(2, 4, 20, 16, 1.5), 'back'),
      L(join(
        rr(2, 4, 9.25, 4.25, [1.5, 1, 1, 1]),
        rr(2, 9.75, 4.25, 4.5, 1), rr(7.75, 9.75, 8.5, 4.5, 1), rr(17.75, 9.75, 4.25, 4.5, 1),
        rr(2, 15.75, 9.25, 4.25, [1, 1, 1, 1.5]), rr(12.75, 15.75, 9.25, 4.25, [1, 1, 1.5, 1]),
      ), 'body'),
      L(rr(12.75, 4, 9.25, 4.25, [1, 1.5, 1, 1]), 'body'),
      glint(3.5, 5.25, 4, false),
    ],
  },
  bookshelf: {
    zh: '书架', key: 'portrait', cat: 'home', words: ['书架', '书柜', '书', '阅读', 'bookshelf'],
    layers: [
      L(rr(4, 2, 16, 20, 2.5), 'body'),
      L(join(rr(6, 4.5, 12, 6.75, 1), rr(6, 13.25, 12, 6.75, 1)), 'back'),
      L(join(
        rr(7, 5.75, 2.25, 5.5, [0.6, 0.6, 0, 0]), rr(9.25, 6.75, 2.25, 4.5, [0.6, 0.6, 0, 0]),
        rot(rr(13.25, 6, 2.25, 5.5, 0.6), 18, 14.375, 11),
        rr(7, 14.5, 2.25, 5.5, [0.6, 0.6, 0, 0]), rr(10.75, 15.25, 2.25, 4.75, [0.6, 0.6, 0, 0]),
      ), 'paper'),
      L(rr(13, 14.25, 2.25, 5.75, [0.6, 0.6, 0, 0]), 'paper'),
      glint(5.5, 3, 3.5, false),
    ],
  },

  'laundry-basket': {
    zh: '洗衣篮', key: 'square', cat: 'home', words: ['洗衣篮', '脏衣篮', '收纳筐', '衣物', 'laundry basket'],
    layers: [
      L(join(circ(8.25, 8.5, 3), circ(13.5, 6.75, 3.75)), 'body', { sheen: false }),
      L(poly([[4, 11], [20, 11], [18, 21], [6, 21]], [0, 0, 2.5, 2.5]), 'body', {
        cut: [pill(8.25, 14, 1.75, 4.75), pill(11.125, 14, 1.75, 4.75), pill(14, 14, 1.75, 4.75)],
      }),
      L(rr(3, 9.5, 18, 3, 1.5), 'back'),
      glint(5.75, 13.25, 2.5),
    ],
  },
  'smoke-alarm': {
    zh: '烟雾报警器', key: 'square', cat: 'home', words: ['烟雾报警器', '烟感', '火警', '报警', 'smoke alarm'],
    layers: [
      L(rr(7, 3, 10, 3, [1, 1, 0, 0]), 'back'),
      L(rr(3, 5, 18, 6.5, [2, 2, 3.25, 3.25]), 'body'),
      L(pill(9, 8.25, 9, 1.75), 'deep'),
      S(join(wave(6.75, 14.125, 2), wave(12, 14.125, 2), wave(17.25, 14.125, 2)), 'back'),
      glint(4.75, 6.25, 3, false),
    ],
  },
  'fire-extinguisher': {
    zh: '灭火器', key: 'tall', cat: 'home', words: ['灭火器', '消防', '灭火', '安全', 'fire extinguisher'],
    layers: [
      S(line([11, 6.25], [6.125, 6.25], [6.125, 15]), 'back', 2.25),
      L(poly([[5.5, 14.5], [6.75, 14.5], [7.25, 18.5], [5, 18.5]], [0.25, 0.25, 0.5, 0.5]), 'back'),
      L(join(rot(rr(11, 3.25, 8, 2.25, 1.125), -12, 12, 4.35), rr(10.75, 3, 3.5, 5.5, [1, 1, 0, 0])), 'back'),
      L(rr(8.75, 8, 10, 14, [4, 4, 2, 2]), 'body'),
      glint(10.25, 10.75, 4),
    ],
  },
  pillow: {
    zh: '枕头', key: 'wide', cat: 'home', words: ['枕头', '靠枕', '抱枕', '睡觉', 'pillow'],
    layers: [
      L(pillow(7, 12), 'back'),
      L(pillow(5, 12), 'body'),
      glint(5.5, 8, 4, false),
    ],
  },
  'sewing-machine': {
    zh: '缝纫机', key: 'landscape', cat: 'home', words: ['缝纫机', '缝纫', '裁缝', '衣服', 'sewing machine'],
    layers: [
      L(rr(19.5, 5, 2.5, 7, 1.25), 'back'),
      S(line([6.25, 12.5], [6.25, 14.75]), 'back', 1.5),
      L(join(rr(3.5, 4, 16.5, 5.5, [2.75, 2.75, 0, 0]), rr(14, 4, 6, 13.5, [0, 2.75, 0, 0]), rr(3.5, 4, 5.5, 9, [2.75, 0, 1, 1])), 'body'),
      L(rr(2, 17, 20, 3, 1.5), 'back'),
      glint(5.25, 5.5, 4, false),
    ],
  },
  yarn: {
    zh: '毛线', key: 'circle', cat: 'home', words: ['毛线', '毛线球', '编织', '织毛衣', 'yarn'],
    layers: [
      S(join(arc(17.25, 19, 1.75, 180, 0), arc(20, 19, 1, 180, 360)), 'back', 1.75),
      L(circ(11, 11.5, 9), 'body'),
      S(join(arc(1, 21.5, 10.5, -68, -12), arc(1, 21.5, 14.5, -60, -26)), 'deep'),
      glint(9.5, 4.25, 3, false),
    ],
  },





  needle: {
    zh: '针线', key: 'square', cat: 'home', words: ['针线', '缝衣针', '针', '缝补', 'needle', 'thread'],
    layers: [
      S(move(arc(12.18, 11.82, 8, -45, 120), -0.35, 0.28), 'back'),
      L(nd(poly([[10.5, -0.5], [13.5, -0.5], [13.5, 19], [12, 24.5], [10.5, 19]], [1.5, 1.5, 0.5, 0.4, 0.5])), 'body', { cut: [nd(pill(11.25, 1.5, 1.5, 4.5))] }),
      { ...glint(11.375, 8, 4), shape: nd(glint(11.375, 8, 4).shape) },
    ],
  },
  'air-purifier': {
    zh: '空气净化器', key: 'tall', cat: 'home', hue: 'sky', words: ['空气净化器', '净化器', '空气', '除甲醛', 'air purifier'],
    layers: [
      // 瘦高机身立在底座上，正面一大块圆形格栅（同心挖孔），顶上三缕气流向上飘；用冷色免得像冒热气
      S(join(breeze(8.75, 6, 2.75, 0), breeze(12, 6, 2.75, 0), breeze(15.25, 6, 2.75, 0)), 'back', 1.5),
      L(rr(5, 19.75, 14, 2.25, [0, 0, 1.125, 1.125]), 'back'),
      L(rr(6, 8.25, 12, 11.75, [3.5, 3.5, 0, 0]), 'body'),
      L(circ(12, 13.75, 4), 'back', { cut: [circ(12, 13.75, 2.75), circ(12, 13.75, 1.5)] }),
      glint(7.25, 9.75, 2.5),
    ],
  },


  humidifier: {
    zh: '加湿器', key: 'portrait', cat: 'home', words: ['加湿器', '加湿', '喷雾', '水雾', 'humidifier'],
    layers: [
      L(join(circ(8.5, 6, 2.5), circ(12, 4.75, 2.75), circ(15.5, 6.25, 2.25), rr(8.5, 5, 7, 3.5, 0)), 'body', { sheen: false }),
      L(rr(10, 10, 4, 3, [1, 1, 0, 0]), 'back'),
      L(rr(4, 12, 16, 10, [5, 5, 3, 3]), 'body'),
      L(rr(4, 18.5, 16, 3.5, [0, 0, 3, 3]), 'back'),
      L(drop(12, 13, 4.25), 'deep'),
      glint(6, 14.25, 2),
    ],
  },
  'water-heater': {
    zh: '热水器', key: 'wide', cat: 'home', words: ['热水器', '电热水器', '洗澡', '热水', 'water heater'],
    layers: [
      L(join(rr(7.5, 13, 2, 6, [0, 0, 1, 1]), rr(14.5, 13, 2, 4.5, [0, 0, 1, 1])), 'back'),
      L(pill(2, 5, 20, 10), 'body'),
      L(flame(4, 6.5, 0.62), 'deep'),
      glint(5, 7, 4, false),
    ],
  },
  'range-hood': {
    zh: '油烟机', key: 'landscape', cat: 'home', words: ['油烟机', '抽油烟机', '吸油烟', '厨房', 'range hood'],
    layers: [
      L(rr(9, 4, 6, 7, [1, 1, 0, 0]), 'back'),
      L(poly([[7, 10], [17, 10], [22, 17], [2, 17]], [1.25, 1.25, 0, 0]), 'body'),
      L(rr(2, 16.5, 20, 3.5, [0, 0, 1.5, 1.5]), 'back'),
      L(pill(14.5, 17.375, 4, 1.75), 'deep'),
      glint(7.25, 11.75, 3, false),
    ],
  },
  'rice-cooker': {
    zh: '电饭煲', key: 'landscape', cat: 'home', words: ['电饭煲', '电饭锅', '煮饭', '厨房电器', 'rice cooker'],
    layers: [
      L(join(rr(10, 4, 4, 2.5, [1.25, 1.25, 0, 0]), rr(3.5, 6, 17, 4.5, [4, 4, 0, 0])), 'back'),
      L(rr(2, 10, 20, 10, [1, 1, 5, 5]), 'body'),
      L(rr(8, 12.5, 8, 4, 1.5), 'paper'),
      glint(3.75, 12, 3.5),
    ],
  },
};
