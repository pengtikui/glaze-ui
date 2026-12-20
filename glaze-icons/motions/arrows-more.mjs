// 动效：箭头补充。格式见 ../motion.mjs，规则见 ../SPEC.md「动效」。
// 直箭头整支推一下；粗箭头头部先冲、箭杆跟着拉长；折角点两下；双折角前一道先走、后一道跟上。
export default {
  'arrow-up': { say: '箭头向上推一下', moves: { all: { y: [-1.25, 0] } } },
  'arrow-down': { say: '箭头向下推一下', moves: { all: { y: [1.25, 0] } } },
  'arrow-left': { say: '箭头向左推一下', moves: { all: { x: [-1.25, 0] } } },
  'arrow-right': { say: '箭头向右推一下', moves: { all: { x: [1.25, 0] } } },
  'arrow-up-right': { say: '箭头向右上推一下', moves: { all: { x: [1, 0], y: [-1, 0] } } },
  'arrow-up-left': { say: '箭头向左上推一下', moves: { all: { x: [-1, 0], y: [-1, 0] } } },
  'arrow-down-right': { say: '箭头向右下推一下', moves: { all: { x: [1, 0], y: [1, 0] } } },
  'arrow-down-left': { say: '箭头向左下推一下', moves: { all: { x: [-1, 0], y: [1, 0] } } },
  'arrow-big-up': {
    say: '箭头向上冲，箭杆跟着拉长',
    moves: { '1,2': { y: [-1, 0] }, 0: { sy: [1.105, 1], o: [12, 21] } },
  },
  'arrow-big-down': {
    say: '箭头向下冲，箭杆跟着拉长',
    moves: { '1,2': { y: [1, 0] }, 0: { sy: [1.105, 1], o: [12, 3] } },
  },
  'arrow-big-left': {
    say: '箭头向左冲，箭杆跟着拉长',
    moves: { '1,2': { x: [-1, 0] }, 0: { sx: [1.105, 1], o: [21, 12] } },
  },
  'arrow-big-right': {
    say: '箭头向右冲，箭杆跟着拉长',
    moves: { '1,2': { x: [1, 0] }, 0: { sx: [1.105, 1], o: [3, 12] } },
  },
  'chevron-up': { say: '折角向上点两下', moves: { all: { y: [-1.5, 0, -1, 0] } } },
  'chevron-down': { say: '折角向下点两下', moves: { all: { y: [1.5, 0, 1, 0] } } },
  'chevron-left': { say: '折角向左点两下', moves: { all: { x: [-1.5, 0, -1, 0] } } },
  'chevron-right': { say: '折角向右点两下', moves: { all: { x: [1.5, 0, 1, 0] } } },
  'chevrons-up': {
    say: '前一道先往上冲，后一道跟上',
    moves: { '1,2': { y: [-1.5, -1, 0] }, 0: { y: [-0.5, -1.5, 0] } },
  },
  'chevrons-down': {
    say: '前一道先往下冲，后一道跟上',
    moves: { '1,2': { y: [1.5, 1, 0] }, 0: { y: [0.5, 1.5, 0] } },
  },
  'chevrons-left': {
    say: '前一道先往左冲，后一道跟上',
    moves: { '1,2': { x: [-1.5, -1, 0] }, 0: { x: [-0.5, -1.5, 0] } },
  },
  'chevrons-right': {
    say: '前一道先往右冲，后一道跟上',
    moves: { '1,2': { x: [1.5, 1, 0] }, 0: { x: [0.5, 1.5, 0] } },
  },
  'circle-chevron-left': { say: '圆里的折角向左点两下', moves: { 2: { x: [-1.25, 0, -1, 0] } } },
  'circle-chevron-up': { say: '圆里的折角向上点两下', moves: { 2: { y: [-1.25, 0, -1, 0] } } },
  'corner-down-left': {
    say: '箭头拐过来向左伸出去，像按下回车',
    moves: { 0: { sx: [1.1, 1], o: [21, 15] }, '1,2': { x: [-1.1, 0] } },
  },
  'corner-up-right': {
    say: '箭头沿拐角向右伸出去再收回',
    moves: { 0: { sx: [1.1, 1], o: [3, 9] }, '1,2': { x: [1.1, 0] } },
  },
  'arrows-split': { say: '两支箭头向两边分开再收回', moves: { '1,2': { s: [1.1, 1] } } },
  'arrows-merge': {
    say: '主路向上走，支路跟着并进来',
    moves: { '1,2': { y: [-1.25, 0, 0] }, 0: { x: [0, 0.75, 0], y: [-0.5, -1.25, 0] } },
  },
  'move-diagonal': { say: '沿斜线来回推一下', moves: { all: { x: [1, -1, 0], y: [1, -1, 0] } } },
  'arrow-up-to-line': { say: '箭头向上顶到横线再落回', moves: { '1,2': { y: [-1.25, 0] } } },
  'arrow-down-to-line': { say: '箭头向下顶到横线再弹回', moves: { '1,2': { y: [1.25, 0] } } },
};
