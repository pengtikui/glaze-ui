// 图表与数据。规范见 SPEC.md。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });
// 上下翻转（以画布中线为轴）
const vflip = (shape) => rot(flip(shape), 180);

// 环形扇区：圆心 (cx, cy)，内外半径 r0..r1，角度 a0..a1（度，0 在右侧，顺时针）
const sector = (cx, cy, r0, r1, a0, a1) => {
  const o = arc(cx, cy, r1, a0, a1).subs[0];
  const i = arc(cx, cy, r0, a1, a0).subs[0];
  return raw(...o, ['L', i[0][1], i[0][2]], ...i.slice(1));
};
// 扇形（饼图的一块）
const wedge = (cx, cy, r, a0, a1) => {
  const o = arc(cx, cy, r, a0, a1).subs[0];
  return raw(['M', cx, cy], ['L', o[0][1], o[0][2]], ...o.slice(1));
};

// 左侧竖轴加底部横轴
const axis = (w = 2.5) => join(rr(3, 3, w, 18, [w / 2, w / 2, 0, w / 2]), rr(3, 21 - w, 18, w, [0, w / 2, w / 2, w / 2]));

export default {
  'chart-bar': {
    zh: '柱状图', key: 'landscape', cat: 'charts', words: ['柱状图', '条形图', '统计', '报表', 'bar chart'],
    layers: [
      L(join(rr(3.75, 10.75, 4.5, 7, [1.5, 1.5, 0, 0]), rr(9.75, 4, 4.5, 14, [1.5, 1.5, 0, 0]), rr(15.75, 7.75, 4.5, 10, [1.5, 1.5, 0, 0])), 'body'),
      L(rr(2, 17.25, 20, 2.75, 1.375), 'back'),
      glint(11, 6, 4.5),
    ],
  },
  'chart-column-increasing': {
    zh: '增长柱状图', key: 'square', cat: 'charts', words: ['增长', '递增', '上升', '柱状图', 'column chart increasing'],
    layers: [
      L(axis(), 'back'),
      L(join(rr(7.5, 13, 3.5, 6, [1.25, 1.25, 0, 0]), rr(12.5, 8.5, 3.5, 10.5, [1.25, 1.25, 0, 0]), rr(17.5, 3.5, 3.5, 15.5, [1.25, 1.25, 0, 0])), 'body'),
      glint(18.6, 5.25, 4),
    ],
  },
  'chart-column-stacked': {
    zh: '堆叠柱状图', key: 'landscape', cat: 'charts', words: ['堆叠柱状图', '堆积图', '分组统计', '占比', 'stacked column chart'],
    layers: [
      L(join(rr(3.75, 8, 4.5, 5, [1.5, 1.5, 0, 0]), rr(9.75, 4, 4.5, 6, [1.5, 1.5, 0, 0]), rr(15.75, 6.5, 4.5, 6.5, [1.5, 1.5, 0, 0])), 'back'),
      L(join(rr(3.75, 13, 4.5, 5, 0), rr(9.75, 10, 4.5, 8, 0), rr(15.75, 13, 4.5, 5, 0)), 'body'),
      L(rr(2, 17.25, 20, 2.75, 1.375), 'back'),
      glint(11, 11.25, 4),
    ],
  },
  'chart-bar-horizontal': {
    zh: '条形图', key: 'square', cat: 'charts', words: ['条形图', '横向柱状图', '排行', '对比', 'horizontal bar chart'],
    layers: [
      L(axis(), 'back'),
      L(join(rr(7, 3, 11, 3.75, 1.5), rr(7, 8.25, 14, 3.75, 1.5), rr(7, 13.5, 7.5, 3.5, 1.5)), 'body'),
      glint(8.5, 9.5, 5, false),
    ],
  },
  'chart-bar-stacked': {
    zh: '堆叠条形图', key: 'square', cat: 'charts', words: ['堆叠条形图', '横向堆叠', '占比', '分组', 'stacked bar chart'],
    layers: [
      L(join(rr(3, 3, 9, 4.5, [1.5, 0, 0, 1.5]), rr(3, 9.75, 13, 4.5, [1.5, 0, 0, 1.5]), rr(3, 16.5, 6.5, 4.5, [1.5, 0, 0, 1.5])), 'body'),
      L(join(rr(12, 3, 9, 4.5, [0, 1.5, 1.5, 0]), rr(16, 9.75, 3.5, 4.5, [0, 1.5, 1.5, 0]), rr(9.5, 16.5, 8, 4.5, [0, 1.5, 1.5, 0])), 'back'),
      glint(4.5, 4.6, 4, false),
    ],
  },
  'chart-line': {
    zh: '折线图', key: 'square', cat: 'charts', words: ['折线图', '趋势', '走势', '统计', 'line chart'],
    layers: [
      L(axis(), 'back'),
      S(line([8.5, 14.75], [11.5, 10], [14.5, 12.5], [19.25, 4.75]), 'body', 3.25),
      tilt(glint(15.5, 7.9, 3, false), -58.5, 17, 8.5),
    ],
  },
  'chart-area': {
    zh: '面积图', key: 'square', cat: 'charts', words: ['面积图', '区域图', '趋势', '流量', 'area chart'],
    layers: [
      L(axis(), 'back'),
      L(poly([[7, 12], [11, 8], [15, 11], [21, 3], [21, 18.5], [7, 18.5]], [1, 1, 1, 1, 0, 0]), 'body'),
      glint(8.5, 13, 3),
    ],
  },
  'trending-up': {
    zh: '上涨趋势', key: 'square', cat: 'charts', words: ['上涨', '增长', '上升', '盈利', 'trending up'],
    layers: [
      S(line([4.5, 19.5], [8.5, 15.5], [11.5, 18.5], [19.5, 10.5]), 'back', 3),
      L(poly([[21, 3], [21, 13], [11, 3]], [1, 1, 1]), 'body'),
      glint(15.75, 4.5, 3, false),
    ],
  },
  'trending-down': {
    zh: '下跌趋势', key: 'square', cat: 'charts', words: ['下跌', '下降', '减少', '亏损', 'trending down'],
    layers: [
      S(vflip(line([4.5, 19.5], [8.5, 15.5], [11.5, 18.5], [19.5, 10.5])), 'back', 3),
      L(vflip(poly([[21, 3], [21, 13], [11, 3]], [1, 1, 1])), 'body'),
      tilt(glint(12.5, 7.375, 3, false), 45, 14, 8),
    ],
  },
  activity: {
    zh: '活动', key: 'landscape', cat: 'charts', words: ['心电图', '脉搏', '活动', '实时', '监控', 'activity'],
    layers: [
      L(rr(2, 4, 20, 16, 4), 'body'),
      S(line([5.5, 12.5], [8, 12.5], [10, 8], [13, 16.5], [15, 11], [16.25, 12.5], [18.5, 12.5]), 'paper', 2.5),
      glint(4.25, 6.5, 3.5, false),
    ],
  },
  'chart-pie': {
    zh: '饼图', key: 'circle', cat: 'charts', words: ['饼图', '占比', '比例', '分布', 'pie chart'],
    layers: [
      L(wedge(12.75, 11.25, 9.25, 270, 360), 'back'),
      L(wedge(11.25, 12.75, 9.25, 0, 270), 'body'),
      glint(4.25, 10, 4),
    ],
  },
  'chart-donut': {
    zh: '环形图', key: 'circle', cat: 'charts', words: ['环形图', '圆环图', '占比', '进度', 'donut chart'],
    layers: [
      L(sector(12, 12, 5.5, 10, 270, 360), 'back'),
      L(sector(12, 12, 5.5, 10, 0, 270), 'body'),
      glint(3.6, 10, 3.5),
    ],
  },
  'chart-candlestick': {
    zh: 'K 线图', key: 'square', cat: 'charts', words: ['K线图', '蜡烛图', '股票', '行情', '交易', 'candlestick chart'],
    layers: [
      S(join(line([5.25, 5], [5.25, 16.5]), line([12, 4], [12, 20]), line([18.75, 9], [18.75, 20])), 'back', 2),
      L(join(rr(3, 7.5, 4.5, 7, 1.25), rr(16.5, 11, 4.5, 7, 1.25)), 'body'),
      L(rr(9.75, 6.5, 4.5, 9.5, 1.25), 'back'),
      glint(4.1, 8.75, 3),
    ],
  },
  'chart-funnel': {
    zh: '漏斗图', key: 'square', cat: 'charts', words: ['漏斗图', '转化', '转化率', '销售漏斗', 'funnel chart'],
    layers: [
      L(join(poly([[2.4, 3], [21.6, 3], [19.6, 7.5], [4.4, 7.5]], [1.5, 1.5, 0.75, 0.75]), poly([[7.8, 16.5], [16.2, 16.5], [14.4, 21], [9.6, 21]], [0.75, 0.75, 1.25, 1.25])), 'body'),
      L(poly([[5, 9], [19, 9], [17, 13.5], [7, 13.5]], 0.75), 'back'),
      glint(5.25, 4.4, 4, false),
    ],
  },
  'chart-gantt': {
    zh: '甘特图', key: 'square', cat: 'charts', words: ['甘特图', '排期', '项目计划', '时间线', 'gantt chart'],
    layers: [
      L(join(rr(3, 3, 9.5, 4.5, 1.75), rr(13, 16.5, 8, 4.5, 1.75)), 'body'),
      L(rr(7.5, 9.75, 9.5, 4.5, 1.75), 'back'),
      glint(4.5, 4.6, 3.5, false),
    ],
  },
  'chart-radar': {
    zh: '雷达图', key: 'square', cat: 'charts', words: ['雷达图', '蛛网图', '能力图', '对比', 'radar chart'],
    layers: [
      L(poly([[12, 3], [21, 9.75], [17.5, 21], [6.5, 21], [3, 9.75]], 1.5), 'body'),
      L(poly([[12, 6.5], [17.6, 10.85], [15.75, 18.25], [8.25, 18.25], [6.4, 10.85]], 1), 'paper'),
      L(poly([[12, 8.25], [17, 11.25], [14.5, 17.25], [9, 17.75], [8.25, 11.5]], 0.75), 'back'),
      tilt(glint(6.84, 6.87, 3, false), -36.87, 8.34, 7.495),
    ],
  },
  'chart-scatter': {
    zh: '散点图', key: 'square', cat: 'charts', words: ['散点图', '分布', '相关性', '统计', 'scatter chart'],
    layers: [
      L(axis(3), 'back'),
      L(join(circ(9.75, 14.5, 2), circ(12.75, 8.5, 2), circ(16, 13.5, 2), circ(19, 5, 2)), 'body'),
      glint(3.85, 5, 4),
    ],
  },
  gauge: {
    zh: '仪表盘', key: 'circle', cat: 'charts', words: ['仪表盘', '速度表', '指标', '性能', 'gauge'],
    layers: [
      L(circ(12, 12, 10), 'back'),
      L(sector(12, 12, 4.75, 8.5, 135, 405), 'body'),
      L(join(rot(pill(11, 5.25, 2, 8), 45, 12, 12.25), circ(12, 12.25, 2)), 'paper'),
      glint(4.9, 9.25, 3.5),
    ],
  },
  heatmap: {
    zh: '热力图', key: 'square', cat: 'charts', words: ['热力图', '热图', '密度', '分布', 'heatmap'],
    layers: [
      L(join(rr(3, 3, 5, 5, 1.5), rr(9.5, 3, 5, 5, 1.5), rr(3, 9.5, 5, 5, 1.5), rr(9.5, 9.5, 5, 5, 1.5), rr(16, 16, 5, 5, 1.5)), 'body'),
      L(join(rr(16, 3, 5, 5, 1.5), rr(16, 9.5, 5, 5, 1.5), rr(3, 16, 5, 5, 1.5), rr(9.5, 16, 5, 5, 1.5)), 'back'),
      glint(4.25, 4.25, 2.5),
    ],
  },
  presentation: {
    zh: '演示', key: 'landscape', cat: 'charts', words: ['演示', '汇报', '幻灯片', '白板', '会议', 'presentation'],
    layers: [
      S(join(line([12, 15], [12, 19]), line([12, 16], [8.5, 19]), line([12, 16], [15.5, 19])), 'back', 2),
      L(rr(3, 5.5, 18, 10.5, [0, 0, 2, 2]), 'body'),
      L(pill(2, 4, 20, 2.75), 'back'),
      S(line([7, 12.75], [10, 9.75], [12.5, 11.75], [16.5, 8.25]), 'deep'),
      glint(4.5, 8, 3),
    ],
  },
};
