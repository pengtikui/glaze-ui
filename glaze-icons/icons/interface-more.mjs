// 通用界面与布局的补充：基础符号、选择与指针、面板与视图。规范见 SPEC.md 第 1.1 节。
import { L, S, rr, pill, circ, ellipse, poly, rot, scale, join, line, arc, glint } from '../kit.mjs';

const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });
// 沿某个角度摆放的釉光，(cx, cy) 为中心
const glintAt = (cx, cy, len, deg) => tilt(glint(cx - len / 2, cy - 0.625, len, false), deg, cx, cy);
// 从 (x1, y1) 到 (x2, y2) 的粗杆，两端圆头，外框 = 端点 ± w/2
const bar = (x1, y1, x2, y2, w) => {
  const len = Math.hypot(x2 - x1, y2 - y1), cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
  const deg = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return rot(pill(cx - len / 2 - w / 2, cy - w / 2, len + w, w), deg, cx, cy);
};
// 对勾：A 为短臂起点，V 为拐点，B 为长臂终点
const tickShape = (A, V, B, w) => join(bar(...A, ...V, w), bar(...V, ...B, w));

// 布局窗口：主体是方形窗口，后片是窗口里的分区（与 layout.mjs 一致：分区离窗口边 2，彼此间隔 1.5）
const WIN = () => L(rr(3, 3, 18, 18, 4), 'body');
const tiles = (...shapes) => L(join(...shapes), 'back');
const T = (x, y, w, h, r = 1.75) => rr(x, y, w, h, r);
const win = (zh, words, parts) => ({ zh, key: 'square', cat: 'layout', words, layers: [WIN(), ...parts] });

// 套索的虚线圈：椭圆 (cx, cy) 半轴 rx×ry，按弧长均分成 n 段虚线，gap 为每段空隙的弧长（不含圆头），start 为起点参数角
const ellipseDashes = (cx, cy, rx, ry, n, gap, start) => {
  const N = 720, pts = [];
  for (let i = 0; i <= N; i++) {
    const t = ((start + (360 * i) / N) * Math.PI) / 180;
    pts.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
  }
  const acc = [0];
  for (let i = 1; i <= N; i++) acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const per = acc[N] / n, out = [];
  for (let k = 0; k < n; k++) {
    const a = k * per, b = a + per - gap;
    const seg = pts.filter((_, i) => acc[i] >= a && acc[i] <= b);
    out.push(line(...seg.filter((_, i) => i % 6 === 0 || i === seg.length - 1)));
  }
  return join(...out);
};

// 排序：右侧一根箭头（头部主体、箭杆后片），左侧三根长短不一的横条（主体）
const sortIcon = (zh, words, up) => {
  const lens = up ? [4.5, 7, 9.5] : [9.5, 7, 4.5];
  const rows = [4, 10.5, 17];
  const head = up
    ? poly([[16.75, 2.2], [21.45, 9], [12.05, 9]], 1)
    : poly([[12.05, 15], [21.45, 15], [16.75, 21.8]], 1);
  const shaft = up ? rr(15.375, 8.5, 2.75, 12.5, [0, 0, 1.375, 1.375]) : rr(15.375, 3, 2.75, 12.5, [1.375, 1.375, 0, 0]);
  const longest = up ? 2 : 0;
  return {
    zh, key: 'square', cat: 'interface', words,
    layers: [
      L(shaft, 'back'),
      L(head, 'body'),
      L(join(...rows.map((y, i) => pill(3, y, lens[i], 3))), 'body'),
      glint(4.5, rows[longest] + 0.875, 4, false),
    ],
  };
};

// 分隔：一根贯穿的横杆（主体），上下两个朝外的三角（后片）；竖向由横向转 90° 得到
const separator = (deg) => [
  L(rot(join(poly([[12, 4], [16.5, 8.5], [7.5, 8.5]], 1), poly([[7.5, 15.5], [16.5, 15.5], [12, 20]], 1)), deg), 'back'),
  L(rot(pill(2, 10.25, 20, 3.5), deg), 'body'),
  deg ? tilt(glint(3.75, 11.375, 5, false), deg) : glint(3.75, 11.375, 5, false),
];

export default {
  check: {
    zh: '对勾', key: 'landscape', cat: 'interface', words: ['对勾', '确认', '完成', '正确', 'check', 'done'],
    layers: [
      L(bar(4.25, 12.75, 9.25, 17.75, 4.5), 'back'),
      L(bar(9.25, 17.75, 19.75, 6.25, 4.5), 'body'),
      glintAt(16.2, 9.1, 3.5, -47.6),
    ],
  },
  x: {
    zh: '关闭', key: 'square', cat: 'interface', words: ['关闭', '叉号', '取消', '删除', 'x', 'close'],
    layers: [
      L(bar(18.75, 5.25, 5.25, 18.75, 4.5), 'back'),
      L(bar(5.25, 5.25, 18.75, 18.75, 4.5), 'body'),
      glintAt(8.4, 7.6, 3, 45),
    ],
  },
  plus: {
    zh: '加号', key: 'square', cat: 'interface', words: ['加号', '添加', '新建', '增加', 'plus', 'add'],
    layers: [
      L(pill(9.75, 3, 4.5, 18), 'back'),
      L(pill(3, 9.75, 18, 4.5), 'body'),
      glint(5.25, 10.5, 3, false),
    ],
  },
  minus: {
    zh: '减号', key: 'square', cat: 'interface', words: ['减号', '减少', '移除', '折叠', 'minus', 'remove'],
    allow: { keyline: '减号是一根横杠，宽度与加号一致（18），高度填不满任何关键形状' },
    layers: [
      L(pill(3, 9.75, 18, 6.5), 'back'),
      L(pill(3, 9.75, 18, 4.5), 'body'),
      glint(5.25, 10.5, 3, false),
    ],
  },
  checks: {
    zh: '全部完成', key: 'wide', cat: 'interface', words: ['全部完成', '双对勾', '已读', '已送达', 'check all', 'checks'],
    layers: [
      L(tickShape([13, 14.5], [16, 17.5], [20.5, 13], 3), 'back'),
      L(tickShape([3.5, 13], [8, 17.5], [19, 6.5], 3), 'body'),
      glintAt(15.1, 10.1, 3, -45),
    ],
  },
  'square-check': {
    zh: '已勾选', key: 'square', cat: 'interface', words: ['已勾选', '已选中', '勾选框', '完成', 'square check', 'checked'],
    layers: [
      L(rr(3, 6.5, 14.5, 14.5, 4), 'back'),
      L(tickShape([6.75, 12.25], [10.25, 15.75], [19, 5], 4), 'body'),
      glintAt(15.75, 8.6, 3, -50.8),
    ],
  },
  'ellipsis-vertical': {
    zh: '更多', key: 'tall', cat: 'interface', words: ['更多', '竖向省略号', '其他操作', '菜单', 'more vertical', 'kebab'],
    layers: [
      L(pill(5, 2, 14, 20), 'back'),
      L(pill(5, 2, 14, 16), 'body'),
      ...[5.25, 10, 14.75].map((y) => L(circ(12, y, 1.6), 'paper')),
      glint(7, 8, 3),
    ],
  },
  'grip-vertical': {
    zh: '拖动手柄', key: 'tall', cat: 'interface', words: ['拖动', '拖拽', '手柄', '排序', 'grip', 'drag handle'],
    layers: [
      L(join(circ(16.25, 4.75, 2.75), circ(16.25, 12, 2.75), circ(16.25, 19.25, 2.75)), 'back'),
      L(join(circ(7.75, 4.75, 2.75), circ(7.75, 12, 2.75), circ(7.75, 19.25, 2.75)), 'body'),
      glintAt(6.9, 3.9, 1.75, -45),
    ],
  },
  'list-filter': {
    zh: '筛选列表', key: 'landscape', cat: 'interface', words: ['筛选', '过滤', '条件', '列表筛选', 'list filter', 'filter'],
    layers: [
      L(pill(5.5, 10.25, 13, 3.5), 'back'),
      L(join(pill(2, 4, 20, 3.5), pill(9, 16.5, 6, 3.5)), 'body'),
      glint(3.75, 5.125, 5, false),
    ],
  },
  'sort-ascending': sortIcon('升序', ['升序', '从小到大', '排序', '递增', 'sort ascending', 'ascending'], true),
  'sort-descending': sortIcon('降序', ['降序', '从大到小', '排序', '递减', 'sort descending', 'descending'], false),
  // 套索：虚线圈出的选区，左下垂下一截打结的绳头。虚线说明“选区”，避免实心环加尾巴读成龙卷风
  lasso: {
    zh: '套索', key: 'square', cat: 'interface', words: ['套索', '套索选择', '自由选择', '圈选', 'lasso', 'select'],
    layers: [
      S(ellipseDashes(12, 9.25, 7.625, 4.875, 6, 4.25, 264), 'body', 2.75),
      S(line([6.25, 13.5], [7.25, 17], [4.5, 19.75]), 'back', 2.5),
      L(circ(6.15, 12.4, 2.25), 'back'),
      glint(11, 3.875, 2, false),
    ],
  },
  resize: win('调整大小', ['调整大小', '缩放', '拉伸', '尺寸', 'resize', 'scale'], [
    tiles(T(5, 5, 7.5, 7.5, 2)),
    S(join(line([13.75, 13.75], [17.25, 17.25]), line([17.25, 13.75], [17.25, 17.25], [13.75, 17.25])), 'deep', 2.25),
    glint(6.25, 6.5, 3.5),
  ]),
  'cursor-text': {
    zh: '文本光标', key: 'tall', cat: 'interface', words: ['文本光标', '输入光标', '插入点', '文字', 'text cursor', 'i-beam'],
    layers: [
      L(join(pill(5, 2, 14, 3), pill(5, 19, 14, 3)), 'back'),
      L(pill(10.5, 2, 3, 20), 'body'),
      glint(11.375, 6, 4),
    ],
  },
  'hand-pointer': {
    zh: '手型指针', key: 'portrait', cat: 'interface', words: ['手型', '点击', '指向', '链接', 'hand pointer', 'pointer'],
    layers: [
      L(join(pill(12, 7.5, 3, 6), pill(15, 8, 2.75, 6), pill(17.25, 8.75, 2.75, 6)), 'back'),
      L(rot(pill(5, 12, 4, 8.5), -30, 7, 16), 'back'),
      L(join(pill(8, 2, 4.25, 12), rr(8, 10.5, 12, 11.5, [0, 2.5, 5, 5])), 'body'),
      glint(9.5, 4, 3.5),
    ],
  },
  'hand-grab': {
    zh: '抓取', key: 'square', cat: 'interface', words: ['抓取', '拖动', '抓手', '平移', 'hand grab', 'grab'],
    layers: [
      L(join(pill(6.5, 4, 3.5, 8), pill(10, 3, 3.5, 8), pill(13.5, 3.5, 3.5, 8), pill(17, 5, 3.5, 8)), 'back'),
      L(rot(pill(4, 11, 4, 8), -25, 6, 15), 'back'),
      L(rr(6.5, 9.5, 14.5, 11.5, [2, 2, 5.5, 5.5]), 'body'),
      glint(8.5, 11.25, 4.5, false),
    ],
  },

  'panel-top': win('顶部面板', ['顶部面板', '顶栏', '工具栏', '标题栏', 'top panel', 'header'], [
    tiles(T(5, 5, 14, 6)),
    glint(6.5, 6.375, 4.5, false),
  ]),
  'panel-left-open': win('展开侧栏', ['展开侧栏', '显示侧边栏', '展开', '侧边栏', 'expand sidebar'], [
    tiles(T(5, 5, 6, 14)),
    S(line([13.75, 9], [16.75, 12], [13.75, 15]), 'deep', 2.25),
    glint(6.25, 6.5, 4),
  ]),
  // 标签页：横向的浏览器窗口。顶上一条后片标签栏，栏里一排三个页签：中间的当前页签用主体、和下面的页面连成一块，
  // 两侧没选中的页签用细节色压在它后面；页签后面跟一个新建页签的加号。页面里只放一条地址栏。
  // 页签不伸出窗口轮廓，一排多个、带加号，和文件夹、收纳盒区分
  tabs: {
    zh: '标签页', key: 'landscape', cat: 'layout', words: ['标签页', '选项卡', '页签', '切换', 'tabs'],
    layers: [
      L(rr(2, 4, 20, 7.5, [3.5, 3.5, 0, 0]), 'back'),
      L(join(
        poly([[3.5, 11.5], [4.75, 6.25], [8.25, 6.25], [9.5, 11.5]], [0, 1, 1, 0]),
        poly([[11, 11.5], [12.25, 6.25], [15.75, 6.25], [17, 11.5]], [0, 1, 1, 0]),
      ), 'deep'),
      L(join(poly([[6.5, 11.5], [8, 5.75], [12.5, 5.75], [14, 11.5]], [0, 1.25, 1.25, 0]), rr(2, 11, 20, 9, [0, 0, 3.5, 3.5])), 'body'),
      S(join(line([19, 7.5], [19, 10]), line([17.75, 8.75], [20.25, 8.75])), 'deep', 1.75),
      L(pill(4, 14.25, 16, 2.75), 'paper'),
      glint(8.5, 7, 3.5, false),
    ],
  },
  browser: win('浏览器', ['浏览器', '网页', '网站', '地址栏', 'browser', 'web'], [
    L(pill(5, 5.25, 14, 3), 'paper'),
    tiles(T(5, 10.25, 14, 8.75, 2)),
    glint(6.75, 11.625, 4.5, false),
  ]),
  // 三栏：顶上一条通栏页头，下面左中右三栏（中间宽），读作页面布局而不是三扇柜门
  'columns-3': win('三栏', ['三栏', '三栏布局', '左中右', '多列', 'columns 3', 'three columns'], [
    tiles(T(5, 5, 14, 3.5, 1.5)), tiles(T(5, 10, 3.25, 9, 1.25)), tiles(T(9.75, 10, 4.5, 9, 1.25)), tiles(T(15.75, 10, 3.25, 9, 1.25)),
    glint(10.875, 11.5, 4),
  ]),
  carousel: {
    zh: '轮播', key: 'landscape', cat: 'layout', words: ['轮播', '幻灯片', '轮播图', '横幅', 'carousel', 'slider'],
    layers: [
      L(join(rr(2, 6, 6, 8, 2), rr(16, 6, 6, 8, 2), circ(6.6, 18.875, 1.125), circ(17.4, 18.875, 1.125)), 'back'),
      L(rr(6, 4, 12, 12, 3), 'body'),
      L(pill(9.75, 17.75, 4.5, 2.25), 'body'),
      glint(7.75, 6, 4),
    ],
  },
  masonry: win('瀑布流', ['瀑布流', '砖块布局', '图片墙', '错落网格', 'masonry'], [
    tiles(
      T(5, 5, 3.667, 7.5, 1.25), T(5, 14, 3.667, 5, 1.25),
      T(10.167, 5, 3.667, 4.5, 1.25), T(10.167, 11, 3.667, 8, 1.25),
      T(15.333, 5, 3.667, 9, 1.25), T(15.333, 15.5, 3.667, 3.5, 1.25),
    ),
    glint(6.2, 6.5, 4),
  ]),
  'separator-horizontal': {
    zh: '水平分隔', key: 'landscape', cat: 'layout', words: ['水平分隔', '分隔线', '分割', '拆分', 'separator', 'divider'],
    layers: separator(0),
  },
  'separator-vertical': {
    zh: '垂直分隔', key: 'portrait', cat: 'layout', words: ['垂直分隔', '竖分隔线', '分割', '拆分', 'separator vertical', 'divider'],
    layers: separator(90),
  },
  'layout-cards': {
    zh: '卡片布局', key: 'square', cat: 'layout', words: ['卡片布局', '卡片', '卡片网格', '信息流', 'layout cards', 'cards'],
    layers: [
      L(join(rr(3, 12.75, 8.25, 8.25, 2.5), rr(12.75, 12.75, 8.25, 8.25, 2.5)), 'back'),
      L(rr(3, 3, 18, 8.25, 3), 'body'),
      glint(5, 4.75, 5, false),
    ],
  },
};
