// 动效：带徽标的图标。一般沿用原图标的动效（见 index.mjs）；原图标动的部件被徽标空隙整层挖掉时写在这里。
export default {
  'camera-off': { say: '快门按下去没有反应，又弹回来', moves: { 0: { y: [1, 0] } } },
  'camera-plus': { say: '按一下快门', moves: { 0: { y: [1, 0] } } },
  'bluetooth-off': { say: '蓝牙标志晃一下，连不上', moves: { 0: { r: [-5, 4, -2, 0], o: [12, 12] } } },
};
