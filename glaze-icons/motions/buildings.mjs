// 动效：建筑与场所、教育与学习（补充）。格式见 ../motion.mjs，规则见 ../SPEC.md「动效」。
import { L, S, rr, circ, ellipse, poly, raw, rot, join, line, arc } from '../kit.mjs';

export default {
  skyscraper: {
    say: '塔顶升上来封顶',
    moves: { 1: { y: [3, 0] } },
  },
  apartment: {
    say: '各家的灯此起彼伏地亮',
    moves: { 1: { a: [0.15, 1, 0.15, 1] }, 2: { a: [1, 0.15, 1, 1] } },
  },
  church: {
    say: '钟声从塔顶传开',
    extra: [{ layer: S(join(arc(12, 7.5, 5, -165, -125), arc(12, 7.5, 5, -55, -15)), 'back', 1.5) }],
    moves: { e0: { rest: { w: 0 }, w: [1, 1], a: [1, 0.35] } },
  },
  mosque: {
    say: '拱门打开',
    extra: [{ layer: L(rr(10, 16, 4, 5, [2, 2, 0, 0]), 'deep'), at: 3 }],
    moves: { 3: { sx: [0.25, 0.25, 1], o: [10, 18.5] }, e0: { rest: { a: 0 }, a: 1 } },
  },
  temple: {
    say: '寺里敲钟，钟声往两边传开',
    extra: [{ layer: S(join(arc(12, 14.5, 8.75, 160, 200), arc(12, 14.5, 8.75, -20, 20)), 'back', 1.5) }],
    moves: { e0: { rest: { w: 0, a: 0 }, w: 1, a: [1, 0.4, 1] } },
  },
  pagoda: {
    say: '高塔在风里微微晃',
    moves: { all: { r: [3, -2.5, 1.5, 0], o: [12, 22] } },
  },
  stadium: {
    say: '球在场上来回滚',
    extra: [{ layer: L(circ(12, 9.5, 1.25), 'paper') }],
    moves: { e0: { rest: { a: 0 }, a: 1, x: [-3.5, 3.5, 0] } },
  },
  'post-office': {
    say: '信封封上口',
    moves: { 3: { w: [0, 1] } },
  },
  'police-station': {
    say: '警徽上的星转一下',
    moves: { 3: { r: 72, o: [12, 11.25] } },
  },
  'fire-station': {
    say: '塔楼的警报灯闪',
    moves: { 1: { a: [0.1, 1, 0.1, 1] } },
  },
  government: {
    say: '旗子升到顶',
    extra: [{ layer: L(poly([[12.5, 3], [16.25, 4.25], [12.5, 5.5]], [0, 0.5, 0]), 'back') }],
    moves: { e0: { rest: { a: 0, y: 3 }, a: 1, y: 0 } },
  },
  'shopping-mall': {
    say: '遮阳棚随风一飘',
    moves: { 3: { sy: [1.3, 0.9, 1.1, 1], o: [12, 12.5] } },
  },
  cinema: {
    say: '招牌灯一盏盏亮起来',
    moves: {
      2: { a: [0.15, 1, 1, 1] },
      3: { a: [0.15, 0.15, 1, 1] },
      4: { a: [0.15, 0.15, 0.15, 1] },
    },
  },
  restaurant: {
    say: '揭开餐盖',
    moves: { 3: { y: [-1.25, -1.25, 0], r: [-12, -12, 0], o: [16, 16] } },
  },
  cabin: {
    say: '烟囱飘出一缕烟',
    extra: [{ layer: S(raw(['M', 16.75, 3.25], ['C', 17.75, 1.75, 19.25, 4, 21, 2.5]), 'back', 1.5) }],
    moves: { e0: { rest: { w: 0 }, w: 1 } },
  },
  university: {
    say: '屋顶像学士帽一样抛起',
    moves: { 2: { y: [-1.25, 0], r: [-6, 0], o: [12, 7] } },
  },
  city: {
    say: '楼一栋栋长起来',
    moves: {
      1: { sy: [0.85, 1, 1, 1], o: [6, 20] },
      0: { sy: [0.85, 0.85, 1, 1], o: [12, 20] },
      2: { sy: [0.85, 0.85, 0.85, 1], o: [18.25, 20] },
    },
  },
  fountain: {
    say: '喷泉喷出水来',
    moves: { 0: { w: [0, 1] }, 1: { a: [0, 0, 1] }, 2: { sy: [0.8, 1.06, 1], o: [12, 16.5] } },
  },
  monument: {
    say: '碑身从基座上立起来',
    moves: { '1,2': { sy: [0.8, 1], o: [12, 16.75] } },
  },
  park: {
    say: '树随风摇',
    moves: { '1,3': { r: [5, -4, 2, 0], o: [8, 13] } },
  },
  windmill: {
    say: '风车转过一格',
    moves: { 1: { r: 90, o: [12, 10] } },
  },
  bench: {
    say: '一片叶子飘落在长椅上',
    extra: [{ layer: L(rot(ellipse(15, 3, 1.6, 0.9), 30, 15, 3), 'deep') }],
    moves: { e0: { rest: { a: 0 }, a: 1, x: [-1.5, 0.5, -0.5], y: [3, 5.75, 8.25], r: [-30, 20, -30], o: [15, 3] } },
  },
  'pencil-ruler': {
    say: '铅笔沿着尺子画一道',
    moves: { '0,1,2,5': { x: [-1, 1, 0], y: [1, -1, 0] } },
  },
  teacher: {
    say: '老师在黑板上画出折线',
    moves: { 2: { w: [0, 1] } },
  },
  student: {
    say: '学生点头',
    moves: { '1,2,3': { y: [0.75, 0, 0.5, 0], r: [4, 0, 2, 0], o: [12, 13.5] } },
  },
  lectern: {
    say: '话筒前传出声音',
    extra: [{ layer: S(join(arc(11, 4.5, 3.75, 155, 205), arc(11, 4.5, 5.75, 157, 203)), 'back', 1.5) }],
    moves: { e0: { rest: { w: 0 }, w: 1 } },
  },
  'desk-globe': {
    say: '地球仪转一圈',
    moves: { 3: { sx: [-1, 1], o: [11, 9.5] } },
  },
  exam: {
    say: '批改打上对勾',
    moves: { 3: { w: [0, 1] } },
  },
  crayon: {
    say: '蜡笔来回涂',
    moves: { all: { x: [1, -1, 0.75, 0], y: [1, -1, 0.75, 0] } },
  },
  protractor: {
    say: '量出一个角',
    extra: [{ layer: S(line([12, 15], [12, 7.25]), 'deep', 1.5), at: 1 }],
    moves: { e0: { rest: { a: 0, r: -70 }, a: 1, r: 30, o: [12, 15] } },
  },
  'drawing-compass': {
    say: '圆规张开再合上',
    moves: { '1,3': { r: [6, 0], o: [12, 6.5] }, 0: { r: [-6, 0], o: [12, 6.5] } },
  },
  'school-bus': {
    say: '校车往前开一点再回来',
    moves: { all: { x: [1, 0] } },
  },
  'book-bookmark': {
    say: '书签往上一提',
    moves: { 2: { sy: [0.85, 1], o: [15.5, 2] } },
  },
  'online-class': {
    say: '屏幕里升起学士帽',
    moves: { 2: { a: [0, 1], y: [1.5, 0] } },
  },
  'pencil-case': {
    say: '拉链拉开，笔露出头',
    moves: { 3: { x: [-8, -8, 0] }, 0: { y: [0, -1.25, 0] } },
  },
};
