// 基础几何。规范见 SPEC.md。
import { L, rr, circ, poly, glint } from '../kit.mjs';

export default {
  shapes: {
    zh: '形状', key: 'square', cat: 'shapes', words: ['形状', '几何', '图形', '圆形', '三角形', 'shapes'],
    layers: [
      L(poly([[12, 2.1], [18.25, 11.5], [5.75, 11.5]], [1.25, 1.25, 1.25]), 'body'),
      L(circ(7, 17, 4), 'body'),
      L(rr(13, 13, 8, 8, 2), 'back'),
      glint(4.5, 15.25, 2.5),
    ],
  },
};
