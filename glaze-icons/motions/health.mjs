// 动效：医疗与健康。格式见 ../motion.mjs，规则见 ../SPEC.md「动效」。
export default {
  ambulance: {
    say: '警灯闪着向前开',
    moves: {
      '1,2,3,4,5': { x: [1, 0] },
      0: { x: [1, 0], a: [0.3, 1, 0.3, 1] },
    },
  },
  bandage: { say: '创可贴转正贴上', moves: { all: { r: [-10, 3, 0] } } },
  'first-aid': { say: '提起急救箱晃一下', moves: { all: { y: [-1, 0], r: [4, -3, 0], o: [12, 4] } } },
  'heart-pulse': {
    say: '心跳一下，心电线重新走一遍',
    moves: { '0,2': { s: [1.06, 0.98, 1] }, 1: { w: [0, 1] } },
  },
  'hospital-bed': { say: '病床推过去一点', moves: { all: { x: [1, 0] } } },
  'hospital-cross': { say: '十字转过一格', moves: { 1: { r: 90 } } },
  pill: { say: '胶囊翻过半圈', moves: { '0,1': { r: 180 } } },
  pills: { say: '瓶盖拧开再盖上', moves: { 0: { y: [-0.75, -0.75, 0], r: [-6, 6, 0], o: [12, 4.6] } } },
  stethoscope: { say: '听诊头摆过去听一听', moves: { '1,3,4': { r: [10, -6, 3, 0], o: [15.5, 13] } } },
  syringe: { say: '活塞推进去', moves: { '2,3,4': { x: [1.25, 0], y: [-1.25, 0] } } },
  'weight-scale': { say: '指针摆一下再停稳', moves: { 2: { r: [-55, 25, -8, 0], o: [12, 10.75] } } },
  wheelchair: {
    say: '轮椅向前推，轮子转',
    moves: { '1,2,3': { x: [1, 0] }, 0: { x: [1, 0], r: [90, 0], o: [9.25, 14.75] } },
  },
};
