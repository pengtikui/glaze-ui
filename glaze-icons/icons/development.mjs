import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

// 两点之间的粗胶囊（填充），用于符号的笔画
const bar = (x1, y1, x2, y2, w) => {
  const len = Math.hypot(x2 - x1, y2 - y1) + w;
  const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
  const deg = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return rot(pill(cx - len / 2, cy - w / 2, len, w), deg, cx, cy);
};

// 左花括号，粗 3
const braceL = poly(
  [[6.25, 3], [10.5, 3], [10.5, 6], [9.25, 6], [9.25, 10.25], [6.5, 12], [9.25, 13.75], [9.25, 18], [10.5, 18], [10.5, 21], [6.25, 21], [6.25, 14.25], [2.25, 12], [6.25, 9.75]],
  [2.25, 1.25, 1.25, 0.75, 1, 1, 1, 0.75, 1.25, 1.25, 2.25, 0.75, 1, 0.75],
);

// 左方括号，粗 3
const bracketL = poly([[3, 3], [9.5, 3], [9.5, 6], [6, 6], [6, 18], [9.5, 18], [9.5, 21], [3, 21]], [2.25, 1.25, 1.25, 0.75, 0.75, 1.25, 1.25, 2.25]);

// 0 与 1
const zero = (x, y) => L(rr(x, y, 7.5, 8, 3.25), 'body', { cut: [rr(x + 3, y + 3, 1.5, 2, 0.75)] });
// 倾斜的釉光
const tilt = (g, deg, cx, cy) => ({ ...g, shape: rot(g.shape, deg, cx, cy) });

// git 系列：节点半径 3.25，连线粗 2.75
const NODE = 3.25, WIRE = 2.75;
const nodes = (...pts) => L(join(...pts.map(([x, y]) => circ(x, y, NODE))), 'body');
const wire = (...shapes) => S(join(...shapes), 'back', WIRE);
const nodeGlint = glint(4.25, 5, 2.5); // 左上节点 (6.25, 6.25) 上的釉光
// git-compare 的一半：左上节点向下，拐向右，箭头朝右
const compareHalf = [
  join(line([6.25, 6.25], [6.25, 14.5]), arc(9.25, 14.5, 3, 180, 90)),
  poly([[9.75, 14.25], [13, 17.5], [9.75, 20.75]], [0.75, 0.75, 0.75]),
];

const one = (x, y) => L(join(rr(x + 3.5, y, 3, 8, [0.75, 1.5, 1.5, 1.5]), poly([[x + 4, y], [x + 4.5, y + 3.5], [x + 1.5, y + 3.5], [x + 1.5, y + 2]], [0.5, 0, 0.75, 0.75])), 'back');

export default {
  binary: {
    zh: '二进制', key: 'square', cat: 'development', words: ['二进制', '比特', '机器码', '数字信号', 'binary'],
    layers: [
      zero(3, 3), one(13.5, 3),
      one(3, 13), zero(13.5, 13),
      glint(3.875, 5.5, 2.75),
    ],
  },
  blocks: {
    zh: '模块', key: 'square', cat: 'development', words: ['模块', '集成', '扩展', '应用', '积木', 'blocks'],
    layers: [
      L(rot(rr(13.9, 4.15, 5.95, 5.95, 1.25), 45, 16.875, 7.125), 'back'),
      L(join(rr(3, 3, 8.25, 8.25, 2), rr(3, 12.75, 8.25, 8.25, 2), rr(12.75, 12.75, 8.25, 8.25, 2)), 'body'),
      glint(4.5, 4.5, 3, false),
    ],
  },
  braces: {
    zh: '花括号', key: 'square', cat: 'development', words: ['花括号', '大括号', 'JSON', '对象', 'braces'],
    layers: [
      L(flip(braceL), 'back'),
      L(braceL, 'body'),
      glint(7.125, 6.75, 2.75),
    ],
  },
  brackets: {
    zh: '方括号', key: 'square', cat: 'development', words: ['方括号', '中括号', '数组', '列表', 'brackets'],
    layers: [
      L(flip(bracketL), 'back'),
      L(bracketL, 'body'),
      glint(4, 7, 4),
    ],
  },
  bug: {
    zh: '缺陷', key: 'square', cat: 'development', words: ['缺陷', '漏洞', '调试', '虫子', 'bug'],
    layers: [
      S(join(line([7.5, 11], [4.25, 9]), line([7, 15], [4, 15]), line([7.5, 18.5], [4.25, 20]), line([16.5, 11], [19.75, 9]), line([17, 15], [20, 15]), line([16.5, 18.5], [19.75, 20])), 'back', 2),
      L(circ(12, 7, 4), 'back'),
      L(ellipse(12, 14.75, 6.25, 6.25), 'body'),
      S(line([12, 11.5], [12, 18.5]), 'deep'),
      glint(8.25, 11.5, 3.5),
    ],
  },
  'circuit-board': {
    zh: '电路板', key: 'square', cat: 'development', words: ['电路板', '芯片', '主板', '硬件', 'circuit board'],
    layers: [
      L(rr(3, 3, 18, 18, 4), 'body'),
      L(join(
        rr(8.25, 8.25, 7.5, 7.5, 1.5),
        pill(9.75, 6.25, 1.5, 3), pill(12.75, 6.25, 1.5, 3),
        pill(9.75, 14.75, 1.5, 3), pill(12.75, 14.75, 1.5, 3),
        pill(6.25, 9.75, 3, 1.5), pill(6.25, 12.75, 3, 1.5),
        pill(14.75, 9.75, 3, 1.5), pill(14.75, 12.75, 3, 1.5),
      ), 'back'),
      glint(4.75, 7, 4),
    ],
  },
  code: {
    zh: '代码', key: 'landscape', cat: 'development', words: ['代码', '源码', '编程', '开发', 'code'],
    layers: [
      L(rr(2, 4, 20, 16, 3.5), 'body'),
      S(line([9, 9], [5.75, 12], [9, 15]), 'paper', 2.5),
      S(line([15, 9], [18.25, 12], [15, 15]), 'paper', 2.5),
      L(bar(13, 8.75, 11, 15.25, 2.5), 'back'),
      glint(5.5, 5.5, 3.5, false),
    ],
  },
  component: {
    zh: '组件', key: 'square', cat: 'development', words: ['组件', '元件', '设计系统', '复用', 'component'],
    layers: [
      L(join(rot(rr(4, 9.25, 5.5, 5.5, 1.25), 45, 6.75, 12), rot(rr(14.5, 9.25, 5.5, 5.5, 1.25), 45, 17.25, 12)), 'back'),
      L(join(rot(rr(9.25, 4, 5.5, 5.5, 1.25), 45, 12, 6.75), rot(rr(9.25, 14.5, 5.5, 5.5, 1.25), 45, 12, 17.25)), 'body'),
      glint(11.4, 4.5, 2),
    ],
  },
  cube: {
    zh: '立方体', key: 'square', cat: 'development', words: ['立方体', '三维', '模型', '包', 'cube'],
    layers: [
      L(poly([[12, 2.75], [21, 7.25], [12, 11.75], [3, 7.25]], [1.5, 1, 1, 1]), 'body'),
      L(poly([[3, 9], [11.25, 13.1], [11.25, 21.5], [3, 17.4]], [1, 1, 1.25, 1.5]), 'body'),
      L(flip(poly([[3, 9], [11.25, 13.1], [11.25, 21.5], [3, 17.4]], [1, 1, 1.25, 1.5])), 'back'),
      glint(4.75, 12, 3.5),
    ],
  },
  database: {
    zh: '数据库', key: 'portrait', cat: 'development', words: ['数据库', '存储', '数据', 'SQL', 'database'],
    layers: [
      L(join(rr(4, 5.5, 16, 13.5), ellipse(12, 18.75, 8, 3.25)), 'body'),
      L(ellipse(12, 5.25, 8, 3.25), 'back'),
      S(arc(12, 2.25, 11.5, 60, 120), 'deep'),
      S(arc(12, 7.25, 11.5, 60, 120), 'deep'),
      glint(5.5, 9.4, 3, false),
    ],
  },
  layers: {
    zh: '图层', key: 'square', cat: 'development', words: ['图层', '层级', '堆叠', '叠放', 'layers'],
    layers: [
      L(join(
        poly([[3, 9], [12, 13.25], [21, 9], [21, 12], [12, 16.25], [3, 12]], [1, 1, 1, 1, 1.25, 1]),
        poly([[3, 13.75], [12, 18], [21, 13.75], [21, 16.75], [12, 21], [3, 16.75]], [1, 1, 1, 1, 1.5, 1]),
      ), 'back'),
      L(poly([[12, 3], [21, 7.25], [12, 11.5], [3, 7.25]], [1.5, 1.25, 1.5, 1.25]), 'body'),
      glint(9.5, 6.25, 3, false),
    ],
  },
  terminal: {
    zh: '终端', key: 'landscape', cat: 'development', words: ['终端', '命令行', '控制台', 'Shell', 'terminal'],
    layers: [
      L(rr(2, 4, 20, 6, [3.5, 3.5, 0, 0]), 'back'),
      L(rr(2, 8, 20, 12, [0, 0, 3.5, 3.5]), 'body'),
      S(line([7.25, 11], [10.25, 14], [7.25, 17]), 'paper', 2.5),
      S(line([13, 17], [17.75, 17]), 'paper', 2.5),
      glint(4.75, 5.5, 3, false),
    ],
  },
  'git-branch': {
    zh: '分支', key: 'square', cat: 'development', words: ['分支', '代码分支', '版本控制', 'Git', 'git branch'],
    layers: [
      wire(line([6.25, 6.25], [6.25, 17.75]), arc(6.25, 6.25, 11.5, 0, 90)),
      nodes([6.25, 6.25], [17.75, 6.25], [6.25, 17.75]),
      nodeGlint,
    ],
  },
  'git-commit': {
    zh: '提交', key: 'wide', cat: 'development', words: ['提交', '代码提交', '版本记录', 'Git', 'git commit'],
    layers: [
      wire(line([3.375, 12], [7, 12]), line([17, 12], [20.625, 12])),
      L(circ(12, 12, 6.75), 'body', { cut: [circ(12, 12, 2.75)] }),
      glint(6.375, 10.75, 2.5),
    ],
  },
  'git-compare': {
    zh: '对比', key: 'square', cat: 'development', words: ['对比', '差异', '变更', 'Git', 'git compare'],
    layers: [
      L(join(compareHalf[1], rot(compareHalf[1], 180)), 'back'),
      wire(compareHalf[0], rot(compareHalf[0], 180)),
      nodes([6.25, 6.25], [17.75, 17.75]),
      nodeGlint,
    ],
  },
  'git-fork': {
    zh: '复刻', key: 'square', cat: 'development', words: ['复刻', '派生', '分叉', 'Git', 'git fork'],
    layers: [
      wire(line([6.25, 6.25], [6.25, 9], [12, 13], [17.75, 9], [17.75, 6.25]), line([12, 13], [12, 17.75])),
      nodes([6.25, 6.25], [17.75, 6.25], [12, 17.75]),
      nodeGlint,
    ],
  },
  'git-merge': {
    zh: '合并', key: 'square', cat: 'development', words: ['合并', '代码合并', '版本控制', 'Git', 'git merge'],
    layers: [
      wire(line([6.25, 6.25], [6.25, 17.75]), join(arc(11.5, 6.25, 5.25, 180, 90), line([11.5, 11.5], [17.75, 11.5]))),
      nodes([6.25, 6.25], [6.25, 17.75], [17.75, 11.5]),
      nodeGlint,
    ],
  },
  'git-pull-request': {
    zh: '合并请求', key: 'square', cat: 'development', words: ['合并请求', '拉取请求', '代码评审', 'PR', 'pull request'],
    layers: [
      L(poly([[11.25, 6.25], [14.75, 2.75], [14.75, 9.75]], [0.75, 0.75, 0.75]), 'back'),
      wire(line([6.25, 6.25], [6.25, 17.75]), join(line([13.5, 6.25], [14.5, 6.25]), arc(14.5, 9.25, 3, 270, 360), line([17.5, 9.25], [17.5, 17.75]))),
      nodes([6.25, 6.25], [6.25, 17.75], [17.75, 17.75]),
      nodeGlint,
    ],
  },
  inspect: {
    zh: '检查元素', key: 'square', cat: 'development', words: ['检查', '审查元素', '选取', '调试', 'inspect'],
    layers: [
      L(rr(3, 3, 14, 14, 3.5), 'back', { cut: [rr(5.75, 5.75, 8.5, 8.5, 1)] }),
      L(poly([[9.25, 9.25], [22.25, 14.5], [16.75, 16.75], [14.5, 22.25]], [1.25, 0.75, 0.5, 0.75]), 'body'),
      glint(6.5, 3.75, 3, false),
    ],
  },
  network: {
    zh: '网络', key: 'square', cat: 'development', words: ['网络', '拓扑', '节点', '连接', 'network'],
    layers: [
      wire(line([5.75, 5.75], [18.25, 18.25]), line([18.25, 5.75], [5.75, 18.25])),
      L(join(circ(5.75, 5.75, 2.75), circ(18.25, 5.75, 2.75), circ(5.75, 18.25, 2.75), circ(18.25, 18.25, 2.75), circ(12, 12, 4.25)), 'body'),
      glint(9.125, 10.25, 2.5),
    ],
  },
  puzzle: {
    zh: '插件', key: 'square', cat: 'development', words: ['插件', '扩展', '拼图', '附加组件', 'puzzle'],
    layers: [
      L(rr(15.75, 6.5, 5.25, 14.5, [0, 3, 3, 0]), 'back'),
      L(join(rr(3, 6.5, 12.75, 14.5, [3, 0, 0, 3]), circ(9.375, 5.5, 2.5), circ(17, 13.75, 2.5)), 'body'),
      glint(4.75, 9, 4),
    ],
  },
  regex: {
    zh: '正则表达式', key: 'square', cat: 'development', words: ['正则', '正则表达式', '匹配', '通配符', 'regex'],
    layers: [
      L(circ(6, 18, 3), 'back'),
      L(join(bar(14.95, 4.5, 14.95, 15, 3), rot(bar(14.95, 4.5, 14.95, 15, 3), 60, 14.95, 9.75), rot(bar(14.95, 4.5, 14.95, 15, 3), -60, 14.95, 9.75)), 'body'),
      glint(14.325, 4.25, 3),
    ],
  },
  sitemap: {
    zh: '站点地图', key: 'square', cat: 'development', words: ['站点地图', '层级', '树形结构', '组织架构', 'sitemap'],
    layers: [
      S(join(line([12, 8], [12, 16]), line([5.5, 16], [5.5, 12.5], [18.5, 12.5], [18.5, 16])), 'back', 2.25),
      L(join(rr(7.5, 3, 9, 6, 2), rr(3, 15, 5, 6, 1.5), rr(9.5, 15, 5, 6, 1.5), rr(16, 15, 5, 6, 1.5)), 'body'),
      glint(9.25, 4.5, 3, false),
    ],
  },
  variable: {
    zh: '变量', key: 'square', cat: 'development', words: ['变量', '参数', '函数', '公式', 'variable'],
    layers: [
      S(join(arc(18.375, 12, 14, 147, 213), arc(5.625, 12, 14, -33, 33)), 'back', 2.75),
      L(join(bar(9.75, 8.75, 14.25, 15.25, 2.75), bar(14.25, 8.75, 9.75, 15.25, 2.75)), 'body'),
      tilt(glint(10.475, 9.45, 2.5), -34.7, 11.1, 10.7),
    ],
  },
  workflow: {
    zh: '工作流', key: 'square', cat: 'development', words: ['工作流', '流程', '自动化', '流水线', 'workflow'],
    layers: [
      S(line([7, 9], [7, 17], [10, 17]), 'back', 2.75),
      L(poly([[14, 17], [10, 13], [10, 21]], [0.5, 0.75, 0.75]), 'back'),
      L(join(rr(3, 3, 8, 8, 2.25), rr(13, 13, 8, 8, 2.25)), 'body'),
      glint(4.5, 4.75, 3, false),
    ],
  },
};
