// 设备与硬件。规范见 SPEC.md。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });
const plus = (cx, cy, len, t) => join(rr(cx - t / 2, cy - len / 2, t, len, t * 0.28), rr(cx - len / 2, cy - t / 2, len, t, t * 0.28));
// 闪电：以 (cx, cy) 为中心，s 为缩放（1 时约 10 高）
const bolt = (cx, cy, s = 1) => poly([[1.1, -5.1], [-3, 0.65], [-0.4, 0.65], [-1.1, 5.15], [3, -0.7], [0.4, -0.7]].map(([x, y]) => [cx + x * s, cy + y * s]), 0.45 * s);

// 横放的电量电池：外壳、正极和电量窗
const cell = (level) => [
  L(rr(18.75, 9, 3.25, 6, [0, 1.5, 1.5, 0]), 'back'),
  L(rr(2, 5, 17.5, 14, 3.5), 'body'),
  ...(level == null ? [] : [L(rr(5, 8.5, 11.5, 7, 1.75), 'paper'), L(rr(6.5, 10, level, 4, 0.75), 'back')]),
  glint(4.5, 6.25, 4, false),
];

// 显示器：边框、屏幕和支架；extra 画在屏幕上。右下角留给徽标，不放关键部件。
const screen = (...extra) => [
  L(join(rr(10.5, 16, 3, 2.5, 0), rr(7, 18.25, 10, 1.75, 0.875)), 'back'),
  L(rr(2, 4, 20, 12.5, 3), 'body'),
  L(rr(4, 6, 16, 8.5, 1.5), 'back'),
  ...extra,
  glint(5.75, 7.5, 3, false),
];

export default {
  'action-camera': {
    zh: '运动相机', key: 'landscape', cat: 'devices', words: ['运动相机', '运动摄像机', '头戴相机', '执法记录仪', 'vlog', 'action camera'],
    layers: [
      L(rr(15, 4, 4.5, 2.5, [1, 1, 0, 0]), 'back'),
      L(rr(9, 16.5, 6, 3.5, [0, 0, 1.25, 1.25]), 'back'),
      L(rr(2, 5.5, 20, 12, 3.5), 'body'),
      L(rr(4.25, 7.25, 8.5, 8.5, 2.5), 'back'),
      L(circ(8.5, 11.5, 2.5), 'paper'),
      glint(15, 8, 3, false),
    ],
  },
  battery: {
    zh: '电池', key: 'tall', cat: 'devices', words: ['电池', '干电池', '充电电池', '5号电池', 'battery'],
    layers: [
      L(rr(9.5, 2, 5, 3, [1.25, 1.25, 0, 0]), 'back'),
      L(rr(5, 4.5, 14, 17.5, 3.5), 'body'),
      L(rr(5, 16, 14, 6, [0, 0, 3.5, 3.5]), 'back'),
      L(plus(12, 10.25, 4.5, 1.75), 'deep'),
      glint(6.5, 6.5, 3.5),
    ],
  },
  'battery-full': {
    zh: '满电', key: 'wide', cat: 'devices', words: ['满电', '电量充足', '电池满格', '电量', 'battery full'],
    layers: cell(8.5),
  },
  'battery-medium': {
    zh: '电量一半', key: 'wide', cat: 'devices', words: ['电量一半', '半格电', '电池', '电量', 'battery medium'],
    layers: cell(5),
  },
  'battery-low': {
    zh: '低电量', key: 'wide', cat: 'devices', words: ['低电量', '电量不足', '没电', '省电', 'battery low'],
    layers: cell(2),
  },
  'battery-charging': {
    zh: '充电中', key: 'wide', cat: 'devices', words: ['充电中', '正在充电', '充电', '电量', 'battery charging'],
    layers: [...cell(null).slice(0, 2), L(bolt(10.75, 12, 0.85), 'deep'), cell(null)[2]],
  },
  bluetooth: {
    zh: '蓝牙', key: 'tall', cat: 'devices', words: ['蓝牙', '无线连接', '配对', 'bluetooth'],
    layers: [
      L(rr(5, 2, 14, 20, 7), 'body'),
      S(line([8.5, 8.5], [15.5, 15], [12, 18], [12, 6], [15.5, 9], [8.5, 15.5]), 'deep', 2),
      glint(6.75, 10.25, 3.5),
    ],
  },
  bot: {
    zh: '机器人', key: 'square', cat: 'devices', words: ['机器人', '智能助手', 'AI', '聊天机器人', '自动化', 'bot'],
    layers: [
      L(join(rr(11, 4.5, 2, 3, 0), circ(12, 4.75, 1.75)), 'back'),
      L(join(rr(3, 11, 2.5, 5.5, [1.25, 0, 0, 1.25]), rr(18.5, 11, 2.5, 5.5, [0, 1.25, 1.25, 0])), 'back'),
      L(rr(4.5, 6.5, 15, 14.5, 4), 'body'),
      L(rr(7, 10.5, 10, 6.5, 2.5), 'paper'),
      L(join(pill(9, 12.25, 1.75, 3), pill(13.25, 12.25, 1.75, 3)), 'deep'),
      glint(7.5, 7.75, 3, false),
    ],
  },
  'brick-phone': {
    zh: '大哥大', key: 'tall', cat: 'devices', words: ['大哥大', '老式手机', '砖头机', '移动电话', 'brick phone'],
    layers: [
      L(rr(13.5, 2, 2.5, 6, [1.25, 1.25, 0, 0]), 'back'),
      L(rr(5, 6, 14, 16, 3.5), 'body'),
      L(rr(8, 8.5, 8, 4.75, 1.5), 'paper'),
      L(rr(8, 15, 8, 4.75, 1.5), 'back', { cut: [0, 1, 2].flatMap((i) => [rr(8.75 + i * 2.5, 16, 1.5, 1.25, 0.4), rr(8.75 + i * 2.5, 17.75, 1.5, 1.25, 0.4)]) }),
      glint(6, 9, 3),
    ],
  },
  cast: {
    zh: '投屏', key: 'landscape', cat: 'devices', words: ['投屏', '屏幕镜像', '无线投屏', '投射', 'cast'],
    layers: [
      L(rr(4, 4, 18, 13, 3), 'body'),
      L(circ(3.5, 18.5, 1.5), 'back'),
      S(join(arc(3.5, 18.5, 4.75, -90, 0), arc(3.5, 18.5, 8.25, -90, 0)), 'back', 2),
      glint(7, 5.75, 4, false),
    ],
  },
  charger: {
    zh: '充电器', key: 'tall', cat: 'devices', words: ['充电器', '充电头', '电源适配器', '快充', 'charger'],
    layers: [
      L(join(rr(8, 2, 2.25, 6, 1), rr(13.75, 2, 2.25, 6, 1)), 'back'),
      L(rr(5, 6.5, 14, 15.5, 4), 'body'),
      L(bolt(12.25, 14.25, 0.8), 'deep'),
      glint(6.5, 9, 3.5),
    ],
  },
  cpu: {
    zh: '芯片', key: 'square', cat: 'devices', words: ['芯片', '处理器', 'CPU', '集成电路', '算力', 'chip'],
    layers: [
      L(join(...[8.5, 12, 15.5].flatMap((c) => [rr(c - 0.875, 3, 1.75, 4, 0.75), rr(c - 0.875, 17, 1.75, 4, 0.75), rr(3, c - 0.875, 4, 1.75, 0.75), rr(17, c - 0.875, 4, 1.75, 0.75)])), 'back'),
      L(rr(6, 6, 12, 12, 2.5), 'body'),
      L(rr(9, 9, 6, 6, 1.5), 'back'),
      glint(7, 7.25, 3),
    ],
  },
  'crt-monitor': {
    zh: '老式显示器', key: 'square', cat: 'devices', words: ['老式显示器', '显像管显示器', 'CRT', '复古电脑', '终端', 'crt monitor'],
    layers: [
      L(rr(6.5, 17, 11, 4, [0, 0, 1.75, 1.75]), 'back'),
      L(rr(3, 3, 18, 15.5, 3.5), 'body'),
      L(rr(5.5, 5.5, 13, 10, 3), 'back'),
      S(line([8.25, 8.5], [10.25, 10.25], [8.25, 12]), 'paper'),
      S(line([12, 12.25], [15, 12.25]), 'paper'),
      glint(4.15, 6.5, 3),
    ],
  },
  desktop: {
    zh: '台式电脑', key: 'landscape', cat: 'devices', words: ['台式机', '台式电脑', '电脑主机', '工作站', 'desktop', 'pc'],
    layers: [
      L(rr(14, 4, 8, 16, 2.5), 'back'),
      L(join(rr(7.5, 15, 2.5, 3.5, 0), rr(4.5, 18.25, 8.5, 1.75, 0.875)), 'back'),
      L(rr(2, 6, 13.5, 10.5, 2.5), 'body'),
      L(rr(4, 8, 9.5, 6.5, 1.25), 'back'),
      L(join(pill(17, 7, 3.5, 1.75), circ(18.75, 16.5, 1.25)), 'body', { sheen: false }),
      glint(5.5, 9.25, 2.5, false),
    ],
  },
  disc: {
    zh: '光盘', key: 'circle', cat: 'devices', words: ['光盘', '光碟', 'CD', 'DVD', '唱片', 'disc'],
    layers: [
      L(circ(12, 12, 10), 'body'),
      S(join(arc(12, 12, 7, 110, 155), arc(12, 12, 7, 290, 335)), 'deep'),
      L(circ(12, 12, 3.5), 'back'),
      L(circ(12, 12, 1.1), 'paper'),
      glint(5.25, 8.5, 2.5),
    ],
  },
  'drawing-tablet': {
    zh: '数位板', key: 'landscape', cat: 'devices', words: ['数位板', '手绘板', '绘图板', '压感笔', '绘画', 'drawing tablet'],
    layers: [
      L(rr(2, 4, 20, 16, 3.5), 'body'),
      L(rr(7, 6.5, 12.5, 11, 1.75), 'back'),
      L(join(pill(4, 8, 1.75, 3), pill(4, 12.5, 1.75, 3)), 'deep'),
      tilt(L(join(rr(11, 7.5, 2.25, 7, [1.125, 1.125, 0, 0]), poly([[11, 14.5], [13.25, 14.5], [12.125, 16.75]], [0, 0, 0.5])), 'paper'), 35, 13.25, 12),
      glint(4, 5.5, 3, false),
    ],
  },
  drone: {
    zh: '无人机', key: 'wide', cat: 'devices', words: ['无人机', '航拍', '四轴飞行器', '航拍器', 'drone'],
    layers: [
      L(join(pill(2, 5, 8, 2.25), pill(14, 5, 8, 2.25)), 'back'),
      L(join(rr(5.25, 6.5, 1.5, 3, 0), rr(17.25, 6.5, 1.5, 3, 0)), 'back'),
      S(join(line([9.5, 14], [7.5, 18.25]), line([14.5, 14], [16.5, 18.25])), 'back', 2),
      L(join(rr(3, 9, 18, 2.75, 1.375), rr(8, 8, 8, 7, 2.75)), 'body'),
      L(circ(12, 15.5, 2), 'back'),
      glint(9.25, 9.25, 2.5, false),
    ],
  },
  'e-reader': {
    zh: '电子书阅读器', key: 'portrait', cat: 'devices', words: ['电子书', '阅读器', '电纸书', '墨水屏', 'e-reader'],
    layers: [
      L(rr(4, 2, 16, 20, 3.5), 'body'),
      L(rr(7, 4.5, 10, 10.5, 1.5), 'paper'),
      S(join(line([9.25, 8], [14.75, 8]), line([9.25, 11.5], [12.75, 11.5])), 'deep'),
      L(pill(10, 17.75, 4, 1.75), 'back', { sheen: false }),
      glint(5, 6.5, 3),
    ],
  },
  earbuds: {
    zh: '无线耳机', key: 'square', cat: 'devices', words: ['无线耳机', '蓝牙耳机', '耳塞', '入耳式耳机', 'earbuds'],
    layers: [
      L(join(rot(pill(6.75, 9.5, 2.75, 11.5), -8, 8.1, 9.5), rot(pill(14.5, 9.5, 2.75, 11.5), 8, 15.9, 9.5)), 'back'),
      L(join(circ(7, 7, 4), circ(17, 7, 4)), 'body'),
      glint(4.75, 5.75, 2.5),
    ],
  },
  'ethernet-port': {
    zh: '网口', key: 'tall', cat: 'devices', words: ['网口', '网线', '有线网络', '水晶头', 'RJ45', 'ethernet'],
    layers: [
      L(rr(10.5, 17, 3, 5, [0, 0, 1, 1]), 'back'),
      L(rr(7.5, 14, 9, 4.5, [0, 0, 2, 2]), 'back'),
      L(rr(5, 2, 14, 13, [2.5, 2.5, 1, 1]), 'body'),
      L(join(...[7.75, 10.25, 12.75, 15.25].map((x) => rr(x - 0.75, 4, 1.5, 3.75, 0.5))), 'deep'),
      L(rr(9, 10.25, 6, 2.5, 1), 'back', { sheen: false }),
      glint(6.25, 9, 3),
    ],
  },
  'fitness-band': {
    zh: '运动手环', key: 'tall', cat: 'devices', words: ['手环', '运动手环', '智能手环', '计步', '心率', 'fitness band'],
    layers: [
      L(rr(8, 2, 8, 20, 2), 'back'),
      L(rr(5.5, 4, 13, 16, 6.5), 'body'),
      L(pill(9, 6.5, 6, 11), 'paper'),
      S(line([9.9, 12.25], [10.75, 12.25], [11.5, 10.25], [12.5, 14.25], [13.25, 12.25], [14.1, 12.25]), 'deep', 1.5),
      glint(6.75, 10.25, 3.5),
    ],
  },
  'flip-phone': {
    zh: '翻盖手机', key: 'tall', cat: 'devices', words: ['翻盖手机', '翻盖机', '老式手机', '功能机', 'flip phone'],
    layers: [
      L(rr(5, 2, 14, 9.5, [3.5, 3.5, 1, 1]), 'body'),
      L(rr(7.5, 4.5, 9, 4.75, 1.5), 'paper'),
      L(rr(5, 12.5, 14, 9.5, [1, 1, 3.5, 3.5]), 'body'),
      L(rr(8, 14, 8, 5.75, 1.5), 'back', { cut: [0, 1, 2].flatMap((i) => [rr(8.75 + i * 2.5, 15, 1.5, 1.25, 0.4), rr(8.75 + i * 2.5, 17.5, 1.5, 1.25, 0.4)]) }),
      L(pill(4.25 + 0.75, 10.25, 14, 3), 'back'),
      glint(6.25, 14, 3),
    ],
  },
  gamepad: {
    zh: '游戏手柄', key: 'wide', cat: 'devices', words: ['游戏手柄', '手柄', '游戏', '控制器', 'gamepad'],
    layers: [
      L(join(rr(2, 5, 20, 9.5, 4.75), circ(6.5, 14.5, 4.5), circ(17.5, 14.5, 4.5)), 'body'),
      L(plus(7, 10.75, 4.5, 1.75), 'deep'),
      L(join(circ(15.5, 11.75, 1.15), circ(18, 9.25, 1.15)), 'deep'),
      glint(6, 5.9, 3.5, false),
    ],
  },
  'game-console': {
    zh: '掌上游戏机', key: 'portrait', cat: 'devices', words: ['掌机', '游戏机', '掌上游戏机', '便携游戏机', 'game console'],
    layers: [
      L(rr(4, 2, 16, 20, [3.5, 3.5, 6, 3.5]), 'body'),
      L(rr(6.5, 4.5, 11, 7.5, 1.5), 'back'),
      L(plus(9, 16.5, 4.5, 1.75), 'deep'),
      L(join(circ(14.25, 17.25, 1.15), circ(16.5, 15.25, 1.15)), 'deep'),
      glint(5, 5.5, 3),
    ],
  },
  antenna: {
    zh: '天线', key: 'square', cat: 'devices', words: ['天线', '电视天线', '信号', '接收', 'antenna'],
    layers: [
      S(join(line([10.5, 14], [4.5, 4.5]), line([13.5, 14], [19.5, 4.5])), 'back', 2),
      L(join(circ(4.5, 4.5, 1.5), circ(19.5, 4.5, 1.5)), 'back', { sheen: false }),
      L(rr(4, 14, 16, 7, [3, 3, 3, 3]), 'body'),
      L(circ(12, 13.5, 2.5), 'back'),
      glint(5.5, 15.5, 3.5, false),
    ],
  },
  'graphics-card': {
    zh: '显卡', key: 'wide', cat: 'devices', words: ['显卡', 'GPU', '图形卡', '独立显卡', '游戏', 'graphics card'],
    layers: [
      L(rr(2, 5, 3, 14, [1, 0, 0, 1]), 'back'),
      L(rr(8, 15.5, 11, 3.5, [0, 0, 1, 1]), 'back'),
      L(rr(4, 5, 18, 11.5, [0, 2.5, 2.5, 0]), 'body'),
      L(circ(11, 10.75, 4), 'back'),
      L(join(...[0, 120, 240].map((a) => rot(ellipse(11, 8.6, 1.4, 1.9), a, 11, 10.75))), 'body', { sheen: false }),
      S(line([18.5, 8.25], [18.5, 13.25]), 'deep'),
      glint(5.75, 6.25, 2.5, false),
    ],
  },
  'handheld-console': {
    zh: '游戏掌机', key: 'wide', cat: 'devices', words: ['掌机', '游戏掌机', '掌上电脑', '便携主机', '游戏', 'handheld console'],
    layers: [
      L(join(rr(2, 5, 5.5, 14, [5, 0, 0, 5]), rr(16.5, 5, 5.5, 14, [0, 5, 5, 0])), 'back'),
      L(rr(6.5, 5, 11, 14, 0), 'body'),
      L(rr(8, 7, 8, 10, 1.25), 'paper'),
      L(join(circ(4.75, 9.5, 1.25), circ(19.25, 14.5, 1.25)), 'body', { sheen: false }),
      glint(3.75, 12.5, 2.5),
    ],
  },
  'hard-drive': {
    zh: '硬盘', key: 'portrait', cat: 'devices', words: ['硬盘', '机械硬盘', '存储', '磁盘', 'HDD', 'hard drive'],
    layers: [
      L(rr(4, 2, 16, 20, 3), 'body'),
      L(circ(12, 10, 6), 'back'),
      L(circ(12, 10, 1.75), 'body', { sheen: false }),
      L(circ(16.25, 18.5, 2), 'back'),
      S(line([16.25, 18.5], [15, 12.5]), 'deep', 1.75),
      glint(5.25, 4, 2.5),
    ],
  },
  'hard-drive-download': {
    zh: '下载到硬盘', key: 'landscape', cat: 'devices', words: ['下载', '保存到本地', '硬盘', '存储', 'download to drive'],
    layers: [
      L(join(rr(10.5, 4, 3, 5.5, [1, 1, 0, 0]), poly([[7, 9], [17, 9], [12, 14]], [0.75, 0.75, 1])), 'back'),
      L(rr(2, 13, 20, 7, 2.75), 'body'),
      L(circ(17.5, 16.5, 1.1), 'deep'),
      glint(3.75, 14.25, 3, false),
    ],
  },
  joystick: {
    zh: '摇杆', key: 'square', cat: 'devices', words: ['摇杆', '街机摇杆', '游戏杆', '操纵杆', 'joystick'],
    layers: [
      L(rr(11, 7, 2, 8, 0), 'back'),
      L(rr(15.5, 12, 3.5, 2.5, [1.25, 1.25, 0, 0]), 'back'),
      L(circ(12, 6.75, 3.75), 'body'),
      L(rr(3, 14, 18, 7, [3, 3, 3.5, 3.5]), 'body'),
      glint(4.5, 15.25, 3, false),
    ],
  },
  keyboard: {
    zh: '键盘', key: 'wide', cat: 'devices', words: ['键盘', '打字', '输入', '机械键盘', 'keyboard'],
    layers: [
      S(join(line([12, 9.5], [12, 8.5]), arc(14.75, 8.5, 2.75, 180, 270), line([14.75, 5.75], [17.5, 5.75])), 'back'),
      L(rr(2, 9, 20, 10, 3), 'body'),
      L(join(...[5.25, 9, 12.75, 16.5].map((x) => rr(x, 12, 2.25, 2, 0.6)), rr(7.5, 15.5, 9, 1.75, 0.75)), 'back'),
      glint(4.5, 9.75, 4, false),
    ],
  },
  laptop: {
    zh: '笔记本电脑', key: 'landscape', cat: 'devices', words: ['笔记本电脑', '笔记本', '手提电脑', '电脑', 'laptop'],
    layers: [
      L(rr(4, 4, 16, 13.5, 2.5), 'body'),
      L(rr(6, 6, 12, 9, 1.25), 'back'),
      L(rr(2, 16.75, 20, 3.25, [0.75, 0.75, 1.75, 1.75]), 'back'),
      glint(7.75, 7.75, 3, false),
    ],
  },
  'memory-stick': {
    zh: '内存条', key: 'wide', cat: 'devices', words: ['内存条', '内存', 'RAM', '运行内存', 'memory'],
    layers: [
      L(join(rr(3, 15.5, 9.75, 3.5, [0, 0, 0.75, 0.75]), rr(14.25, 15.5, 6.75, 3.5, [0, 0, 0.75, 0.75])), 'back'),
      L(rr(2, 5, 20, 11.5, [1.75, 1.75, 0.75, 0.75]), 'body'),
      L(join(rr(4.25, 8.25, 4, 5.25, 0.75), rr(10, 8.25, 4, 5.25, 0.75), rr(15.75, 8.25, 4, 5.25, 0.75)), 'back'),
      glint(3.75, 6.25, 4, false),
    ],
  },
  modem: {
    zh: '调制解调器', key: 'tall', cat: 'devices', words: ['光猫', '调制解调器', '宽带', '猫', 'modem'],
    layers: [
      L(rr(5, 19, 14, 3, [1.25, 1.25, 1.5, 1.5]), 'back'),
      L(rr(7, 2, 10, 17.5, 3), 'body'),
      L(join(circ(12, 6, 1.1), circ(12, 9.25, 1.1), circ(12, 12.5, 1.1)), 'deep'),
      glint(8.25, 4.5, 3.5),
    ],
  },
  monitor: {
    zh: '显示器', key: 'landscape', cat: 'devices', words: ['显示器', '屏幕', '电脑', '桌面', 'monitor', 'display'],
    layers: screen(),
  },
  'monitor-play': {
    zh: '屏幕播放', key: 'landscape', cat: 'devices', words: ['播放', '视频', '投屏播放', '屏幕', 'play on screen'],
    layers: screen(L(poly([[10.25, 7.75], [14.75, 10.75], [10.25, 13.75]], [0.75, 0.75, 0.75]), 'paper')),
  },
  'monitor-smartphone': {
    zh: '多端设备', key: 'landscape', cat: 'devices', words: ['多端', '电脑和手机', '跨设备', '同步', '响应式', 'devices'],
    layers: [
      L(join(rr(7, 15, 3, 3, 0), rr(4.25, 17.75, 8.5, 2.25, 1.125)), 'back'),
      L(rr(2, 4, 13, 11.75, 2.5), 'body'),
      L(rr(4, 6, 9, 7.75, 1.25), 'back'),
      L(rr(16.5, 7.5, 5.5, 12.5, 1.75), 'back'),
      L(rr(18, 9.25, 2.5, 7.75, 0.75), 'paper'),
      glint(5.25, 7.25, 3, false),
    ],
  },
  mouse: {
    zh: '鼠标', key: 'tall', cat: 'devices', words: ['鼠标', '点击', '无线鼠标', '外设', 'mouse'],
    layers: [
      L(rr(5, 2, 14, 20, 7), 'body'),
      L(rr(5, 2, 14, 8.5, [7, 7, 0, 0]), 'back'),
      L(pill(11, 4.25, 2, 4.5), 'body', { sheen: false }),
      glint(6.5, 12, 4),
    ],
  },
};
