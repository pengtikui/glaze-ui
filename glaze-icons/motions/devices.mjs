// 动效：设备与硬件。格式见 ../motion.mjs，规则见 ../SPEC.md「动效」。
import { L, S, rr, circ, line, arc } from '../kit.mjs';

export default {
  'action-camera': {
    say: '按下快门，镜头光圈一收一放',
    moves: {
      0: { y: [1, 0] },
      4: { s: [0.55, 1], o: [8.5, 11.5] },
    },
  },
  battery: {
    say: '电量从底部涨上来',
    moves: { 2: { sy: [0.25, 1.6], o: [12, 22] } },
  },
  'battery-full': {
    say: '电量从空逐渐充满',
    moves: { 3: { sx: [0.15, 1], o: [6.5, 12] } },
  },
  'battery-medium': {
    say: '电量涨到满格再回落到一半',
    moves: { 3: { sx: [1.7, 1], o: [6.5, 12] } },
  },
  'battery-low': {
    say: '最后一格电量闪两下',
    moves: { 3: { a: [0.15, 1, 0.15, 1] } },
  },
  'battery-charging': {
    say: '电量在闪电后面充满',
    extra: [{ layer: L(rr(4.5, 8, 12.5, 8, 1.75), 'paper'), at: 2 }],
    moves: { e0: { rest: { a: 0, sx: 0 }, a: 1, sx: 1, o: [4.5, 12] } },
  },
  bluetooth: {
    say: '蓝牙符号重新画一遍',
    moves: { 1: { w: [0.3, 1] } },
  },
  bot: {
    say: '天线晃一下，眨眨眼',
    moves: {
      0: { r: [-12, 8, 0], o: [12, 7.5] },
      4: { sy: [0.15, 1], o: [12, 13.75] },
    },
  },
  'brick-phone': {
    say: '天线旁冒出信号',
    extra: [
      { layer: S(arc(15.5, 5, 2.5, -50, 20), 'back', 1.5) },
      { layer: S(arc(15.5, 5, 4.75, -50, 15), 'back', 1.5) },
    ],
    moves: {
      e0: { rest: { w: 0 }, w: [1, 1] },
      e1: { rest: { w: 0 }, w: [0, 1] },
    },
  },
  cast: {
    say: '投屏信号一圈圈发出去',
    moves: { 2: { w: [0, 1] } },
  },
  charger: {
    say: '向上插进插座，闪电亮起',
    moves: {
      '0,1,3': { y: [-1, 0] },
      2: { y: [-1, 0], a: [0.3, 1] },
    },
  },
  cpu: {
    say: '内核闪两下，正在运算',
    moves: { 2: { a: [0.3, 1, 0.3, 1] } },
  },
  'crt-monitor': {
    say: '命令行里敲出一行字',
    moves: { 4: { w: [0, 1, 0, 1] } },
  },
  desktop: {
    say: '主机灯亮，屏幕从上往下亮起',
    extra: [{ layer: L(rr(4, 8, 9.5, 6.5, 1.25), 'paper'), at: 4 }],
    moves: {
      4: { a: [0.3, 1] },
      e0: { rest: { a: 0, sy: 0 }, a: 1, sy: 1, o: [8.75, 8] },
    },
  },
  disc: {
    say: '光盘转起来',
    moves: { 1: { r: 180 } },
  },
  'drawing-tablet': {
    say: '笔尖在板上划出一道线',
    extra: [{ layer: S(line([9.6, 15.1], [10.9, 14.3], [12.1, 14.6]), 'paper', 1.5), at: 3 }],
    moves: {
      3: { x: 2.5, y: -0.5 },
      e0: { rest: { w: 0 }, w: 1 },
    },
  },
  drone: {
    say: '无人机升起，在空中悬停',
    moves: { all: { y: [-1.5, -0.5, -1] } },
  },
  'e-reader': {
    say: '翻到下一页，文字从右边滑进来',
    moves: { 2: { a: [0, 0, 1], x: [-1.5, 1.5, 0] } },
  },
  earbuds: {
    say: '耳机跟着节拍点两下',
    moves: { all: { y: [-0.75, 0, -0.75, 0] } },
  },
  'ethernet-port': {
    say: '水晶头向上一推，插进网口',
    moves: { all: { y: [-1.25, -1.25, 0] } },
  },
  'fitness-band': {
    say: '心率线重新画一遍',
    moves: { 3: { w: [0, 1] } },
  },
  'flip-phone': {
    say: '翻盖合下去再打开',
    moves: { '0,1': { sy: [0.65, 1], o: [12, 11.5] } },
  },
  gamepad: {
    say: '手柄左右一歪，像在打游戏',
    moves: { all: { r: [-6, 5, 0], o: [12, 14] } },
  },
  'game-console': {
    say: '方向键和按键轮流按下',
    moves: {
      2: { y: [0.5, 0, 0, 0] },
      3: { y: [0, 0, 0.5, 0] },
    },
  },
  antenna: {
    say: '天线左右摆动找信号',
    moves: { '0,1': { r: [-6, 5, 0], o: [12, 14] } },
  },
  'graphics-card': {
    say: '风扇转起来',
    moves: { 4: { r: 120, o: [11, 10.75] } },
  },
  'handheld-console': {
    say: '两个摇杆推一下',
    moves: { 3: { x: [0.6, -0.6, 0], y: [-0.4, 0.4, 0] } },
  },
  'hard-drive': {
    say: '读写臂扫过盘片',
    moves: { 4: { r: [-14, 6, 0], o: [16.25, 18.5] } },
  },
  'hard-drive-download': {
    say: '箭头落进硬盘再弹回',
    moves: { 0: { y: [2, 0] } },
  },
  joystick: {
    say: '摇杆左右扳一下',
    moves: { '0,2': { r: [-14, 10, 0], o: [12, 15] } },
  },
  keyboard: {
    say: '按键敲两下',
    moves: { 2: { y: [0.5, 0, 0.5, 0] } },
  },
  laptop: {
    say: '屏幕合下去一点再打开',
    moves: { '0,1,3': { sy: [0.75, 1], o: [12, 17.5] } },
  },
  'memory-stick': {
    say: '内存条向下插进插槽',
    moves: { all: { y: [1.25, 1.25, 0] } },
  },
  modem: {
    say: '指示灯从上到下依次亮起',
    extra: [
      { layer: L(circ(12, 6, 1.1), 'paper') },
      { layer: L(circ(12, 9.25, 1.1), 'paper') },
      { layer: L(circ(12, 12.5, 1.1), 'paper') },
    ],
    moves: {
      e0: { rest: { a: 0 }, a: [1, 1, 1] },
      e1: { rest: { a: 0 }, a: [0, 1, 1] },
      e2: { rest: { a: 0 }, a: [0, 0, 1] },
    },
  },
  monitor: {
    say: '屏幕亮起',
    extra: [{ layer: L(rr(4, 6, 16, 8.5, 1.5), 'paper'), at: 3 }],
    moves: { e0: { rest: { a: 0 }, a: [1, 0.5, 1] } },
  },
  'monitor-play': {
    say: '播放键向前推一下',
    moves: { 3: { x: [1, 0] } },
  },
  'monitor-smartphone': {
    say: '手机靠向屏幕同步一下',
    moves: { '3,4': { x: [-1.25, 0] } },
  },
  mouse: {
    say: '滚轮上下滚一下',
    moves: { 2: { y: [1, -0.75, 0] } },
  },
};
