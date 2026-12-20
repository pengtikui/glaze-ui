// 动效：图表与数据。格式见 ../motion.mjs，规则见 ../SPEC.md「动效」。
// 柱子从底边长出来，线重画或抬起，饼图切出一块，指针扫一下。
export default {
  'chart-bar': { say: '柱子从底边长出来', moves: { '0,2': { sy: [0.4, 1], o: [12, 18] } } },
  'chart-column-increasing': {
    say: '柱子从横轴上一起长高',
    moves: { '1,2': { sy: [0.35, 1], o: [14, 19] } },
  },
  'chart-column-stacked': {
    say: '上面一段抬起，再落回叠上',
    moves: { 0: { y: [-1.75, 0] } },
  },
  'chart-bar-horizontal': {
    say: '条形从竖轴向右伸出来',
    moves: { '1,2': { sx: [0.35, 1], o: [7, 10] } },
  },
  'chart-bar-stacked': {
    say: '整排条形从左边伸出来',
    moves: { '0,1,2': { sx: [0.4, 1], o: [3, 12] } },
  },
  'chart-line': {
    say: '折线从低处抬起来',
    moves: { '1,2': { sy: [0.35, 1], o: [12, 14.75] } },
  },
  'chart-area': {
    say: '面积从底部涨上来',
    moves: { '1,2': { sy: [0.35, 1], o: [12, 18.5] } },
  },
  'trending-up': { say: '整条趋势向右上冲一下', moves: { all: { x: [1, 0], y: [-1, 0] } } },
  'trending-down': { say: '箭头往右下沉一下', moves: { '1': { x: [1.25, 0], y: [1.25, 0] } } },
  activity: {
    say: '心电线重新走一遍',
    moves: { 1: { w: [0.2, 1] } },
  },
  'chart-pie': {
    say: '一块扇形从饼里拉出来',
    moves: { 0: { x: 0.75, y: -0.75 } },
  },
  'chart-donut': { say: '圆环转一圈', moves: { '0,1': { r: 360 } } },
  'chart-candlestick': {
    say: '蜡烛沿影线上下跳动',
    moves: { '1,3': { y: [1, -0.75, 0] }, 2: { y: [-1.5, 0.75, 0] } },
  },
  'chart-funnel': {
    say: '中间一层往下漏一下',
    moves: { 1: { y: [1.25, 0] } },
  },
  'chart-gantt': {
    say: '中间的任务条从开始日期往右拉长',
    moves: { 1: { sx: [0.3, 1], o: [7.5, 12] } },
  },
  'chart-radar': {
    say: '数据区向外撑开再收回',
    moves: { 2: { s: [1.2, 0.9, 1], o: [12.5, 13] } },
  },
  'chart-scatter': {
    say: '散点向上跳起，再落回图上',
    moves: { 1: { y: [-1.5, 0] } },
  },
  gauge: {
    say: '指针扫到一边再摆回原位',
    moves: { 2: { r: [-100, 15, 0], o: [12, 12.25] } },
  },
  heatmap: {
    say: '格子的深浅轮换一遍',
    moves: { '0,2': { a: [0.45, 1, 1] }, 1: { a: [1, 0.45, 1] } },
  },
  presentation: {
    say: '幕布从横杆上放下来',
    moves: { '1,3,4': { sy: [0.3, 1], o: [12, 5.5] } },
  },
};
