// 动效：家居与生活。格式见 ../motion.mjs，规则见 ../SPEC.md「动效」。
import { L, S, rr, circ, line, raw, arc } from '../kit.mjs';

export default {
  fridge: {
    say: '冷藏室的门拉开再关上',
    moves: { '1,3,4': { sx: [0.55, 1], o: [19, 15.75] } },
  },
  'cooking-pot': {
    say: '锅盖被热气顶得跳了两下',
    moves: { 1: { y: [-1.25, 0, -0.75, 0], r: [-3, 0, 2, 0], o: [12, 8] } },
  },
  sofa: {
    say: '坐下去，坐垫陷下再弹起',
    moves: { '1,2': { sy: [0.88, 1.03, 1], o: [12, 19] }, 0: { y: [0.75, 0] } },
  },
  armchair: {
    say: '靠背往后一仰',
    moves: { 0: { sy: [0.82, 1], o: [12, 15.5] } },
  },
  bed: {
    say: '被子往床头拉上来',
    moves: { '2,3': { x: [-1.5, -1.5, 0] } },
  },
  bath: {
    say: '泡泡往上冒',
    moves: { 1: { y: [-1.5, -0.5, -1, 0] } },
  },
  door: {
    say: '门向里推开',
    moves: { '1,2,3': { sx: 0.45, o: [7, 13] } },
  },
  home: { say: '门推开再关上', moves: { 2: { sx: [0.2, 1], o: [10, 18] } } },
  wardrobe: {
    say: '两扇柜门向两边打开',
    moves: {
      '1,3,5': { sx: [0.45, 0.45, 1], o: [6.5, 11] },
      '2,4': { sx: [0.45, 0.45, 1], o: [17.5, 11] },
    },
  },
  plant: {
    say: '叶子随风摇',
    moves: { 0: { r: [6, -5, 2, 0], o: [12, 13] } },
  },
  shower: {
    say: '水滴往下落',
    moves: { 2: { y: [1.5, 0, 1.5, 0], a: [0, 1, 0, 1] } },
  },
  fan: {
    say: '扇叶转起来',
    moves: { '3,4': { r: 360, o: [12, 10] } },
  },
  'bed-double': {
    say: '两个枕头先后拍松',
    moves: { 1: { y: [-1, 0, 0] }, 2: { y: [0, -1, 0] } },
  },
  chair: {
    say: '椅子往后翘一下',
    moves: { all: { r: [-6, 0], o: [7, 22] } },
  },
  'office-chair': {
    say: '座椅降下再升回来',
    moves: { '2,3,4': { y: [1.5, 0] } },
  },
  lamp: {
    say: '台灯亮起，光往两边洒下',
    extra: [{ layer: S(raw(['M', 6, 13.5], ['L', 4, 16], ['M', 18, 13.5], ['L', 20, 16]), 'deep', 1.5) }],
    moves: { e0: { rest: { w: 0 }, w: 1 } },
  },
  'floor-lamp': {
    say: '灯罩被碰了一下，晃了晃',
    moves: { '1,2': { r: [6, -4, 2, 0], o: [12, 8] } },
  },
  'desk-lamp': {
    say: '灯臂抬起再放下',
    moves: { '1,2,3': { r: [-6, 0], o: [8, 19] } },
  },
  lightbulb: {
    say: '灯泡亮起，冒出光芒',
    extra: [{ layer: S(raw(['M', 5.2, 3.2], ['L', 4, 2], ['M', 18.8, 3.2], ['L', 20, 2], ['M', 2.75, 10], ['L', 1.25, 10], ['M', 21.25, 10], ['L', 22.75, 10]), 'deep', 1.5) }],
    moves: { e0: { rest: { w: 0 }, w: 1 } },
  },
  'smart-bulb': {
    say: '联网信号由内向外亮起',
    moves: { 3: { w: [0, 1] }, 4: { a: [0.4, 1] } },
  },
  'door-open': {
    say: '门再推开一些又回来',
    moves: { '2,3': { sx: [0.5, 1], o: [7, 13] } },
  },
  building: {
    say: '楼门开了又关上',
    extra: [{ layer: L(rr(10, 17, 4, 5, [1.5, 1.5, 0, 0]), 'deep'), at: 3 }],
    moves: { 3: { sx: [0.25, 1], o: [10, 19.5] }, e0: { rest: { a: 0 }, a: [1, 1] } },
  },
  'building-office': {
    say: '窗户的灯熄了又亮',
    moves: { 2: { a: [0.15, 1] } },
  },
  school: {
    say: '旗子迎风飘',
    moves: { 1: { sx: [0.65, 1.08, 0.85, 1], sy: [1.1, 0.9, 1.05, 1], o: [12.5, 4.25] } },
  },
  hospital: {
    say: '十字转过一格',
    moves: { 2: { r: 90, o: [12, 7.375] } },
  },
  factory: {
    say: '烟囱冒出两团烟',
    extra: [
      { layer: L(circ(10.75, 5, 1.5), 'back', { sheen: false }) },
      { layer: L(circ(15, 3.75, 1.25), 'back', { sheen: false }) },
    ],
    moves: {
      e0: { rest: { a: 0, x: -3.5, y: 0.5 }, a: 1, x: 0, y: 0 },
      e1: { rest: { a: 0, x: -7.75, y: 1.75 }, a: [0, 1], x: [-4.25, 0], y: [1, 0] },
    },
  },
  warehouse: {
    say: '一箱货摞上去',
    moves: { 4: { y: [-2.5, 0], a: [0, 1] } },
  },
  garage: {
    say: '卷帘门卷上去',
    extra: [{ layer: L(rr(7, 13.5, 10, 7.5, [1, 1, 0, 0]), 'deep'), at: 2 }],
    moves: { '2,3': { sy: 0.3, o: [12, 13.5] }, e0: { rest: { a: 0 }, a: 1 } },
  },
  barn: {
    say: '谷仓门往旁边拉开',
    extra: [{ layer: L(rr(7, 13, 10, 8, [1, 1, 0, 0]), 'deep'), at: 2 }],
    moves: { '2,3': { x: [3.5, 3.5, 0] }, e0: { rest: { a: 0 }, a: 1 } },
  },
  'air-conditioner': {
    say: '出风口吹出冷风',
    moves: { 3: { w: [0, 1], y: [0, 0.75, 0] } },
  },
  microwave: {
    say: '加热时炉里的灯亮起',
    extra: [{ layer: L(rr(4.5, 6.75, 11, 8.5, 1.5), 'paper'), at: 3 }],
    moves: { e0: { rest: { a: 0 }, a: [0.55, 0.25, 0.45] } },
  },
  oven: {
    say: '炉门往下打开再合上',
    moves: { '3,5': { sy: [0.55, 1], o: [12, 19] } },
  },
  'washing-machine': {
    say: '滚筒里的衣服转起来',
    extra: [
      { layer: L(circ(12, 15.1, 0.9), 'back', { sheen: false }) },
      { layer: L(circ(12, 11.4, 0.7), 'back', { sheen: false }) },
    ],
    moves: { 'e0,e1': { rest: { a: 0 }, a: 1, r: 540, o: [12, 13.25] } },
  },
  toaster: {
    say: '吐司弹出来',
    moves: { 0: { y: [-2, -1.25] }, 2: { y: [-1, 0] } },
  },
  'coffee-machine': {
    say: '咖啡流进杯子',
    extra: [{ layer: S(line([14.75, 11.5], [14.75, 14.5]), 'deep', 1.25), at: 2 }],
    moves: { e0: { rest: { w: 0 }, w: 1 } },
  },
  kettle: {
    say: '壶嘴冒出热气',
    extra: [{ layer: S(raw(['M', 4.25, 7.25], ['C', 2.75, 5.75, 5.5, 4.75, 4, 2.75]), 'back', 1.5) }],
    moves: { e0: { rest: { w: 0 }, w: 1 } },
  },
  candle: {
    say: '火苗跳动',
    moves: { 0: { r: [-6, 5, -3, 0], sy: [1.1, 0.92, 1.05, 1], o: [12, 8.75] } },
  },
  bucket: {
    say: '提起水桶晃一晃',
    moves: { all: { r: [5, -4, 2, 0], o: [12, 3.875] } },
  },
  comb: {
    say: '梳子往下梳一下',
    moves: { all: { y: [1.5, 0] } },
  },
  doorbell: {
    say: '按下门铃，铃铛摇响',
    moves: { 2: { r: [12, -10, 6, 0], o: [12, 10.25] } },
  },
  fireplace: {
    say: '炉火往上蹿',
    moves: { 3: { sy: [1.15, 0.92, 1.06, 1], sx: [0.92, 1.05, 0.97, 1], o: [12, 19.5] } },
  },
  hanger: {
    say: '衣架挂在钩上晃',
    moves: { all: { r: [5, -4, 2, 0], o: [12, 5.875] } },
  },
  iron: {
    say: '熨斗来回熨一下',
    moves: { all: { x: [-1.25, 0.75, 0] } },
  },
  'light-switch': {
    say: '开关拨到另一边',
    moves: { '1,2': { sy: -1, o: [12, 12] } },
  },
  socket: {
    say: '插头插进插座',
    extra: [{ layer: L(circ(12, 12, 4.75), 'paper') }],
    moves: { e0: { rest: { a: 0, s: 1.35 }, a: 1, s: 1 } },
  },
  soap: {
    say: '香皂一滑，泡泡飘起来',
    moves: { '1,2': { x: [1.5, -0.5, 0] }, 0: { y: [-1, 0] } },
  },
  toothbrush: {
    say: '牙刷来回刷',
    moves: { all: { x: [1, -1, 0.75, 0] } },
  },
  toilet: {
    say: '冲水，水在马桶里打旋',
    extra: [{ layer: S(arc(12, 15.25, 1.75, -90, 250), 'deep', 1.5) }],
    moves: { e0: { rest: { w: 0 }, w: [1, 0] } },
  },
  'hair-dryer': {
    say: '吹风机来回吹',
    moves: { all: { r: [-6, 4, 0], o: [8.25, 16] } },
  },
  'rolling-pin': {
    say: '擀面杖来回擀',
    moves: { all: { x: [1, -1, 0], y: [1, -1, 0] } },
  },
  spatula: {
    say: '锅铲翻一下',
    moves: { all: { r: [-10, 4, 0], o: [19, 19] } },
  },
  'standing-desk': {
    say: '桌面升起来',
    moves: { '0,1,3,4': { y: -1.35 }, 2: { sy: 1.15, o: [12, 21] } },
  },
  'window-frame': {
    say: '两扇窗向外推开',
    moves: {
      1: { sx: [0.5, 0.5, 1], o: [6.25, 11.6] },
      2: { sx: [0.5, 0.5, 1], o: [17.75, 11.6] },
    },
  },
};
