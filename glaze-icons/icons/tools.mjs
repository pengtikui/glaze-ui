// 工具与维修。规范见 SPEC.md。斜放的工具先按竖直画好，再绕画布中心旋转。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });
const slant = (cx, cy, len, deg) => tilt(glint(cx - len / 2, cy - 0.625, len, false), deg, cx, cy);
const mirrorY = (pts, cy = 12) => pts.map(([x, y]) => [x, 2 * cy - y]).reverse();

// 环形扇区：圆心 (cx, cy)，内外半径 r0..r1，角度 a0..a1（度，0 在右侧，顺时针）
const sector = (cx, cy, r0, r1, a0, a1) => {
  const o = arc(cx, cy, r1, a0, a1).subs[0];
  const i = arc(cx, cy, r0, a1, a0).subs[0];
  return raw(...o, ['L', i[0][1], i[0][2]], ...i.slice(1));
};
// 四角闪光：中心 (cx, cy)，外半径 R，内半径 r
const sparkle = (cx, cy, R, r) => {
  const d = r * Math.SQRT1_2;
  return poly([[cx, cy - R], [cx + d, cy - d], [cx + R, cy], [cx + d, cy + d], [cx, cy + R], [cx - d, cy + d], [cx - R, cy], [cx - d, cy - d]], [0.5, r * 0.6, 0.5, r * 0.6, 0.5, r * 0.6, 0.5, r * 0.6]);
};

// 剪刀的一片：从把手一侧经过轴心到刃尖，前段等宽，过轴心后收成尖。
const bladeA = [[9.5, 8.1], [13.9, 10.65], [22, 17.25], [12.15, 13.75], [7.75, 11.2]];

export default {
  crop: {
    zh: '裁剪', key: 'square', cat: 'tools', words: ['裁剪', '剪裁', '截取', '修剪', 'crop'],
    layers: [
      L(poly([[6, 3], [9, 3], [9, 15], [21, 15], [21, 18], [6, 18]], [1.5, 1.5, 0, 1.5, 1.5, 1.5]), 'back'),
      L(poly([[3, 6], [18, 6], [18, 21], [15, 21], [15, 9], [3, 9]], [1.5, 1.5, 1.5, 1.5, 0, 1.5]), 'body'),
      glint(10.25, 6.875, 3.5, false),
    ],
  },
  drill: {
    zh: '电钻', key: 'square', cat: 'tools', words: ['电钻', '手电钻', '冲击钻', '电动工具', 'drill'],
    layers: [
      L(join(rr(14, 5, 3.5, 5, [0, 1, 1, 0]), pill(17, 6.6, 4, 1.8)), 'back'),
      L(join(rr(3, 3.5, 11.5, 8, [3.5, 1, 1, 3.5]), rr(6.5, 10.5, 5, 7, 0)), 'body'),
      L(rr(4.5, 16.5, 9, 4.5, 1.5), 'back'),
      glint(5.5, 5.25, 4, false),
    ],
  },
  flashlight: {
    zh: '手电筒', key: 'tall', cat: 'tools', words: ['手电筒', '手电', '电筒', '照明', 'flashlight'],
    layers: [
      L(join(pill(11, 2, 2, 3.5), rot(pill(11, 2, 2, 3.5), -40), rot(pill(11, 2, 2, 3.5), 40)), 'back', { sheen: false }),
      L(poly([[5, 8.5], [19, 8.5], [16, 13.5], [8, 13.5]], [1.25, 1.25, 0, 0]), 'back'),
      L(rr(8, 13, 8, 9, [0, 0, 2.5, 2.5]), 'body'),
      glint(9.5, 14.75, 4),
    ],
  },
  hammer: {
    zh: '锤子', key: 'square', cat: 'tools', words: ['锤子', '榔头', '羊角锤', '敲打', 'hammer'],
    layers: [
      L(move(rot(rr(10.25, 10, 3.5, 13.5, [0, 0, 1.75, 1.75]), 45), 0.1, 0.6), 'back'),
      L(move(rot(join(rr(4.75, 4.75, 5.5, 6.5, 1.25), rr(9.75, 5.5, 9.5, 4.75, [0, 2.5, 1, 0])), 45), 0.1, 0.6), 'body'),
      slant(12, 8.5, 3.5, 45),
    ],
  },
  'hard-hat': {
    zh: '安全帽', key: 'wide', cat: 'tools', words: ['安全帽', '头盔', '施工', '工地', 'hard hat'],
    layers: [
      L(rr(3, 5, 14.5, 12.5, [7.25, 7.25, 0, 0]), 'body'),
      L(rr(8.75, 5, 3, 11.5, [1.5, 1.5, 0, 0]), 'back'),
      L(rr(2, 16, 20, 3, 1.5), 'back'),
      glint(5, 9.5, 3.5),
    ],
  },
  ladder: {
    zh: '梯子', key: 'tall', cat: 'tools', words: ['梯子', '人字梯', '折叠梯', '攀爬', 'ladder'],
    layers: [
      L(join(rr(8.5, 7.5, 7, 2.25, 0), rr(7.5, 12.5, 9, 2.25, 0), rr(6.5, 17.5, 11, 2.25, 0)), 'back'),
      L(join(poly([[8, 3], [11, 3], [8, 22], [5, 22]], [0.5, 0.5, 0.5, 0.5]), poly([[13, 3], [16, 3], [19, 22], [16, 22]], [0.5, 0.5, 0.5, 0.5])), 'body'),
      L(rr(7, 2, 10, 3, 1.25), 'back'),
      tilt(glint(7.695, 8.5, 4), 9, 8.32, 10.5),
    ],
  },
  magnet: {
    zh: '磁铁', key: 'square', cat: 'tools', words: ['磁铁', '吸铁石', '磁力', '吸附', 'magnet'],
    layers: [
      L(join(sector(12, 12, 3.5, 9, 0, 180), rr(3, 7, 5.5, 5.25, 0), rr(15.5, 7, 5.5, 5.25, 0)), 'body'),
      L(join(rr(3, 3, 5.5, 4.25, [1.5, 1.5, 0, 0]), rr(15.5, 3, 5.5, 4.25, [1.5, 1.5, 0, 0])), 'back'),
      glint(4.5, 8, 3),
    ],
  },
  nail: {
    zh: '钉子', key: 'square', cat: 'tools', words: ['钉子', '铁钉', '圆钉', '五金', 'nail'],
    layers: [
      L(rot(join(rr(10.6, 5.5, 2.8, 14, 0), poly([[10.6, 19], [13.4, 19], [12, 25]], [0, 0, 0.4])), 45), 'body'),
      L(rot(rr(7.5, 3, 9, 2.75, 1.25), 45), 'back'),
      tilt(glint(11.375, 8, 4.5), 45),
    ],
  },
  'nut-bolt': {
    zh: '螺栓螺母', key: 'square', cat: 'tools', words: ['螺栓', '螺母', '螺丝', '紧固件', '五金', 'nut and bolt'],
    layers: [
      L(join(rr(3, 3, 6.5, 4.5, 1.25), rr(4.5, 7, 3.5, 14, [0, 0, 1.25, 1.25])), 'back'),
      L(poly([[9.5, 14], [12.375, 9.02], [18.125, 9.02], [21, 14], [18.125, 18.98], [12.375, 18.98]], 1.25), 'body', { cut: [circ(15.25, 14, 2.25)] }),
      glint(4.5, 4.25, 3, false),
    ],
  },
  'paint-bucket': {
    zh: '油漆桶', key: 'square', cat: 'tools', words: ['油漆桶', '油漆', '涂料', '颜料', 'paint bucket'],
    layers: [
      S(arc(12, 9, 5.25, 180, 360), 'back', 1.75),
      L(rr(4.5, 9.5, 15, 11.5, [0, 0, 3, 3]), 'body'),
      L(join(rr(3, 7, 18, 3, 1.25), pill(9, 9, 2.25, 6.5), pill(13.75, 9, 2.25, 4.25)), 'back'),
      glint(5.9, 12, 4),
    ],
  },
  'paint-roller': {
    zh: '滚筒刷', key: 'square', cat: 'tools', words: ['滚筒刷', '油漆滚', '刷墙', '装修', 'paint roller'],
    layers: [
      S(line([17.5, 6.25], [20, 6.25], [20, 12], [12, 12], [12, 15]), 'back', 2),
      L(rr(10, 14.5, 4, 6.5, [1, 1, 2, 2]), 'back'),
      L(rr(3, 3, 15, 6.5, 2.5), 'body'),
      glint(5, 4.5, 4.5, false),
    ],
  },
  paintbrush: {
    zh: '画笔', key: 'square', cat: 'tools', words: ['画笔', '刷子', '油漆刷', '绘画', '上色', 'paintbrush'],
    // 平头刷：刷毛末端蘸了漆（后片），和圆头把手的螺丝刀区分开
    layers: [
      L(rot(rr(10.25, 0, 3.5, 10.5, [1.75, 1.75, 0, 0]), 45), 'body'),
      L(rot(join(rr(8.75, 10, 6.5, 3.5, [0.75, 0.75, 0, 0]), poly([[8.25, 18], [15.75, 18], [15.75, 21.25], [8.25, 21.25]], [0, 0, 1.25, 1.25])), 45), 'back'),
      L(rot(poly([[8.75, 13.5], [15.25, 13.5], [15.75, 18], [8.25, 18]], 0), 45), 'body'),
      tilt(glint(11.375, 2.5, 4), 45),
    ],
  },
  'pen-tool': {
    zh: '钢笔工具', key: 'square', cat: 'tools', words: ['钢笔工具', '笔尖', '矢量', '路径', '设计', 'pen tool'],
    layers: [
      L(rot(rr(8.5, 1.75, 7, 5.5, [1.75, 1.75, 0, 0]), 45), 'back'),
      L(rot(poly([[5.25, 6.5], [18.75, 6.5], [18.75, 10.5], [12, 25.2], [5.25, 10.5]], [0, 0, 2, 1, 2]), 45), 'body', { cut: [rot(circ(12, 13.5, 2), 45)] }),
      tilt(glint(7, 8, 2.5), 45),
    ],
  },
  pipette: {
    zh: '吸管', key: 'square', cat: 'tools', words: ['吸管', '滴管', '取色器', '取色', 'pipette'],
    layers: [
      L(rot(join(rr(8.5, 0.5, 7, 7.5, [3.5, 3.5, 0, 0]), rr(9.75, 10, 4.5, 9, [0, 0, 1.25, 1.25])), 45), 'body'),
      L(rot(join(rr(7, 7.5, 10, 2.75, 1.25), poly([[10.5, 18.5], [13.5, 18.5], [12.75, 23.5], [11.25, 23.5]], [0, 0, 0.6, 0.6])), 45), 'back'),
      tilt(glint(9.75, 2.5, 3), 45),
    ],
  },
  ruler: {
    zh: '尺子', key: 'square', cat: 'tools', words: ['尺子', '直尺', '测量', '长度', 'ruler'],
    layers: [
      L(rot(rr(2.5, 8.5, 19, 7, 1.5), -45), 'body'),
      L(rot(join(rr(5.75, 12, 1.75, 3.5, 0), rr(9.25, 13.25, 1.75, 2.25, 0), rr(12.75, 12, 1.75, 3.5, 0), rr(16.25, 13.25, 1.75, 2.25, 0)), -45), 'back'),
      tilt(glint(8, 9.75, 5, false), -45),
    ],
  },
  saw: {
    zh: '手锯', key: 'wide', cat: 'tools', words: ['锯子', '手锯', '木工', '锯木头', 'saw'],
    layers: [
      L(poly([[8.5, 6], [21.5, 10.5], [22, 12], [22, 16], [20.7, 17.5], [19.4, 16], [18.1, 17.5], [16.8, 16], [15.5, 17.5], [14.2, 16], [12.9, 17.5], [11.6, 16], [8.5, 16]], [0, 0.75, 0.75, 0.5, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0]), 'body'),
      L(rr(2, 5, 7.5, 14, [3, 2, 2, 3]), 'back', { cut: [rr(4, 8, 3.5, 7, 1.5)] }),
      slant(14, 9.75, 3.5, 19),
    ],
  },
  scissors: {
    zh: '剪刀', key: 'wide', cat: 'tools', words: ['剪刀', '剪子', '剪切', '裁剪', 'scissors'],
    layers: [
      L(poly(mirrorY(bladeA), [0.75, 0.75, 0.5, 0.75, 0.75]), 'back'),
      L(ellipse(6, 15.9, 4, 3.1), 'back', { cut: [ellipse(6.6, 16.6, 1.6, 1.1)] }),
      L(poly(bladeA, [0.75, 0.75, 0.5, 0.75, 0.75]), 'body'),
      L(ellipse(6, 8.1, 4, 3.1), 'body', { cut: [ellipse(6.6, 8.75, 1.6, 1.1)] }),
      tilt(glint(3.95, 6.1, 2, false), -28, 4.95, 6.725),
    ],
  },
  screwdriver: {
    zh: '螺丝刀', key: 'square', cat: 'tools', words: ['螺丝刀', '起子', '改锥', '维修', 'screwdriver'],
    layers: [
      L(rot(join(rr(10.75, 0.5, 2.5, 11, [0.75, 0.75, 0, 0]), rr(9.75, 10, 4.5, 2.5, [1, 1, 0, 0])), 45), 'back'),
      L(rot(rr(8.25, 12, 7.5, 11, [1.5, 1.5, 3.75, 3.75]), 45), 'body'),
      tilt(glint(9.75, 13.75, 4), 45),
    ],
  },
  shovel: {
    zh: '铁锹', key: 'square', cat: 'tools', words: ['铁锹', '铲子', '铁铲', '挖土', '园艺', 'shovel'],
    layers: [
      L(rot(join(rr(9, 0.5, 6, 4.5, [2, 2, 0, 0]), rr(10.75, 5, 2.5, 5, 0), rr(10, 10, 4, 2.5, [1, 1, 0, 0])), 45), 'back', { cut: [rot(rr(10.5, 2, 3, 1.75, 0.85), 45)] }),
      L(rot(poly([[6.25, 12], [17.75, 12], [17.75, 17.75], [12, 24.25], [6.25, 17.75]], [1.25, 1.25, 3, 1.5, 3]), 45), 'body'),
      tilt(glint(8.25, 13.5, 3), 45),
    ],
  },
  'spirit-level': {
    zh: '水平仪', key: 'square', cat: 'tools', words: ['水平仪', '水平尺', '找平', '测量', 'spirit level'],
    layers: [
      L(rot(rr(2.75, 8.25, 18.5, 7.5, 2.25), -45), 'body'),
      L(rot(join(rr(2.75, 8.25, 3, 7.5, [2.25, 0, 0, 2.25]), rr(18.25, 8.25, 3, 7.5, [0, 2.25, 2.25, 0]), pill(8, 10.25, 8, 3.5)), -45), 'back'),
      L(rot(pill(10.5, 11.125, 3, 1.75), -45), 'paper'),
      tilt(glint(6.25, 9.25, 3.5, false), -45),
    ],
  },
  'spray-can': {
    zh: '喷漆罐', key: 'portrait', cat: 'tools', words: ['喷漆', '喷罐', '自喷漆', '涂鸦', 'spray can'],
    layers: [
      L(join(circ(15.75, 4.25, 1), circ(19, 3, 1), circ(19, 6.5, 1)), 'back', { sheen: false }),
      L(rr(8, 2, 4, 3, [1, 1, 0, 0]), 'back'),
      L(rr(5.5, 4.5, 9, 4, [2.5, 2.5, 0, 0]), 'back'),
      L(rr(4, 8, 12, 14, [1.5, 1.5, 3, 3]), 'body'),
      L(rr(6.5, 12, 7, 6, 1.5), 'paper'),
      glint(5.5, 9.5, 1.75, false),
    ],
  },
  'tape-measure': {
    zh: '卷尺', key: 'landscape', cat: 'tools', words: ['卷尺', '钢卷尺', '皮尺', '测量', 'tape measure'],
    layers: [
      L(join(rr(12, 14.5, 8.5, 4.5, 0), rr(19.75, 10.5, 2.25, 8.5, [1, 1, 1, 0.5])), 'back'),
      L(rr(2, 4, 14.5, 16, [4.5, 4.5, 1.5, 4.5]), 'body'),
      L(circ(9.25, 11.5, 3), 'back'),
      glint(3.75, 7.75, 3),
    ],
  },
  toolbox: {
    zh: '工具箱', key: 'landscape', cat: 'tools', words: ['工具箱', '工具', '工具包', '维修', 'toolbox'],
    layers: [
      L(rr(7.5, 4, 9, 6.5, 2.25), 'back', { cut: [rr(9.5, 6, 5, 4.5, 0.75)] }),
      L(rr(2, 7.5, 20, 5.5, [2.75, 2.75, 0, 0]), 'back'),
      L(rr(2, 12, 20, 8, [0, 0, 3.25, 3.25]), 'body'),
      L(rr(10.25, 10.5, 3.5, 4, 1), 'paper'),
      glint(4, 14, 3.5),
    ],
  },
  'triangle-ruler': {
    zh: '三角尺', key: 'square', cat: 'tools', words: ['三角尺', '三角板', '直角尺', '绘图', 'triangle ruler'],
    layers: [
      L(poly([[3, 2.2], [21.8, 21], [3, 21]], [0.6, 0.6, 2]), 'body', { cut: [poly([[7.5, 12.5], [13, 18], [7.5, 18]], 0.75)] }),
      L(join(rr(3, 7, 2.5, 1.75, 0), rr(3, 10.5, 1.75, 1.75, 0), rr(3, 14, 2.5, 1.75, 0), rr(3, 17.5, 1.75, 1.75, 0)), 'back', { sheen: false }),
      slant(8, 10.5, 2.5, 45),
    ],
  },
  wand: {
    zh: '魔法棒', key: 'square', cat: 'tools', words: ['魔法棒', '魔术棒', '一键美化', '自动', '智能', 'magic wand'],
    layers: [
      L(rot(pill(8, 6.5, 3, 16), 45, 9.5, 14.5), 'back'),
      L(sparkle(15.25, 8.75, 6.5, 2.5), 'body'),
      L(sparkle(6, 6.5, 3, 1.1), 'back', { sheen: false }),
      slant(7, 17, 3, -45),
    ],
  },
  wrench: {
    zh: '扳手', key: 'square', cat: 'tools', words: ['扳手', '活动扳手', '维修', '修理', '设置', 'wrench'],
    layers: [
      L(rot(join(circ(4.25, 12, 3.5), poly([[14.9, 8.25], [21.4, 8.25], [21.4, 11.25], [18, 11.25], [18, 12.75], [21.4, 12.75], [21.4, 15.75], [14.9, 15.75]], [1.2, 1.25, 0.5, 0.5, 0.5, 0.5, 1.25, 1.2])), -45), 'back', { cut: [rot(circ(4.25, 12, 1.75), -45)] }),
      L(rot(rr(7, 10.125, 8.5, 3.75, 0), -45), 'body'),
      tilt(glint(8.75, 11.375, 3.5, false), -45),
    ],
  },
};
