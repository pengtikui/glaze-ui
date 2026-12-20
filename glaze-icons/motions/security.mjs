// 动效：安全与权限。格式见 ../motion.mjs，规则见 ../SPEC.md「动效」。
import { L, rr } from '../kit.mjs';

export default {
  lock: { say: '锁梁弹起再扣上', moves: { 0: { y: [-1.25, 0] } } },
  'lock-open': {
    say: '锁梁再抬高一点',
    moves: { 0: { y: [-1.1, -1.1, -0.75] } },
  },
  'lock-keyhole': {
    say: '钥匙在锁孔里拧一下，锁梁跟着一跳',
    moves: {
      2: { r: [90, 0], o: [12, 14.75] },
      0: { y: [0, -1, 0] },
    },
  },
  'lock-keyhole-open': {
    say: '锁梁绕着一侧转开',
    moves: { 0: { r: [-12, -6], o: [7.375, 11] } },
  },
  key: {
    say: '钥匙插进去拧一下',
    moves: { all: { x: [0.75, 0.75, 0], y: [0.75, 0.75, 0], r: [0, -12, 0] } },
  },
  'key-card': {
    say: '房卡左右刷一下',
    moves: { all: { x: [1.25, -1.25, 0] } },
  },
  shield: {
    say: '盾牌挡住一击，晃一下',
    moves: { all: { r: [-6, 3, 0], o: [12, 22] } },
  },
  'shield-user': {
    say: '盾牌里的人点一下头',
    moves: { 2: { y: [0.75, 0] } },
  },
  'badge-verified': {
    say: '对勾重新画一遍',
    moves: { 2: { w: [0.25, 1] } },
  },
  cctv: {
    say: '摄像头左右扫视',
    moves: { '1,2,3': { r: [-10, 8, 0], o: [10.75, 11] } },
  },
  detective: {
    say: '抬一下帽子',
    moves: { '0,1,4': { y: [-1.25, 0] } },
  },
  fingerprint: {
    say: '指纹由内到外描一遍',
    moves: {
      3: { w: [0.3, 1, 1, 1] },
      2: { w: [0.3, 0.3, 1, 1] },
      1: { w: [0.3, 0.3, 0.3, 1] },
    },
  },
  passkey: {
    say: '钥匙拧一下',
    moves: { 1: { r: [-12, 8, 0], o: [16.75, 8.75] } },
  },
  password: {
    say: '密码一位位输进去',
    extra: [
      { layer: L(rr(9.25, 9.5, 5.5, 6, 1), 'body', { sheen: false }) },
      { layer: L(rr(14.75, 9.5, 5.5, 6, 1), 'body', { sheen: false }) },
    ],
    moves: {
      e0: { rest: { a: 0 }, a: [1, 0, 0] },
      e1: { rest: { a: 0 }, a: [1, 1, 0] },
    },
  },
  radar: {
    say: '扫描扇面转一圈',
    moves: { 1: { r: 360 } },
  },
  'scan-face': {
    say: '取景框收紧，眨一下眼',
    moves: {
      0: { s: [0.9, 1] },
      2: { sy: [1, 0.15, 1], o: [12, 11.25] },
    },
  },
  siren: {
    say: '警灯闪烁',
    moves: { 0: { a: [0.1, 1, 0.1, 1] } },
  },
  vault: {
    say: '转动密码盘',
    moves: { 3: { r: [90, -45, 0], o: [10.75, 11] } },
  },
};
