// 动效：教育与学习。格式见 ../motion.mjs，规则见 ../SPEC.md「动效」。
import { L, poly } from '../kit.mjs';

export default {
  abacus: {
    say: '拨过去一颗珠子',
    moves: { 3: { x: 3.25 } },
  },
  award: {
    say: '奖章下的两条飘带摆一下',
    moves: { 0: { r: [8, -4, 2, 0], o: [8.5, 12.5] }, 1: { r: [-8, 4, -2, 0], o: [15.5, 12.5] } },
  },
  backpack: {
    say: '背起书包颠两下',
    moves: { all: { y: [-1, 0, -0.5, 0] } },
  },
  'book-open': {
    say: '右边的书页翻到左边',
    extra: [{ layer: L(poly([[20.5, 4], [12.75, 5.5], [12.75, 18], [20.5, 17]].reverse(), [1, 0, 0, 1.5]), 'body') }],
    moves: { e0: { rest: { a: 0 }, a: [1, 1, 0], sx: [1, -1, -1], o: [12, 11] } },
  },
  'book-stack': {
    say: '最上面那本抽出来再推回去',
    moves: { '2,5': { x: [1.5, 0] } },
  },
  'book-text': {
    say: '封面翻开一点再合上',
    moves: { '1,2,3': { sx: [0.75, 1], o: [7.25, 12] } },
  },
  book: {
    say: '书签往下滑出一截',
    moves: { 2: { y: [1.5, 0] } },
  },
  'graduation-cap': {
    say: '学士帽抛起来再落下',
    moves: { all: { y: [-1.5, 0] } },
  },
  'school-bell': {
    say: '手摇铃摇两下，铃舌晚半拍',
    moves: {
      '0,2,3,4': { r: [10, -8, 5, -2, 0], o: [12, 4] },
      1: { r: [-4, 10, -6, 2, 0], o: [12, 4] },
    },
  },
  whiteboard: {
    say: '白板上的折线重新画出来',
    moves: { 3: { w: [0, 1] } },
  },
};
