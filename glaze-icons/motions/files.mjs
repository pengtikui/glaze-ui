// 动效：文件与文档。格式见 ../motion.mjs，规则见 ../SPEC.md「动效」。
import { L, rr } from '../kit.mjs';

export default {
  file: {
    say: '右上角的折角翻开再折回',
    moves: { 1: { r: [90, 0], sy: [-1, 1], o: [17.25, 4.75] } },
  },
  'file-text': {
    say: '两行字依次重新写出',
    moves: { 2: { w: [0, 1, 1] }, 3: { w: [0, 0, 1] } },
  },
  'file-code': {
    say: '尖括号向两边张开再合上',
    moves: { 2: { x: [-1, 0] }, 3: { x: [1, 0] } },
  },
  'file-image': {
    say: '太阳从山后升起',
    moves: { 4: { y: [0.75, -0.75] } },
  },
  'file-audio': {
    say: '音符跟着节拍左右摆',
    moves: { 2: { r: [-12, 10, -5, 0], o: [11.75, 17] } },
  },
  'file-video': {
    say: '播放键向前推一下',
    moves: { 2: { x: [1.25, 0] } },
  },
  'file-chart': {
    say: '柱子从底边长出来',
    moves: { 2: { sy: [0.3, 1], o: [12, 18.25] } },
  },
  'file-spreadsheet': {
    say: '选中一格，再移到右边那格',
    extra: [{ layer: L(rr(6.75, 12.75, 5, 3.25, 1), 'deep') }],
    moves: { e0: { rest: { a: 0 }, a: [1, 1], x: [0, 5.5] } },
  },
  'file-archive': {
    say: '拉链头往下拉一下',
    moves: { 3: { y: [1.5, 0] } },
  },
  'file-diff': {
    say: '加号转一格，减号重新拉出来',
    moves: { 2: { r: 90, o: [12, 11.75] }, 3: { sx: [0.2, 1], o: [12, 17.1] } },
  },
  'file-warning': {
    say: '感叹号上下跳一下',
    moves: { 2: { y: [-1.5, 0, -0.5, 0] } },
  },
  folder: {
    say: '前片压低，露出里面的纸',
    extra: [{ layer: L(rr(5, 6.5, 14, 10, 1.5), 'paper'), at: 1 }],
    moves: {
      '1,2': { sy: 0.82, o: [12, 20] },
      e0: { rest: { a: 0, y: 3 }, a: 1, y: 0 },
    },
  },
  'folder-open': {
    say: '里面的纸抽出来一截',
    moves: { 1: { y: -2 } },
  },
  folders: {
    say: '后面的文件夹错开露出来',
    moves: { 0: { x: 1, y: -1 } },
  },
  files: {
    say: '后面那张纸向左错开',
    moves: { 0: { r: -8, x: -0.5, o: [10, 17] } },
  },
  clipboard: {
    say: '夹子松开再夹紧',
    moves: { 1: { y: [-1, 0] } },
  },
  archive: {
    say: '盖子抬起再盖上',
    moves: { 0: { y: [-1.75, -1.75, 0] } },
  },
  inbox: {
    say: '一张纸落进托盘',
    moves: { 1: { y: [-1.5, 2, 0] } },
  },
  'filing-cabinet': {
    say: '中间的抽屉拉出来',
    moves: { '3,4': { y: [0.75, 0.75, 0], s: [1.14, 1.14, 1], o: [12, 12] } },
  },
  certificate: {
    say: '奖章晃一下',
    moves: { 1: { r: [-14, 9, -4, 0], o: [16, 14.25] } },
  },
  contract: {
    say: '签名重新签一遍',
    moves: { 3: { w: [0, 1] } },
  },
  'cloud-download': {
    say: '箭头从云里落下来',
    moves: { 1: { y: [1.5, 0] } },
  },
  'cloud-upload': {
    say: '箭头向上送进云里',
    moves: { 1: { y: [-1.5, 0] } },
  },
  library: {
    say: '斜靠的书立起来再靠回去',
    moves: { 3: { r: [-15, 0], o: [17.375, 21] } },
  },
  newspaper: {
    say: '标题和正文依次刷新',
    moves: { 2: { sx: [0.2, 1], o: [9, 8] }, 4: { w: [0, 0, 1] }, 5: { w: [0, 0, 0, 1] } },
  },
  notebook: {
    say: '封面翻开一点再合上',
    moves: { '0,2,3': { sx: [0.75, 1], o: [6.5, 12] } },
  },
  'notebook-pen': {
    say: '笔在本子上写几下',
    moves: { 2: { x: [-1, 0.75, -0.75, 0], y: [0.75, -0.5, 0.5, 0] } },
  },
  notepad: {
    say: '最上面一页向上翻起再落下',
    moves: { '0,2,3,4': { sy: [0.8, 1], o: [12, 6] } },
  },
  scroll: {
    say: '挂着的卷轴轻轻摆一下',
    moves: { all: { r: [4, -3, 1, 0], o: [12, 3] } },
  },
  'sticky-note': {
    say: '便利贴被风掀起再贴回',
    moves: { all: { r: [-5, 3, 0], o: [12, 3] } },
  },
  'sticky-notes': {
    say: '最上面一张揭起来再贴回',
    moves: { '1,2,3,4': { x: [0.75, 0], y: [-1, 0], r: [6, 0], o: [14, 14] } },
  },
};
