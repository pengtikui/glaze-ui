// 动效：科学与实验。格式见 ../motion.mjs，规则见 ../SPEC.md「动效」。
import { L, circ } from '../kit.mjs';

export default {
  beaker: {
    say: '倒进液体，液面涨上来',
    moves: { 1: { sy: [1.4, 1], o: [12.25, 22] } },
  },
  flask: {
    say: '瓶里的气泡往上冒',
    moves: { 3: { y: [-2.5, 0], a: [0, 1] } },
  },
  'test-tube': {
    say: '捏着试管口摇一摇',
    moves: { all: { r: [-8, 6, 0], o: [18.2, 5.8] } },
  },
  'test-tubes': {
    say: '试管里的液体晃动',
    moves: { 2: { sy: [1.3, 0.9, 1.1, 1], o: [12, 15] } },
  },
  'bunsen-burner': {
    say: '火苗跳动',
    moves: { '3,4': { sy: [1.1, 0.92, 1.05, 1], r: [-4, 4, -1, 0], o: [12, 11.25] } },
  },
  orbit: {
    say: '一颗卫星沿着环绕过来',
    extra: [{ layer: L(circ(15.9, 15.9, 1.4), 'paper') }],
    moves: { e0: { rest: { a: 0, x: -6.25, y: 4.4 }, a: [1, 1], x: [0, 3.6], y: [0, -4.7] } },
  },
  pi: {
    say: 'π 跳一下',
    moves: { all: { y: [-1.25, 0] } },
  },
  sigma: {
    say: '上下两横向右一推',
    moves: { 0: { x: [1, 0] } },
  },
  radiation: {
    say: '辐射标志转一格',
    moves: { 1: { r: 120 } },
  },
  telescope: {
    say: '望远镜抬头看',
    moves: { '1,2,3,4': { r: [-8, -4], o: [11.5, 10.5] } },
  },
  ufo: {
    say: '飞碟浮起来晃一晃',
    moves: { all: { y: [-1, -0.5], r: [-6, 4, 0], o: [12, 13.5] } },
  },
};
