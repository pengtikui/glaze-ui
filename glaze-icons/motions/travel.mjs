// 动效：旅行与地图。格式见 ../motion.mjs，规则见 ../SPEC.md「动效」。
import { L, circ } from '../kit.mjs';

export default {
  'map-pin': {
    say: '定位针跳起来再落下',
    moves: { all: { y: [-1.25, 0] } },
  },
  'map-pinned': {
    say: '插在地上的定位针晃两下',
    moves: { '1,2,3': { r: [-8, 5, -2, 0], o: [12, 17.9] } },
  },
  'location-arrow': {
    say: '箭头朝右上推一下',
    moves: { all: { x: [1, 0], y: [-1, 0] } },
  },
  navigation: {
    say: '导航箭头转个弯再朝前',
    moves: { '1,2': { r: [-30, 15, 0] } },
  },
  compass: {
    say: '指针晃几下，再指回北边',
    moves: { '2,3': { r: [40, -20, 8, 0] } },
  },
  globe: {
    say: '地球转一下',
    moves: { '0,1': { r: [-20, 10, 0] } },
  },
  map: {
    say: '地图折起再展开',
    moves: { all: { sx: [0.75, 1] } },
  },
  route: {
    say: '路线从起点重新画到终点',
    moves: { 0: { w: [0, 1] } },
  },
  waypoints: {
    say: '路线经过中间的点重新画一遍',
    moves: { 0: { w: [0, 1] } },
  },
  directions: {
    say: '转向箭头往右推一下',
    moves: { '2,3': { x: [1, 0] } },
  },
  signpost: {
    say: '两块路牌各自晃一下',
    moves: {
      '1,3': { r: [-6, 3, 0], o: [12, 7.75] },
      2: { r: [6, -3, 0], o: [12, 15.5] },
    },
  },
  road: {
    say: '路面标线往后退，像在往前开',
    moves: { 2: { y: [1.25, 0] } },
  },
  'boarding-pass': {
    say: '票上的飞机往右上飞一下',
    moves: { 2: { x: [0.75, 0], y: [-0.75, 0] } },
  },
  ticket: {
    say: '票递出去检一下',
    moves: { all: { r: [-5, 3, 0] } },
  },
  tickets: {
    say: '两张票像扇子一样展开再合上',
    moves: {
      0: { r: [-8, 0], y: [-0.5, 0], o: [13, 15] },
      '1,2,3': { r: [3, 0], o: [10, 20] },
    },
  },
  passport: {
    say: '封面翻开再合上',
    moves: { '0,2,3,4': { sx: [0.75, 1], o: [5.4, 12] } },
  },
  luggage: {
    say: '行李箱歪过来被拖一下，再立回来',
    moves: { all: { r: [-8, 0], x: [-0.75, 0], o: [12, 22] } },
  },
  'beach-umbrella': {
    say: '伞面被海风吹得晃一下',
    moves: { '1,2,3': { r: [-4, 3, 0], o: [13.5, 19] } },
  },
  binoculars: {
    say: '望远镜左右张望',
    moves: { all: { x: [-1, 1, 0] } },
  },
  'concierge-bell': {
    say: '按下铃钮，铃身震一下',
    moves: {
      0: { y: [1.25, 0] },
      '1,3': { r: [0, 3, -2, 0], o: [12, 16.5] },
    },
  },
  lifebuoy: {
    say: '救生圈转过一格',
    moves: { '0,1': { r: 90 } },
  },
  anchor: {
    say: '锚挂在环上来回摆',
    moves: { all: { r: [10, -7, 3, 0], o: [12, 5] } },
  },
  thermos: {
    say: '杯盖拧开再盖上',
    moves: { 0: { y: [-1, -1, 0], r: [-5, 5, 0], o: [10, 4.5] } },
  },
  'hiking-boot': {
    say: '鞋跟抬起，迈出一步',
    moves: { all: { r: [6, 0], o: [21, 21] } },
  },
  campfire: {
    say: '火苗一跳一跳',
    moves: {
      '1,3': { sy: [1.1, 0.95, 1.05, 1], o: [12, 17.5] },
      2: { sy: [0.9, 1.15, 0.95, 1], o: [12, 15.75] },
    },
  },
  tent: {
    say: '门帘拉上再打开',
    moves: { 1: { sx: [0.2, 1], o: [12, 20] } },
  },
  lantern: {
    say: '提灯挂着晃一晃',
    moves: { all: { r: [6, -4, 2, 0], o: [12, 3] } },
  },
  igloo: {
    say: '冰砖一块块砌上',
    moves: { 2: { w: [0, 1] } },
  },
  castle: {
    say: '城门的吊闸放下再升起',
    moves: { 2: { sy: [0.15, 1], o: [12, 21] } },
  },
  hotel: {
    say: '窗户的灯亮起来',
    moves: { 2: { a: [0.2, 1] } },
  },
  museum: {
    say: '柱子压低再把屋顶撑起来',
    moves: {
      1: { sy: [0.8, 1], o: [12, 17.5] },
      0: { y: [1.7, 0] },
    },
  },
  pyramid: {
    say: '后面那座金字塔从大金字塔后面露出来',
    moves: { '0,1': { x: [-2.5, 0] } },
  },
  lighthouse: {
    say: '灯塔的光闪两下',
    moves: { 0: { a: [0.3, 1, 0.3, 1] } },
  },
  bridge: {
    say: '有车驶过，桥面轻轻一沉',
    moves: { all: { y: [0.5, -0.25, 0] } },
  },
  'street-lamp': {
    say: '路灯闪一下再亮起来',
    moves: { 1: { a: [0.2, 1, 0.4, 1] } },
  },
  'traffic-light': {
    say: '红灯灭，绿灯亮，再换回来',
    extra: [{ layer: L(circ(12, 17.25, 2), 'paper') }],
    moves: {
      2: { a: [0.25, 0.25, 1] },
      e0: { rest: { a: 0 }, a: [1, 1, 0] },
    },
  },
  parking: {
    say: 'P 往下一按，停稳',
    moves: { 1: { y: [1.25, 0] } },
  },
  'fire-hydrant': {
    say: '侧口喷出水来',
    extra: [
      { layer: L(circ(20.25, 12.75, 1.1), 'back') },
      { layer: L(circ(20.25, 12.75, 0.8), 'back') },
    ],
    moves: {
      e0: { rest: { a: 0, x: -1 }, a: [1, 0], x: [0.5, 1.5] },
      e1: { rest: { a: 0, x: -1 }, a: [0, 1, 0], x: [-1, 0.25, 1.5] },
    },
  },
};
