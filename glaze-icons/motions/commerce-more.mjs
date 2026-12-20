// 动效：商业、时间与旅行（补充）。格式见 ../motion.mjs，规则见 ../SPEC.md「动效」。
import { L, rr } from '../kit.mjs';

export default {
  // ---------- 商业 ----------
  'currency-euro': {
    say: '欧元符号擦掉一半再写回来',
    moves: { 2: { w: [0.2, 1] } },
  },
  'currency-pound': {
    say: '硬币上的英镑符号左右摆一下',
    moves: { 2: { r: [-12, 8, 0] } },
  },
  'currency-bitcoin': {
    say: '硬币转两下',
    moves: { '0,1,2,3': { sx: [0.55, 1, 0.55, 1] } },
  },
  'currency-exchange': {
    say: '两个箭头绕着转半圈，交换位置',
    moves: { '0,1': { r: 180 } },
  },
  'hand-coins': {
    say: '手一托，硬币抛起再落回',
    moves: {
      '0,1': { y: [-1.5, 0] },
      '2,3,4': { y: [-0.4, 0] },
    },
  },
  'cash-register': {
    say: '钱箱弹出来再推回去',
    moves: { '4,5': { y: [1.25, 1.25, 0] } },
  },
  coupon: {
    say: '存根撕开一点再贴回',
    moves: { 1: { x: [0.6, 0], r: [3, 0], o: [15.5, 19] } },
  },
  'gift-card': {
    say: '礼品卡抽出来亮一下',
    moves: { all: { y: [-1, 0], r: [-5, 2, 0], o: [12, 19] } },
  },
  'money-bag': {
    say: '钱袋落下，沉甸甸地一压',
    moves: { all: { y: [-1, 0, 0], sy: [1, 0.92, 1], o: [12, 22] } },
  },
  atm: {
    say: '出钞口吐出一张钞票',
    extra: [{ layer: L(rr(8.5, 12, 7, 6, 0.75), 'paper'), at: 2 }],
    moves: { e0: { rest: { a: 0, y: -3 }, a: 1, y: 0 } },
  },
  'package-open': {
    say: '两片箱盖扇一下',
    moves: { 0: { sy: [0.75, 1.05, 1], o: [12, 9.5] } },
  },
  gavel: {
    say: '法槌抬起敲下去',
    moves: { '0,2,3,4': { r: [6, -8, 0], o: [20.5, 21] } },
  },
  'hand-truck': {
    say: '推车往后一压推出去',
    moves: { all: { r: [-6, 0], x: [0.6, 0], o: [8.25, 18.25] } },
  },
  'tip-jar': {
    say: '硬币投进罐里，再来一枚',
    moves: { '0,1': { y: [3, 0], a: [0, 1] } },
  },
  'membership-card': {
    say: '皇冠跳一下戴正，积分条重新走满',
    moves: {
      1: { y: [-1, 0], r: [-8, 0], o: [9, 15] },
      2: { w: [0, 1] },
    },
  },
  'wallet-cards': {
    say: '卡片从卡包里抽出来一点',
    moves: {
      1: { y: [-1.5, -1] },
      0: { y: [0, -1, -0.75] },
    },
  },
  'barcode-scanner': {
    say: '扫描线上下扫一遍',
    moves: { '2,3': { y: [-4, 4, 0] } },
  },

  // ---------- 时间 ----------
  sundial: {
    say: '影子随着太阳转过去',
    moves: { 2: { r: -30, o: [11.5, 13.5] } },
  },
  'calendar-week': {
    say: '这一周的横条从左往右走满',
    moves: { 3: { sx: [0.2, 1], o: [7, 13.5] } },
  },
  'timer-reset': {
    say: '按一下，回转箭头逆时针转一圈',
    moves: {
      0: { y: [0.5, 0] },
      '2,3': { r: -360, o: [12, 14] },
    },
  },
  'time-zone': {
    say: '指针拨到另一个时区',
    moves: { 4: { r: 90, o: [15.75, 15.25] } },
  },
  pomodoro: {
    say: '拧一下番茄钟，指针倒回再走',
    moves: { 2: { r: [-90, 0], o: [12, 14.5] } },
  },

  // ---------- 旅行 ----------
  'ferris-wheel': {
    say: '摩天轮转一圈',
    ms: 720,
    moves: { '2,5': { r: 360, o: [12, 11] } },
  },
  'roller-coaster': {
    say: '小车沿着环道转一圈',
    extra: [{ layer: L(rr(10.5, 11.75, 3, 2.25, 0.75), 'back') }],
    moves: { e0: { rest: { a: 0 }, a: 1, r: 360, o: [12, 10.875] } },
  },
  'picnic-table': {
    say: '桌上放下一只杯子',
    extra: [{ layer: L(rr(15.5, 1.25, 2.5, 2.75, [0.25, 0.25, 0.75, 0.75]), 'back') }],
    moves: { e0: { rest: { a: 0, y: -0.75 }, a: 1, y: 0 } },
  },
  'swimming-pool': {
    say: '水波左右荡一下',
    moves: {
      '1,3': { x: [1, -1, 0] },
      2: { x: [-1, 1, 0] },
    },
  },
  'summit-flag': {
    say: '旗子插上山顶',
    moves: { 2: { y: [-1.5, 0] } },
  },
  'hot-spring': {
    say: '热气一缕缕往上冒',
    moves: { 1: { y: [-1, 0], a: [0.2, 1] } },
  },
  'sleeping-bag': {
    say: '打着呼，Z 往上飘',
    moves: { 0: { x: [0.5, 0], y: [-1, 0], a: [0.2, 1] } },
  },
};
