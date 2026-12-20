// 动效：家居与生活（补充）。格式见 ../motion.mjs，规则见 ../SPEC.md「动效」。
import { L, S, circ, join, line, raw } from '../kit.mjs';

export default {
  faucet: {
    say: '拧开龙头，水滴落下',
    moves: { 0: { sx: [0.6, 1], o: [10.5, 4.25] }, 3: { y: [1.25, 0], a: [0, 1] } },
  },
  sink: {
    say: '龙头流出水来',
    extra: [{ layer: S(line([15, 9.75], [15, 13]), 'deep', 1.5), at: 2 }],
    moves: { e0: { rest: { w: 0 }, w: 1 } },
  },
  broom: {
    say: '扫帚来回扫',
    moves: { all: { r: [8, -6, 3, 0], o: [19.5, 4.5] } },
  },
  dishwasher: {
    say: '喷出的水往上冲洗碗盘',
    extra: [{ layer: L(join(circ(8.25, 17.25, 0.6), circ(12, 17.5, 0.6), circ(15.75, 17.25, 0.6)), 'paper') }],
    moves: { e0: { rest: { a: 0 }, a: [1, 0], y: [-3.5, -6.5] }, 4: { y: [-0.5, 0] } },
  },
  curtains: {
    say: '窗帘往两边拉开',
    moves: {
      '0,2,5': { sx: [0.7, 0.7, 1], o: [3, 12] },
      '1,3': { sx: [0.7, 0.7, 1], o: [21, 12] },
    },
  },
  crib: {
    say: '婴儿床轻轻摇',
    moves: { all: { r: [4, -4, 2, 0], o: [12, 20] } },
  },
  'rocking-chair': {
    say: '摇椅前后摇',
    moves: { all: { r: [-7, 6, -3, 0], o: [12, 20] } },
  },
  stairs: {
    say: '小球一级级跳上楼梯',
    extra: [{ layer: L(circ(5.25, 15.25, 1.25), 'deep') }],
    moves: { e0: { rest: { a: 0 }, a: 1, x: [2.25, 4.5, 6.75, 9], y: [-6, -4.5, -10.5, -9] } },
  },
  fence: {
    say: '两根横杆重新架上',
    moves: { 1: { sx: [0, 1], o: [12, 13] } },
  },
  'brick-wall': {
    say: '最后一块砖砌上去',
    moves: { 2: { y: [-2.5, 0], a: [0, 1] } },
  },
  bookshelf: {
    say: '抽出一本书再放回去',
    moves: { 3: { y: [-2.25, -2.25, 0] } },
  },
  'laundry-basket': {
    say: '衣服丢进篮子',
    moves: { 0: { y: [-1.5, 0.75, 0] } },
  },
  'smoke-alarm': {
    say: '烟升上来，报警灯闪',
    moves: { 3: { y: [1.5, 0], a: [0, 1] }, 2: { a: [0.3, 1, 0.3, 1] } },
  },
  'fire-extinguisher': {
    say: '压下把手，喷嘴喷出来',
    extra: [{ layer: L(join(circ(6.125, 20.5, 1.25), circ(3.75, 21, 0.9), circ(8.5, 21, 0.9)), 'back', { sheen: false }) }],
    moves: { 2: { r: [6, 0], o: [11, 5] }, e0: { rest: { a: 0, y: -1.5, s: 0.5 }, a: [1, 0], y: [0, 0], s: [1, 1.2], o: [6.125, 20.5] } },
  },
  pillow: {
    say: '枕头拍一拍，鼓起来',
    moves: { 1: { sy: [0.86, 1.06, 1], o: [12, 17] } },
  },
  'sewing-machine': {
    say: '机针上下扎',
    moves: { 1: { y: [1, 0, 1, 0] } },
  },
  yarn: {
    say: '线头被拉出来',
    moves: { 0: { w: [0, 1] } },
  },
  needle: {
    say: '针往前一穿，线跟着画出来',
    moves: { '1,2': { x: [-0.75, 0], y: [0.75, 0] }, 0: { w: [0, 1] } },
  },
  'air-purifier': {
    say: '净化后的空气往上飘',
    moves: { 0: { w: [0, 1] } },
  },
  humidifier: {
    say: '水雾往上冒',
    moves: { 0: { y: [-1, 0], sx: [1.08, 1], o: [12, 8] } },
  },
  'water-heater': {
    say: '火苗烧起来',
    moves: { 2: { sy: [1.2, 0.9, 1.1, 1], r: [4, -3, 0], o: [16, 12.7] } },
  },
  'range-hood': {
    say: '油烟被吸进去',
    extra: [{ layer: S(raw(['M', 7.5, 15.5], ['L', 9, 12.5], ['M', 12, 15.5], ['L', 12, 12.5], ['M', 16.5, 15.5], ['L', 15, 12.5]), 'back', 1.5), at: 2 }],
    moves: { e0: { rest: { w: 0 }, w: [1, 1], y: [0, -1.5], a: [1, 0] } },
  },
  'rice-cooker': {
    say: '翻盖掀起再合上',
    moves: { 0: { r: [8, 8, 0], o: [20, 10] } },
  },
};
