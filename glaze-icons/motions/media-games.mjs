// 动效：影音与游戏（补充）。格式见 ../motion.mjs，规则见 ../SPEC.md「动效」。
import { L, S, rr, line, arc } from '../kit.mjs';

export default {
  // ---------- 影音 ----------
  'cassette-tape': {
    say: '两个卷盘转起来',
    extra: [
      { layer: L(rr(7.65, 10.05, 2.5, 0.9, 0.45), 'paper') },
      { layer: L(rr(13.85, 10.05, 2.5, 0.9, 0.45), 'paper') },
    ],
    moves: {
      e0: { rest: { a: 0 }, a: 1, r: 180, o: [8.9, 10.5] },
      e1: { rest: { a: 0 }, a: 1, r: 180, o: [15.1, 10.5] },
    },
  },
  'camera-switch': { say: '两支箭头绕镜头转半圈', moves: { '2,3': { r: 180, o: [12, 13.25] } } },
  'circle-play': { say: '播放三角向右推一下', moves: { 3: { x: [1.25, 0] } } },
  'circle-pause': { say: '两根竖条按下去', moves: { 3: { y: [1, 0] } } },
  'circle-stop': { say: '方块落下停稳', moves: { 3: { y: [-1.25, 0] } } },
  violin: {
    say: '琴弓搭上琴弦来回拉，拉完收走',
    extra: [{ layer: S(line([6.25, 10.5], [14.25, 18.5]), 'back', 1.5) }],
    moves: { e0: { rest: { a: 0 }, a: [1, 1, 1, 0], x: [1.25, -1.25, 1.25, 0], y: [1.25, -1.25, 1.25, 0] } },
  },
  saxophone: {
    say: '号口吹出声波',
    extra: [
      { layer: S(arc(16.6, 8, 3, 235, 305), 'back', 1.5) },
      { layer: S(arc(16.6, 8, 5.5, 245, 295), 'back', 1.5) },
    ],
    moves: { e0: { rest: { w: 0 }, w: [1, 1] }, e1: { rest: { w: 0 }, w: [0, 1] } },
  },
  trumpet: { say: '活塞按下两次', moves: { 1: { y: [1, 0, 1, 0] } } },
  theater: {
    say: '两张面具一左一右晃',
    moves: { '0,1,2': { r: [8, 0], o: [15.25, 9.25] }, '3,4,5': { r: [-8, 0], o: [8.75, 14.75] } },
  },
  'glasses-3d': {
    say: '左右镜片交替闪',
    moves: { 2: { a: [0.25, 1, 1] }, 3: { a: [1, 0.25, 1] } },
  },
  'music-score': { say: '谱上的音符摆一下', moves: { 2: { r: [-10, 6, 0], o: [10, 16.5] } } },
  audiobook: { say: '耳机跟着声音跳两下', moves: { '0,1': { y: [-1, 0, -0.5, 0] } } },

  // ---------- 游戏 ----------
  'chess-knight': { say: '马跃起再落下', moves: { '0,2': { y: [-1.5, 0], r: [-8, 0], o: [12, 18.75] } } },
  'chess-pawn': { say: '兵向前挪一步', moves: { '0,1,2,4': { y: [-1.25, 0] } } },
  'go-stones': { say: '白子拿起再落下', moves: { 3: { y: [-1.5, 0] } } },
  mahjong: { say: '前面一张牌摸起来再放下', moves: { '1,2,3': { y: [-1.25, 0] } } },
  'poker-chip': { say: '筹码转过一格', moves: { 1: { r: 60 } } },
  'toy-brick': { say: '积木落下扣上', moves: { all: { y: [-1.5, 0] } } },
  kite: { say: '风筝在风里摆一下', moves: { all: { r: [-6, 5, 0] } } },
  'arcade-machine': {
    say: '摇杆左右扳一下，按钮按下',
    moves: { 3: { r: [-30, 25, 0], o: [9, 15.5] }, 5: { y: [0, 0.5, 0] } },
  },
  'claw-machine': {
    say: '爪子抓着小熊往上提',
    moves: { 0: { sy: [0.69, 1], o: [12, 2] }, '1,2,3,4,5': { y: [-1.25, 0] } },
  },
  potion: {
    say: '药水晃动，气泡上浮',
    moves: { 2: { r: [-12, 8, 0], o: [12, 15] }, 3: { y: [-2, 0] } },
  },
  sword: { say: '剑挥一下', moves: { all: { r: [-12, 8, 0] } } },
  'treasure-chest': {
    say: '箱盖掀开，透出光',
    extra: [{ layer: L(rr(3.5, 9.5, 17, 2, 1), 'paper'), at: 0 }],
    moves: {
      0: { y: [-1.25, -1.25, 0], r: [-6, -6, 0], o: [2, 11] },
      e0: { rest: { a: 0 }, a: [1, 1, 0] },
    },
  },
  'crystal-ball': { say: '球里的星光闪一下', moves: { 2: { r: 90, s: [0.6, 1], o: [13.5, 10.5] } } },
  'puzzle-cube': { say: '魔方拧一下', moves: { all: { r: [-8, 5, 0] } } },
  'teddy-bear': { say: '小熊歪头晃一下', moves: { all: { r: [-6, 5, 0], o: [12, 21] } } },
  billiards: {
    say: '台球向右滚一下',
    moves: { '0,3': { x: [1, 0] }, '1,2': { x: [1, 0], r: [25, 0] } },
  },
  'tic-tac-toe': { say: '叉号重新画一遍', moves: { 2: { w: [0, 1] } } },
};
