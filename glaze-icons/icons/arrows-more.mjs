// 箭头补充：直箭头、斜箭头、粗箭头、折角、双折角、拐角、分流合流、到顶到底。
// 规范见 SPEC.md 第 1.1 节。每组方向先画一个基准，其余方向用整组旋转或镜像得到（釉光一起变换），
// 保证粗细、圆角完全一致；镜像只用来让釉光留在左侧或上方。
import { L, S, rr, circ, poly, rot, flip, join, line, glint } from '../kit.mjs';

// ---- 变换：对一组层整体旋转或镜像
const xf = (layers, f) => layers.map((l) => ({ ...l, shape: f(l.shape) }));
const R90 = (s) => rot(s, 90); // 顺时针 90°：向上 → 向右
const R180 = (s) => rot(s, 180);
const FV = (s) => flip(rot(s, 180)); // 上下镜像：向上 → 向下
const FL = (s) => flip(rot(s, 90)); // 向上 → 向左
const FH = (s) => flip(s); // 左右镜像
// 以“向上”为基准得到四个方向
const four = (up) => ({ up, right: xf(up, R90), down: xf(up, FV), left: xf(up, FL) });

// 三角形箭头：底边中点 (px, py)，朝向 deg（0 向右，90 向下），长 len，底边半宽 half（与 arrows.mjs 相同）
const head = (px, py, deg, len, half, r = 0.75) => {
  const t = (deg * Math.PI) / 180, ux = Math.cos(t), uy = Math.sin(t), nx = -uy, ny = ux;
  return poly([[px + ux * len, py + uy * len], [px + nx * half, py + ny * half], [px - nx * half, py - ny * half]], r);
};
// 两点之间宽 w 的条，ends 为 [p1 端圆角, p2 端圆角]
const bar = (p1, p2, w, [r1, r2] = [0, 0]) => {
  const len = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
  const cx = (p1[0] + p2[0]) / 2, cy = (p1[1] + p2[1]) / 2;
  const deg = (Math.atan2(p2[1] - p1[1], p2[0] - p1[0]) * 180) / Math.PI;
  return rot(rr(cx - len / 2, cy - w / 2, len, w, [r1, r2, r2, r1]), deg, cx, cy);
};
// 斜放的釉光：中心 (cx, cy)，长 len，角度 deg
const slant = (cx, cy, len, deg) => ({ ...glint(cx - len / 2, cy - 0.625, len, false), shape: rot(glint(cx - len / 2, cy - 0.625, len, false).shape, deg, cx, cy) });

// ---- 直箭头（tall，左右方向自然落在 wide）：头部主体，箭杆后片
const arrow = four([
  L(rr(9.75, 10, 4.5, 12, [0, 0, 2.25, 2.25]), 'back'),
  L(head(12, 10.5, -90, 8.5, 7.6), 'body'),
  glint(8.5, 7.75, 2.5, false),
]);

// ---- 粗箭头（square）：箭杆宽到头部的一半
const big = four([
  L(rr(7.5, 11.5, 9, 9.5, [0, 0, 3, 3]), 'back'),
  L(head(12, 12, -90, 9, 9.7), 'body'),
  glint(8, 8.5, 3, false),
]);

// ---- 到顶 / 到底：箭头顶着一条横线
const toLine = four([
  L(join(rr(3, 3, 18, 3, 1.5), rr(9.75, 14.5, 4.5, 6.5, [0, 0, 2.25, 2.25])), 'back'),
  L(head(12, 15, -90, 7.5, 7), 'body'),
  glint(8.5, 12.5, 2.5, false),
]);

// ---- 斜箭头（square）：直角三角形的头部填住一角，圆头箭杆伸向对角
const diagHead = poly([[21, 3], [21, 14], [10, 3]], [1.5, 0.75, 0.75]);
const diagShaft = bar([5.25 - 2.25 * Math.SQRT1_2, 18.75 + 2.25 * Math.SQRT1_2], [16.5, 7.5], 4.5, [2.25, 0]);
const diagUR = [L(diagShaft, 'back'), L(diagHead, 'body')];
const diag = {
  upRight: [...diagUR, slant(17.5, 6.5, 3.5, 45)],
  upLeft: xf([...diagUR, slant(17.5, 6.5, 3.5, 45)], FH),
  downLeft: xf([...diagUR, slant(17.5, 6.5, 3.5, 45)], R180),
  // 头部在右下角，釉光放不到左侧或上方，改放在箭杆靠尾的一段
  downRight: [...xf(diagUR, R90), slant(8.25, 7.75, 3, 45)],
};

// ---- 折角（wide，左右方向自然落在 tall）：一条臂主体、一条臂后片，像折起的一条带子
const chevron = four([
  S(line([12, 7], [20, 17]), 'back', 4),
  S(line([4, 17], [12, 7]), 'body', 4),
  slant(7.7, 11.75, 3, -51.3),
]);

// ---- 双折角（square）：前面的一道主体，后面的一道后片
const chevrons = four([
  S(line([5, 19], [12, 13], [19, 19]), 'back', 4),
  S(line([5, 11], [12, 5], [19, 11]), 'body', 4),
  slant(8.25, 7.7, 3, -40.6),
]);

// ---- 圆形底托（与 arrows.mjs 的 circle-chevron-* 相同）
const C = 11;
const disc = [L(circ(12, 12, 10), 'back'), L(circ(C, C, 8.75), 'body')];
const plateGlint = slant(6.25, 6.25, 2.5, -45);
const chevronSym = (deg) => S(rot(line([C - 4.25, C - 2], [C, C + 2.25], [C + 4.25, C - 2]), deg, C, C), 'paper', 2.75);

// ---- 拐角（与 arrows.mjs 的 corner-down-right 相同，镜像得到另外两个）
const cornerShaft = poly([[3, 3], [6.5, 3], [6.5, 13.25], [14, 13.25], [14, 16.75], [3, 16.75]], [1.75, 1.75, 1.5, 0, 0, 4.5]);
const cornerHead = head(13.5, 14.75, 0, 7.5, 6.75);

// ---- 分流：一根箭杆分成两支，箭头在上方两角
const splitLayers = [
  L(join(rr(10, 10, 4, 11, [0, 0, 2, 2]), bar([12, 12], [6.5, 6.5], 4), bar([12, 12], [17.5, 6.5], 4)), 'back'),
  L(join(poly([[3, 3], [11, 3], [3, 11]], [1.5, 0.75, 0.75]), poly([[21, 3], [21, 11], [13, 3]], [1.5, 0.75, 0.75])), 'body'),
  slant(5.25, 5.25, 2.5, -45),
];

// ---- 合流：两侧的支路汇进中间的箭头。中间是完整的向上箭头（主体），支路用后片，
// 不画成两条斜腿，否则在小尺寸下和 chevrons-up 分不开
const mergeLayers = [
  S(join(line([5, 19], [5, 17], [11, 11]), line([19, 19], [19, 17], [13, 11])), 'back', 4),
  L(join(rr(10, 9, 4, 12, [0, 0, 2, 2]), head(12, 9.5, -90, 6.5, 7.5)), 'body'),
  glint(8.25, 6.75, 2.5, false),
];

// ---- 斜向双头箭头：横放的双头箭头转 45°，指向左上和右下（与 expand 的右上、左下直角头区分）
const moveDiag = xf([
  L(rr(5.5, 10, 13, 4, 0), 'back'),
  L(join(head(12 + 6, 12, 0, 7, 5), head(12 - 6, 12, 180, 7, 5)), 'body'),
], (s) => rot(s, 45));

export default {
  'arrow-up': {
    zh: '向上箭头', key: 'tall', cat: 'arrows', words: ['向上', '上箭头', '上移', '上升', 'arrow up'],
    layers: arrow.up,
  },
  'arrow-down': {
    zh: '向下箭头', key: 'tall', cat: 'arrows', words: ['向下', '下箭头', '下移', '下降', 'arrow down'],
    layers: arrow.down,
  },
  'arrow-left': {
    zh: '向左箭头', key: 'wide', cat: 'arrows', words: ['向左', '左箭头', '后退', '返回', 'arrow left'],
    layers: arrow.left,
  },
  'arrow-right': {
    zh: '向右箭头', key: 'wide', cat: 'arrows', words: ['向右', '右箭头', '前进', '下一步', 'arrow right'],
    layers: arrow.right,
  },
  'arrow-up-right': {
    zh: '右上箭头', key: 'square', cat: 'arrows', words: ['右上', '斜向上', '增长', '跳转', 'arrow up right'],
    layers: diag.upRight,
  },
  'arrow-up-left': {
    zh: '左上箭头', key: 'square', cat: 'arrows', words: ['左上', '斜向上', '返回', 'arrow up left'],
    layers: diag.upLeft,
  },
  'arrow-down-right': {
    zh: '右下箭头', key: 'square', cat: 'arrows', words: ['右下', '斜向下', '下降', 'arrow down right'],
    layers: diag.downRight,
  },
  'arrow-down-left': {
    zh: '左下箭头', key: 'square', cat: 'arrows', words: ['左下', '斜向下', '收入', 'arrow down left'],
    layers: diag.downLeft,
  },
  'arrow-big-up': {
    zh: '粗箭头向上', key: 'square', cat: 'arrows', words: ['粗箭头', '向上', '大写', '升级', 'arrow big up'],
    layers: big.up,
  },
  'arrow-big-down': {
    zh: '粗箭头向下', key: 'square', cat: 'arrows', words: ['粗箭头', '向下', '下载', '降级', 'arrow big down'],
    layers: big.down,
  },
  'arrow-big-left': {
    zh: '粗箭头向左', key: 'square', cat: 'arrows', words: ['粗箭头', '向左', '后退', '返回', 'arrow big left'],
    layers: big.left,
  },
  'arrow-big-right': {
    zh: '粗箭头向右', key: 'square', cat: 'arrows', words: ['粗箭头', '向右', '前进', '继续', 'arrow big right'],
    layers: big.right,
  },
  'chevron-up': {
    zh: '向上收起', key: 'wide', cat: 'arrows', words: ['收起', '向上', '折叠', '上一项', 'chevron up'],
    layers: chevron.up,
  },
  'chevron-down': {
    zh: '向下展开', key: 'wide', cat: 'arrows', words: ['展开', '下拉', '向下', '更多', 'chevron down'],
    layers: chevron.down,
  },
  'chevron-left': {
    zh: '上一个', key: 'tall', cat: 'arrows', words: ['上一个', '向左', '返回', '上一页', 'chevron left'],
    layers: chevron.left,
  },
  'chevron-right': {
    zh: '下一个', key: 'tall', cat: 'arrows', words: ['下一个', '向右', '进入', '下一页', 'chevron right'],
    layers: chevron.right,
  },
  'chevrons-up': {
    zh: '置顶', key: 'square', cat: 'arrows', words: ['置顶', '全部收起', '双箭头向上', '回到顶部', 'chevrons up'],
    layers: chevrons.up,
  },
  'chevrons-down': {
    zh: '置底', key: 'square', cat: 'arrows', words: ['置底', '全部展开', '双箭头向下', '到底部', 'chevrons down'],
    layers: chevrons.down,
  },
  'chevrons-left': {
    zh: '最前', key: 'square', cat: 'arrows', words: ['最前', '第一页', '快退', '双箭头向左', 'chevrons left'],
    layers: chevrons.left,
  },
  'chevrons-right': {
    zh: '最后', key: 'square', cat: 'arrows', words: ['最后', '最后一页', '快进', '双箭头向右', 'chevrons right'],
    layers: chevrons.right,
  },
  'circle-chevron-left': {
    zh: '圆形后退', key: 'circle', cat: 'arrows', words: ['后退', '上一项', '向左', '返回', 'circle chevron left'],
    layers: [...disc, chevronSym(90), plateGlint],
  },
  'circle-chevron-up': {
    zh: '圆形收起', key: 'circle', cat: 'arrows', words: ['收起', '向上', '折叠', '回到顶部', 'circle chevron up'],
    layers: [...disc, chevronSym(180), plateGlint],
  },
  'corner-down-left': {
    zh: '回车', key: 'square', cat: 'arrows', words: ['回车', '换行', '确认', '左下拐角', 'enter', 'corner down left'],
    layers: [
      L(flip(cornerShaft), 'back'),
      L(flip(cornerHead), 'body'),
      glint(8.25, 12, 2.5),
    ],
  },
  'corner-up-right': {
    zh: '右上拐角', key: 'square', cat: 'arrows', words: ['拐角', '转发', '转向', '跳转', 'corner up right'],
    layers: [
      L(flip(rot(cornerShaft, 180)), 'back'),
      L(flip(rot(cornerHead, 180)), 'body'),
      glint(14.5, 7, 2.25),
    ],
  },
  'arrows-split': {
    zh: '分流', key: 'square', cat: 'arrows', words: ['分流', '分叉', '拆分', '分支', 'split'],
    layers: splitLayers,
  },
  'arrows-merge': {
    zh: '合流', key: 'square', cat: 'arrows', words: ['合流', '合并', '汇总', '汇合', 'merge'],
    layers: mergeLayers,
  },
  'move-diagonal': {
    zh: '斜向调整', key: 'square', cat: 'arrows', words: ['斜向调整', '调整大小', '缩放', '拖动', 'move diagonal'],
    layers: [...moveDiag, slant(5.4, 5.4, 2.5, -45)],
  },
  'arrow-up-to-line': {
    zh: '回到顶部', key: 'square', cat: 'arrows', words: ['回到顶部', '置顶', '上传', '到顶', 'arrow up to line'],
    layers: toLine.up,
  },
  'arrow-down-to-line': {
    zh: '到底部', key: 'square', cat: 'arrows', words: ['到底部', '置底', '下载', '到底', 'arrow down to line'],
    layers: toLine.down,
  },
};
