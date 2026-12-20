// 文件、沟通与开发（续）。文件、文件夹、剪贴板、铃铛、气泡和 git 系列沿用原文件里的底形，变体只换符号。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

// 回形针：按中心放大，线宽不变
const clipK = (shape, k = 1.2) => ({ ...shape, subs: shape.subs.map((seg) => seg.map((c) => [c[0], ...c.slice(1).map((v) => 12 + (v - 12) * k)])) });
const turn = (shape, deg, cx, cy, dx, dy) => move(rot(shape, deg, cx, cy), dx, dy);
const tilt = (layer, deg, cx = 12, cy = 12, dx = 0, dy = 0) => ({
  ...layer,
  shape: turn(layer.shape, deg, cx, cy, dx, dy),
  ...(layer.cut ? { cut: layer.cut.map((c) => turn(c, deg, cx, cy, dx, dy)) } : {}),
});
// 两点之间的粗胶囊（填充）
const bar = (x1, y1, x2, y2, w) => {
  const len = Math.hypot(x2 - x1, y2 - y1) + w;
  const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
  const deg = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return rot(pill(cx - len / 2, cy - w / 2, len, w), deg, cx, cy);
};

// 文件：与 files.mjs 相同的底形
const page = () => L(poly([[4, 2], [14.5, 2], [20, 7.5], [20, 22], [4, 22]], [3.5, 0.75, 0.75, 3.5, 3.5]), 'body');
const fold = () => L(poly([[14.5, 2], [20, 7.5], [14.5, 7.5]], [0.5, 0.5, 1.5]), 'back');
const file = (...marks) => [page(), fold(), ...marks, glint(6.25, 4.75, 3.5)];

// 文件夹：与 files.mjs 的 folder 相同
const folderBack = () => join(rr(2, 4, 8.5, 5, [2, 2, 0, 0]), rr(2, 6, 20, 10, 3));
const folder = (...marks) => [
  L(folderBack(), 'back'),
  L(rr(2, 9, 20, 11, [1.5, 1.5, 3.5, 3.5]), 'body'),
  ...marks,
  glint(4, 11, 4, false),
];
// 小文件夹（单色调，靠页签的轮廓认出）
const miniFolder = (x, y, w, h) => join(rr(x, y, w * 0.42, 2.5, [1, 1, 0, 0]), rr(x, y + 1.25, w, h - 1.25, 1.5));

// 剪贴板：与 files.mjs 的 clipboard 相同
const board = (...marks) => [
  L(rr(4, 3.5, 16, 18.5, 3.5), 'body'),
  L(rr(8, 2, 8, 4.5, 1.5), 'back'),
  ...marks,
  glint(5.75, 6, 3),
];

// 铃铛：与 communication.mjs 相同
const bell = (cx, top, s) => {
  const X = (u) => cx + (u - 12) * s, Y = (v) => top + (v - 2) * s;
  return [
    L(circ(cx, Y(3.75), 1.75 * s), 'back'),
    L(circ(cx, Y(19.5), 2.5 * s), 'body'),
    L(join(rr(X(6.25), Y(4.5), 11.5 * s, 11 * s, [5.75 * s, 5.75 * s, 0, 0]), poly([[X(6.25), Y(11)], [X(17.75), Y(11)], [X(20), Y(16.5)], [X(4), Y(16.5)]], 0)), 'body'),
    L(rr(X(4), Y(15.5), 16 * s, 3 * s, 1.5 * s), 'back'),
  ];
};

// 方形气泡：与 communication.mjs 的 message-square 相同
const squareBubble = () => join(rr(3, 3, 18, 15, 4), poly([[3, 14], [10, 14], [3, 22.1]], [0, 0, 1]));

// git 系列：节点半径 3.25，连线粗 2.75
const NODE = 3.25, WIRE = 2.75;
const nodes = (...pts) => L(join(...pts.map(([x, y]) => circ(x, y, NODE))), 'body');
const wire = (...shapes) => S(join(...shapes), 'back', WIRE);
const nodeGlint = glint(4.25, 5, 2.5);

// 云：一大两小三个圆坐在胶囊上
const cloudShape = join(circ(12.5, 8.5, 5), circ(7, 10.75, 3.75), circ(17.25, 10.75, 3.75), pill(3, 9.5, 18, 5));

// webhook：钩子右上的闪电
const hookBolt = poly([[1.1, -5.1], [-3, 0.65], [-0.4, 0.65], [-1.1, 5.15], [3, -0.7], [0.4, -0.7]].map(([x, y]) => [16.9 + x * 0.6, 5.1 + y * 0.6]), 0.3);
// api：两个接头横向画好，再整体转 -45° 缩进方框
const apiT = (shape) => { const r = rot(shape, -45, 12, 12); return { ...r, subs: r.subs.map((seg) => seg.map((c) => [c[0], ...c.slice(1).map((v) => 12 + (v - 12) * 0.94)])) }; };
// 四角星
const spark = (cx, cy, r) => poly([[0, -1], [0.27, -0.27], [1, 0], [0.27, 0.27], [0, 1], [-0.27, 0.27], [-1, 0], [-0.27, -0.27]].map(([x, y]) => [cx + x * r, cy + y * r]), [r * 0.12, 0, r * 0.12, 0, r * 0.12, 0, r * 0.12, 0]);

export default {
  // ---------- 文件 ----------
  paperclip: {
    zh: '回形针', key: 'portrait', cat: 'files', words: ['回形针', '附件', '别针', '曲别针', 'paperclip', 'attachment'],
    layers: [
      tilt(S(clipK(line([12, 6], [12, 14.25])), 'back', 2.25), 20),
      tilt(S(clipK(join(line([8, 8.75], [8, 15.25]), arc(12, 15.25, 4, 180, 0), line([16, 15.25], [16, 6]), arc(14, 6, 2, 0, -180))), 'body', 2.75), 20),
      tilt(glint(6.6, 9.5, 4.5), 20),
    ],
  },
  binder: {
    zh: '活页夹', key: 'square', cat: 'files', words: ['活页夹', '文件夹', '档案夹', '资料夹', 'binder'],
    layers: [
      L(rot(rr(15.5, 5, 5.5, 15.75, [1.5, 1.5, 1, 1]), -6, 21, 20.75), 'back', { cut: [rot(circ(18.25, 16.75, 1.5), -6, 21, 20.75)] }),
      L(rr(3, 6, 5.75, 15, [1.5, 1.5, 1, 1]), 'back', { cut: [circ(5.875, 17, 1.5)] }),
      L(rr(8.75, 3, 6.75, 18, [2, 2, 1.5, 1.5]), 'body', { cut: [circ(12.125, 16.75, 1.75)] }),
      L(rr(10.25, 6.25, 3.75, 5.25, 1.25), 'paper'),
      glint(10.25, 4, 2.75, false),
    ],
  },
  'file-stack': {
    zh: '一叠文件', key: 'portrait', cat: 'files', words: ['一叠文件', '文件堆', '批量文件', '资料', 'file stack'],
    layers: [
      L(rr(4, 6, 5, 12, [2.5, 0, 0, 2.5]), 'body'),
      L(rr(6, 4, 6, 16, [3, 0, 0, 3]), 'back'),
      L(poly([[8, 2], [15.5, 2], [20, 6.5], [20, 22], [8, 22]], [3, 0.75, 0.75, 3, 3]), 'body'),
      L(poly([[15.5, 2], [20, 6.5], [15.5, 6.5]], [0.5, 0.5, 1.25]), 'back'),
      S(line([11.25, 12], [16.75, 12]), 'deep'),
      S(line([11.25, 16], [14.5, 16]), 'deep'),
      glint(9.75, 4.5, 3),
    ],
  },
  'file-database': {
    zh: '数据文件', key: 'portrait', cat: 'files', words: ['数据文件', '数据库文件', '数据集', 'SQL', 'data file'],
    layers: file(
      L(join(rr(7.75, 11.25, 8.5, 6.5, 0), ellipse(12, 17.75, 4.25, 1.75)), 'deep'),
      L(ellipse(12, 11.25, 4.25, 1.75), 'paper'),
    ),
  },
  'file-signature': {
    zh: '签署文件', key: 'portrait', cat: 'files', words: ['签署', '签名', '签字', '电子签', 'signature'],
    layers: file(
      S(line([7.75, 16.25], [9.75, 11], [11.75, 16], [14, 12.5], [16.25, 15]), 'deep'),
      S(line([7.75, 19.25], [16.25, 19.25]), 'deep'),
    ),
  },
  'folder-user': {
    zh: '个人文件夹', key: 'landscape', cat: 'files', words: ['个人文件夹', '我的文件', '用户目录', '共享文件夹', 'user folder'],
    layers: folder(
      L(join(circ(12, 12.75, 2), rr(8.5, 15.5, 7, 3, [1.5, 1.5, 0.75, 0.75])), 'deep'),
    ),
  },
  'folder-code': {
    zh: '代码目录', key: 'landscape', cat: 'files', words: ['代码目录', '项目', '仓库', '源码', 'code folder'],
    layers: folder(
      S(line([10, 12], [7.75, 14.5], [10, 17]), 'deep'),
      S(line([14, 12], [16.25, 14.5], [14, 17]), 'deep'),
    ),
  },
  'clipboard-list': {
    zh: '清单', key: 'portrait', cat: 'files', words: ['清单', '任务清单', '检查表', '列表', 'clipboard list'],
    layers: board(
      L(join(circ(8.25, 10.25, 1.15), circ(8.25, 14, 1.15), circ(8.25, 17.75, 1.15)), 'deep'),
      S(join(line([11, 10.25], [16, 10.25]), line([11, 14], [16, 14]), line([11, 17.75], [14, 17.75])), 'deep'),
    ),
  },
  stamp: {
    zh: '印章', key: 'square', cat: 'files', words: ['印章', '盖章', '图章', '审批', 'stamp'],
    layers: [
      L(join(rr(7.5, 3, 9, 5, 2.5), poly([[10, 7], [14, 7], [15, 12.5], [9, 12.5]], 0.5)), 'back'),
      L(rr(4, 12, 16, 5.5, [2.5, 2.5, 0, 0]), 'body'),
      L(rr(3, 17.5, 18, 3.5, [0.5, 0.5, 1.75, 1.75]), 'back'),
      glint(5.5, 13.5, 3.5, false),
    ],
  },
  stapler: {
    zh: '订书机', key: 'wide', cat: 'files', words: ['订书机', '装订', '订书', '文具', 'stapler'],
    layers: [
      L(join(rr(2, 16, 20, 3, 1.5), rr(16.5, 11, 5.5, 6, [0, 2, 0, 0])), 'back'),
      L(poly([[2, 10.25], [17.5, 5], [22, 7.25], [22, 12.5], [2, 14]], [1.25, 2, 2, 0, 1.25]), 'body'),
      tilt(glint(4.5, 9.4, 4.5, false), -18.7, 6.75, 10),
    ],
  },
  'folder-tree': {
    zh: '目录树', key: 'square', cat: 'files', words: ['目录树', '文件树', '层级', '目录结构', 'folder tree'],
    layers: [
      S(join(line([6.5, 9], [6.5, 19], [13.5, 19]), line([6.5, 12], [13.5, 12])), 'back', 2.25),
      L(join(miniFolder(3, 3, 9, 6.5), miniFolder(13, 8.75, 8, 5.5), miniFolder(13, 15.75, 8, 5.25)), 'body'),
      glint(4.5, 5.5, 3, false),
    ],
  },
  'notebook-tabs': {
    zh: '分区笔记本', key: 'portrait', cat: 'files', words: ['分区笔记本', '索引', '笔记本', '分类笔记', 'notebook tabs'],
    layers: [
      L(join(rr(16, 3.5, 4, 4, [0, 1.5, 1.5, 0]), rr(16, 9, 4, 4, [0, 1.5, 1.5, 0])), 'back'),
      L(rr(6.5, 2, 11.5, 20, [2, 3.5, 3.5, 2]), 'body'),
      L(join(...[4.75, 8.75, 12.75, 16.75].map((y) => pill(4, y, 4.5, 1.75))), 'back'),
      S(line([10, 15], [14.5, 15]), 'deep'),
      glint(10, 4.5, 3, false),
    ],
  },
  'clipboard-text': {
    zh: '记录板', key: 'portrait', cat: 'files', words: ['记录板', '记录', '笔录', '备忘', 'clipboard text'],
    layers: board(
      L(rr(7.5, 8.5, 9, 11, 1.5), 'paper'),
      S(line([10, 12], [14, 12]), 'deep'),
      S(line([10, 15.5], [12.5, 15.5]), 'deep'),
    ),
  },

  // ---------- 沟通 ----------
  languages: {
    zh: '翻译', key: 'square', cat: 'communication', words: ['翻译', '多语言', '语言', '中英', 'translate', 'language'],
    layers: [
      L(rr(3, 3, 12, 12, 3), 'back'),
      S(join(line([9, 5.25], [9, 6.75]), line([5.75, 7.25], [12.25, 7.25])), 'paper', 1.75),
      S(join(line([11, 8.75], [6, 12.5]), line([7, 8.75], [12, 12.5])), 'paper', 1.75),
      S(join(line([12.5, 19.5], [16.25, 10.5], [19.5, 19.5])), 'body', 3),
      S(line([14.5, 16.25], [18, 16.25]), 'body', 3),
      glint(4.5, 4.25, 2.5, false),
    ],
  },
  voicemail: {
    zh: '语音信箱', key: 'landscape', cat: 'communication', words: ['语音信箱', '留言', '语音留言', '录音', 'voicemail'],
    layers: [
      L(rr(2, 4, 20, 16, 3.5), 'body'),
      S(join(circ(7.75, 12, 2.75), circ(16.25, 12, 2.75), line([7.75, 14.75], [16.25, 14.75])), 'paper', 2.25),
      glint(4, 5.75, 3, false),
    ],
  },
  'satellite-dish': {
    zh: '卫星天线', key: 'square', cat: 'communication', words: ['卫星天线', '卫星锅', '接收器', '信号', 'satellite dish'],
    layers: [
      L(poly([[9, 16.5], [12, 16.5], [14.5, 21], [6.5, 21]], [0.5, 0.5, 1, 1]), 'back'),
      S(line([9.5, 12], [19, 5]), 'back', 2),
      L(circ(19, 5, 2), 'back'),
      tilt(L(raw(['M', 3, 12], ['L', 16, 12], ['C', 16, 15.59, 13.09, 18.5, 9.5, 18.5], ['C', 5.91, 18.5, 3, 15.59, 3, 12]), 'body'), 53.6, 9.5, 12),
      glint(4.75, 10.5, 3),
    ],
  },
  'mail-open': {
    zh: '已拆信件', key: 'square', cat: 'communication', words: ['已读邮件', '拆开的信', '打开信封', '已读', 'mail open'],
    layers: [
      L(poly([[3, 10], [12, 3], [21, 10], [21, 21], [3, 21]], [1.5, 1.5, 1.5, 3.5, 3.5]), 'back'),
      L(rr(7, 7.5, 10, 8, 1.5), 'paper'),
      S(line([9.75, 10.25], [14.25, 10.25]), 'deep'),
      L(poly([[3, 12], [12, 17.25], [21, 12], [21, 21], [3, 21]], [1, 1.5, 1, 3.5, 3.5]), 'body'),
      glint(4.75, 15, 3.5),
    ],
  },
  postcard: {
    zh: '明信片', key: 'landscape', cat: 'communication', words: ['明信片', '卡片', '邮寄', '问候', 'postcard'],
    layers: [
      L(rr(2, 4, 20, 16, 3), 'body'),
      L(rr(15, 7, 4.25, 5, 1), 'paper'),
      S(line([5.5, 11.5], [11.5, 11.5]), 'deep'),
      S(line([5.5, 15.5], [9.5, 15.5]), 'deep'),
      L(rr(13, 15, 6, 2, 1), 'back', { sheen: false }),
      glint(4.5, 6, 3.5, false),
    ],
  },
  'message-circle-more': {
    zh: '正在输入', key: 'landscape', cat: 'communication', words: ['正在输入', '输入中', '对方正在输入', '更多消息', 'typing'],
    layers: [
      L(circ(5, 17.5, 2.5), 'back'),
      L(pill(2, 4, 20, 12.5), 'body'),
      L(circ(7.5, 10.25, 1.4), 'deep'),
      L(circ(12, 10.25, 1.4), 'deep'),
      L(circ(16.5, 10.25, 1.4), 'deep'),
      glint(6.5, 5.5, 3.5, false),
    ],
  },
  broadcast: {
    zh: '广播', key: 'wide', cat: 'communication', words: ['广播', '直播', '发布', '信号', 'broadcast'],
    layers: [
      S(join(arc(12, 12, 8.75, 138, 222), arc(12, 12, 8.75, -42, 42)), 'back', 2),
      S(join(arc(12, 12, 5.25, 135, 225), arc(12, 12, 5.25, -45, 45)), 'body', 2),
      L(circ(12, 12, 2.75), 'body'),
      glint(10.4, 10.75, 1.75),
    ],
  },
  'bell-dot': {
    zh: '新通知', key: 'square', cat: 'communication', words: ['新通知', '未读', '提醒', '红点', 'notification'],
    layers: [
      ...bell(10.75, 3, 0.9),
      L(circ(18.25, 5.75, 2.75), 'back'),
      glint(7.25, 8.5, 3.5),
    ],
  },
  'message-square-text': {
    zh: '文字消息', key: 'square', cat: 'communication', words: ['文字消息', '短信', '消息', '留言', 'text message'],
    layers: [
      L(squareBubble(), 'body'),
      L(join(pill(7.5, 6.5, 9.5, 2.25), pill(7.5, 10.125, 7, 2.25), pill(7.5, 13.75, 4.5, 2.25)), 'paper'),
      glint(4.75, 6.5, 3.5),
    ],
  },

  // ---------- 开发 ----------
  'git-pull-request-closed': {
    zh: '关闭合并请求', key: 'square', cat: 'development', words: ['关闭合并请求', '已关闭', '拒绝合并', 'PR', 'closed pull request'],
    layers: [
      wire(line([6.25, 6.25], [6.25, 17.75]), line([17.75, 12.75], [17.75, 17.75])),
      L(join(bar(15.75, 4.25, 19.75, 8.25, 2.5), bar(19.75, 4.25, 15.75, 8.25, 2.5)), 'back'),
      nodes([6.25, 6.25], [6.25, 17.75], [17.75, 17.75]),
      nodeGlint,
    ],
  },
  'git-pull-request-draft': {
    zh: '合并请求草稿', key: 'square', cat: 'development', words: ['合并请求草稿', '草稿', '待完善', 'PR', 'draft pull request'],
    layers: [
      wire(line([6.25, 6.25], [6.25, 17.75])),
      L(join(circ(17.75, 4.75, 1.75), circ(17.75, 10.25, 1.75)), 'back'),
      nodes([6.25, 6.25], [6.25, 17.75], [17.75, 17.75]),
      nodeGlint,
    ],
  },
  webhook: {
    zh: 'Webhook', key: 'tall', cat: 'development', words: ['回调', '钩子', '事件推送', '集成', 'webhook'],
    layers: [
      L(hookBolt, 'back'),
      L(circ(8, 4.75, 2.75), 'back', { cut: [circ(8, 4.75, 1.1)] }),
      S(join(line([8, 8.5], [8, 16.625]), arc(11.75, 16.625, 3.75, 180, 0), line([15.5, 16.625], [15.5, 14.5])), 'body', 3.25),
      L(poly([[13.25, 15], [15.5, 11.5], [17.75, 15]], [0.5, 0.75, 0.5]), 'back'),
      glint(7.25, 9.5, 4),
    ],
  },
  api: {
    zh: 'API 接口', key: 'square', cat: 'development', words: ['接口', 'API', '对接', '连接', '集成', 'api'],
    layers: [
      L(apiT(join(pill(-0.5, 10.875, 6, 2.25), pill(20.5, 10.875, 4, 2.25))), 'back'),
      L(apiT(join(pill(9.5, 9, 4, 1.75), pill(9.5, 13.25, 4, 1.75))), 'back'),
      L(apiT(rr(4.5, 7.75, 6.5, 8.5, [2.5, 0.75, 0.75, 2.5])), 'body'),
      L(apiT(rr(15, 7.75, 6.5, 8.5, [0.75, 2.5, 2.5, 0.75])), 'body'),
      { ...glint(0, 0, 1), shape: apiT(pill(5.75, 9.5, 1.25, 4)) },
    ],
  },
  container: {
    zh: '容器', key: 'wide', cat: 'development', words: ['容器', '集装箱', 'Docker', '部署', 'container'],
    layers: [
      L(rr(2, 5, 20, 14, 2.5), 'back'),
      L(rr(4, 7.25, 16, 9.5, 0.75), 'body', { cut: [7, 10.5, 14, 17.5].map((x) => rr(x, 9, 1.5, 6, 0.75)) }),
      glint(4.75, 8.75, 3.5),
    ],
  },
  'code-xml': {
    zh: '标签代码', key: 'wide', cat: 'development', words: ['代码', 'HTML', 'XML', '标签', 'code'],
    layers: [
      S(line([12.75, 6.5], [11.25, 17.5]), 'back', 2.75),
      S(line([6.75, 7], [3.5, 12], [6.75, 17]), 'body', 3),
      S(line([17.25, 7], [20.5, 12], [17.25, 17]), 'body', 3),
      tilt(glint(4.5, 8.25, 2.5), 33, 5.125, 9.5),
    ],
  },
  'brain-circuit': {
    zh: 'AI 模型', key: 'square', cat: 'development', words: ['AI', '人工智能', '模型', '芯片', '神经网络', 'brain circuit'],
    layers: [
      L(join(
        pill(3, 8.25, 4, 2), pill(3, 13.75, 4, 2), pill(17, 8.25, 4, 2), pill(17, 13.75, 4, 2),
        pill(8.25, 3, 2, 4), pill(13.75, 3, 2, 4), pill(8.25, 17, 2, 4), pill(13.75, 17, 2, 4),
      ), 'back'),
      L(rr(5, 5, 14, 14, 3.5), 'body'),
      L(spark(11.25, 12.75, 4.75), 'paper'),
      L(spark(15.5, 8.25, 1.75), 'paper'),
      glint(7, 6, 3, false),
    ],
  },
  logs: {
    zh: '日志', key: 'square', cat: 'development', words: ['日志', '记录', '运行日志', '输出', 'logs'],
    layers: [
      L(join(pill(9, 3, 12, 2.75), pill(9, 8.083, 9, 2.75), pill(9, 13.167, 12, 2.75), pill(9, 18.25, 7, 2.75)), 'body'),
      L(join(pill(3, 3, 4, 2.75), pill(3, 8.083, 4, 2.75), pill(3, 13.167, 4, 2.75), pill(3, 18.25, 4, 2.75)), 'back'),
      glint(10.5, 3.75, 4, false),
    ],
  },
  pipeline: {
    zh: '流水线', key: 'square', cat: 'development', words: ['流水线', '管道', '持续集成', 'CI/CD', 'pipeline'],
    layers: [
      L(join(rr(4.5, 5, 11, 6.25, 0), rr(13, 5, 6.25, 14, [0, 3.125, 0, 0])), 'body'),
      L(join(rr(3, 3, 3, 10.25, 1.25), rr(11.25, 18, 9.75, 3, 1.25)), 'back'),
      glint(7.5, 6.5, 4, false),
    ],
  },
  'git-tag': {
    zh: '版本标签', key: 'square', cat: 'development', words: ['版本标签', '发布', '版本号', 'Git', 'git tag'],
    layers: [
      tilt(L(poly([[1.5, 12], [7, 5.75], [21, 5.75], [21, 18.25], [7, 18.25]], [1, 1.5, 3, 3, 1.5]), 'body', { cut: [circ(7.75, 12, 1.25)] }), 45, 11.25, 12, -0.625, -1.375),
      tilt(L(circ(7.75, 12, 2.75), 'back', { cut: [circ(7.75, 12, 1.25)] }), 45, 11.25, 12, -0.625, -1.375),
      tilt(glint(11.5, 8, 5, false), 45, 11.25, 12, -0.625, -1.375),
    ],
  },
  milestone: {
    zh: '里程碑', key: 'square', cat: 'development', words: ['里程碑', '节点', '目标', '路标', 'milestone'],
    layers: [
      L(join(rr(10.75, 11, 2.5, 8.5, 0), rr(7, 18.5, 10, 2.5, 1.25)), 'back'),
      L(poly([[3, 3.5], [16.5, 3.5], [21, 8], [16.5, 12.5], [3, 12.5]], [2, 0.75, 1, 0.75, 2]), 'body'),
      glint(5, 5.25, 4, false),
    ],
  },
  cluster: {
    zh: '集群', key: 'square', cat: 'development', words: ['集群', '节点', '分布式', '服务器组', 'cluster'],
    layers: [
      L(rr(7.5, 3, 9, 7.5, 2.25), 'back'),
      L(join(rr(3, 13.5, 8.25, 7.5, 2.25), rr(12.75, 13.5, 8.25, 7.5, 2.25)), 'body'),
      S(join(line([10.25, 6.75], [13.75, 6.75]), line([5.75, 18], [8.5, 18]), line([15.5, 18], [18.25, 18])), 'deep'),
      glint(4.5, 14.5, 3, false),
    ],
  },
  'cloud-server': {
    zh: '云服务器', key: 'square', cat: 'development', words: ['云服务器', '云主机', '云计算', '服务器', 'cloud server'],
    layers: [
      S(line([12, 13], [12, 16.5]), 'back', 2.25),
      L(rr(4.5, 16, 15, 5, 2), 'back'),
      L(circ(16, 18.5, 1.1), 'paper'),
      L(cloudShape, 'body'),
      glint(9.25, 5.75, 3, false),
    ],
  },
};
