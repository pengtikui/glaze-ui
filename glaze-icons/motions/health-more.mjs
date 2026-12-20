// 动效：医疗与健康（补充）。格式见 ../motion.mjs，规则见 ../SPEC.md「动效」。
import { L, S, poly, circ, join, line, arc } from '../kit.mjs';

// 四角闪光：中心 (cx, cy)，半径 r
const sparkle = (cx, cy, r) => {
  const k = r * 0.3;
  return poly([[cx, cy - r], [cx + k, cy - k], [cx + r, cy], [cx + k, cy + k], [cx, cy + r], [cx - k, cy + k], [cx - r, cy], [cx - k, cy - k]], 0.2);
};

export default {
  brain: { say: '脑中缝重新画一遍，像在想事情', moves: { 2: { w: [0, 1] } } },
  tooth: {
    say: '牙齿亮出一道光',
    extra: [{ layer: L(sparkle(20.25, 4, 2.25), 'back') }],
    moves: { e0: { rest: { a: 0, s: 0.3 }, a: [1, 1, 0], s: [1.15, 1, 0.3], o: [20.25, 4] } },
  },
  lungs: {
    say: '吸两口气，肺鼓起来',
    moves: {
      '0,3': { sx: [1.1, 1, 1.1, 1], o: [9.5, 14] },
      1: { sx: [1.1, 1, 1.1, 1], o: [14.5, 14] },
    },
  },
  ear: {
    say: '声音一圈圈传到耳边',
    extra: [
      { layer: S(arc(17, 9, 3.5, -40, 40), 'back', 1.5) },
      { layer: S(arc(17, 9, 5.25, -35, 35), 'back', 1.5) },
    ],
    moves: {
      e0: { rest: { w: 0 }, w: [1, 1, 1] },
      e1: { rest: { w: 0 }, w: [0, 1, 1] },
    },
  },
  'x-ray': {
    say: '扫描线从上往下扫过',
    extra: [{ layer: S(line([4.5, 6.5], [19.5, 6.5]), 'paper', 1.5) }],
    moves: { e0: { rest: { a: 0 }, a: [1, 1, 0], y: [0, 11, 11] } },
  },
  'face-mask': {
    say: '耳带一拉，口罩戴好',
    moves: { 0: { x: [-0.75, 0] }, 1: { x: [0.75, 0] }, '2,3,4,5': { sy: [0.94, 1], o: [12, 12] } },
  },
  'thermometer-medical': { say: '体温计甩一甩', moves: { all: { r: [-6, 4, -2, 0], o: [4, 20] } } },
  'blood-drop': { say: '血滴落下压扁再弹起', moves: { all: { y: [-1.25, 0, 0], sy: [1, 0.9, 1], o: [12, 22] } } },
  'blood-pressure': {
    say: '捏一下气囊，指针升起来',
    moves: { 1: { s: [0.82, 1], o: [18, 17.5] }, 4: { r: [75, 50], o: [9.5, 9.5] } },
  },
  crutch: { say: '拐杖抬起再点地', moves: { all: { x: [0.75, 0], y: [-0.75, 0] } } },
  inhaler: {
    say: '按下药罐，喷出一口药雾',
    extra: [{ layer: L(join(circ(2.75, 16.75, 0.75), circ(2.5, 19.5, 0.9)), 'back'), at: 2 }],
    moves: {
      0: { y: [1.5, 0] },
      e0: { rest: { a: 0, x: 1.5 }, a: [1, 0], x: [0, -0.5] },
    },
  },
  ointment: {
    say: '盖子拧开再拧回去',
    moves: { 2: { x: [0.9, 0.9, 0], y: [-0.9, -0.9, 0], r: [25, -25, 0], o: [17.63, 6.37] } },
  },
  'eye-dropper': {
    say: '瓶身一捏，滴下一滴',
    moves: { 2: { sx: [0.92, 1], o: [10, 22] }, 3: { y: [3, 0, 0], a: [0, 0, 1] } },
  },
  scalpel: { say: '手术刀划一下', moves: { all: { x: [-0.8, 1, 0], y: [0.6, -0.8, 0] } } },
  'mental-health': { say: '心里的爱心跳一下', moves: { 1: { s: [1.2, 0.95, 1.08, 1], o: [11.75, 9.75] } } },
  'pill-bottle': {
    say: '瓶身一倾，药片滚出来',
    moves: { '0,1,2,4': { r: [10, 0], o: [13, 21] }, 3: { x: [1, 0], r: [45, 0], o: [17, 16.875] } },
  },
  'hand-wash': {
    say: '两手来回搓，泡泡往上冒',
    moves: {
      1: { x: [-0.75, 0.75, -0.75, 0] },
      '2,5': { x: [0.75, -0.75, 0.75, 0] },
      '3,4': { y: [-0.75, 0] },
    },
  },
  sanitizer: {
    say: '按下泵头，挤出一滴',
    extra: [{ layer: L(circ(18, 6, 0.9), 'back') }],
    moves: {
      '0,1': { y: [1, 0] },
      e0: { rest: { a: 0 }, a: [1, 1, 0], y: [0, 2, 3] },
    },
  },
  'iv-drip': {
    say: '滴壶里落下一滴',
    extra: [{ layer: L(circ(12, 16, 0.7), 'paper') , at: 5 }],
    moves: { e0: { rest: { a: 0 }, a: [1, 1, 0], y: [0, 2, 2] } },
  },
  'mortar-pestle': { say: '药杵捣两下', moves: { 0: { x: [-0.6, 0, -0.6, 0], y: [0.9, 0, 0.9, 0] } } },
  'test-kit': {
    say: '滴进样本，检测线依次显出来',
    moves: { 1: { s: [0.6, 1], o: [8.11, 15.89] }, 3: { w: [0, 1, 1] }, 4: { w: [0, 0, 1] } },
  },
  prescription: {
    say: '处方一行行写出来',
    moves: { 1: { w: [0, 1, 1] }, 2: { w: [0, 0, 1] } },
  },
};
