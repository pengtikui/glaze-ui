// 家居与生活。规范见 SPEC.md。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });
const flame = (dx = 0, dy = 0, k = 1) => move(raw(...[['M', 12, 8.75], ['C', 14.4, 8.75, 15.2, 6.6, 14.3, 4.9], ['C', 13.9, 5.9, 13.3, 6.2, 12.8, 6.1], ['C', 13.4, 4.6, 12.9, 3, 11, 2], ['C', 11.2, 3.8, 9, 4.8, 9, 6.6], ['C', 9, 7.9, 10.3, 8.75, 12, 8.75]].map(([c, ...v]) => [c, ...v.map((t, i) => (i % 2 ? 2 + (t - 2) * k : 12 + (t - 12) * k))])), dx, dy);
const drop = (cx, top, h) => poly([[cx, top], [cx + h * 0.42, top + h * 0.62], [cx, top + h], [cx - h * 0.42, top + h * 0.62]], [0.5, h * 0.3, h * 0.3, h * 0.3]);

export default {
  fridge: {
    zh: '冰箱', key: 'tall', cat: 'home', words: ['冰箱', '冰柜', '冷藏', '冷冻', 'fridge', 'refrigerator'],
    layers: [
      L(rr(5, 2, 14, 20, 3.5), 'back'),
      L(rr(5, 9.5, 14, 12.5, [0, 0, 3.5, 3.5]), 'body'),
      L(pill(7.5, 4.25, 1.75, 3.25), 'paper'),
      L(pill(7.5, 11.5, 1.75, 5), 'deep'),
      glint(16, 11.5, 4),
    ],
  },
  'cooking-pot': {
    zh: '锅', key: 'landscape', cat: 'home', words: ['锅', '汤锅', '炖锅', '烹饪', '厨房', 'cooking pot'],
    layers: [
      L(join(rr(2, 11.25, 4, 3.5, 1.5), rr(18, 11.25, 4, 3.5, 1.5)), 'back'),
      L(join(rr(10, 4, 4, 3.5, 1.25), rr(4.5, 6.75, 15, 3.25, 1.5)), 'back'),
      L(rr(4, 10, 16, 10, [0.5, 0.5, 4.5, 4.5]), 'body'),
      glint(6, 12, 4),
    ],
  },
  sofa: {
    zh: '沙发', key: 'wide', cat: 'home', words: ['沙发', '长沙发', '客厅', '家具', 'sofa', 'couch'],
    layers: [
      L(rr(4, 5, 16, 10, 3.75), 'back'),
      L(join(rr(2, 9.25, 5.5, 9.75, 2.75), rr(16.5, 9.25, 5.5, 9.75, 2.75), rr(6.5, 12.25, 11, 6.75, 1)), 'body'),
      glint(3.4, 11, 3),
    ],
  },
  armchair: {
    zh: '扶手椅', key: 'square', cat: 'home', words: ['扶手椅', '单人沙发', '躺椅', '休闲椅', 'armchair'],
    layers: [
      L(rr(6, 3, 12, 12.5, 4.5), 'back'),
      L(join(rr(3, 9.5, 5, 11.5, 2.5), rr(16, 9.5, 5, 11.5, 2.5), rr(7, 13, 10, 6, 1)), 'body'),
      glint(4.4, 11.25, 3.5),
    ],
  },
  bed: {
    zh: '床', key: 'landscape', cat: 'home', words: ['床', '单人床', '卧室', '睡觉', 'bed'],
    layers: [
      L(join(rr(2, 4, 4, 16, 1.75), rr(19.25, 15.5, 2.75, 4.5, 1), rr(3, 15.25, 18, 2.5, 0)), 'back'),
      L(rr(5.5, 7.75, 7, 4.5, 2), 'back'),
      L(rr(5, 10.75, 17, 5.75, [0.5, 3.5, 1, 0.5]), 'body'),
      glint(11, 12.25, 4, false),
    ],
  },
  bath: {
    zh: '浴缸', key: 'landscape', cat: 'home', words: ['浴缸', '泡澡', '浴室', '卫生间', 'bath', 'bathtub'],
    layers: [
      L(join(rr(4.5, 17.5, 2.75, 2.5, 1), rr(16.75, 17.5, 2.75, 2.5, 1)), 'back'),
      L(join(circ(7.5, 7, 3), circ(12.5, 7.75, 2.25), circ(16.25, 8.25, 2)), 'body', { sheen: false }),
      L(rr(3, 11, 18, 7.5, [0, 0, 5.5, 5.5]), 'body'),
      L(rr(2, 9.75, 20, 3, 1.5), 'back'),
      glint(5.5, 14, 3.5, false),
    ],
  },
  door: {
    zh: '门', key: 'tall', cat: 'home', words: ['门', '房门', '入口', '出口', 'door'],
    layers: [
      L(rr(5, 2, 14, 20, [3.5, 3.5, 0, 0]), 'back'),
      L(rr(7, 4, 10, 18, [2, 2, 0, 0]), 'body'),
      L(circ(14.25, 13, 1.25), 'deep'),
      glint(8.5, 5.5, 4),
    ],
  },
  home: {
    zh: '首页', key: 'square', cat: 'home', words: ['首页', '主页', '房子', '家', 'home', 'house'],
    layers: [
      L(rr(5.25, 11, 13.5, 10, [0, 0, 3, 3]), 'body'),
      L(poly([[12, 3], [22, 11.25], [2, 11.25]], [1, 0.75, 0.75]), 'back'),
      L(rr(10, 15, 4, 6, [1.75, 1.75, 0, 0]), 'back'),
      glint(6.5, 12.75, 3.5),
    ],
  },
  wardrobe: {
    zh: '衣柜', key: 'tall', cat: 'home', words: ['衣柜', '衣橱', '柜子', '卧室', 'wardrobe', 'closet'],
    layers: [
      L(join(rr(5, 2, 14, 18.5, [3, 3, 1.5, 1.5]), rr(6.5, 19, 2.5, 3, [0, 0, 1, 1]), rr(15, 19, 2.5, 3, [0, 0, 1, 1])), 'back'),
      L(rr(6.5, 3.5, 4.75, 15.5, 1.25), 'body'),
      L(rr(12.75, 3.5, 4.75, 15.5, 1.25), 'body'),
      L(pill(8, 8, 1.75, 7), 'deep'),
      L(pill(14.25, 8, 1.75, 7), 'deep'),
      glint(9.25, 4.75, 2),
    ],
  },
  plant: {
    zh: '盆栽', key: 'square', cat: 'home', words: ['盆栽', '绿植', '植物', '花盆', 'plant'],
    layers: [
      L(join(ellipse(12, 8, 2.75, 5), rot(ellipse(6.6, 9, 2.4, 4.25), -50, 6.6, 9), rot(ellipse(17.4, 9, 2.4, 4.25), 50, 17.4, 9)), 'back'),
      L(join(rr(5, 12, 14, 3.5, 1.25), poly([[6.25, 15], [17.75, 15], [16.5, 21], [7.5, 21]], [0, 0, 2, 2])), 'body'),
      glint(6.5, 13.1, 3, false),
    ],
  },
  shower: {
    zh: '淋浴', key: 'square', cat: 'home', words: ['淋浴', '花洒', '洗澡', '浴室', 'shower'],
    layers: [
      L(join(rr(3, 3, 11.5, 2.5, [1.25, 1.25, 0, 1.25]), rr(12, 3, 2.5, 5, 0)), 'back'),
      L(poly([[9.25, 7], [17.75, 7], [21.9, 13], [5.1, 13]], [2, 2, 1.25, 1.25]), 'body'),
      L(join(...[[8.5, 15.25], [13.25, 16.75], [18, 15.25]].map(([x, y]) => poly([[x, y], [x + 1.6, y + 2.6], [x, y + 4.25], [x - 1.6, y + 2.6]], [0.5, 1.25, 1.25, 1.25]))), 'back'),
      glint(8.75, 9, 3.5, false),
    ],
  },
  fan: {
    zh: '风扇', key: 'portrait', cat: 'home', words: ['风扇', '电风扇', '台扇', '通风', 'fan'],
    layers: [
      L(rr(6.5, 19.5, 11, 2.5, 1.25), 'back'),
      L(rr(11, 15, 2, 5, 0), 'back'),
      L(circ(12, 10, 8), 'back'),
      L(join(...[0, 120, 240].map((a) => rot(ellipse(12, 6.25, 3.25, 3.5), a, 12, 10))), 'body'),
      L(circ(12, 10, 1.5), 'deep'),
      glint(10, 4.75, 2.5),
    ],
  },
  'bed-double': {
    zh: '双人床', key: 'landscape', cat: 'home', words: ['双人床', '大床', '卧室', '酒店', 'double bed'],
    layers: [
      L(join(rr(2, 4, 4, 16, 1.75), rr(3, 15.25, 18, 2.5, 0)), 'back'),
      L(rr(5.5, 6, 6.5, 5.5, 2.25), 'body', { sheen: false }),
      L(rr(9, 7.75, 6.5, 4.5, 2), 'back'),
      L(rr(5, 10.75, 15, 5.75, [0.5, 0.5, 0, 0.5]), 'body'),
      L(rr(18.5, 8.5, 3.5, 11.5, [1.75, 1.75, 1, 1]), 'back'),
      glint(7, 12.25, 4, false),
    ],
  },
  chair: {
    zh: '椅子', key: 'tall', cat: 'home', words: ['椅子', '餐椅', '座位', '凳子', 'chair'],
    layers: [
      L(join(rr(5.5, 13, 3, 9, [0, 0, 1.25, 1.25]), rr(15.5, 13, 3, 9, [0, 0, 1.25, 1.25])), 'back'),
      L(join(rr(5, 2, 5, 12, [2.5, 2.5, 0, 0]), rr(5, 11, 14, 4, [0, 2, 2, 1.5])), 'body'),
      glint(6.6, 4, 4),
    ],
  },
  'office-chair': {
    zh: '办公椅', key: 'tall', cat: 'home', words: ['办公椅', '转椅', '电脑椅', '工位', 'office chair'],
    layers: [
      L(join(rr(5, 17.5, 14, 2.25, 1.125), rr(11, 13, 2, 5, 0)), 'back'),
      L(join(circ(6.75, 20.75, 1.25), circ(17.25, 20.75, 1.25)), 'body', { sheen: false }),
      L(rr(6.5, 2, 11, 10, 3.5), 'body'),
      L(rr(5, 11.25, 14, 3.5, 1.75), 'back'),
      glint(8.25, 3.75, 4),
    ],
  },
  lamp: {
    zh: '台灯', key: 'portrait', cat: 'home', words: ['台灯', '床头灯', '灯', '照明', 'lamp'],
    layers: [
      L(join(rr(11, 10, 2, 4, 0), ellipse(12, 17.75, 4.5, 4.25)), 'back'),
      L(poly([[8.25, 2], [15.75, 2], [20.6, 11], [3.4, 11]], [1, 1, 1, 1]), 'body'),
      glint(8.75, 3.75, 3.5, false),
    ],
  },
  'floor-lamp': {
    zh: '落地灯', key: 'tall', cat: 'home', words: ['落地灯', '立灯', '客厅灯', '照明', 'floor lamp'],
    layers: [
      L(join(rr(11, 8, 2, 12, 0), rr(6.5, 19.5, 11, 2.5, 1.25)), 'back'),
      L(poly([[8.75, 2], [15.25, 2], [19.6, 9], [4.4, 9]], [1, 1, 1, 1]), 'body'),
      glint(9.25, 3.6, 3, false),
    ],
  },
  'desk-lamp': {
    zh: '护眼灯', key: 'square', cat: 'home', words: ['护眼灯', '书桌灯', '工作灯', '阅读灯', 'desk lamp'],
    layers: [
      L(rr(3, 18.5, 10, 2.5, 1.25), 'back'),
      S(line([8, 19], [5.75, 11], [17.6, 4.5]), 'back', 2.5),
      L(rot(poly([[15.6, 3.5], [19.6, 3.5], [23.1, 10.5], [12.1, 10.5]], [1, 1, 1.25, 1.25]), 15, 17.6, 4), 'body'),
      tilt(glint(15.6, 5.75, 2.5), 15, 17.6, 4),
    ],
  },
  lightbulb: {
    zh: '灯泡', key: 'portrait', cat: 'home', words: ['灯泡', '想法', '灵感', '提示', 'lightbulb', 'idea'],
    layers: [
      L(raw(['M', 12, 2], ['C', 16.4, 2, 20, 5.6, 20, 10], ['C', 20, 13, 17, 14.75, 16, 17.25], ['L', 8, 17.25], ['C', 7, 14.75, 4, 13, 4, 10], ['C', 4, 5.6, 7.6, 2, 12, 2]), 'body'),
      L(rr(8, 16.5, 8, 4, [0, 0, 1, 1]), 'back'),
      L(rr(10, 20, 4, 2, [0, 0, 1, 1]), 'body', { sheen: false }),
      glint(6.25, 6.75, 3.5),
    ],
  },
  'smart-bulb': {
    zh: '智能灯泡', key: 'portrait', cat: 'home', words: ['智能灯泡', '智能灯', '智能家居', '联网', 'smart bulb'],
    layers: [
      L(raw(['M', 12, 2], ['C', 16.4, 2, 20, 5.6, 20, 10], ['C', 20, 13, 17, 14.75, 16, 17.25], ['L', 8, 17.25], ['C', 7, 14.75, 4, 13, 4, 10], ['C', 4, 5.6, 7.6, 2, 12, 2]), 'body'),
      L(rr(8, 16.5, 8, 4, [0, 0, 1, 1]), 'back'),
      L(rr(10, 20, 4, 2, [0, 0, 1, 1]), 'body', { sheen: false }),
      S(join(arc(12, 13, 2.5, -135, -45), arc(12, 13, 5, -135, -45)), 'deep'),
      L(circ(12, 13, 1.1), 'deep'),
      glint(6, 7.25, 2.5),
    ],
  },
  'door-open': {
    zh: '开着的门', key: 'tall', cat: 'home', words: ['开门', '进入', '入口', '欢迎', 'open door'],
    layers: [
      L(rr(5, 2, 14, 20, [3.5, 3.5, 0, 0]), 'back'),
      L(rr(7, 4, 10, 16.5, [2, 2, 0, 0]), 'paper'),
      L(poly([[7, 4], [13, 6.25], [13, 20.25], [7, 22]], [1.5, 1, 0, 0]), 'body'),
      L(circ(10.75, 13, 1.1), 'deep'),
      glint(8.25, 6.5, 3.5),
    ],
  },
  building: {
    zh: '楼房', key: 'portrait', cat: 'buildings', words: ['楼房', '公寓', '住宅楼', '城市', 'building'],
    layers: [
      L(rr(5, 3.5, 14, 18.5, [1.5, 1.5, 0, 0]), 'body'),
      L(rr(4, 2, 16, 3, 1.5), 'back'),
      L(join(rr(7.5, 7.5, 3, 3, 0.75), rr(13.5, 7.5, 3, 3, 0.75), rr(7.5, 12.5, 3, 3, 0.75), rr(13.5, 12.5, 3, 3, 0.75)), 'paper'),
      L(rr(10, 17, 4, 5, [1.5, 1.5, 0, 0]), 'back'),
      glint(5.75, 16.25, 3),
    ],
  },
  'building-office': {
    zh: '办公楼', key: 'tall', cat: 'buildings', words: ['办公楼', '写字楼', '公司', '总部', 'office building'],
    layers: [
      L(rr(12.5, 8, 6.5, 14, [0, 2, 0, 0]), 'back'),
      L(rr(5, 2, 9.5, 20, [2.5, 2.5, 0, 0]), 'body'),
      L(join(rr(7.5, 5.5, 2, 2.5, 0.5), rr(11, 5.5, 2, 2.5, 0.5), rr(7.5, 10, 2, 2.5, 0.5), rr(11, 10, 2, 2.5, 0.5)), 'paper'),
      L(rr(8, 16.5, 3.5, 5.5, [1.25, 1.25, 0, 0]), 'back'),
      glint(5.75, 13.5, 3),
    ],
  },
  school: {
    zh: '学校', key: 'square', cat: 'buildings', words: ['学校', '校园', '教育', '上学', 'school'],
    layers: [
      L(rr(11.25, 3, 1.5, 5, 0), 'back'),
      L(poly([[12.5, 3], [16.5, 4.25], [12.5, 5.5]], [0, 0.5, 0]), 'back'),
      L(join(rr(3, 13, 18, 8, [1.5, 1.5, 0, 0]), rr(7.5, 9.5, 9, 6, 0)), 'body'),
      L(poly([[12, 6.5], [18, 11], [6, 11]], [0.75, 0.5, 0.5]), 'back'),
      L(join(rr(4.75, 15, 2.75, 3, 0.75), rr(16.5, 15, 2.75, 3, 0.75)), 'paper'),
      L(rr(10, 15, 4, 6, [1.75, 1.75, 0, 0]), 'back'),
      glint(8.75, 12, 2.5),
    ],
  },
  hospital: {
    zh: '医院', key: 'square', cat: 'buildings', words: ['医院', '诊所', '急诊', '看病', 'hospital'],
    layers: [
      L(rr(3, 9, 18, 12, [2, 2, 0, 0]), 'body'),
      L(rr(7, 3, 10, 9, [2.5, 2.5, 0, 0]), 'back'),
      L(join(rr(11.125, 4.75, 1.75, 5.25, 0.5), rr(9.375, 6.5, 5.25, 1.75, 0.5)), 'paper'),
      L(rr(10, 15.5, 4, 5.5, [1.5, 1.5, 0, 0]), 'back'),
      glint(4.5, 11, 3),
    ],
  },
  factory: {
    zh: '工厂', key: 'square', cat: 'buildings', words: ['工厂', '厂房', '车间', '生产', 'factory'],
    layers: [
      L(rr(5.5, 3, 3.5, 10, [1, 1, 0, 0]), 'back'),
      L(poly([[3, 9], [9, 12.5], [9, 9], [15, 12.5], [15, 9], [21, 12.5], [21, 21], [3, 21]], [1, 0, 1, 0, 1, 0, 2, 2]), 'body'),
      L(join(rr(5.5, 15.5, 2.75, 2.75, 0.75), rr(10.625, 15.5, 2.75, 2.75, 0.75), rr(15.75, 15.5, 2.75, 2.75, 0.75)), 'paper'),
      glint(4.5, 11, 2.5),
    ],
  },
  warehouse: {
    zh: '仓库', key: 'landscape', cat: 'buildings', words: ['仓库', '库房', '仓储', '物流', '库存', 'warehouse'],
    layers: [
      L(rr(3.5, 8, 17, 12, 0), 'body'),
      L(poly([[12, 4], [22, 8.5], [22, 10.5], [2, 10.5], [2, 8.5]], [1, 0.75, 0.75, 0.75, 0.75]), 'back'),
      L(rr(6, 12, 12, 8, [1.25, 1.25, 0, 0]), 'back'),
      L(join(rr(7.5, 16.5, 3.75, 3.5, [0.75, 0.75, 0, 0]), rr(12.75, 16.5, 3.75, 3.5, [0.75, 0.75, 0, 0])), 'body', { sheen: false }),
      L(rr(10.125, 13.5, 3.75, 3.5, 0.75), 'body', { sheen: false }),
      glint(4.75, 12, 3),
    ],
  },
  garage: {
    zh: '车库', key: 'square', cat: 'home', words: ['车库', '停车', '车位', '卷帘门', 'garage'],
    layers: [
      L(rr(4, 9, 16, 12, 0), 'body'),
      L(poly([[12, 3], [21, 9], [21, 11], [3, 11], [3, 9]], [1, 0.75, 0.75, 0.75, 0.75]), 'back'),
      L(rr(7, 13.5, 10, 7.5, [1, 1, 0, 0]), 'back'),
      S(join(line([9, 16], [15, 16]), line([9, 18.75], [15, 18.75])), 'deep'),
      glint(5.25, 12.75, 3),
    ],
  },
  barn: {
    zh: '谷仓', key: 'square', cat: 'buildings', words: ['谷仓', '农场', '粮仓', '牧场', '乡村', 'barn'],
    layers: [
      L(poly([[12, 3], [18, 6.25], [21, 11], [21, 21], [3, 21], [3, 11], [6, 6.25]], [1.5, 1.25, 1, 0, 0, 1, 1.25]), 'body'),
      L(rr(10.25, 7.5, 3.5, 3, 0.75), 'paper'),
      L(rr(7, 13, 10, 8, [1, 1, 0, 0]), 'back'),
      S(line([9, 19], [15, 15]), 'deep'),
      glint(4.75, 12, 3.5),
    ],
  },
  'air-conditioner': {
    zh: '空调', key: 'wide', cat: 'home', words: ['空调', '挂机', '制冷', '冷暖', 'air conditioner'],
    layers: [
      L(rr(2, 5, 20, 6.5, [3, 3, 0, 0]), 'body'),
      L(rr(2, 11.25, 20, 2.75, [0, 0, 1.75, 1.75]), 'back'),
      L(circ(18.25, 8.25, 1.1), 'deep'),
      S(join(line([7.25, 16.25], [6.5, 18.125]), line([12, 16.25], [12, 18.125]), line([16.75, 16.25], [17.5, 18.125])), 'back'),
      glint(4.25, 7, 4, false),
    ],
  },
  microwave: {
    zh: '微波炉', key: 'landscape', cat: 'home', words: ['微波炉', '加热', '热饭', '厨房电器', 'microwave'],
    layers: [
      L(join(rr(4.5, 17, 3, 3, [0, 0, 1, 1]), rr(16.5, 17, 3, 3, [0, 0, 1, 1])), 'back'),
      L(rr(2, 4, 20, 14, 3.5), 'body'),
      L(rr(4.5, 6.75, 11, 8.5, 1.5), 'back'),
      L(join(circ(18.75, 8.5, 1.1), circ(18.75, 12.5, 1.1)), 'deep'),
      glint(6, 8.25, 3.5, false),
    ],
  },
  oven: {
    zh: '烤箱', key: 'square', cat: 'home', words: ['烤箱', '烤炉', '灶台', '烘焙', 'oven'],
    layers: [
      L(rr(3, 3, 18, 18, 3.5), 'body'),
      L(rr(3, 3, 18, 4.75, [3.5, 3.5, 0, 0]), 'back'),
      L(join(circ(7, 5.375, 1.1), circ(10.5, 5.375, 1.1)), 'deep'),
      S(line([8.5, 10.25], [15.5, 10.25]), 'deep'),
      L(rr(5.75, 12.75, 12.5, 6, 1.5), 'back'),
      glint(4.5, 9.25, 2.5),
    ],
  },
  'washing-machine': {
    zh: '洗衣机', key: 'square', cat: 'home', words: ['洗衣机', '洗衣', '烘干机', '家电', 'washing machine'],
    layers: [
      L(join(rr(5, 18.5, 3, 2.5, [0, 0, 1, 1]), rr(16, 18.5, 3, 2.5, [0, 0, 1, 1])), 'back'),
      L(rr(3, 3, 18, 16.5, 3.5), 'body'),
      L(rr(3, 3, 18, 4.5, [3.5, 3.5, 0, 0]), 'back'),
      L(pill(13.5, 4.375, 5, 1.75), 'deep'),
      L(circ(12, 13.25, 5), 'back'),
      L(circ(12, 13.25, 3.1), 'body'),
      glint(4.5, 9.25, 3.25),
    ],
  },
  toaster: {
    zh: '烤面包机', key: 'landscape', cat: 'home', words: ['烤面包机', '吐司机', '多士炉', '早餐', 'toaster'],
    layers: [
      L(join(rr(6, 4, 5, 8, [2.5, 2.5, 0, 0]), rr(12.5, 5.5, 5, 6.5, [2.5, 2.5, 0, 0])), 'back'),
      L(rr(2, 9.5, 20, 10.5, 4), 'body'),
      L(pill(15.5, 13.5, 3.5, 1.75), 'deep'),
      glint(4.25, 12, 3.5),
    ],
  },
  'coffee-machine': {
    zh: '咖啡机', key: 'portrait', cat: 'home', words: ['咖啡机', '意式咖啡机', '咖啡', '萃取', 'coffee machine'],
    layers: [
      L(rr(13, 8.5, 3.5, 2.5, [0, 0, 1, 1]), 'back'),
      L(join(rr(4, 2, 16, 7, [3, 3, 1.5, 0]), rr(4, 2, 6, 20, [3, 0, 0, 2]), rr(4, 19, 16, 3, [0, 1.5, 1.5, 2])), 'body'),
      L(rr(11.75, 13, 6, 6, [0.5, 0.5, 2, 2]), 'back'),
      L(circ(16, 5.5, 1.1), 'deep'),
      glint(5.5, 9, 4),
    ],
  },
  kettle: {
    zh: '水壶', key: 'square', cat: 'home', words: ['水壶', '烧水壶', '开水', '泡茶', 'kettle'],
    layers: [
      S(line([9.25, 9.5], [10.5, 4.125], [15.5, 4.125], [16.75, 9.5]), 'back', 2.25),
      L(poly([[6.5, 15.5], [3, 9.5], [4.75, 8.5], [9.5, 12.5]], [0, 1, 1, 0]), 'back'),
      L(poly([[9, 8.5], [17, 8.5], [21.75, 21], [5, 21]], [2.5, 2.5, 1.75, 2.5]), 'body'),
      glint(10.25, 11, 3),
    ],
  },
  candle: {
    zh: '蜡烛', key: 'portrait', cat: 'home', words: ['蜡烛', '烛光', '烛台', '浪漫', 'candle'],
    layers: [
      L(flame(), 'body', { sheen: false }),
      L(rr(11.25, 8, 1.5, 3, 0), 'back'),
      L(rr(7.5, 10.5, 9, 9.5, [1.5, 1.5, 0, 0]), 'body'),
      L(rr(4, 19.25, 16, 2.75, 1.375), 'back'),
      glint(9, 12, 4),
    ],
  },
  bucket: {
    zh: '水桶', key: 'square', cat: 'home', words: ['水桶', '提桶', '打扫', '家务', 'bucket'],
    layers: [
      S(line([5.5, 8.5], [8.5, 3.875], [15.5, 3.875], [18.5, 8.5]), 'back'),
      L(poly([[4, 9], [20, 9], [18, 21], [6, 21]], [0, 0, 2.5, 2.5]), 'body'),
      L(rr(3, 7.5, 18, 3, 1.5), 'back'),
      glint(6.5, 12.5, 4),
    ],
  },
  comb: {
    zh: '梳子', key: 'wide', cat: 'home', words: ['梳子', '梳头', '美发', '理发', 'comb'],
    layers: [
      L(join(...[0, 1, 2, 3, 4, 5].map((k) => rr(2.25 + k * 3.55, 9, 2, 10, [0, 0, 1, 1]))), 'body'),
      L(rr(2, 5, 20, 5.5, [2.75, 2.75, 1, 1]), 'back'),
      glint(4, 6.5, 4, false),
    ],
  },
  doorbell: {
    zh: '门铃', key: 'tall', cat: 'home', words: ['门铃', '按铃', '访客', '可视门铃', 'doorbell'],
    layers: [
      L(rr(5, 2, 14, 20, 5), 'body'),
      L(circ(12, 12.5, 5), 'back'),
      L(join(rr(10, 10.25, 4, 4, [2, 2, 0, 0]), pill(9.5, 13.5, 5, 1.75)), 'paper'),
      glint(6.75, 6, 3),
    ],
  },
  fireplace: {
    zh: '壁炉', key: 'landscape', cat: 'home', words: ['壁炉', '炉火', '取暖', '温暖', 'fireplace'],
    layers: [
      L(rr(3.5, 6.5, 17, 13.5, 0), 'body'),
      L(rr(2, 4, 20, 3.5, 1.75), 'back'),
      L(rr(7, 10.5, 10, 9.5, [4, 4, 0, 0]), 'back'),
      L(flame(0, 10.75, 0.95), 'body', { sheen: false }),
      glint(4.75, 9, 3.5),
    ],
  },
  hanger: {
    zh: '衣架', key: 'wide', cat: 'fashion', words: ['衣架', '挂衣', '衣帽间', '晾衣', 'hanger'],
    layers: [
      S(join(line([12, 10.5], [12, 9.375]), arc(12, 7.625, 1.75, 90, 360)), 'back', 1.75),
      L(poly([[12, 9.75], [22, 16.5], [22, 19], [2, 19], [2, 16.5]], [1, 1, 1, 1, 1]), 'body', { cut: [poly([[12, 13.25], [16.75, 16.5], [7.25, 16.5]], [0.75, 0.5, 0.5])] }),
      tilt(glint(7, 13.275, 3, false), -34, 8.5, 13.9),
    ],
  },
  iron: {
    zh: '熨斗', key: 'wide', cat: 'home', words: ['熨斗', '熨衣服', '挂烫', '蒸汽', 'iron'],
    layers: [
      S(line([10, 12], [11.25, 6.125], [18.75, 6.125], [19.25, 12]), 'back', 2.25),
      L(poly([[9, 11], [20, 11], [22, 19], [2, 19]], [2.5, 2, 1, 1]), 'body'),
      L(rr(2.5, 17, 19.25, 2, [0, 0, 1, 1]), 'back'),
      L(circ(16.5, 14, 1.1), 'deep'),
      glint(9, 12.5, 3, false),
    ],
  },
  'light-switch': {
    zh: '开关', key: 'square', cat: 'home', words: ['开关', '电灯开关', '墙壁开关', '按键', 'light switch'],
    layers: [
      L(rr(3, 3, 18, 18, 4), 'body'),
      L(rr(8, 5.5, 8, 7.5, [2, 2, 0, 0]), 'back'),
      L(rr(8, 12.5, 8, 6, [0, 0, 2, 2]), 'deep'),
      glint(4.75, 6, 3.5),
    ],
  },
  socket: {
    zh: '插座', key: 'square', cat: 'home', words: ['插座', '电源', '插孔', '充电', 'socket'],
    layers: [
      L(rr(3, 3, 18, 18, 4), 'body'),
      L(rr(6, 6, 12, 12, 3.5), 'back'),
      L(join(pill(11.125, 7.75, 1.75, 3.25), rot(pill(8.5, 11.75, 1.75, 4), 35, 9.375, 13.75), rot(pill(13.75, 11.75, 1.75, 4), -35, 14.625, 13.75)), 'deep'),
      glint(4.75, 6, 3.5),
    ],
  },
  soap: {
    zh: '香皂', key: 'landscape', cat: 'home', words: ['香皂', '肥皂', '洗手', '清洁', 'soap'],
    layers: [
      L(join(circ(18.5, 7.25, 3.5), circ(11.5, 6.5, 1.75)), 'back', { sheen: false }),
      L(rr(2, 10, 18, 10, 4), 'body'),
      glint(4.5, 12.25, 3.5, false),
    ],
  },
  toothbrush: {
    zh: '牙刷', key: 'square', cat: 'home', words: ['牙刷', '刷牙', '口腔', '洗漱', 'toothbrush'],
    layers: [
      L(move(rot(rr(13.25, 1.5, 3, 6.5, [0, 1.25, 1.25, 0]), 42), -0.7, 0), 'back'),
      L(move(rot(join(rr(10.5, 0.5, 3, 9, 1.5), pill(10.25, 8.5, 3.5, 15)), 42), -0.7, 0), 'body'),
      tilt(glint(10.55, 10.5, 5), 42, 11.3, 12),
    ],
  },
  toilet: {
    zh: '马桶', key: 'tall', cat: 'home', words: ['马桶', '厕所', '卫生间', '洗手间', 'toilet', 'wc'],
    layers: [
      L(rr(5, 2, 6.5, 10, [2, 2, 0, 0]), 'back'),
      L(join(rr(5, 10.5, 14, 3.5, [0, 1.75, 0, 0]), poly([[5, 13.5], [19, 13.5], [14.5, 18.5], [8, 18.5]], [0, 0, 2, 2]), rr(8, 17.5, 6.5, 4.5, [0, 0, 1, 1])), 'body'),
      glint(6.5, 3.75, 4),
    ],
  },
  'hair-dryer': {
    zh: '吹风机', key: 'landscape', cat: 'home', words: ['吹风机', '电吹风', '吹头发', '美发', 'hair dryer'],
    layers: [
      L(rot(rr(6, 11, 4.5, 9, [0, 0, 2, 2]), 15, 8.25, 11), 'back'),
      L(rr(15, 6, 7, 6, [0, 1.5, 1.5, 0]), 'back'),
      L(rr(2, 4, 15, 10, 5), 'body'),
      glint(6, 5.75, 4, false),
    ],
  },
  'rolling-pin': {
    zh: '擀面杖', key: 'square', cat: 'home', words: ['擀面杖', '擀面', '烘焙', '面点', 'rolling pin'],
    layers: [
      L(rot(join(pill(10.75, 0.5, 2.5, 6), pill(10.75, 17.5, 2.5, 6)), 45), 'back'),
      L(rot(pill(8.75, 5.5, 6.5, 13), 45), 'body'),
      tilt(glint(10.25, 7.5, 4.5), 45),
    ],
  },
  spatula: {
    zh: '锅铲', key: 'square', cat: 'home', words: ['锅铲', '铲子', '炒菜', '厨具', 'spatula'],
    layers: [
      L(move(rot(pill(10.9, 10.5, 2.2, 12.25), -45), 0.9, 0.9), 'back'),
      L(move(rot(rr(7.75, 1.25, 8.5, 9.75, [1.75, 1.75, 2.5, 2.5]), -45), 0.9, 0.9), 'body'),
      S(move(rot(join(line([10.75, 5.5], [10.75, 8.5]), line([13.25, 5.5], [13.25, 8.5])), -45), 0.9, 0.9), 'deep'),
      tilt(glint(10.4, 3.15, 4, false), -45, 12.9, 12.9),
    ],
  },
  'standing-desk': {
    zh: '升降桌', key: 'square', cat: 'home', words: ['升降桌', '站立办公', '书桌', '工位', 'standing desk'],
    layers: [
      L(join(rr(11, 8, 2, 3, 0), rr(7.5, 3, 9, 6, 1.5)), 'back'),
      L(rr(9, 4.5, 6, 3, 0.75), 'paper'),
      L(join(rr(5.5, 12, 2, 5, 0), rr(16.5, 12, 2, 5, 0), rr(5, 16, 3, 5, [0, 0, 1, 1]), rr(16, 16, 3, 5, [0, 0, 1, 1])), 'back'),
      L(rr(3, 10.5, 18, 3, 1.5), 'body'),
      glint(4.75, 11.375, 4, false),
    ],
  },
  'window-frame': {
    zh: '窗户', key: 'landscape', cat: 'home', words: ['窗户', '窗', '窗框', '玻璃', 'window'],
    layers: [
      L(rr(4, 4, 16, 15, [3, 3, 0, 0]), 'body'),
      L(join(rr(6.25, 6.25, 4.75, 4.75, [1.5, 0.5, 0.5, 0.5]), rr(6.25, 13, 4.75, 4, 0.5)), 'back'),
      L(join(rr(13, 6.25, 4.75, 4.75, [0.5, 1.5, 0.5, 0.5]), rr(13, 13, 4.75, 4, 0.5)), 'back'),
      L(rr(2, 17.5, 20, 2.5, 1.25), 'back'),
      glint(4.75, 6.5, 3),
    ],
  },
};
