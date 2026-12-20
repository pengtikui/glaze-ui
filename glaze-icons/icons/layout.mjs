// 布局与视图：同一个方形窗口（主体）里放后片分区，分区离窗口边 2，彼此间隔 1.5。规范见 SPEC.md。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

const WIN = () => L(rr(3, 3, 18, 18, 4), 'body');
// 窗口内的分区：内框 5..19
const tiles = (...shapes) => L(join(...shapes), 'back');
const T = (x, y, w, h, r = 1.75) => rr(x, y, w, h, r);
const third = (14 - 3) / 3; // 三等分时每格的宽或高
const at3 = (i) => 5 + i * (third + 1.5);
const win = (zh, words, parts, extra = []) => ({ zh, key: 'square', cat: 'layout', words, layers: [WIN(), ...parts, ...extra] });

// 全屏取景框的一个角
const corner = poly([[3, 3], [10, 3], [10, 5.75], [5.75, 5.75], [5.75, 10], [3, 10]], [2, 1.375, 1.375, 0.5, 1.375, 1.375]);

export default {
  'app-window': win('应用窗口', ['窗口', '应用', '程序', '浏览器', 'app window', 'window'], [
    L(join(circ(6.6, 6.75, 1.1), circ(9.6, 6.75, 1.1), circ(12.6, 6.75, 1.1)), 'deep'),
    tiles(T(5, 10, 14, 9, 2)),
    glint(6.75, 11.375, 4.5, false),
  ]),
  'app-windows': {
    zh: '多窗口', key: 'square', cat: 'layout', words: ['多窗口', '窗口切换', '多任务', '应用窗口', 'windows'],
    layers: [
      L(rr(5.75, 3, 12.5, 8, 3), 'back'),
      L(rr(3, 6.5, 18, 14.5, 4), 'body'),
      L(join(circ(6.6, 9.75, 1.1), circ(9.6, 9.75, 1.1), circ(12.6, 9.75, 1.1)), 'deep'),
      tiles(T(5, 12.75, 14, 6.25, 1.75)),
      glint(6.75, 14.125, 4.5, false),
    ],
  },
  'bring-to-front': {
    zh: '置于顶层', key: 'square', cat: 'layout', words: ['置于顶层', '移到最前', '图层', '排列', 'bring to front'],
    layers: [
      L(join(rr(3, 3, 8.5, 8.5, 2.5), rr(12.5, 12.5, 8.5, 8.5, 2.5)), 'back'),
      L(rr(7, 7, 10, 10, 2.75), 'body'),
      glint(8.5, 8.75, 3.5),
    ],
  },
  columns: win('分栏', ['分栏', '三栏', '多列', '列布局', 'columns'], [
    ...[0, 1, 2].map((i) => tiles(T(at3(i), 5, third, 14, 1.5))),
    glint(6.2, 6.5, 4),
  ]),
  rows: win('分行', ['分行', '多行', '行布局', '分区', 'rows'], [
    ...[0, 1, 2].map((i) => tiles(T(5, at3(i), 14, third, 1.5))),
    glint(6.5, 6.2, 4, false),
  ]),
  kanban: win('看板', ['看板', '任务板', '泳道', '项目管理', 'kanban', 'board'], [
    tiles(T(at3(0), 5, third, 14, 1.5)), tiles(T(at3(1), 5, third, 8.5, 1.5)), tiles(T(at3(2), 5, third, 11.25, 1.5)),
    glint(6.2, 6.5, 4),
  ]),
  dock: win('程序坞', ['程序坞', '任务栏', '启动栏', '应用栏', 'dock', 'taskbar'], [
    tiles(T(6, 14, 12, 5, 2.25)),
    L(join(circ(8.75, 16.5, 1.1), circ(12, 16.5, 1.1), circ(15.25, 16.5, 1.1)), 'paper'),
    glint(4.25, 9.5, 3.5),
  ]),
  fullscreen: {
    zh: '全屏', key: 'square', cat: 'layout', words: ['全屏', '最大化', '取景框', '铺满', 'fullscreen'],
    layers: [
      L(join(corner, flip(corner), rot(corner, 180), flip(rot(corner, 180))), 'back'),
      L(rr(7.75, 7.75, 8.5, 8.5, 2.25), 'body'),
      glint(9.25, 9.5, 3),
    ],
  },
  'gallery-view': {
    zh: '画廊视图', key: 'square', cat: 'layout', words: ['画廊', '轮播', '幻灯片', '相册', 'gallery', 'carousel'],
    layers: [
      L(join(rr(3, 6, 6, 12, 2.5), rr(15, 6, 6, 12, 2.5)), 'back'),
      L(rr(6.75, 3, 10.5, 18, 3), 'body'),
      L(poly([[8.75, 17], [11.25, 12.5], [12.75, 14.75], [13.75, 13.5], [15.25, 17]], [0.5, 0.75, 0.5, 0.75, 0.5]), 'paper'),
      glint(8.25, 5, 4),
    ],
  },
  'grid-3x3': win('九宫格', ['九宫格', '网格', '3×3', '缩略图', 'grid 3x3'], [
    ...[0, 1, 2].map((j) => tiles(...[0, 1, 2].map((i) => T(at3(i), at3(j), third, third, 1)))),
    glint(6.2, 5.7, 2.25),
  ]),
  grid: {
    zh: '网格', key: 'square', cat: 'layout', words: ['网格', '宫格', '应用', '缩略图', 'grid', 'tiles'],
    layers: [
      L(join(rr(3, 3, 8, 8, 2.5), rr(13, 13, 8, 8, 2.5)), 'body'),
      L(join(rr(13, 3, 8, 8, 2.5), rr(3, 13, 8, 8, 2.5)), 'back'),
      glint(4.5, 5, 3.5),
    ],
  },
  'layout-dashboard': win('仪表盘布局', ['仪表盘', '工作台', '概览', '小组件', 'dashboard'], [
    tiles(T(5, 5, 6.25, 7.75)), tiles(T(5, 14.25, 6.25, 4.75)), tiles(T(12.75, 5, 6.25, 4.75)), tiles(T(12.75, 11.25, 6.25, 7.75)),
    glint(6.25, 6.5, 4),
  ]),
  'layout-grid': win('网格布局', ['网格布局', '四宫格', '平铺', '卡片', 'layout grid'], [
    tiles(T(5, 5, 6.25, 6.25), T(12.75, 5, 6.25, 6.25), T(5, 12.75, 6.25, 6.25), T(12.75, 12.75, 6.25, 6.25)),
    glint(6.25, 6.5, 3),
  ]),
  'layout-list': win('列表布局', ['列表布局', '列表视图', '条目', '行', 'layout list'], [
    tiles(T(5, 5, 5.5, 5.5, 1.5), T(5, 13.5, 5.5, 5.5, 1.5)),
    tiles(pill(12.5, 6.375, 6.5, 2.75), pill(12.5, 14.875, 6.5, 2.75)),
    glint(6.25, 6.25, 3),
  ]),
  'layout-template': win('模板布局', ['模板', '版式', '页面布局', '排版', 'layout template'], [
    tiles(T(5, 5, 14, 5.5)),
    tiles(T(5, 12, 8, 7), T(14.5, 12, 4.5, 7)),
    glint(6.75, 6.25, 4.5, false),
  ]),
  'panel-bottom': win('底部面板', ['底部面板', '控制台', '底栏', '抽屉', 'bottom panel'], [
    tiles(T(5, 13, 14, 6)),
    glint(6.5, 14.375, 4.5, false),
  ]),
  'panel-right': win('右侧面板', ['右侧面板', '右侧栏', '详情栏', '侧边栏', 'right panel'], [
    tiles(T(13, 5, 6, 14)),
    glint(14.25, 6.5, 4),
  ]),
  'panel-left-close': win('收起侧栏', ['收起侧栏', '隐藏侧边栏', '折叠', '侧边栏', 'collapse sidebar'], [
    tiles(T(5, 5, 6, 14)),
    S(line([16.25, 9], [13.25, 12], [16.25, 15]), 'deep', 2.25),
    glint(6.25, 6.5, 4),
  ]),
  sidebar: win('侧边栏', ['侧边栏', '导航栏', '侧栏', '菜单', 'sidebar'], [
    tiles(T(5, 5, 7, 14)),
    S(join(line([7.375, 11], [9.625, 11]), line([7.375, 14.5], [9.625, 14.5])), 'paper'),
    glint(14, 6.5, 4),
  ]),
};
