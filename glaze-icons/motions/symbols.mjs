// 动效：文本排版与符号、数学。格式见 ../motion.mjs，规则见 ../SPEC.md「动效」。
export default {
  // ---------------- 文本 ----------------
  subscript: { say: '小字跳起，再落回下标的位置', moves: { 1: { y: [-2, 0] } } },
  'letter-spacing': {
    say: '间距箭头先收拢，再撑开',
    moves: { 1: { sx: [0.75, 1.08, 1] } },
  },
  'line-height': {
    say: '行距收紧，再撑开',
    moves: { all: { sy: [0.82, 1.06, 1] } },
  },
  baseline: { say: '字母跳起，再落回基线', moves: { '1,2': { y: [-2, 0] } } },
  'list-plus': { say: '加号转 90°', moves: { 1: { r: 90, o: [17.25, 17.25] } } },
  'list-tree': { say: '树形列表从顶上展开', moves: { all: { sy: [0.6, 1], o: [12, 3] } } },
  'case-sensitive': {
    say: '小写 a 长大成大写，再缩回',
    moves: { 1: { s: [1.4, 1], o: [17.75, 19.75] } },
  },
  'text-select': {
    say: '选区从左往右拉开',
    moves: { '0,1': { sx: [0.2, 1], o: [3, 12] } },
  },
  'text-search': {
    say: '放大镜移到文字上，再回来',
    moves: { '1,2': { x: [-2.5, 0], y: [-2, 0] } },
  },
  'heading-2': { say: '数字 2 重写一遍', moves: { 2: { w: [0, 1] } } },
  'heading-3': { say: '数字 3 重写一遍', moves: { 2: { w: [0, 1] } } },
  'drop-cap': { say: '首字往下一沉，再回来', moves: { 1: { y: [1.25, 0] } } },
  'text-color': { say: '字母往调色板里蘸一下', moves: { '1,4': { y: [1.5, 0], x: [0.5, 0] } } },

  // ---------------- 符号与数学 ----------------
  equal: {
    say: '两横往中间靠拢，再分开',
    moves: { '1,2': { y: [1.25, 0] }, 0: { y: [-1.25, 0] } },
  },
  'not-equal': { say: '斜线划过两横', moves: { '1,2': { r: [20, 0] } } },
  divide: { say: '两个点被中间一横弹开', moves: { 0: { sy: [1.1, 1] } } },
  'plus-minus': { say: '正负号上下浮动一下', moves: { all: { y: [-1, 1, 0] } } },
  infinity: { say: '∞ 绕着中心转半圈', moves: { '0,1': { r: 180 } } },
  function: { say: '横笔重新划过', moves: { 0: { sx: [0.3, 1], o: [7, 10.75] } } },
  radical: { say: '根号左边的小勾重写一遍', moves: { 0: { w: [0, 1] } } },
  lambda: { say: '短腿往外一撇，再收回', moves: { 0: { r: [-15, 0], o: [11.4, 12.5] } } },
  omega: { say: '圆弧向上弹起，两只脚站稳', moves: { '0,2': { y: [-1.5, 0] } } },
  approximately: {
    say: '两条波浪错开，再对齐',
    moves: { '1,2': { x: [1.25, 0] }, 0: { x: [-1.25, 0] } },
  },
  'greater-than': {
    say: '两臂张开，再合拢',
    moves: { '1,2': { r: [8, 0], o: [18.75, 12] }, 0: { r: [-8, 0], o: [18.75, 12] } },
  },
  'less-than': {
    say: '两臂张开，再合拢',
    moves: { '1,2': { r: [-8, 0], o: [5.25, 12] }, 0: { r: [8, 0], o: [5.25, 12] } },
  },
  parentheses: {
    say: '括号向两边撑开，再合拢',
    moves: { '1,2': { x: [-1, 0] }, 0: { x: [1, 0] } },
  },
  asterisk: { say: '星号转过一格', moves: { '0,1': { r: 60 } } },
  ampersand: { say: '尾巴重新甩出来', moves: { 0: { w: [0, 1] } } },
  'question-mark': { say: '问号歪一下头', moves: { all: { r: [-12, 8, 0], o: [12, 21] } } },
  'exclamation-mark': {
    say: '竖画先跳一下，点跟着跳',
    moves: { '0,2': { y: [-1.25, 0, 0] }, 1: { y: [0, -1, 0] } },
  },
  copyright: { say: 'C 在圆圈里转一圈', moves: { 0: { r: 360 } } },
  section: {
    say: '两个 S 上下错开，再合上',
    moves: { '1,2': { y: [-1, 0] }, 0: { y: [1, 0] } },
  },
  integral: { say: '积分号转半圈', moves: { '0,1': { r: 180 } } },
  peace: { say: '中间的线重画一遍', moves: { 0: { w: [0.35, 1] } } },
  'yin-yang': { say: '太极转一圈', moves: { '0,1,2,3': { r: 360 } } },
  'gender-male': { say: '箭头向右上推一下', moves: { 0: { x: [1, 0], y: [-1, 0] } } },
  'gender-female': {
    say: '十字像吊坠一样摆一下',
    moves: { all: { r: [10, -7, 3, 0], o: [12, 8.75] } },
  },
};
