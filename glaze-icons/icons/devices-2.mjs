// 设备与硬件（下半部分）。规范见 SPEC.md。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });
// 取景框的四个角：每个角是两段宽 2.75 的圆头条
const corners = () => join(...[[3, 3, 1, 1], [21, 3, -1, 1], [3, 21, 1, -1], [21, 21, -1, -1]].flatMap(([x, y, sx, sy]) => [
  rr(Math.min(x, x + sx * 2.75), Math.min(y, y + sy * 5.5), 2.75, 5.5, 1.375),
  rr(Math.min(x, x + sx * 5.5), Math.min(y, y + sy * 2.75), 5.5, 2.75, 1.375),
]));
const bolt = (cx, cy, s) => poly([[0.55, -1], [-0.5, 0.15], [0.05, 0.15], [-0.4, 1], [0.6, -0.2], [0.02, -0.2]].map(([x, y]) => [cx + x * s, cy + y * s]), 0.35);

export default {
  'music-player': {
    zh: '音乐播放器', key: 'tall', cat: 'devices', words: ['音乐播放器', '随身听', 'MP3', '播放器', 'music player'],
    layers: [
      L(rr(5, 2, 14, 20, 3.5), 'body'),
      L(rr(7, 4, 10, 7, 1.75), 'back'),
      L(circ(12, 16.25, 4), 'back'),
      L(circ(12, 16.25, 1.6), 'body', { sheen: false }),
      glint(6.1, 12.75, 3),
    ],
  },

  nfc: {
    zh: '近场通信', key: 'square', cat: 'devices', words: ['NFC', '碰一碰', '非接触', '感应支付', 'contactless'],
    layers: [
      L(rr(3, 3, 9.5, 18, 2.75), 'body'),
      L(rr(4.75, 4.75, 6, 14.5, 1.5), 'back'),
      S(join(arc(10.75, 12, 5.25, -38, 38), arc(10.75, 12, 9, -38, 38)), 'back', 2.5),
      glint(6.25, 6.5, 3.5),
    ],
  },

  'paper-shredder': {
    zh: '碎纸机', key: 'portrait', cat: 'devices', words: ['碎纸机', '粉碎机', '销毁', '保密', 'shredder'],
    layers: [
      L(rr(7, 2, 10, 7, [1.25, 1.25, 0, 0]), 'back'),
      L(join(rr(6.5, 14, 2, 6.5, [0, 0, 1, 1]), rr(10, 14, 2, 8, [0, 0, 1, 1]), rr(13.5, 14, 2, 6, [0, 0, 1, 1]), rr(17, 14, 2, 7.5, [0, 0, 1, 1])), 'back'),
      L(rr(4, 7.5, 16, 8, 3), 'body'),
      S(line([9.25, 11.5], [15.25, 11.5]), 'deep'),
      glint(5.5, 9.5, 3),
    ],
  },

  'phone-vibrate': {
    zh: '振动', key: 'square', cat: 'devices', words: ['振动', '震动', '静音模式', '手机振动', 'vibrate'],
    layers: [
      L(join(pill(3, 7.5, 2, 9), pill(19, 7.5, 2, 9)), 'back'),
      L(rr(6.5, 3, 11, 18, 3), 'body'),
      L(rr(8.25, 4.75, 7.5, 14.5, 1.5), 'back'),
      L(pill(10.5, 6.25, 3, 1.75), 'deep'),
      glint(9.75, 9, 3.5),
    ],
  },

  plug: {
    zh: '插头', key: 'portrait', cat: 'devices', words: ['插头', '电源', '充电', '插电', 'plug'],
    layers: [
      L(join(rr(7.25, 2, 2.5, 6.5, 1), rr(14.25, 2, 2.5, 6.5, 1)), 'back'),
      L(join(rr(9, 15, 6, 3.5, 1), rr(10.9, 17.5, 2.2, 4.5, 1.1)), 'back'),
      L(rr(4, 6.5, 16, 9.5, [2.5, 2.5, 5.5, 5.5]), 'body'),
      glint(6.5, 8.5, 3.5, false),
    ],
  },

  'power-bank': {
    zh: '充电宝', key: 'tall', cat: 'devices', words: ['充电宝', '移动电源', '电池包', '外接电池', 'power bank'],
    layers: [
      L(rr(5, 2, 14, 20, 3.5), 'back'),
      L(rr(5, 2, 14, 14.5, [3.5, 3.5, 0, 0]), 'body'),
      L(bolt(12, 9.25, 5), 'deep'),
      L(join(circ(8.75, 19.25, 1.1), circ(12, 19.25, 1.1), circ(15.25, 19.25, 1.1)), 'paper'),
      glint(6.6, 4.5, 3.5),
    ],
  },

  power: {
    zh: '电源', key: 'circle', cat: 'devices', words: ['电源', '开关机', '关机', '开机', 'power'],
    layers: [
      S(arc(12, 12.25, 8.1, -52, 232), 'body', 3.25),
      L(pill(10.375, 2, 3.25, 10.5), 'back'),
      glint(3.3, 11, 2.5),
    ],
  },

  'printer-3d': {
    zh: '3D 打印机', key: 'square', cat: 'devices', words: ['3D打印', '3D 打印机', '增材制造', '创客', '3d printer'],
    layers: [
      L(join(rr(4, 4.5, 2.25, 14, 0), rr(17.75, 4.5, 2.25, 14, 0), rr(4, 3, 16, 2.75, 1.25)), 'back'),
      L(join(rr(9, 3, 6, 5.5, [0, 0, 1.5, 1.5]), poly([[10.75, 8], [13.25, 8], [12, 10.25]], [0, 0, 0.5])), 'body'),
      L(poly([[9.5, 12.25], [14.5, 12.25], [16.5, 18.5], [7.5, 18.5]], [1.25, 1.25, 0, 0]), 'body'),
      S(line([10.5, 15.5], [13.5, 15.5]), 'deep'),
      L(rr(3, 18.25, 18, 2.75, 1.25), 'back'),
      glint(10.25, 4.25, 2.5, false),
    ],
  },

  printer: {
    zh: '打印机', key: 'landscape', cat: 'devices', words: ['打印机', '打印', '复印机', '打印纸', 'printer'],
    layers: [
      L(rr(6, 4, 12, 6, [1.25, 1.25, 0, 0]), 'back'),
      L(rr(2, 8, 20, 9.5, 3), 'body'),
      L(rr(6, 14, 12, 6, [0, 0, 1.25, 1.25]), 'back'),
      S(line([8.75, 17], [15.25, 17]), 'deep'),
      L(circ(18.25, 11.25, 1.1), 'deep'),
      glint(3.75, 10, 2.5),
    ],
  },

  'projector-screen': {
    zh: '投影幕布', key: 'landscape', cat: 'devices', words: ['投影幕布', '幕布', '投影屏', '家庭影院', 'projector screen'],
    layers: [
      L(rr(4, 5.5, 16, 11.5, 0), 'body'),
      L(pill(2, 4, 20, 3), 'back'),
      L(pill(3.5, 15.5, 17, 2.25), 'back'),
      S(line([12, 17.5], [12, 18.75]), 'back', 1.5),
      L(circ(12, 19, 1.1), 'back'),
      L(poly([[10.5, 9.25], [15, 11.5], [10.5, 13.75]], [0.5, 0.5, 0.5]), 'paper'),
      glint(5.5, 8.5, 3.5),
    ],
  },

  projector: {
    zh: '投影仪', key: 'wide', cat: 'devices', words: ['投影仪', '投影机', '放映', '幻灯片', 'projector'],
    layers: [
      L(join(rr(4.5, 16, 3, 3, [0, 0, 1, 1]), rr(16.5, 16, 3, 3, [0, 0, 1, 1]), rr(14, 5, 5, 2.5, [1, 1, 0, 0])), 'back'),
      L(rr(2, 6.5, 20, 10, 3.5), 'body'),
      L(circ(8.25, 11.5, 3.75), 'back'),
      L(circ(8.25, 11.5, 1.6), 'paper'),
      S(join(line([15, 10.25], [18.75, 10.25]), line([15, 13], [18.75, 13])), 'deep'),
      glint(3.5, 9, 2.5),
    ],
  },

  remote: {
    zh: '遥控器', key: 'square', cat: 'devices', words: ['遥控器', '电视遥控', '红外遥控', '遥控', 'remote'],
    layers: [
      tilt(L(rr(7.75, 1.25, 8.5, 21.5, 3.75), 'body'), 45),
      tilt(L(circ(12, 6.25, 2.5), 'back'), 45),
      tilt(S(join(line([11.25, 13.5], [14.25, 13.5]), line([11.25, 16.5], [14.25, 16.5])), 'deep'), 45),
      tilt(glint(8.75, 9.25, 2.75), 45),
    ],
  },

  'retro-computer': {
    zh: '复古电脑', key: 'tall', cat: 'devices', words: ['复古电脑', '老式电脑', '一体机', '经典电脑', 'retro computer'],
    layers: [
      L(rr(6, 18, 12, 4, [0, 0, 1.5, 1.5]), 'back'),
      L(rr(5, 2, 14, 17.5, 3.5), 'body'),
      L(rr(7.25, 4.25, 9.5, 7.75, 1.5), 'back'),
      S(line([12.25, 15.5], [15.5, 15.5]), 'deep'),
      glint(6.25, 13.25, 3),
    ],
  },

  router: {
    zh: '路由器', key: 'landscape', cat: 'devices', words: ['路由器', '无线路由', '光猫', '网关', 'router'],
    layers: [
      L(join(rot(rr(4.75, 4, 2, 9.5, 1), -14, 5.75, 13), rot(rr(17.25, 4, 2, 9.5, 1), 14, 18.25, 13)), 'back'),
      L(rr(2, 12, 20, 8, 3), 'body'),
      L(join(circ(6.25, 16.75, 1.1), circ(9.5, 16.75, 1.1), circ(12.75, 16.75, 1.1)), 'deep'),
      glint(4, 13.4, 3.5, false),
    ],
  },

  save: {
    zh: '保存', key: 'square', cat: 'devices', words: ['保存', '存盘', '软盘', '磁盘', 'save'],
    layers: [
      L(poly([[3, 3], [17, 3], [21, 7], [21, 21], [3, 21]], [3, 1.5, 1.5, 3, 3]), 'body'),
      L(rr(7, 3, 9, 6.25, [0, 0, 1.5, 1.5]), 'back', { cut: [rr(12.5, 4.5, 2, 3.25, 0.5)] }),
      L(rr(6.5, 12.5, 11, 7, 1.75), 'paper'),
      glint(4.5, 5.5, 4),
    ],
  },

  'scan-barcode': {
    zh: '扫条码', key: 'square', cat: 'devices', words: ['扫条码', '条形码', '扫码', '商品码', 'barcode'],
    layers: [
      L(corners(), 'back'),
      L(join(rr(7.25, 7.75, 2.75, 8.5, 0.5), rr(11.5, 7.75, 1.5, 8.5, 0.5), rr(14.5, 7.75, 2.25, 8.5, 0.5)), 'body'),
      glint(3.75, 3.75, 3.5),
    ],
  },

  'scan-qr': {
    zh: '扫二维码', key: 'square', cat: 'devices', words: ['扫一扫', '二维码', '扫码', '付款码', 'qr code'],
    layers: [
      L(corners(), 'back'),
      L(join(rr(7.25, 7.25, 4, 4, 1.25), rr(12.75, 7.25, 4, 4, 1.25), rr(7.25, 12.75, 4, 4, 1.25), rr(13.5, 13.5, 2.5, 2.5, 0.75)), 'body', { cut: [rr(8.5, 8.5, 1.5, 1.5, 0.4), rr(14, 8.5, 1.5, 1.5, 0.4), rr(8.5, 14, 1.5, 1.5, 0.4)] }),
      glint(3.75, 3.75, 3.5),
    ],
  },

  'scan-text': {
    zh: '识别文字', key: 'square', cat: 'devices', words: ['识别文字', '文字识别', '扫描文字', '提取文字', 'OCR'],
    layers: [
      L(corners(), 'back'),
      L(join(rr(7.25, 7.25, 9.5, 3, 1.25), rr(10.5, 9.5, 3, 7.25, [0, 0, 1.25, 1.25])), 'body'),
      glint(3.75, 3.75, 3.5),
    ],
  },

  scanner: {
    zh: '扫描仪', key: 'landscape', cat: 'devices', words: ['扫描仪', '扫描', '平板扫描', '文档扫描', 'scanner'],
    layers: [
      L(poly([[2.75, 4], [21.25, 9], [22, 12], [16, 12], [13.5, 9.75], [2.5, 7]], [1.25, 1, 0, 0, 1, 1.25]), 'back'),
      L(rr(2, 11.5, 20, 8.5, 3), 'body'),
      L(rr(6, 14.5, 12, 2.25, 1.125), 'paper'),
      glint(3.25, 13.75, 3),
    ],
  },

  'sd-card': {
    zh: '存储卡', key: 'portrait', cat: 'devices', words: ['存储卡', '内存卡', 'SD卡', '相机卡', 'sd card'],
    layers: [
      L(poly([[4, 2], [14.5, 2], [20, 7.5], [20, 22], [4, 22]], [3, 1.5, 1.5, 3, 3]), 'body'),
      L(join(rr(8, 4.5, 1.75, 4.5, 0.6), rr(11.25, 4.5, 1.75, 4.5, 0.6), rr(14.5, 6, 1.75, 3, 0.6)), 'deep'),
      L(rr(7, 12.5, 10, 7, 1.75), 'paper'),
      glint(5.25, 4.5, 4),
    ],
  },

  'server-rack': {
    zh: '机柜', key: 'tall', cat: 'devices', words: ['机柜', '服务器机柜', '机房', '数据中心', 'server rack'],
    layers: [
      L(join(rr(6.5, 19, 2.5, 3, [0, 0, 1, 1]), rr(15, 19, 2.5, 3, [0, 0, 1, 1])), 'back'),
      L(rr(5, 2, 14, 18, 3), 'back'),
      L(join(rr(7, 4, 10, 3.25, 1), rr(7, 8.75, 10, 3.25, 1), rr(7, 13.5, 10, 4.5, 1)), 'body'),
      L(join(circ(14.75, 5.625, 0.9), circ(14.75, 10.375, 0.9)), 'deep'),
      glint(8.25, 14.75, 2, false),
    ],
  },

  server: {
    zh: '服务器', key: 'square', cat: 'devices', words: ['服务器', '主机', '后端', '数据库', 'server'],
    layers: [
      L(join(rr(3, 3, 18, 5, 2), rr(3, 9.5, 18, 5, 2)), 'body'),
      L(rr(3, 16, 18, 5, 2), 'back'),
      L(join(circ(17, 5.5, 1.1), circ(17, 12, 1.1)), 'deep'),
      S(join(line([7.25, 5.5], [11, 5.5]), line([7.25, 12], [11, 12])), 'deep'),
      L(circ(17, 18.5, 1.1), 'paper'),
      glint(4, 4.5, 2),
    ],
  },

  signal: {
    zh: '信号', key: 'square', cat: 'devices', words: ['信号', '手机信号', '蜂窝网络', '信号格', 'signal'],
    layers: [
      L(join(rr(3, 15, 3, 6, 1.25), rr(8, 11, 3, 10, 1.25), rr(13, 7, 3, 14, 1.25)), 'body'),
      L(rr(18, 3, 3, 18, 1.25), 'back'),
      glint(13.9, 8.5, 3),
    ],
  },

  'sim-card': {
    zh: 'SIM 卡', key: 'portrait', cat: 'devices', words: ['SIM卡', '电话卡', '手机卡', '运营商', 'sim card'],
    layers: [
      L(poly([[4, 2], [14, 2], [20, 8], [20, 22], [4, 22]], [3, 1.5, 1.5, 3, 3]), 'body'),
      L(rr(7.5, 10, 9, 8.5, 2), 'back'),
      S(join(line([12, 10.75], [12, 17.75]), line([8.25, 14.25], [15.75, 14.25])), 'body', 1.5),
      glint(5.4, 4.5, 3.5),
    ],
  },

  smartphone: {
    zh: '手机', key: 'tall', cat: 'devices', words: ['手机', '智能手机', '移动端', '电话', 'smartphone'],
    layers: [
      L(rr(5, 2, 14, 20, 4), 'body'),
      L(rr(7, 4, 10, 16, 2.25), 'back'),
      L(pill(10, 5.5, 4, 1.75), 'deep'),
      glint(8.5, 9, 4),
    ],
  },

  'smartphone-charging': {
    zh: '手机充电', key: 'tall', cat: 'devices', words: ['手机充电', '充电中', '快充', '电量', 'charging'],
    layers: [
      L(rr(5, 2, 14, 20, 4), 'body'),
      L(rr(7, 4, 10, 16, 2.25), 'back'),
      L(pill(10, 5.5, 4, 1.75), 'deep'),
      L(bolt(12.25, 13, 4), 'paper'),
      glint(8.25, 9, 3.5),
    ],
  },

  stylus: {
    zh: '触控笔', key: 'square', cat: 'devices', words: ['触控笔', '手写笔', '电容笔', '数位笔', 'stylus'],
    layers: [
      tilt(L(poly([[-1.25, 12], [4.75, 9.25], [4.75, 14.75]], [1, 0, 0]), 'back'), -45),
      tilt(L(rr(4.5, 9.25, 18.75, 5.5, [0, 2.75, 2.75, 0]), 'body'), -45),
      tilt(L(rr(13.5, 9.25, 2.5, 5.5, 0), 'back'), -45),
      tilt(glint(6.5, 10.4, 5, false), -45),
    ],
  },

  'tablet-smartphone': {
    zh: '多设备', key: 'square', cat: 'devices', words: ['多设备', '平板和手机', '移动端', '响应式', 'devices'],
    layers: [
      L(rr(3, 3, 10.5, 18, 2.75), 'body'),
      L(rr(4.75, 4.75, 7, 14.5, 1.5), 'back'),
      L(rr(15, 9.5, 6, 11.5, 2), 'body'),
      L(rr(16.25, 10.75, 3.5, 9, 1), 'back'),
      glint(5.75, 6, 3.5),
    ],
  },

  tablet: {
    zh: '平板', key: 'portrait', cat: 'devices', words: ['平板', '平板电脑', '电子书', '阅读器', 'tablet'],
    layers: [
      L(rr(4, 2, 12.5, 20, 3), 'body'),
      L(rr(5.75, 3.75, 9, 16.5, 1.5), 'back'),
      L(join(rr(18.25, 2, 1.75, 16.75, [0.875, 0.875, 0, 0]), poly([[18.25, 18.5], [20, 18.5], [19.125, 21.5]], [0, 0, 0.5])), 'back'),
      glint(7.5, 5.75, 4),
    ],
  },

  tv: {
    zh: '电视', key: 'landscape', cat: 'devices', words: ['电视', '电视机', '频道', '看电视', 'tv'],
    layers: [
      L(join(rr(10.75, 16, 2.5, 3, 0), rr(7.5, 18.25, 9, 1.75, 0.875)), 'back'),
      L(rr(2, 4, 20, 13, 3.25), 'body'),
      L(rr(4, 6, 16, 9, 1.5), 'back'),
      glint(5.75, 7.75, 3.5, false),
    ],
  },

  typewriter: {
    zh: '打字机', key: 'landscape', cat: 'devices', words: ['打字机', '打字', '复古', '写作', 'typewriter'],
    layers: [
      L(rr(7, 4, 10, 6, [1.25, 1.25, 0, 0]), 'body'),
      L(poly([[4.5, 10.5], [19.5, 10.5], [22, 20], [2, 20]], [1.5, 1.5, 2.5, 2.5]), 'body'),
      L(pill(2.5, 8.5, 19, 3), 'back'),
      L(join(circ(8.25, 14.75, 1.1), circ(11, 14.75, 1.1), circ(13.75, 14.75, 1.1), circ(16.5, 14.75, 1.1)), 'deep'),
      S(line([9.5, 17.5], [15.5, 17.5]), 'deep'),
      glint(5, 13.5, 3),
    ],
  },

  usb: {
    zh: 'U 盘', key: 'square', cat: 'devices', words: ['U盘', '优盘', '闪存盘', '移动存储', 'usb'],
    layers: [
      L(rot(rr(9.25, 1.25, 5.5, 7.25, [1, 1, 0, 0]), 45), 'back', { cut: [rot(rr(10.25, 3, 1.5, 2, 0.25), 45), rot(rr(12.25, 3, 1.5, 2, 0.25), 45)] }),
      L(rot(rr(8, 8, 8, 14.5, [1.5, 1.5, 3.5, 3.5]), 45), 'body'),
      L(rot(circ(12, 19, 1.25), 45), 'deep'),
      tilt(glint(9.5, 10, 4.5), 45),
    ],
  },

  'vr-headset': {
    zh: 'VR 眼镜', key: 'wide', cat: 'devices', words: ['VR眼镜', '虚拟现实', '头显', 'VR', 'vr headset'],
    layers: [
      L(join(rr(2, 9.5, 2, 5, [1, 0, 0, 1]), rr(20, 9.5, 2, 5, [0, 1, 1, 0]), rr(8, 5, 8, 2.5, [1, 1, 0, 0])), 'back'),
      L(poly([[3.5, 7], [20.5, 7], [20.5, 19], [15, 19], [13.5, 15.5], [10.5, 15.5], [9, 19], [3.5, 19]], [3.5, 3.5, 3, 1, 1.5, 1.5, 1, 3]), 'body'),
      glint(5.25, 9.25, 4, false),
    ],
  },

  'walkie-talkie': {
    zh: '对讲机', key: 'tall', cat: 'devices', words: ['对讲机', '步话机', '无线电', '对讲', 'walkie-talkie'],
    layers: [
      L(join(rr(8.5, 2, 2.5, 7, [1.25, 1.25, 0, 0]), rr(14, 5, 3, 3, [1, 1, 0, 0]), rr(5, 11, 2, 5.5, [1, 0, 0, 1])), 'back'),
      L(rr(6.5, 7.5, 12.5, 14.5, 3.5), 'body'),
      L(rr(9.25, 10, 7, 3.5, 1.5), 'paper'),
      S(join(line([10.75, 16.75], [15.25, 16.75]), line([10.75, 19.25], [15.25, 19.25])), 'deep'),
      glint(7.6, 14.75, 3),
    ],
  },

  watch: {
    zh: '手表', key: 'tall', cat: 'devices', words: ['手表', '智能手表', '腕表', '穿戴设备', 'watch'],
    layers: [
      L(rr(8.25, 2, 7, 20, 1.75), 'body'),
      L(join(circ(11.75, 12, 6.5), rr(17.5, 10.75, 1.75, 2.5, 0.75)), 'back'),
      L(circ(11.75, 12, 5), 'body'),
      S(line([11.75, 9.25], [11.75, 12], [14, 12]), 'deep'),
      glint(8, 10, 2.5),
    ],
  },

  webcam: {
    zh: '摄像头', key: 'wide', cat: 'devices', words: ['摄像头', '网络摄像头', '视频会议', '直播', 'webcam'],
    layers: [
      L(join(rr(10.5, 13.5, 3, 3.5, 0), pill(6, 16.5, 12, 2.5)), 'back'),
      L(pill(2, 5, 20, 9.5), 'body'),
      L(circ(12, 9.75, 3.25), 'back'),
      L(circ(12, 9.75, 1.25), 'paper'),
      glint(4.25, 8.25, 3),
    ],
  },

  wifi: {
    zh: '无线网', key: 'landscape', cat: 'devices', words: ['无线网', 'WiFi', '无线网络', '上网', 'wifi'],
    layers: [
      S(arc(12, 17, 11.5, -135, -45), 'body', 3),
      S(arc(12, 17, 6.5, -135, -45), 'back', 3),
      L(circ(12, 17, 2.75), 'body'),
      { ...glint(5.89, 5.95, 2.5, false), shape: rot(glint(5.89, 5.95, 2.5, false).shape, -25, 7.14, 6.58) },
    ],
  },

  'wireless-charger': {
    zh: '无线充电', key: 'landscape', cat: 'devices', words: ['无线充电', '无线充', '磁吸充电', '充电板', 'wireless charger'],
    layers: [
      S(join(arc(12, 12, 3.25, -135, -45), arc(12, 12, 7.25, -135, -45)), 'back', 2.5),
      L(ellipse(12, 17.25, 10, 3), 'back'),
      L(ellipse(12, 16, 10, 2.75), 'body'),
      glint(5, 15, 3, false),
    ],
  },
};
