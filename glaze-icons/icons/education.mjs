// 教育与学习。规范见 SPEC.md。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });
// 花边圆：n 个圆凸
const rosette = (cx, cy, ro, ri, n) => poly(Array.from({ length: n * 2 }, (_, i) => {
  const a = ((-90 + (i * 180) / n) * Math.PI) / 180, r = i % 2 ? ri : ro;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}), Array.from({ length: n * 2 }, (_, i) => (i % 2 ? 0.3 : 1.1)));
// 飘带尾：上沿 (x, y)，宽 w，长 h，下端燕尾
const tail = (x, y, w, h) => poly([[x, y], [x + w, y], [x + w, y + h], [x + w / 2, y + h - 2], [x, y + h]], [0, 0, 0.5, 0.5, 0.5]);
const closedBook = () => [
  L(rr(4, 2, 16, 20, 3.25), 'back'),
  L(rr(7.25, 2, 12.75, 16.75, [0, 3.25, 3.25, 0]), 'body'),
];

export default {
  abacus: {
    zh: '算盘', key: 'landscape', cat: 'education', words: ['算盘', '珠算', '计算', '数学', 'abacus'],
    layers: [
      L(rr(2, 4, 20, 16, 3), 'body', { cut: [rr(4, 7, 16, 11, 1)] }),
      S(join(line([4, 10], [20, 10]), line([4, 14.5], [20, 14.5])), 'back', 1.5),
      L(join(ellipse(6.875, 10, 1.375, 1.5), ellipse(17.125, 10, 1.375, 1.5), ellipse(6.875, 14.5, 1.375, 1.5), ellipse(12.875, 14.5, 1.375, 1.5), ellipse(17.125, 14.5, 1.375, 1.5)), 'back'),
      L(ellipse(11.125, 10, 1.375, 1.5), 'back'),
      glint(4.5, 4.875, 3.5, false),
    ],
  },

  award: {
    zh: '奖章', key: 'portrait', cat: 'education', words: ['奖章', '奖励', '荣誉', '成就', 'award'],
    layers: [
      tilt(L(tail(6.25, 12.5, 4.5, 9.9), 'back'), 18, 8.5, 12.5),
      tilt(L(tail(13.25, 12.5, 4.5, 9.9), 'back'), -18, 15.5, 12.5),
      L(rosette(12, 9.75, 7.75, 6.9, 12), 'body'),
      L(circ(12, 9.75, 3.75), 'back'),
      glint(6, 8, 3),
    ],
  },

  backpack: {
    zh: '书包', key: 'portrait', cat: 'education', words: ['书包', '背包', '双肩包', '上学', 'backpack'],
    layers: [
      S(arc(12, 6.25, 3.25, 180, 360), 'back', 2),
      L(join(rr(4, 11, 3, 9.5, [1.25, 0, 0, 1.25]), rr(17, 11, 3, 9.5, [0, 1.25, 1.25, 0])), 'back'),
      L(rr(5.5, 5.5, 13, 16.5, [4.5, 4.5, 3, 3]), 'body'),
      L(rr(8, 13.5, 8, 6, 1.75), 'back'),
      glint(7.25, 7.5, 3.5),
    ],
  },

  'book-open': {
    zh: '打开的书', key: 'landscape', cat: 'education', words: ['阅读', '读书', '打开的书', '文档', 'book open'],
    layers: [
      L(poly([[2, 6], [12, 7.5], [22, 6], [22, 20], [12, 20], [2, 20]], [1.5, 0, 1.5, 2, 0, 2]), 'back'),
      L(join(poly([[3.5, 4], [11.25, 5.5], [11.25, 18], [3.5, 17]], [1.5, 0, 0, 1]), poly([[20.5, 4], [12.75, 5.5], [12.75, 18], [20.5, 17]].reverse(), [1, 0, 0, 1.5])), 'body'),
      S(join(line([14.75, 9.25], [18.5, 8.5]), line([14.75, 12.5], [18.5, 11.75])), 'deep'),
      glint(5, 6.5, 4),
    ],
  },

  'book-stack': {
    zh: '一摞书', key: 'square', cat: 'education', words: ['一摞书', '书堆', '教材', '课本', 'books'],
    layers: [
      L(rr(3, 15, 18, 6, 1.75), 'body'),
      L(rr(4.75, 9, 15, 6, 1.75), 'back'),
      L(rr(5.5, 3, 12.5, 6, 1.75), 'body'),
      L(rr(15, 16.75, 4.5, 2.5, 0.75), 'paper'),
      L(rr(6.5, 10.75, 4, 2.5, 0.75), 'paper'),
      L(rr(13, 4.75, 3.5, 2.5, 0.75), 'paper'),
      glint(4.5, 16.25, 3.5, false),
    ],
  },

  'book-text': {
    zh: '书籍', key: 'portrait', cat: 'education', words: ['书籍', '书本', '课本', '读物', 'book'],
    layers: [
      ...closedBook(),
      S(join(line([10.5, 7.25], [16.75, 7.25]), line([10.5, 10.5], [14.5, 10.5])), 'deep'),
      glint(8.6, 12, 3.5),
    ],
  },

  book: {
    zh: '书', key: 'portrait', cat: 'education', words: ['书', '图书', '小说', '书签', 'book'],
    layers: [
      ...closedBook(),
      L(poly([[14, 2], [17, 2], [17, 10], [15.5, 8.5], [14, 10]], [0, 0, 0.5, 0.5, 0.5]), 'back'),
      glint(8.6, 4.5, 4),
    ],
  },

  'graduation-cap': {
    zh: '学士帽', key: 'wide', cat: 'education', words: ['学士帽', '毕业', '学位', '学生', 'graduation'],
    layers: [
      L(rr(6.5, 9, 11, 8, [0, 0, 5, 5]), 'back'),
      L(poly([[12, 5], [23.1, 9.75], [12, 14.5], [0.9, 9.75]], 1), 'body'),
      S(line([12, 9.75], [19.75, 11], [19.75, 15]), 'back', 1.5),
      L(rr(18.75, 14.5, 2, 4.5, [0.75, 0.75, 1, 1]), 'back'),
      glint(6.5, 8.75, 3, false),
    ],
  },

  'school-bell': {
    zh: '上课铃', key: 'portrait', cat: 'education', words: ['上课铃', '手摇铃', '铃铛', '下课', 'school bell'],
    layers: [
      L(rr(10.25, 2, 3.5, 8, [1.75, 1.75, 0, 0]), 'back'),
      L(circ(12, 20.25, 1.75), 'body'),
      L(join(rr(7, 8.5, 10, 7, [4, 4, 0, 0]), poly([[7, 12], [17, 12], [20, 18], [4, 18]], 0)), 'body'),
      L(rr(4, 16.75, 16, 2.75, 1.375), 'back'),
      glint(8.6, 10.5, 3.5),
    ],
  },

  whiteboard: {
    zh: '白板', key: 'square', cat: 'education', words: ['白板', '黑板', '讲课', '课堂', 'whiteboard'],
    layers: [
      S(join(line([7.5, 15.5], [5, 20.25]), line([16.5, 15.5], [19, 20.25])), 'back', 2),
      L(rr(3, 3, 18, 13.5, 2.5), 'back'),
      L(rr(4.75, 4.75, 14.5, 10, 1.25), 'body'),
      S(line([8.5, 12], [11, 9.25], [13.25, 11], [16.25, 7.75]), 'deep'),
      glint(6.25, 6.25, 3),
    ],
  },
};
