// 通用界面：控件、状态、提示、编辑操作。规范见 SPEC.md 第 1.1 节。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });
// 斜 45° 的釉光，(cx, cy) 为中心
const glintAt = (cx, cy, len, deg) => tilt(glint(cx - len / 2, cy - 0.625, len, false), deg, cx, cy);
const glintV = (cx, cy, len, deg) => tilt(glint(cx - 0.625, cy - len / 2, len), deg, cx, cy);
const glint45 = (cx, cy, len) => glintAt(cx, cy, len, -45);

// ---------- 底托：后片垫在下面露出底边，主体是正面；符号画在主体中心附近 (12, 11) ----------
const W = 2.5; // 底托上符号的线宽
const circleBase = () => [L(circ(12, 12, 10), 'back'), L(circ(12, 10.75, 8.75), 'body'), glint45(6.75, 5.6, 3)];
const squareBase = () => [L(rr(3, 3, 18, 18, 4.5), 'back'), L(rr(3, 3, 18, 14.5, 4.5), 'body'), glint(5.25, 6, 3.5)];
const oct = (bottom) => {
  const a = 8.27, b = 15.73, d = 21 - bottom;
  return poly([[a, 3], [b, 3], [21, a], [21, b - d], [b, bottom], [a, bottom], [3, b - d], [3, a]], 1.5);
};
const octagonBase = () => [L(oct(21), 'back'), L(oct(17.5), 'body'), glint45(5.6, 8, 2)];
const tri = (bottom) => {
  const x = 10.9 * ((bottom - 2.6) / 17.4);
  return poly([[12, 2.6], [12 + x, bottom], [12 - x, bottom]], 1.5);
};
const triangleBase = () => [L(tri(20), 'back'), L(tri(17.5), 'body')];
const SQ = 10.25; // 方底托主体的中心

// 符号
const plusSym = (cx = 12, cy = 11, h = 4.5) => S(join(line([cx - h, cy], [cx + h, cy]), line([cx, cy - h], [cx, cy + h])), 'paper', W);
const minusSym = (cx = 12, cy = 11, h = 4.5) => S(line([cx - h, cy], [cx + h, cy]), 'paper', W);
const xSym = (cx = 12, cy = 11, h = 3.4) => S(join(line([cx - h, cy - h], [cx + h, cy + h]), line([cx + h, cy - h], [cx - h, cy + h])), 'paper', W);
const checkSym = (cx = 12, cy = 11) => S(line([cx - 4.25, cy + 0.25], [cx - 1.25, cy + 3.25], [cx + 4.25, cy - 2.75]), 'paper', W);
const bangSym = (cx = 12, cy = 11) => [S(line([cx, cy - 4.5], [cx, cy + 0.5]), 'paper', W), L(circ(cx, cy + 4, 1.5), 'paper')];
const heartShape = (cx, cy, s) => raw(
  ['M', cx, cy + 2.6 * s], ['C', cx - 1.2 * s, cy + 1.7 * s, cx - 2.8 * s, cy + 0.6 * s, cx - 2.8 * s, cy - 0.9 * s],
  ['C', cx - 2.8 * s, cy - 2.1 * s, cx - 1.9 * s, cy - 2.8 * s, cx - 1.1 * s, cy - 2.8 * s],
  ['C', cx - 0.6 * s, cy - 2.8 * s, cx - 0.2 * s, cy - 2.5 * s, cx, cy - 2.1 * s],
  ['C', cx + 0.2 * s, cy - 2.5 * s, cx + 0.6 * s, cy - 2.8 * s, cx + 1.1 * s, cy - 2.8 * s],
  ['C', cx + 1.9 * s, cy - 2.8 * s, cx + 2.8 * s, cy - 2.1 * s, cx + 2.8 * s, cy - 0.9 * s],
  ['C', cx + 2.8 * s, cy + 0.6 * s, cx + 1.2 * s, cy + 1.7 * s, cx, cy + 2.6 * s],
);
// 鼠标指针：箭头头部（主体）加斜向尾柄（后片），(x, y) 为尖端，k 为缩放
const cursorLayers = (x, y, k, w = 13.5) => {
  const cx = x + 7.25 * k, cy = y + 16.5 * k;
  return [
    L(rot(pill(cx - 2 * k, cy - 4 * k, 4 * k, 8 * k), -25, cx, cy), 'back'),
    L(poly([[x, y], [x + w * k, y + 13.5 * k], [x + 8 * k, y + 13.5 * k], [x, y + 19 * k]], [1, 1.25, 0.5, 1.25]), 'body'),
  ];
};
// ⌘ 符号
const CMD = { a: 6.875, b: 17.125, r: 2.5, w: 2.75 };
// 链环：横向放在 (cx, 12)，再整体转 -45°
const chainLink = (cx, len, h = 7) => rot(rr(cx - len / 2, 12 - h / 2, len, h, h / 2), -45);
const chainHole = (cx, len, h = 7) => rot(pill(cx - len / 2 + 2.75, 12 - h / 2 + 2.75, len - 5.5, h - 5.5), -45);
// 角括号（最大化、最小化），四个方向由一个转出
const cornerMax = poly([[3, 3], [10.5, 3], [10.5, 6], [6, 6], [6, 10.5], [3, 10.5]], [2, 1.5, 1.5, 0.75, 1.5, 1.5]);
const cornerMin = poly([[7, 3], [10, 3], [10, 10], [3, 10], [3, 7], [7, 7]], [1.5, 1.5, 1.5, 1.5, 1.5, 0.75]);
const corners = (c) => [
  L(join(rot(c, 90), rot(c, 270)), 'back'),
  L(join(c, rot(c, 180)), 'body'),
];
// 放大镜：镜框和手柄是后片，镜片是主体；手柄朝左下，右下角留给徽标
const magnifier = () => [
  L(join(circ(14, 10, 7), rot(pill(14 - 2, 10 + 5, 4, 9.5), 45, 14, 10)), 'back'),
  L(circ(14, 10, 5.25), 'body'),
];
// 齿轮：8 个齿
const gearPts = Array.from({ length: 8 }, (_, t) => [[-16, 7.6], [-10, 10], [10, 10], [16, 7.6]].map(([d, r]) => {
  const a = ((t * 45 + d) * Math.PI) / 180;
  return [12 + r * Math.cos(a), 12 + r * Math.sin(a)];
})).flat();
// 四角闪光
const sparklePts = (cx, cy, R, r) => Array.from({ length: 8 }, (_, i) => {
  const a = ((-90 + i * 45) * Math.PI) / 180, k = i % 2 ? r : R;
  return [cx + k * Math.cos(a), cy + k * Math.sin(a)];
});
const sparkleShape = (cx, cy, R, r) => poly(sparklePts(cx, cy, R, r), [0.75, 0.75, 0.75, 0.75, 0.75, 0.75, 0.75, 0.75]);
// 滑块：后片是轨道，主体是圆钮
const knobGlint = (cx, cy) => glint45(cx - 1, cy - 1, 1.5);
// 五角星的顶点
const starPts = (cx, cy, R, r) => Array.from({ length: 10 }, (_, i) => {
  const a = ((-90 + i * 36) * Math.PI) / 180, k = i % 2 ? r : R;
  return [cx + k * Math.cos(a), cy + k * Math.sin(a)];
});
const star = (cx, cy, R, r, round = [1.5, 0.75]) => poly(starPts(cx, cy, R, r), starPts(cx, cy, R, r).map((_, i) => round[i % 2]));

export default {
  'circle-alert': {
    zh: '警告', key: 'circle', cat: 'interface', words: ['警告', '注意', '异常', '感叹号', 'alert', 'warning'],
    layers: [...circleBase(), ...bangSym()],
  },
  'circle-check': {
    zh: '完成', key: 'circle', cat: 'interface', words: ['完成', '成功', '通过', '已确认', 'check', 'success'],
    layers: [...circleBase(), checkSym()],
  },
  'circle-dot': {
    zh: '单选', key: 'circle', cat: 'interface', words: ['单选', '单选框', '选中', '选项', 'radio'],
    layers: [...circleBase(), L(circ(12, 11, 4), 'paper')],
  },
  'circle-ellipsis': {
    zh: '更多选项', key: 'circle', cat: 'interface', words: ['更多', '省略', '其他操作', 'more', 'ellipsis'],
    layers: [...circleBase(), L(join(circ(7.5, 11, 1.4), circ(12, 11, 1.4), circ(16.5, 11, 1.4)), 'paper')],
  },
  'circle-help': {
    zh: '帮助', key: 'circle', cat: 'interface', words: ['帮助', '问号', '常见问题', '客服', 'help', 'question'],
    layers: [
      ...circleBase(),
      S(join(arc(12, 8.5, 2.6, 180, 405), line([13.84, 10.34], [12, 12.1], [12, 12.75])), 'paper', W),
      L(circ(12, 15.9, 1.45), 'paper'),
    ],
  },
  'circle-minus': {
    zh: '移除', key: 'circle', cat: 'interface', words: ['移除', '减少', '删除', '减号', 'minus', 'remove'],
    layers: [...circleBase(), minusSym()],
  },
  'circle-plus': {
    zh: '添加', key: 'circle', cat: 'interface', words: ['添加', '新建', '加号', '创建', 'plus', 'add'],
    layers: [...circleBase(), plusSym()],
  },
  'circle-x': {
    zh: '关闭', key: 'circle', cat: 'interface', words: ['关闭', '取消', '清除', '错误', 'close', 'cancel'],
    layers: [...circleBase(), xSym()],
  },
  info: {
    zh: '信息', key: 'circle', cat: 'interface', words: ['信息', '说明', '详情', '关于', 'info'],
    layers: [...circleBase(), L(circ(12, 6.75, 1.5), 'paper'), S(line([12, 10.25], [12, 15.5]), 'paper', W)],
  },
  'heart-circle': {
    zh: '喜欢', key: 'circle', cat: 'interface', words: ['喜欢', '收藏', '爱心', '点赞', 'heart', 'like'],
    layers: [...circleBase(), L(heartShape(12, 11.25, 1.7), 'paper')],
  },
  'star-circle': {
    zh: '精选', key: 'circle', cat: 'interface', words: ['精选', '星标', '推荐', '评分', 'star', 'featured'],
    layers: [...circleBase(), L(star(12, 11.6, 5.4, 2.35, [0.6, 0.3]), 'paper')],
  },
  checkbox: {
    zh: '复选框', key: 'square', cat: 'interface', words: ['复选框', '勾选', '待办', '已完成', 'checkbox', 'check'],
    layers: [...squareBase(), checkSym(12, SQ)],
  },
  'plus-square': {
    zh: '添加', key: 'square', cat: 'interface', words: ['添加', '新建', '加号', '方形加号', 'plus square', 'add'],
    layers: [...squareBase(), plusSym(12, SQ, 4.25)],
  },
  'square-dot': {
    zh: '方形圆点', key: 'square', cat: 'interface', words: ['圆点', '选中', '状态', 'square dot'],
    layers: [...squareBase(), L(circ(12, SQ, 3.5), 'paper')],
  },
  'square-minus': {
    zh: '折叠', key: 'square', cat: 'interface', words: ['折叠', '减号', '移除', '部分选中', 'square minus', 'collapse'],
    layers: [...squareBase(), minusSym(12, SQ, 4.25)],
  },
  'square-x': {
    zh: '方形关闭', key: 'square', cat: 'interface', words: ['关闭', '取消', '删除', '方形叉号', 'square x', 'close'],
    layers: [...squareBase(), xSym(12, SQ)],
  },
  'octagon-alert': {
    zh: '严重错误', key: 'square', cat: 'interface', words: ['严重错误', '停止', '警告', '禁止', 'octagon alert', 'error'],
    layers: [...octagonBase(), ...bangSym(12, 10.25)],
  },
  'octagon-x': {
    zh: '停止', key: 'square', cat: 'interface', words: ['停止', '终止', '禁止', '错误', 'octagon x', 'stop'],
    layers: [...octagonBase(), xSym(12, 10.25, 3.1)],
  },
  'triangle-alert': {
    zh: '注意', key: 'landscape', cat: 'interface', words: ['注意', '警告', '风险', '危险', 'warning', 'caution'],
    layers: [...triangleBase(), S(line([12, 8.5], [12, 11.75]), 'paper', W), L(circ(12, 14.6, 1.45), 'paper'), glintAt(7.25, 14, 3, -58)],
  },
  ban: {
    zh: '禁止', key: 'circle', cat: 'interface', words: ['禁止', '禁用', '屏蔽', '不可用', 'ban', 'forbidden'],
    layers: [
      L(rot(pill(3, 10.375, 18, 3.25), 45), 'back'),
      L(circ(12, 12, 10), 'body', { cut: [circ(12, 12, 6.75)] }),
      glintAt(9.14, 4.13, 2.75, -20),
    ],
  },
  badge: {
    zh: '认证', key: 'circle', cat: 'interface', words: ['认证', '已验证', '徽章', '官方', 'verified', 'badge'],
    layers: [
      L(poly(Array.from({ length: 24 }, (_, i) => {
        const a = ((-90 + i * 15) * Math.PI) / 180, k = i % 2 ? 8.4 : 10;
        return [12 + k * Math.cos(a), 12 + k * Math.sin(a)];
      }), Array.from({ length: 24 }, (_, i) => (i % 2 ? 0.75 : 1.25))), 'back'),
      L(circ(12, 12, 7), 'body'),
      checkSym(12, 12),
      glint45(8.1, 7.6, 2),
    ],
  },
  star: {
    zh: '星标', key: 'square', cat: 'interface', words: ['星标', '收藏', '评分', '精选', 'star', 'favorite'],
    layers: [L(star(12, 12.9, 11.6, 4.9), 'back'), L(star(12, 11.8, 10.4, 4.35), 'body'), glintAt(8.5, 10.25, 2.5, 0)],
  },
  'star-half': {
    zh: '半星', key: 'square', cat: 'interface', words: ['半星', '评分', '评价', '打分', 'half star', 'rating'],
    layers: [
      L(star(12, 12.9, 11.6, 4.9), 'back'),
      L(poly([starPts(12, 12.6, 10, 4.2)[0], starPts(12, 12.6, 10, 4.2)[5], ...starPts(12, 12.6, 10, 4.2).slice(6)], [1, 0, 1.5, 0.75, 1.5, 0.75]), 'body'),
      glintAt(8.6, 10.4, 2.5, 0),
    ],
  },
  toggle: {
    zh: '开关', key: 'wide', cat: 'interface', words: ['开关', '切换', '启用', '设置', 'toggle', 'switch'],
    layers: [L(pill(2, 5, 20, 14), 'back'), L(circ(15, 12, 5), 'body'), glint45(12.6, 9.6, 2)],
  },
  appearance: {
    zh: '外观', key: 'circle', cat: 'interface', words: ['外观', '主题', '深色模式', '浅色模式', '对比度', 'appearance'],
    layers: [
      L(circ(12, 12, 10), 'back'),
      L(raw(['M', 12, 22], ['C', 6.477, 22, 2, 17.523, 2, 12], ['C', 2, 6.477, 6.477, 2, 12, 2]), 'body'),
      glint45(6.6, 6.6, 3),
    ],
  },
  bomb: {
    zh: '炸弹', key: 'square', cat: 'interface', words: ['崩溃', '严重错误', '炸弹', '危险', 'bomb', 'crash'],
    layers: [
      S(arc(20.25, 6.75, 3, 180, 270), 'back', 2),
      L(rot(rr(13.85, 6.15, 4.5, 3.5, 1), 45, 16.1, 7.9), 'back'),
      L(circ(10.5, 13.5, 7.5), 'body'),
      glint45(6.6, 9.6, 3),
    ],
  },
  bookmark: {
    zh: '书签', key: 'tall', cat: 'interface', words: ['书签', '收藏', '稍后阅读', '保存', 'bookmark'],
    layers: [
      L(rr(5, 2, 14, 4.5, [2.5, 2.5, 0, 0]), 'back'),
      L(poly([[5, 6], [19, 6], [19, 23.25], [12, 17.5], [5, 23.25]], [0, 0, 1.25, 1, 1.25]), 'body'),
      glint(7.25, 8.25, 4.5),
    ],
  },
  command: {
    zh: '命令键', key: 'square', cat: 'interface', words: ['命令键', '快捷键', 'Cmd', '键盘', 'command'],
    layers: [
      S(join(
        arc(CMD.a, CMD.a, CMD.r, 0, -270), arc(CMD.b, CMD.a, CMD.r, 90, -180),
        arc(CMD.b, CMD.b, CMD.r, 180, -90), arc(CMD.a, CMD.b, CMD.r, 0, 270),
      ), 'back', CMD.w),
      S(join(
        line([CMD.a, CMD.a + CMD.r], [CMD.b, CMD.a + CMD.r]), line([CMD.a, CMD.b - CMD.r], [CMD.b, CMD.b - CMD.r]),
        line([CMD.a + CMD.r, CMD.a], [CMD.a + CMD.r, CMD.b]), line([CMD.b - CMD.r, CMD.a], [CMD.b - CMD.r, CMD.b]),
      ), 'body', CMD.w),
      glint(10.6, CMD.a + CMD.r - 0.625, 2.8, false),
    ],
  },
  crosshair: {
    zh: '准星', key: 'circle', cat: 'interface', words: ['准星', '瞄准', '定位', '十字线', 'crosshair'],
    layers: [
      L(join(pill(10.75, 2, 2.5, 6.5), pill(10.75, 15.5, 2.5, 6.5), pill(2, 10.75, 6.5, 2.5), pill(15.5, 10.75, 6.5, 2.5), circ(12, 12, 1.75)), 'back'),
      L(circ(12, 12, 8), 'body', { cut: [circ(12, 12, 4.75)] }),
      glint45(7.5, 7.5, 2.5),
    ],
  },
  cursor: {
    zh: '光标', key: 'tall', cat: 'interface', words: ['光标', '鼠标', '指针', '选择', 'cursor', 'pointer'],
    layers: [...cursorLayers(5, 0.9, 1.035, 14.5), glint(6.75, 7, 4)],
  },
  'mouse-pointer-click': {
    zh: '点击', key: 'portrait', cat: 'interface', words: ['点击', '鼠标点击', '单击', '选择', 'click'],
    layers: [
      S(join(...[275, 220, 165].map((a) => {
        const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180);
        return line([10.4 + 3.75 * c, 8.6 + 3.75 * s], [10.4 + 5.75 * c, 8.6 + 5.75 * s]);
      })), 'back', 1.75),
      ...cursorLayers(10.4, 8.6, 0.66, 16.75),
      glint(11.9, 13, 2.5),
    ],
  },
  delete: {
    zh: '退格', key: 'wide', cat: 'interface', words: ['退格', '删除', '回删', '清除', 'backspace', 'delete'],
    layers: [
      L(poly([[2, 12], [8.5, 5], [22, 5], [22, 19], [8.5, 19]], [1, 1.5, 3, 3, 1.5]), 'back'),
      L(poly([[2, 11.25], [8.5, 5], [22, 5], [22, 16.25], [8.5, 16.25]], [1, 1.5, 3, 3, 1.5]), 'body'),
      xSym(14.75, 10.75, 2.75),
      glint45(6.2, 9.1, 2.5),
    ],
  },
  eye: {
    zh: '查看', key: 'wide', cat: 'interface', words: ['查看', '可见', '预览', '眼睛', 'view', 'eye'],
    layers: [
      L(raw(['M', 2, 12], ['C', 5, 6.5, 8.5, 5, 12, 5], ['C', 15.5, 5, 19, 6.5, 22, 12], ['C', 19, 17.5, 15.5, 19, 12, 19], ['C', 8.5, 19, 5, 17.5, 2, 12]), 'body'),
      L(circ(12, 12, 4.75), 'back'),
      L(circ(12, 12, 2), 'deep'),
      glintAt(5.4, 10.1, 2.5, -40),
    ],
  },
  filter: {
    zh: '筛选', key: 'square', cat: 'interface', words: ['筛选', '过滤', '漏斗', '条件', 'filter', 'funnel'],
    layers: [
      L(rr(10, 11, 4, 10, [0, 0, 2, 2]), 'back'),
      L(poly([[2.1, 3], [21.9, 3], [14, 12], [10, 12]], [1, 1, 0, 0]), 'body'),
      glint(8, 4.75, 5, false),
    ],
  },
  flag: {
    zh: '旗帜', key: 'square', cat: 'interface', words: ['旗帜', '标记', '里程碑', '举报', 'flag'],
    layers: [
      L(pill(3, 3, 2.75, 18), 'back'),
      L(rr(5.75, 3.5, 15.25, 10.5, [0, 2.5, 2.5, 0]), 'body'),
      glint(8, 5.5, 4.5, false),
    ],
  },
  'flag-triangle': {
    zh: '三角旗', key: 'square', cat: 'interface', words: ['三角旗', '目标', '里程碑', '标记', 'pennant', 'flag'],
    layers: [
      L(pill(3, 3, 2.75, 18), 'back'),
      L(poly([[5.75, 3.5], [22.6, 9.5], [5.75, 15.5]], [0, 1, 0]), 'body'),
      glint(7.75, 6.5, 2.5),
    ],
  },
  link: {
    zh: '链接', key: 'square', cat: 'interface', words: ['链接', '网址', '超链接', '关联', 'link'],
    layers: [
      L(chainLink(7.22, 13), 'back', { cut: [chainHole(7.22, 13)] }),
      L(chainLink(16.78, 13), 'body', { cut: [chainHole(16.78, 13)] }),
      glint45(13.33, 7.67, 2.5),
    ],
  },
  unlink: {
    zh: '取消链接', key: 'circle', cat: 'interface', words: ['取消链接', '断开', '解除关联', 'unlink'],
    layers: [
      S(rot(join(line([12, 7], [12, 5]), line([12, 17], [12, 19])), -45), 'back', 2),
      L(chainLink(4.75, 11, 6.75), 'back', { cut: [chainHole(4.75, 11, 6.75)] }),
      L(chainLink(19.25, 11, 6.75), 'body', { cut: [chainHole(19.25, 11, 6.75)] }),
      glint45(15.2, 6, 2.5),
    ],
  },
  loader: {
    zh: '加载中', key: 'circle', cat: 'interface', words: ['加载中', '等待', '进度', '转圈', 'loading', 'spinner'],
    layers: [
      L(join(...[270, 315, 0].map((a) => rot(pill(16.25, 10.5, 5.75, 3), a))), 'back'),
      L(join(...[45, 90, 135, 180, 225].map((a) => rot(pill(16.25, 10.5, 5.75, 3), a))), 'body'),
      glintAt(6.6, 6.6, 2.5, 45),
    ],
  },
  maximize: {
    zh: '全屏', key: 'square', cat: 'interface', words: ['全屏', '最大化', '放大', '展开', 'maximize', 'fullscreen'],
    layers: [...corners(cornerMax), glint(5, 3.875, 3.5, false)],
  },
  minimize: {
    zh: '退出全屏', key: 'square', cat: 'interface', words: ['退出全屏', '最小化', '缩小', '收起', 'minimize'],
    layers: [...corners(cornerMin), glint(7.875, 4.25, 3.5)],
  },
  menu: {
    zh: '菜单', key: 'landscape', cat: 'interface', words: ['菜单', '导航', '汉堡菜单', '侧边栏', 'menu'],
    layers: [
      L(pill(2, 10.25, 20, 3.5), 'back'),
      L(join(pill(2, 4, 20, 3.5), pill(2, 16.5, 20, 3.5)), 'body'),
      glint(3.75, 5.125, 5, false),
    ],
  },
  'more-horizontal': {
    zh: '更多', key: 'wide', cat: 'interface', words: ['更多', '省略号', '其他操作', '选项', 'more', 'ellipsis'],
    layers: [
      L(pill(2, 5, 20, 14), 'back'),
      L(pill(2, 5, 20, 11), 'body'),
      L(join(circ(7, 10.5, 1.6), circ(12, 10.5, 1.6), circ(17, 10.5, 1.6)), 'paper'),
      glint(6, 6.25, 3, false),
    ],
  },
  pin: {
    zh: '图钉', key: 'square', cat: 'interface', words: ['图钉', '置顶', '固定', '钉住', 'pin'],
    layers: [
      tilt(L(pill(11.1, 14.5, 1.8, 9.5), 'back'), 45, 12, 12),
      tilt(L(join(rr(9.25, 5.5, 5.5, 6.5, 0), rr(5.5, 11.5, 13, 3.75, 1.875)), 'body'), 45, 12, 12),
      tilt(L(rr(7.5, 2.5, 9, 3.75, 1.875), 'back'), 45, 12, 12),
      tilt(glint(10.25, 7.25, 3), 45, 12, 12),
    ],
  },
  search: {
    zh: '搜索', key: 'square', cat: 'interface', words: ['搜索', '查找', '放大镜', '检索', 'search'],
    layers: [...magnifier(), glint45(11.9, 7.9, 2.5)],
  },
  'zoom-in': {
    zh: '放大', key: 'square', cat: 'interface', words: ['放大', '缩放', '放大镜', 'zoom in'],
    layers: [...magnifier(), S(join(line([12.4, 10.4], [16.4, 10.4]), line([14.4, 8.4], [14.4, 12.4])), 'paper', 2.25), glint45(11.5, 7.5, 1.75)],
  },
  'zoom-out': {
    zh: '缩小', key: 'square', cat: 'interface', words: ['缩小', '缩放', '放大镜', 'zoom out'],
    layers: [...magnifier(), S(line([12.4, 10.4], [16.4, 10.4]), 'paper', 2.25), glint45(11.5, 7.5, 1.75)],
  },
  settings: {
    zh: '设置', key: 'circle', cat: 'interface', words: ['设置', '齿轮', '偏好设置', '配置', 'settings', 'gear'],
    layers: [
      L(poly(gearPts, gearPts.map((_, i) => (i % 4 === 1 || i % 4 === 2 ? 0.75 : 0.5))), 'body', { cut: [circ(12, 12, 3)] }),
      L(circ(12, 12, 5.25), 'back', { cut: [circ(12, 12, 3)] }),
      glintAt(6.77, 6.77, 2, 45),
    ],
  },
  shortcut: {
    zh: '应用', key: 'square', cat: 'interface', words: ['应用', '快捷入口', '宫格', '启动台', 'apps', 'grid'],
    layers: [
      L(rr(13.25, 13.25, 7.75, 7.75, 2.5), 'back'),
      L(join(rr(3, 3, 7.75, 7.75, 2.5), rr(13.25, 3, 7.75, 7.75, 2.5), rr(3, 13.25, 7.75, 7.75, 2.5)), 'body'),
      glint(4.75, 4.75, 3),
    ],
  },
  sliders: {
    zh: '调节', key: 'square', cat: 'interface', words: ['调节', '参数', '控制', '均衡器', 'sliders', 'adjust'],
    layers: [
      L(join(pill(3, 4.75, 18, 2.5), pill(3, 10.75, 18, 2.5), pill(3, 16.75, 18, 2.5)), 'back'),
      L(join(circ(8, 6, 3), circ(16, 12, 3), circ(11, 18, 3)), 'body'),
      knobGlint(8, 6),
    ],
  },
  'sliders-vertical': {
    zh: '竖向调节', key: 'square', cat: 'interface', words: ['调节', '音量', '均衡器', '竖向滑块', 'sliders vertical'],
    layers: [
      L(join(pill(4.75, 3, 2.5, 18), pill(10.75, 3, 2.5, 18), pill(16.75, 3, 2.5, 18)), 'back'),
      L(join(circ(6, 14, 3), circ(12, 7, 3), circ(18, 15.5, 3)), 'body'),
      knobGlint(12, 7),
    ],
  },
  sort: {
    zh: '排序', key: 'square', cat: 'interface', words: ['排序', '升序', '降序', '顺序', 'sort'],
    layers: [
      L(join(rr(14.5, 3, 3, 12.5, [1.5, 1.5, 0, 0]), poly([[12.3, 15], [21.7, 15], [17, 21.8]], 1)), 'back'),
      L(join(poly([[7, 2.2], [11.7, 9], [2.3, 9]], 1), rr(5.5, 8.5, 3, 12.5, [0, 0, 1.5, 1.5])), 'body'),
      glint(6.375, 10.5, 3),
    ],
  },
  sparkle: {
    zh: '闪光', key: 'square', cat: 'interface', words: ['闪光', '亮点', '新功能', '星光', 'sparkle'],
    layers: [
      L(sparkleShape(12, 12, 9.9, 3.3), 'back'),
      L(sparkleShape(11.6, 11.6, 8.8, 3), 'body'),
      glint(10.95, 7.25, 2.25),
    ],
  },
  sparkles: {
    zh: '智能', key: 'square', cat: 'interface', words: ['智能', 'AI', '魔法', '生成', '助手', 'sparkles'],
    layers: [
      L(join(sparkleShape(17.5, 6.75, 4.25, 1.5), circ(5, 5, 1.5)), 'back'),
      L(sparkleShape(10, 13.5, 8, 2.75), 'body'),
      glint(9.4, 9.25, 2),
    ],
  },
  'split-view': {
    zh: '分栏', key: 'landscape', cat: 'interface', words: ['分栏', '分屏', '双栏', '布局', '窗口', 'split view'],
    layers: [
      L(rr(2, 4, 20, 16, 4), 'back'),
      L(join(rr(4.5, 8, 6.5, 9.5, [1.5, 0.75, 0.75, 1.5]), rr(13, 8, 6.5, 9.5, [0.75, 1.5, 1.5, 0.75])), 'body'),
      glint(6, 9.75, 3.5),
    ],
  },
  trash: {
    zh: '删除', key: 'portrait', cat: 'interface', words: ['删除', '垃圾桶', '回收站', '清空', 'trash', 'delete'],
    layers: [
      L(join(rr(9, 2, 6, 3.5, [1.5, 1.5, 0, 0]), rr(4, 4.5, 16, 3, 1.5)), 'back'),
      L(poly([[5, 7.5], [19, 7.5], [17.5, 22], [6.5, 22]], [0, 0, 2.5, 2.5]), 'body'),
      glint(7, 9.75, 4),
    ],
  },
};
