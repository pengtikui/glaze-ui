// 健康与医疗。十字统一用 plus()，药片、创可贴这类斜放的物体转 -45°。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

const plus = (cx, cy, len, t) => join(rr(cx - t / 2, cy - len / 2, t, len, t * 0.28), rr(cx - len / 2, cy - t / 2, len, t, t * 0.28));
const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });
// 心形：k 为纵向比例。
const heart = (cx, cy, w, k = 1) => { const h = w * k; return raw(['M', cx, cy - 0.2 * h], ['C', cx, cy - 0.45 * h, cx - 0.5 * w, cy - 0.45 * h, cx - 0.5 * w, cy - 0.15 * h], ['C', cx - 0.5 * w, cy + 0.1 * h, cx - 0.2 * w, cy + 0.25 * h, cx, cy + 0.45 * h], ['C', cx + 0.2 * w, cy + 0.25 * h, cx + 0.5 * w, cy + 0.1 * h, cx + 0.5 * w, cy - 0.15 * h], ['C', cx + 0.5 * w, cy - 0.45 * h, cx, cy - 0.45 * h, cx, cy - 0.2 * h]); };

export default {
  ambulance: {
    zh: '救护车', key: 'wide', cat: 'health', words: ['救护车', '急救', '120', '急诊', 'ambulance'],
    layers: [
      L(rr(7.25, 5, 3, 2.5, [1, 1, 0, 0]), 'back', { sheen: false }),
      L(join(rr(2, 7, 14, 10, [2.5, 1, 0, 2.5]), poly([[15, 9.5], [18.75, 9.5], [22, 13], [22, 17], [15, 17]], [0, 1.5, 1.5, 1.5, 0])), 'body'),
      L(poly([[16.5, 11], [18.25, 11], [20, 13.25], [16.5, 13.25]], [0.5, 0.5, 0.5, 0.5]), 'paper'),
      L(plus(9, 11.75, 5, 1.75), 'deep'),
      L(join(circ(6.5, 16.75, 2.25), circ(17.5, 16.75, 2.25)), 'back'),
      glint(3.75, 9, 3),
    ],
  },
  bandage: {
    zh: '创可贴', key: 'square', cat: 'health', words: ['创可贴', '绷带', '伤口', '包扎', 'bandage'],
    layers: [
      tilt(L(rr(1.15, 7.5, 21.7, 9, 4), 'body'), -45),
      tilt(L(rr(8.5, 9, 7, 6, 1.5), 'paper'), -45),
      tilt(L(join(circ(4.75, 12, 1.1), circ(19.25, 12, 1.1)), 'deep'), -45),
      tilt(glint(4.25, 8.75, 2, false), -45),
    ],
  },
  'first-aid': {
    zh: '急救包', key: 'landscape', cat: 'health', words: ['急救包', '医药箱', '药箱', '急救', 'first aid'],
    layers: [
      L(rr(7.75, 4, 8.5, 6, 2.25), 'back', { cut: [rr(9.75, 6, 4.5, 4, 0.75)] }),
      L(rr(2, 7.5, 20, 12.5, 3.5), 'body'),
      L(circ(12, 13.75, 4.25), 'paper'),
      L(plus(12, 13.75, 5, 1.75), 'deep'),
      glint(4, 9.5, 3.5),
    ],
  },
  'heart-pulse': {
    zh: '心率', key: 'square', cat: 'health', words: ['心率', '脉搏', '心电图', '心跳', 'heart pulse'],
    layers: [
      L(heart(12, 11.3, 18, 1.2), 'body'),
      S(line([6, 11.75], [9, 11.75], [10.5, 9], [13, 15], [14.5, 11.75], [18, 11.75]), 'paper', 2),
      glint(5.5, 6.75, 2.5, false),
    ],
  },
  'hospital-bed': {
    zh: '病床', key: 'landscape', cat: 'health', words: ['病床', '住院', '床位', '护理', 'hospital bed'],
    layers: [
      L(join(rr(2, 4, 2.75, 14, [1.25, 1.25, 0, 0]), rr(19.25, 9.5, 2.75, 8.5, [1.25, 1.25, 0, 0]), rr(2, 15, 20, 3, [0, 0, 1, 1])), 'back'),
      L(poly([[4.75, 6.5], [7.25, 6.5], [10.25, 11], [19.25, 11], [19.25, 15], [4.75, 15]], [0, 1.25, 1.25, 0, 0, 0]), 'body'),
      L(join(circ(5, 19, 1), circ(19, 19, 1)), 'back', { sheen: false }),
      glint(11.5, 12.25, 3.5, false),
    ],
  },
  'hospital-cross': {
    zh: '医院', key: 'square', cat: 'health', words: ['医院', '医疗', '诊所', '红十字', 'hospital'],
    layers: [
      L(rr(3, 3, 18, 18, 4.5), 'back'),
      L(plus(12, 12, 13, 5.25), 'body'),
      glint(10.25, 6.5, 3),
    ],
  },
  pill: {
    zh: '胶囊', key: 'square', cat: 'health', words: ['胶囊', '药片', '药', '用药', 'pill'],
    layers: [
      L(rot(pill(1.15, 7.5, 21.7, 9), -45), 'back'),
      L(rot(rr(1.15, 7.5, 10.85, 9, [4.5, 0, 0, 4.5]), -45), 'body'),
      tilt(glint(4.25, 9.25, 4, false), -45),
    ],
  },
  pills: {
    zh: '药品', key: 'tall', cat: 'health', words: ['药瓶', '处方药', '药品', '保健品', 'pill bottle'],
    layers: [
      L(rr(6, 2, 12, 5.25, 1.5), 'back'),
      L(rr(5, 6.75, 14, 15.25, [1.5, 1.5, 3.5, 3.5]), 'body'),
      L(rr(7.5, 11, 9, 7.5, 1.75), 'paper'),
      L(plus(12, 14.75, 4.5, 1.75), 'deep'),
      glint(6.5, 8.75, 1.75, false),
    ],
  },
  stethoscope: {
    zh: '听诊器', key: 'square', cat: 'health', words: ['听诊器', '医生', '问诊', '体检', 'stethoscope'],
    layers: [
      // 听筒在右，胸件在左下，釉光落在胸件左侧
      ...[
        S(join(line([4.5, 4.5], [4.5, 9]), arc(8.5, 9, 4, 180, 0), line([12.5, 9], [12.5, 4.5])), 'back', 2.25),
        S(join(line([8.5, 13], [8.5, 15.5]), arc(12, 15.5, 3.5, 180, 90), line([12, 19], [14.5, 19])), 'back', 2.25),
        L(join(circ(4.5, 4.5, 1.5), circ(12.5, 4.5, 1.5)), 'back', { sheen: false }),
        L(circ(16.75, 16.75, 4.25), 'body'),
      ].map((l) => ({ ...l, shape: flip(l.shape) })),
      glint(4.75, 14.5, 2),
    ],
  },
  syringe: {
    zh: '注射器', key: 'square', cat: 'health', words: ['注射器', '打针', '疫苗', '针管', 'syringe'],
    layers: [
      ...[
        L(rr(17.5, 11.25, 6.9, 1.5, [0, 0.75, 0.75, 0]), 'back', { sheen: false }),
        L(rr(15.5, 10.25, 2.5, 3.5, [0, 1, 1, 0]), 'back'),
        L(rr(2.5, 10.75, 5, 2.5, 0), 'back'),
        L(rr(1.5, 8.5, 2, 7, 1), 'back'),
        L(rr(6.5, 7.5, 1.75, 9, 0.75), 'back'),
        L(rr(7.5, 8.25, 8.5, 7.5, [0, 1.25, 1.25, 0]), 'body'),
        L(rr(12, 8.25, 4, 7.5, [0, 1.25, 1.25, 0]), 'back'),
        glint(9, 9.75, 2.25, false),
      ].map((l) => tilt(l, -45)),
    ],
  },
  'weight-scale': {
    zh: '体重秤', key: 'square', cat: 'health', words: ['体重秤', '称重', '体重', '健身', 'scale'],
    layers: [
      L(rr(3, 3, 18, 18, 4.5), 'body'),
      L(rr(6.5, 5.5, 11, 7, [5.5, 5.5, 1.5, 1.5]), 'paper'),
      S(line([12, 10.75], [14, 8]), 'deep'),
      glint(5, 14.5, 3.5),
    ],
  },
  wheelchair: {
    zh: '轮椅', key: 'square', cat: 'health', words: ['轮椅', '无障碍', '残障', '出行', 'wheelchair'],
    layers: [
      S(arc(9.25, 14.75, 5.125, -50, 230), 'back', 2.25),
      L(circ(11, 5.25, 2.25), 'body', { sheen: false }),
      L(join(rr(8.75, 9, 3.25, 6.25, [1.6, 1.6, 0, 1.6]), rr(8.75, 12, 7.5, 3.25, [0, 0, 0, 1.6]), rr(14.5, 12, 3.25, 9, [0, 1.6, 0, 1.6]), rr(14.5, 17.75, 6.5, 3.25, [0, 1.6, 1.6, 0])), 'body'),
      glint(9.75, 9.75, 1.75),
    ],
  },
};
