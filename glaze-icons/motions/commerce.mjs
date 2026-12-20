// 动效：商业与金融。格式见 ../motion.mjs，规则见 ../SPEC.md「动效」。
import { L, S, rr, circ, poly, line } from '../kit.mjs';

const sparkle = (cx, cy, r) => poly([[cx, cy - r], [cx + r * 0.25, cy - r * 0.25], [cx + r, cy], [cx + r * 0.25, cy + r * 0.25], [cx, cy + r], [cx - r * 0.25, cy + r * 0.25], [cx - r, cy], [cx - r * 0.25, cy - r * 0.25]], 0.2);

export default {
  'credit-card': {
    say: '卡片刷一下',
    moves: { all: { x: [-1, 1, 0] } },
  },
  banknote: {
    say: '纸币扇一扇',
    moves: { all: { r: [-7, 5, 0], o: [12, 19] } },
  },
  banknotes: {
    say: '后面那张钞票抽出来一点',
    moves: { 0: { y: [-1.5, -1.5, 0] } },
  },
  coins: {
    say: '又一枚硬币摞上去',
    extra: [{ layer: L(rr(3, 7.5, 8.25, 4.5, 1.75), 'back') }],
    moves: { e0: { rest: { a: 0, y: -4 }, a: 1, y: 0 } },
  },
  'currency-dollar': {
    say: '硬币翻转一圈',
    moves: { '0,1,2,3': { sx: [-1, 1, 1] } },
  },
  'currency-yuan': {
    say: '符号重新写一遍',
    moves: { 2: { w: [0, 1] } },
  },
  percent: {
    say: '百分号转半圈',
    moves: { '0,1': { r: [90, 180, 180], s: [0.82, 0.9, 1] } },
  },
  'badge-percent': {
    say: '折扣符号画出来',
    moves: { 2: { w: [0, 1] }, 3: { a: [0, 0, 1] } },
  },
  barcode: {
    say: '扫描线扫过条码',
    extra: [{ layer: S(line([4, 12], [20, 12]), 'back', 1.5) }],
    moves: { e0: { rest: { w: 0 }, w: [1, 1], a: [1, 0] } },
  },
  'qr-code': {
    say: '扫描线从上扫到下',
    extra: [{ layer: S(line([3.5, 12], [20.5, 12]), 'deep', 1.5) }],
    moves: { e0: { rest: { a: 0, y: -8 }, a: [1, 1, 0], y: [-2, 6, 8] } },
  },
  wallet: {
    say: '钱包里抽出一张卡',
    moves: { 0: { y: [-1.5, -1.5, 0] } },
  },
  'piggy-bank': {
    say: '一枚硬币投进存钱罐',
    extra: [{ layer: L(circ(10, 5, 1.75), 'back'), at: 1 }],
    moves: { e0: { rest: { a: 0 }, a: [1, 1], y: [0, 5] } },
  },
  basket: {
    say: '一个果子落进篮子',
    extra: [{ layer: L(circ(12, 9, 2.5), 'back'), at: 1 }],
    moves: { e0: { rest: { a: 0, y: -3.5 }, a: 1, y: 0 } },
  },
  'shopping-cart': {
    say: '购物车往前推一下',
    moves: { all: { x: [1.25, -0.5, 0] } },
  },
  'shopping-bag': {
    say: '提起购物袋晃一晃',
    moves: { all: { r: [4, -3, 1.5, 0], o: [12, 3] } },
  },
  handbag: {
    say: '包盖掀开再扣上',
    moves: { '2,3': { sy: [0.5, 0.5, 1], o: [12, 9] } },
  },
  briefcase: {
    say: '锁扣弹开再扣上',
    moves: { 3: { y: [-1, 0] } },
  },
  calculator: {
    say: '按下按键，屏幕刷新',
    moves: { 2: { y: [0.5, 0] }, 1: { a: [1, 0.2, 1] } },
  },
  gem: {
    say: '钻石闪一下光',
    extra: [{ layer: L(sparkle(16.25, 13, 2.5), 'paper') }],
    moves: { e0: { rest: { a: 0, r: -45 }, a: [1, 0], r: [0, 45], o: [16.25, 13] } },
  },
  gift: {
    say: '盒盖掀起再落下',
    moves: { '0,1': { y: [-1.5, -1.5, 0], r: [-5, -5, 0], o: [3, 12] } },
  },
  invoice: {
    say: '账单一行行写出来，金额跟着出现',
    moves: { 2: { w: [0, 1] }, 3: { a: [0, 0, 1] } },
  },
  receipt: {
    say: '小票打印出来',
    moves: { '0,1,2,3': { sy: [0.7, 1], o: [12, 2] } },
  },
  landmark: {
    say: '柱子把屋顶撑起来',
    moves: { 1: { sy: [0.86, 1], o: [12, 18.5] }, 0: { y: [1.3, 0] } },
  },
  package: {
    say: '包裹落地颠一下',
    moves: { all: { y: [-1.25, 0.25, 0] } },
  },
  scale: {
    say: '秤盘一上一下摆',
    moves: {
      '3,6': { y: [1, -1, 0.5, 0] },
      0: { sy: [1.18, 0.82, 1.09, 1], o: [6.25, 7] },
      4: { y: [-1, 1, -0.5, 0] },
      1: { sy: [0.82, 1.18, 0.91, 1], o: [17.75, 7] },
    },
  },
  store: {
    say: '店门推开',
    extra: [{ layer: L(rr(13, 13, 4.25, 8, [1.5, 1.5, 0, 0]), 'deep'), at: 1 }],
    moves: { 1: { sx: [0.3, 0.3, 1], o: [13, 17] }, e0: { rest: { a: 0 }, a: 1 } },
  },
  tag: {
    say: '标签挂在孔上晃',
    moves: { all: { r: [8, -6, 3, 0], o: [8.75, 12] } },
  },
  tags: {
    say: '后面的标签翻出来摆一摆',
    moves: { 0: { r: [-8, 4, 0], o: [6.9, 10] } },
  },
};
