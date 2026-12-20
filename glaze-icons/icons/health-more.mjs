// 健康与医疗（续）。器官画成圆润的剪影，不画写实的结构；斜放的器械和 pill 一样转 -45°。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint, scale as kscale } from '../kit.mjs';

const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });
const tiltAll = (layers, deg, cx = 12, cy = 12) => layers.map((l) => tilt(l, deg, cx, cy));
// 以 (cx, cy) 为中心缩放一层（釉光不缩放，单独加）。
const shrink = (layer, k, cx = 12, cy = 12) => ({
  ...layer,
  shape: { ...layer.shape, subs: layer.shape.subs.map((seg) => seg.map((c) => [c[0], ...c.slice(1).map((v, i) => (i % 2 ? cy + (v - cy) * k : cx + (v - cx) * k))])) },
});
const plus = (cx, cy, len, t) => join(rr(cx - t / 2, cy - len / 2, t, len, t * 0.28), rr(cx - len / 2, cy - t / 2, len, t, t * 0.28));
// 水滴：尖头朝上，底部是半径 r 的圆。
const drop = (cx, top, bottom, r) => {
  const cy = bottom - r, k = 0.5523 * r, h = cy - top;
  return raw(
    ['M', cx, top],
    ['C', cx + r * 0.3, top + h * 0.35, cx + r, cy - r * 0.75, cx + r, cy],
    ['C', cx + r, cy + k, cx + k, cy + r, cx, cy + r],
    ['C', cx - k, cy + r, cx - r, cy + k, cx - r, cy],
    ['C', cx - r, cy - r * 0.75, cx - r * 0.3, top + h * 0.35, cx, top],
  );
};
// 小水滴（多边形），用在纸面和细节里。
const dropP = (cx, top, h) => poly([[cx, top], [cx + h * 0.42, top + h * 0.62], [cx, top + h], [cx - h * 0.42, top + h * 0.62]], [0.5, h * 0.3, h * 0.3, h * 0.3]);
// 几何心形：转 45° 的方块加两个圆。
const heartP = (cx, cy, s) => {
  const d = s * 0.3536;
  return join(rot(rr(cx - s / 2, cy - s / 2, s, s, [0, 0, 0.75, 0]), 45, cx, cy), circ(cx - d, cy - d, s / 2), circ(cx + d, cy - d, s / 2));
};
// 臼齿轮廓，按 (ox, oy) 缩放 k 倍。
const tooth = (k = 1, ox = 12, oy = 12, dx = 0, dy = 0) => {
  const p = (x, y) => [ox + (x - ox) * k + dx, oy + (y - oy) * k + dy];
  const C = (...v) => ['C', ...p(v[0], v[1]), ...p(v[2], v[3]), ...p(v[4], v[5])];
  return raw(
    ['M', ...p(12, 4)],
    C(13.6, 2.4, 16.2, 1.8, 18.1, 2.8),
    C(20.4, 4, 20.4, 8.5, 19.2, 11.5),
    C(18.4, 13.5, 18, 16, 17.6, 19.5),
    C(17.3, 22.4, 14.9, 22.6, 14.6, 20),
    C(14.2, 17.5, 13.6, 15, 12, 15),
    C(10.4, 15, 9.8, 17.5, 9.4, 20),
    C(9.1, 22.6, 6.7, 22.4, 6.4, 19.5),
    C(6, 16, 5.6, 13.5, 4.8, 11.5),
    C(3.6, 8.5, 3.6, 4, 5.9, 2.8),
    C(7.8, 1.8, 10.4, 2.4, 12, 4),
  );
};

export default {
  brain: {
    zh: '大脑', key: 'landscape', cat: 'health', words: ['大脑', '脑', '思考', '神经', 'brain'],
    layers: [
      L(join(circ(15.5, 15.75, 3.75), rr(10, 13, 3, 7, [0, 0, 1.5, 1.5])), 'back'),
      L(join(circ(6.75, 10.75, 4.75), circ(12, 9, 5), circ(17.25, 10.5, 4.75), rr(2.5, 10.5, 19, 6, [0, 0, 3, 3])), 'body'),
      S(join(arc(12, 7.75, 1.25, 270, 450), arc(12, 10.25, 1.25, 270, 90), arc(12, 12.75, 1.25, 270, 450)), 'deep'),
      glint(4.5, 8.25, 2),
    ],
  },
  tooth: {
    zh: '牙齿', key: 'portrait', cat: 'health', words: ['牙齿', '牙科', '口腔', '看牙', 'tooth'],
    layers: [
      L(tooth(), 'back'),
      L(tooth(0.86, 4, 2), 'body'),
      glint(6.75, 5.25, 3.5),
    ],
  },
  lungs: {
    zh: '肺', key: 'square', cat: 'health', words: ['肺', '呼吸', '肺部', '呼吸科', 'lungs'],
    layers: [
      L(poly([[8.25, 6], [9.5, 8], [9.5, 20], [3, 21], [3, 12]], [1.5, 1, 1.5, 2.5, 5]), 'body'),
      L(poly([[15.75, 6], [21, 12], [21, 21], [14.5, 20], [14.5, 8]], [1.5, 5, 2.5, 1.5, 1]), 'body'),
      S(join(line([12, 3.9], [12, 11.5]), line([12, 11.5], [9, 14]), line([12, 11.5], [15, 14])), 'back', 2),
      glint(4.75, 13, 3.5),
    ],
  },
  ear: {
    zh: '耳朵', key: 'tall', cat: 'health', words: ['耳朵', '听力', '耳鼻喉', '听觉', 'ear'],
    layers: [
      L(raw(
        ['M', 12, 2],
        ['C', 16, 2, 19, 5, 19, 9],
        ['C', 19, 12, 17.5, 13.5, 16, 15],
        ['C', 14.5, 16.5, 14.5, 18, 14, 19.5],
        ['C', 13.3, 21.5, 11.5, 22.3, 9.8, 21.8],
        ['C', 8, 21.3, 7.3, 19.5, 7.5, 18],
        ['C', 7.7, 16.5, 6.5, 15, 5.8, 13],
        ['C', 5.2, 11.6, 5, 10.3, 5, 9],
        ['C', 5, 5, 8, 2, 12, 2],
      ), 'body'),
      S(join(arc(12, 9, 3.5, 180, 360), arc(12, 9, 3.5, 0, 60), line([13.75, 12], [11.75, 14.5])), 'back', 2.25),
      glint(6.5, 7, 2.5),
    ],
  },
  'x-ray': {
    zh: 'X 光片', key: 'landscape', cat: 'health', words: ['X 光', '拍片', '影像', '骨骼', 'x-ray'],
    layers: [
      L(rr(2, 4, 20, 16, 3.5), 'body'),
      tilt(L(join(rr(7.5, 10.75, 9, 2.5, 0), circ(7.25, 10.5, 1.75), circ(7.25, 13.5, 1.75), circ(16.75, 10.5, 1.75), circ(16.75, 13.5, 1.75)), 'paper'), -35),
      glint(4, 6.5, 3.5),
    ],
  },
  'face-mask': {
    zh: '口罩', key: 'wide', cat: 'health', words: ['口罩', '防护', '防疫', '医用口罩', 'face mask'],
    layers: [
      S(rr(2.75, 7.75, 7, 9, 3.5), 'back', 1.5),
      S(rr(14.25, 7.75, 7, 9, 3.5), 'back', 1.5),
      L(poly([[5.5, 7], [12, 5], [18.5, 7], [18.5, 15], [12, 19.75], [5.5, 15]], [2, 3, 2, 2.5, 4, 2.5]), 'body'),
      S(line([9.75, 10.25], [14.25, 10.25]), 'deep'),
      S(line([10.25, 13.75], [13.75, 13.75]), 'deep'),
      glint(6.75, 9.25, 3),
    ],
  },
  'thermometer-medical': {
    zh: '体温计', key: 'square', cat: 'health', words: ['体温计', '体温', '发烧', '测温', 'thermometer'],
    layers: tiltAll([
      L(rr(15.5, 10.5, 9, 3, [0, 1.5, 1.5, 0]), 'back', { sheen: false }),
      L(rr(0.5, 8, 16, 8, [4, 2, 2, 4]), 'body'),
      L(rr(5, 10, 7.5, 4, 1.5), 'paper'),
      glint(3, 9.25, 1.5),
    ], -45),
  },
  'blood-drop': {
    zh: '血液', key: 'tall', cat: 'health', words: ['血液', '献血', '血型', '验血', 'blood'],
    layers: [
      L(drop(12, 2, 22, 7), 'back'),
      L(drop(11, 2.9, 20.5, 6), 'body'),
      L(plus(11.5, 15, 5.5, 2), 'paper'),
      glint(7, 10.5, 2.5),
    ],
  },
  'blood-pressure': {
    zh: '血压计', key: 'square', cat: 'health', words: ['血压计', '血压', '量血压', '高血压', 'blood pressure'],
    layers: [
      S(join(line([9.5, 15], [9.5, 16.25]), arc(13, 16.25, 3.5, 180, 90), line([13, 19.75], [15, 19.75])), 'back', 2.25),
      L(ellipse(18, 17.5, 3, 3.5), 'back'),
      L(circ(9.5, 9.5, 6.5), 'body'),
      L(circ(9.5, 9.5, 3.5), 'paper'),
      S(line([9.5, 9.5], [11.5, 7.5]), 'deep'),
      glint(3.875, 8.25, 2.5),
    ],
  },
  crutch: {
    zh: '拐杖', key: 'square', cat: 'health', words: ['拐杖', '腋拐', '骨折', '康复', 'crutch'],
    layers: tiltAll([
      L(join(poly([[8.5, 1.5], [10.5, 1.5], [10.5, 9], [12.75, 11.5], [13.1, 14.5], [10.9, 14.5], [8.5, 9.5]], [0, 0, 1, 0.5, 1, 1, 1.5]), poly([[13.5, 1.5], [15.5, 1.5], [15.5, 9.5], [13.1, 14.5], [10.9, 14.5], [11.25, 11.5], [13.5, 9]], [0, 0, 1.5, 1, 1, 0.5, 1])), 'back'),
      L(rr(10.9, 14, 2.2, 8, 0), 'back'),
      L(rr(10.25, 6.5, 3.5, 2.25, 0), 'body', { sheen: false }),
      L(rr(10.4, 21.5, 3.2, 2.75, [0.5, 0.5, 1.4, 1.4]), 'body', { sheen: false }),
      L(rr(6.5, -0.5, 11, 3.5, [1.75, 1.75, 1, 1]), 'body'),
    ].map((l) => shrink(l, 0.88, 12, 12.1)).concat([glint(10.5, 2.1, 3, false)]), 45).map((l) => ({ ...l, shape: move(l.shape, -1, 1) })),
  },
  inhaler: {
    zh: '吸入器', key: 'portrait', cat: 'health', words: ['吸入器', '哮喘', '喷雾', '呼吸', 'inhaler'],
    layers: [
      L(rr(11, 2, 7, 9, [2.5, 2.5, 0, 0]), 'back'),
      L(join(rr(10, 8, 10, 14, [2, 2, 3.5, 0]), rr(6, 15, 5, 7, 0)), 'body'),
      L(rr(4, 15.5, 3, 6, [1.5, 0, 0, 1.5]), 'back'),
      glint(11.75, 10, 4),
    ],
  },
  ointment: {
    zh: '药膏', key: 'square', cat: 'health', words: ['药膏', '软膏', '外用药', '涂抹', 'ointment'],
    layers: tiltAll([
      L(rr(0.75, 6.5, 3, 11, 1), 'back'),
      L(poly([[3.25, 7], [16, 8.5], [16, 15.5], [3.25, 17]], [0, 2, 2, 0]), 'body'),
      L(rr(15.5, 9.75, 7.5, 4.5, [0, 1.5, 1.5, 0]), 'back'),
      L(rr(6.5, 10, 6, 4, 1.5), 'paper'),
    ].map((l) => shrink(l, 0.89, 12, 12)).concat([glint(5, 8.6, 2, false)]), -45).map((l) => ({ ...l, shape: move(l.shape, 1.2, -1.2) })),
  },
  'eye-dropper': {
    zh: '滴眼液', key: 'tall', cat: 'health', words: ['滴眼液', '眼药水', '眼科', '滴剂', 'eye drops'],
    layers: [
      L(poly([[10, 1.5], [12.5, 7], [7.5, 7]], [0.5, 0.5, 0.5]), 'back'),
      L(rr(7, 6.5, 6, 3.5, 1), 'back'),
      L(rr(5, 9.5, 10, 12.5, [2.5, 2.5, 3.5, 3.5]), 'body'),
      L(drop(16.5, 6, 13, 2.5), 'back'),
      glint(6.75, 11.25, 4),
    ],
  },
  scalpel: {
    zh: '手术刀', key: 'square', cat: 'health', words: ['手术刀', '手术', '外科', '刀片', 'scalpel'],
    layers: tiltAll([
      L(poly([[13.5, 9.5], [23, 9.5], [17, 14.5], [13.5, 14.5]], [0, 0.5, 3.5, 0]), 'back'),
      L(rr(1, 10.25, 13, 3.75, [1.75, 0, 0, 1.75]), 'body'),
    ].map((l) => shrink(l, 1.13, 12, 12)).concat([glint(1.75, 11.5, 4.5, false)]), -38).map((l) => ({ ...l, shape: move(l.shape, 1.2, 0.4) })),
  },
  'mental-health': {
    zh: '心理健康', key: 'portrait', cat: 'health', words: ['心理健康', '心理', '情绪', '心理咨询', 'mental health'],
    layers: [
      L(raw(
        ['M', 11, 2],
        ['C', 16.25, 2, 19, 5.5, 19, 9.5],
        ['C', 19, 10.5, 20, 11.25, 20, 12.25],
        ['C', 20, 13, 19.25, 13.25, 18.75, 13.5],
        ['L', 18.75, 15.5],
        ['C', 18.75, 16.75, 17.75, 17.5, 16.25, 17.5],
        ['C', 15, 17.5, 14.5, 18, 14.5, 19],
        ['L', 14.5, 22],
        ['L', 6.5, 22],
        ['L', 6.5, 18.5],
        ['C', 4.75, 16.5, 4, 14, 4, 10.5],
        ['C', 4, 5.5, 7, 2, 11, 2],
      ), 'body'),
      L(heartP(11.75, 9.75, 4.25), 'paper'),
      glint(6, 6.5, 3),
    ],
  },
  'pill-bottle': {
    zh: '药瓶', key: 'square', cat: 'health', words: ['药瓶', '药片', '保健品', '吃药', 'pill bottle'],
    layers: [
      L(rr(3, 3, 11, 4, 1.5), 'back'),
      L(rr(3.75, 6.5, 9.5, 14.5, [1, 1, 3, 3]), 'body'),
      L(rr(5.5, 9.5, 6, 4.5, 1.5), 'paper'),
      L(rot(pill(12.5, 14.75, 9, 4.25), -45, 17, 16.875), 'back'),
      glint(5.25, 15, 3),
    ],
  },
  'hand-wash': {
    zh: '洗手', key: 'square', cat: 'health', words: ['洗手', '卫生', '清洁', '消毒', 'hand wash'],
    // 左上是水龙头，下面两只张开的手交叠着搓（后面一只用后片），右上飘着泡泡；两只手 + 泡泡，和单手的举手区分
    layers: (() => {
      // 张开的手：四指分开、拇指在左，外框约 (4, 3)–(21, 21)
      const hand = () => join(
        pill(6.5, 4.75, 2.5, 9), pill(10.5, 3, 2.5, 10), pill(14.5, 3.75, 2.5, 9), pill(18.5, 6.5, 2.5, 7),
        rot(pill(4.4, 10, 3, 8), -35, 5.9, 14), rr(6.5, 11, 14.5, 10, [1.5, 1.5, 5, 5]),
      );
      const pose = (shape, k, deg, x, y) => move(rot(kscale(shape, k, 12.5, 12), deg, 12.5, 12), x - 12.5, y - 12);
      const bubble = (cx, cy, r, hole = true) => L(circ(cx, cy, r), 'back', { cut: hole ? [circ(cx + r * 0.2, cy - r * 0.2, r * 0.45)] : undefined, sheen: false });
      return [
        L(join(rr(3, 3, 2.25, 5.5, [1.125, 0, 0, 1.125]), pill(5.5, 2.75, 4.5, 1.75), rr(5.25, 4.25, 7.25, 2.5, [0, 1.25, 0, 0]), rr(10, 4.25, 2.5, 4, [0, 1.25, 1, 1])), 'back'),
        L(pose(flip(hand(), 12.5), 0.66, -26, 9.25, 14.25), 'back'),
        L(pose(hand(), 0.66, 16, 15, 14.25), 'body'),
        bubble(18.5, 5.25, 2.5),
        bubble(15.25, 3.75, 1.25, false),
        glint(11.25, 14.5, 2.5),
      ];
    })(),
  },
  sanitizer: {
    zh: '消毒液', key: 'tall', cat: 'health', words: ['消毒液', '洗手液', '免洗', '消毒', 'sanitizer'],
    layers: [
      L(join(rr(8.5, 2, 6, 3, [1.25, 0, 0, 1.25]), rr(14, 2, 5, 2.25, [0, 1.1, 1.1, 0])), 'back'),
      L(rr(10.75, 4.5, 2.5, 3, 0), 'back', { sheen: false }),
      L(rr(8.5, 7, 7, 3, [1, 1, 0, 0]), 'back'),
      L(rr(5, 9.5, 14, 12.5, 3.5), 'body'),
      L(rr(8.75, 12.5, 8, 7, 1.75), 'paper'),
      L(dropP(12.75, 13.5, 5), 'deep'),
      glint(6.5, 11.75, 3),
    ],
  },
  'iv-drip': {
    zh: '输液', key: 'tall', cat: 'health', words: ['输液', '点滴', '吊瓶', '打点滴', 'iv drip'],
    layers: [
      L(rr(9.5, 2, 5, 3, [1.5, 1.5, 0, 0]), 'back', { cut: [pill(11, 2.75, 2, 1.5)] }),
      L(rr(5, 4.5, 14, 11, [2.5, 2.5, 4, 4]), 'body'),
      L(rr(8.5, 7, 7, 6, 1.5), 'paper'),
      L(dropP(12, 7.75, 4.5), 'deep'),
      L(rr(10, 15, 4, 4, [0, 0, 1.25, 1.25]), 'back'),
      S(line([12, 18.5], [12, 21.1]), 'back', 1.75),
      glint(6.5, 6.5, 3),
    ],
  },
  'mortar-pestle': {
    zh: '中药', key: 'square', cat: 'health', words: ['中药', '研钵', '捣药', '药臼', 'mortar and pestle'],
    layers: [
      L(rot(pill(12.5, 2, 3.5, 12), 35, 14.25, 8), 'body'),
      L(pill(3, 9.5, 18, 3), 'back'),
      L(rr(4.25, 11.5, 15.5, 7.5, [0, 0, 6.5, 6.5]), 'body'),
      L(rr(8.5, 18.5, 7, 2.5, [0, 0, 1.25, 1.25]), 'back'),
      glint(6, 13.25, 3, false),
    ],
  },
  'test-kit': {
    zh: '检测试剂', key: 'square', cat: 'health', words: ['检测试剂', '抗原', '检测卡', '自测', 'test kit'],
    layers: tiltAll([
      L(rr(2.75, 7, 18.5, 10, 3.5), 'body'),
      L(circ(6.5, 12, 1.75), 'deep'),
      L(rr(10, 8.5, 8.5, 7, 1.75), 'paper'),
      S(line([12.75, 10.875], [12.75, 13.125]), 'deep'),
      S(line([15.75, 10.875], [15.75, 13.125]), 'deep'),
      glint(4.5, 8.5, 2, false),
    ], -45),
  },
  prescription: {
    zh: '处方', key: 'portrait', cat: 'health', words: ['处方', '药方', '开药', '病历', 'prescription'],
    layers: [
      L(rr(4, 2, 16, 20, 3.5), 'body'),
      S(line([8, 6.75], [16, 6.75]), 'deep'),
      S(line([8, 10.25], [12.5, 10.25]), 'deep'),
      L(rot(pill(9.75, 13.5, 8.5, 4), -45, 14, 15.5), 'back'),
      glint(5.75, 12.5, 3),
    ],
  },
};
