// 箭头与方向。规范见 SPEC.md 第 1.1 节：粗箭头用填充形状，头部主体色、箭杆后片色；
// 弧形箭头用粗弧（主体）加填充的头部（后片）；同一组方向用同一套形状旋转或镜像得到。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });
const flipL = (layer, cx = 12) => ({ ...layer, shape: flip(layer.shape, cx) });

// 三角形箭头：底边中点 (px, py)，朝向 deg（0 向右，90 向下），长 len，底边半宽 half
const head = (px, py, deg, len, half, r = 0.75) => {
  const t = (deg * Math.PI) / 180, ux = Math.cos(t), uy = Math.sin(t), nx = -uy, ny = ux;
  return poly([[px + ux * len, py + uy * len], [px + nx * half, py + ny * half], [px - nx * half, py - ny * half]], r);
};
// 斜放的釉光：中心 (cx, cy)，长 len，角度 deg
const slant = (cx, cy, len, deg) => tilt(glint(cx - len / 2, cy - 0.625, len, false), deg, cx, cy);

// ---- 圆形与方形底托：后片垫在右下，主体偏左上 0.5，符号用纸面画在主体中心
const C = 11;
const disc = [L(circ(12, 12, 10), 'back'), L(circ(C, C, 8.75), 'body')];
const plate = [L(rr(3, 3, 18, 18, 4.5), 'back'), L(rr(3, 3, 16, 16, 4), 'body')];
const plateGlint = slant(6.25, 6.25, 2.5, -45);
// 向上的箭头，deg 为旋转角度
const arrowSym = (deg) => S(rot(join(line([C, C + 5], [C, C - 4.5]), line([C - 4.25, C - 0.25], [C, C - 4.5], [C + 4.25, C - 0.25])), deg, C, C), 'paper', 2.5);
// 向下的 V 形
const chevronSym = (deg) => S(rot(line([C - 4.25, C - 2], [C, C + 2.25], [C + 4.25, C - 2]), deg, C, C), 'paper', 2.75);

// ---- 双向箭头：上面一支向右，下面一支向左
const swapShafts = join(rr(3, 5.75, 11, 3.5, [1.75, 0, 0, 1.75]), rr(10, 14.75, 11, 3.5, [0, 1.75, 1.75, 0]));
const swapHeads = join(head(13, 7.5, 0, 8, 4.5), head(11, 16.5, 180, 8, 4.5));

// ---- 拐角箭头：先向下再向右
const cornerShaft = poly([[3, 3], [6.5, 3], [6.5, 13.25], [14, 13.25], [14, 16.75], [3, 16.75]], [1.75, 1.75, 1.5, 0, 0, 4.5]);
const cornerHead = head(13.5, 14.75, 0, 7.5, 6.75);

// ---- 弧形箭头
const undoArc = join(line([9, 9.5], [14.5, 9.5]), arc(14.5, 14.5, 5, -90, 90), line([14.5, 19.5], [9, 19.5]));
const undoHead = head(10, 9.5, 180, 7, 7.25);
// 顺时针绕一圈：圆心 (cx, cy)、半径 r，从 a0 画到 a1，箭头在 a1 处沿切线
const ring = (cx, cy, r, a0, a1, len, half) => {
  const t = (a1 * Math.PI) / 180;
  return { arc: arc(cx, cy, r, a0, a1), head: head(cx + r * Math.cos(t), cy + r * Math.sin(t), a1 + 90, len, half) };
};
const cw = ring(12, 12, 7.5, 25, 315, 5.5, 5);
const syncA = ring(12, 12, 7.25, 195, 320, 5, 4.25);

export default {
  'arrow-left-right': {
    zh: '左右箭头', key: 'square', cat: 'arrows', words: ['左右箭头', '交换', '互换', '切换', '转账', 'arrow left right'],
    layers: [
      L(swapShafts, 'back'),
      L(swapHeads, 'body'),
      glint(14, 5.75, 2.5),
    ],
  },
  'arrow-up-down': {
    zh: '上下箭头', key: 'square', cat: 'arrows', words: ['上下箭头', '排序', '调整顺序', '上下切换', 'arrow up down'],
    layers: [
      L(rot(swapShafts, 90), 'back'),
      L(rot(swapHeads, 90), 'body'),
      glint(5.75, 7.5, 2.5, false),
    ],
  },
  'circle-arrow-up': {
    zh: '圆形上箭头', key: 'circle', cat: 'arrows', words: ['向上', '上移', '上传', '圆形箭头', 'circle arrow up'],
    layers: [...disc, arrowSym(0), plateGlint],
  },
  'circle-arrow-right': {
    zh: '圆形右箭头', key: 'circle', cat: 'arrows', words: ['向右', '前进', '下一步', '圆形箭头', 'circle arrow right'],
    layers: [...disc, arrowSym(90), plateGlint],
  },
  'circle-arrow-down': {
    zh: '圆形下箭头', key: 'circle', cat: 'arrows', words: ['向下', '下移', '下载', '圆形箭头', 'circle arrow down'],
    layers: [...disc, arrowSym(180), plateGlint],
  },
  'circle-arrow-left': {
    zh: '圆形左箭头', key: 'circle', cat: 'arrows', words: ['向左', '后退', '上一步', '返回', '圆形箭头', 'circle arrow left'],
    layers: [...disc, arrowSym(-90), plateGlint],
  },
  'circle-chevron-down': {
    zh: '圆形下拉', key: 'circle', cat: 'arrows', words: ['展开', '下拉', '向下', '更多', 'circle chevron down'],
    layers: [...disc, chevronSym(0), plateGlint],
  },
  'circle-chevron-right': {
    zh: '圆形右进', key: 'circle', cat: 'arrows', words: ['进入', '下一项', '向右', '详情', 'circle chevron right'],
    layers: [...disc, chevronSym(-90), plateGlint],
  },
  'square-arrow-up': {
    zh: '方形上箭头', key: 'square', cat: 'arrows', words: ['向上', '上移', '方形箭头', 'square arrow up'],
    layers: [...plate, arrowSym(0), plateGlint],
  },
  'square-arrow-right': {
    zh: '方形右箭头', key: 'square', cat: 'arrows', words: ['向右', '前进', '方形箭头', 'square arrow right'],
    layers: [...plate, arrowSym(90), plateGlint],
  },
  'square-arrow-down': {
    zh: '方形下箭头', key: 'square', cat: 'arrows', words: ['向下', '下移', '方形箭头', 'square arrow down'],
    layers: [...plate, arrowSym(180), plateGlint],
  },
  'square-arrow-left': {
    zh: '方形左箭头', key: 'square', cat: 'arrows', words: ['向左', '后退', '返回', '方形箭头', 'square arrow left'],
    layers: [...plate, arrowSym(-90), plateGlint],
  },
  'square-arrow-up-right': {
    zh: '方形右上箭头', key: 'square', cat: 'arrows', words: ['打开', '跳转', '外部链接', '右上箭头', 'square arrow up right'],
    layers: [...plate, arrowSym(45), plateGlint],
  },
  'corner-down-right': {
    zh: '右下拐角', key: 'square', cat: 'arrows', words: ['拐角', '转向', '缩进', '回复', 'corner down right'],
    layers: [
      L(cornerShaft, 'back'),
      L(cornerHead, 'body'),
      glint(14.5, 12, 2.5),
    ],
  },
  'corner-up-left': {
    zh: '左上拐角', key: 'square', cat: 'arrows', words: ['拐角', '返回', '回复', '转向', 'corner up left'],
    layers: [
      L(rot(cornerShaft, 180), 'back'),
      L(rot(cornerHead, 180), 'body'),
      glint(8.25, 7, 2.25),
    ],
  },
  upload: {
    zh: '上传', key: 'square', cat: 'arrows', words: ['上传', '导出', '发送', '提交', 'upload'],
    layers: [
      L(rr(3, 11, 18, 10, [2, 2, 3.5, 3.5]), 'body'),
      L(join(rr(10.25, 8, 3.5, 9.5, 1.75), poly([[12, 3], [17.25, 9], [6.75, 9]], 0.75)), 'back'),
      glint(4.75, 13, 4, false),
    ],
  },
  download: {
    zh: '下载', key: 'square', cat: 'arrows', words: ['下载', '导入', '保存', '获取', 'download'],
    layers: [
      L(rr(3, 11, 18, 10, [2, 2, 3.5, 3.5]), 'body'),
      L(join(rr(10.25, 3, 3.5, 7.5, [1.75, 1.75, 0, 0]), poly([[6.75, 9.5], [17.25, 9.5], [12, 16]], 0.75)), 'back'),
      glint(4.75, 13, 3.5, false),
    ],
  },
  expand: {
    zh: '放大', key: 'square', cat: 'arrows', words: ['放大', '全屏', '最大化', '展开', 'expand'],
    layers: [
      L(rot(rr(10.25, 4, 3.5, 16, 0), 45), 'back'),
      L(join(poly([[21, 3], [21, 11.5], [12.5, 3]], [1.5, 0.75, 0.75]), poly([[3, 21], [3, 12.5], [11.5, 21]], [1.5, 0.75, 0.75])), 'body'),
      slant(18, 6, 3, 45),
    ],
  },
  'external-link': {
    zh: '外部链接', key: 'square', cat: 'arrows', words: ['外部链接', '新窗口打开', '跳转', '打开链接', 'external link'],
    layers: [
      L(rr(3, 6, 15, 15, 4), 'body'),
      L(join(rot(rr(12.75, 7, 3.5, 11, 0), 45, 14.5, 12.5), poly([[21, 3], [21, 11.5], [12.5, 3]], [1.5, 0.75, 0.75])), 'back'),
      glint(5, 9, 4),
    ],
  },
  'log-in': {
    zh: '登录', key: 'square', cat: 'arrows', words: ['登录', '进入', '签到', '登入', 'log in'],
    layers: [
      L(rr(12, 3, 9, 18, [2, 4, 4, 2]), 'body'),
      L(join(rr(3, 10.25, 8, 3.5, [1.75, 0, 0, 1.75]), head(10.5, 12, 0, 6.5, 6)), 'back'),
      glint(14.25, 4.75, 3.5, false),
    ],
  },
  'log-out': {
    zh: '退出登录', key: 'square', cat: 'arrows', words: ['退出', '登出', '注销', '离开', 'log out'],
    layers: [
      L(rr(3, 3, 9, 18, [4, 2, 2, 4]), 'body'),
      L(join(rr(8, 10.25, 7, 3.5, 0), head(14.5, 12, 0, 6.5, 6)), 'back'),
      glint(4.75, 6, 4),
    ],
  },
  move: {
    zh: '移动', key: 'square', cat: 'arrows', words: ['移动', '拖动', '平移', '调整位置', 'move'],
    // 四个小箭头在 24 以下用主体色会消失，只剩一个十字：这里箭头用后片、十字用主体
    layers: [
      L(join(rr(10.5, 6, 3, 12, 0), rr(6, 10.5, 12, 3, 0)), 'body'),
      L(join(head(12, 6.5, -90, 3.5, 4.4), head(17.5, 12, 0, 3.5, 4.4), head(12, 17.5, 90, 3.5, 4.4), head(6.5, 12, 180, 3.5, 4.4)), 'back'),
      glint(11.375, 7.25, 2.5),
    ],
  },
  undo: {
    zh: '撤销', key: 'square', cat: 'arrows', words: ['撤销', '返回', '后退', '还原', 'undo'],
    layers: [
      S(undoArc, 'body', 3),
      L(undoHead, 'back'),
      glint(11, 8.875, 3, false),
    ],
  },
  redo: {
    zh: '重做', key: 'square', cat: 'arrows', words: ['重做', '恢复', '前进', '再来一次', 'redo'],
    layers: [
      S(flip(undoArc), 'body', 3),
      L(flip(undoHead), 'back'),
      glint(10, 8.875, 3, false),
    ],
  },
  'rotate-cw': {
    zh: '顺时针旋转', key: 'square', cat: 'arrows', words: ['旋转', '顺时针', '刷新', '向右转', 'rotate clockwise'],
    layers: [
      S(cw.arc, 'body', 3),
      L(cw.head, 'back'),
      glint(10.25, 3.875, 2.5, false),
    ],
  },
  'rotate-ccw': {
    zh: '逆时针旋转', key: 'square', cat: 'arrows', words: ['旋转', '逆时针', '撤销', '向左转', 'rotate counterclockwise'],
    layers: [
      S(flip(cw.arc), 'body', 3),
      L(flip(cw.head), 'back'),
      glint(11.25, 3.875, 2.5, false),
    ],
  },
  sync: {
    zh: '同步', key: 'square', cat: 'arrows', words: ['同步', '刷新', '更新', '重新加载', '循环', 'sync'],
    layers: [
      S(join(syncA.arc, rot(syncA.arc, 180)), 'body', 3),
      L(join(syncA.head, rot(syncA.head, 180)), 'back'),
      slant(7, 7, 2.5, -45),
    ],
  },
};
