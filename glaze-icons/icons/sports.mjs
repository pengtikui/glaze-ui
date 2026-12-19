// 运动与游戏。规范见 SPEC.md。哑铃、骰子移植自归物图标（同一套规范）。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });
// 五角星：外径 ro、内径 ri，尖角倒 r
const star = (cx, cy, ro, ri, r = 0.5) => poly(Array.from({ length: 10 }, (_, i) => {
  const a = ((-90 + i * 36) * Math.PI) / 180, d = i % 2 ? ri : ro;
  return [cx + d * Math.cos(a), cy + d * Math.sin(a)];
}), Array.from({ length: 10 }, (_, i) => (i % 2 ? 0.25 : r)));
// 足球边缘的半块黑片：尖朝圆心，外沿贴着球的轮廓
const patch = (a) => poly([[7.5, a], [8.6, a + 20], [10.05, a + 27], [10.05, a + 13], [10.05, a], [10.05, a - 13], [10.05, a - 27], [8.6, a - 20]].map(([d, t]) => at(12, 12, d, t)), [0.75, 0.5, 0, 0, 0, 0, 0, 0.5]);
// 羽毛球整体斜放 45°
const bd = (shape) => move(rot(shape, 45, 12, 11.25), -1.75, 2.5);
const at = (cx, cy, d, deg) => [cx + d * Math.cos((deg * Math.PI) / 180), cy + d * Math.sin((deg * Math.PI) / 180)];

export default {
  basketball: {
    zh: '篮球', key: 'circle', cat: 'sports', words: ['篮球', '球类', '运动', '球赛', 'basketball'],
    layers: [
      L(circ(12, 12, 10), 'body'),
      S(join(line([12, 2.75], [12, 21.25]), line([2.75, 12], [21.25, 12]), arc(-2, 12, 11, -44, 44), arc(26, 12, 11, 136, 224)), 'back', 1.5),
      glint(4.25, 8, 2.25),
    ],
  },
  'soccer-ball': {
    zh: '足球', key: 'circle', cat: 'sports', words: ['足球', '球类', '运动', '球赛', 'soccer ball'],
    layers: [
      L(circ(12, 12, 10), 'body'),
      S(join(...[0, 1, 2, 3, 4].map((k) => line(at(12, 12.25, 3.5, -90 + 72 * k), at(12, 12, 8, -90 + 72 * k)))), 'back', 1.5),
      L(join(...[0, 1, 2, 3, 4].map((k) => patch(-90 + 72 * k))), 'back'),
      L(poly([0, 1, 2, 3, 4].map((k) => at(12, 12.25, 4, -90 + 72 * k)), 0.75), 'back'),
      glint(7, 7, 2.25),
    ],
  },
  'tennis-ball': {
    zh: '网球', key: 'circle', cat: 'sports', words: ['网球', '球类', '运动', '球拍', 'tennis ball'],
    layers: [
      L(circ(12, 12, 10), 'body'),
      S(join(arc(-3, 12, 10.5, -30, 30), arc(27, 12, 10.5, 150, 210)), 'paper', 1.75),
      glint(10.5, 4.5, 3, false),
    ],
  },
  'american-football': {
    zh: '橄榄球', key: 'square', cat: 'sports', words: ['橄榄球', '美式足球', '球类', '运动', 'american football'],
    layers: [
      L(rot(raw(['M', 0.25, 12], ['C', 3.75, 6.25, 8.5, 5.25, 12, 5.25], ['C', 15.5, 5.25, 20.25, 6.25, 23.75, 12], ['C', 20.25, 17.75, 15.5, 18.75, 12, 18.75], ['C', 8.5, 18.75, 3.75, 17.75, 0.25, 12]), -45), 'body'),
      L(rot(join(pill(8.5, 11.15, 7, 1.7), pill(9.25, 9.5, 1.6, 5), pill(11.2, 9.5, 1.6, 5), pill(13.15, 9.5, 1.6, 5)), -45), 'paper'),
      tilt(glint(8.5, 7.5, 3, false), -45),
    ],
  },
  dice: {
    zh: '骰子', key: 'square', cat: 'sports', words: ['骰子', '色子', '桌游', '运气', 'dice'],
    layers: [
      L(rot(rr(3.5, 3.5, 10.5, 10.5, 2.75), -15, 8.75, 8.75), 'back'),
      L(circ(7, 7.5, 1.25), 'paper'),
      L(rr(9, 9, 12, 12, 3), 'body'),
      L(join(circ(12.25, 12.25, 1.2), circ(15, 15, 1.2), circ(17.75, 17.75, 1.2)), 'deep'),
      glint(10.5, 15, 3),
    ],
  },
  dumbbell: {
    zh: '哑铃', key: 'wide', cat: 'sports', words: ['哑铃', '健身', '举重', '锻炼', 'dumbbell'],
    layers: [
      L(rr(6, 10.75, 12, 2.5, 0), 'back'),
      L(join(rr(2, 7.5, 4, 9, [1.5, 0, 0, 1.5]), rr(18, 7.5, 4, 9, [0, 1.5, 1.5, 0])), 'back'),
      L(join(rr(5, 5, 4.5, 14, 2), rr(14.5, 5, 4.5, 14, 2)), 'body'),
      glint(6.6, 7, 4),
    ],
  },
  kettlebell: {
    zh: '壶铃', key: 'portrait', cat: 'sports', words: ['壶铃', '健身', '力量训练', '锻炼', 'kettlebell'],
    layers: [
      L(poly([[7, 2], [17, 2], [19, 11], [5, 11]], [3.5, 3.5, 0, 0]), 'back', { cut: [poly([[9.25, 4.25], [14.75, 4.25], [16, 10], [8, 10]], [1.5, 1.5, 0, 0])] }),
      L(join(circ(12, 14.25, 7.75), rr(7, 19, 10, 3, [0, 0, 1.5, 1.5])), 'body'),
      glint(6.75, 12, 3.5),
    ],
  },
  trophy: {
    zh: '奖杯', key: 'square', cat: 'sports', words: ['奖杯', '冠军', '获胜', '奖励', 'trophy'],
    layers: [
      L(join(rr(3, 4.5, 7, 7.5, 3.5), rr(14, 4.5, 7, 7.5, 3.5)), 'back', { cut: [rr(5, 6.5, 3, 3.5, 1.5), rr(16, 6.5, 3, 3.5, 1.5)] }),
      L(join(rr(10.75, 13, 2.5, 4, 0), rr(6.5, 17, 11, 4, [1.25, 1.25, 1.5, 1.5])), 'back'),
      L(rr(6.5, 3, 11, 11.5, [1, 1, 5.5, 5.5]), 'body'),
      L(star(12, 8.5, 3, 1.4, 0.4), 'paper'),
      glint(8, 4.75, 3),
    ],
  },
  medal: {
    zh: '奖牌', key: 'portrait', cat: 'sports', words: ['奖牌', '金牌', '冠军', '成就', 'medal'],
    layers: [
      L(join(poly([[3.4, 2], [8.75, 2], [13.5, 10.5], [8.5, 10.5]], [1, 1, 0, 0]), poly([[15.25, 2], [20.6, 2], [15.5, 10.5], [10.5, 10.5]], [1, 1, 0, 0])), 'back'),
      L(circ(12, 15.25, 6.75), 'body'),
      L(star(12, 15.5, 3.5, 1.6, 0.5), 'deep'),
      glint(7, 12.75, 2.5),
    ],
  },
  podium: {
    zh: '领奖台', key: 'wide', cat: 'sports', words: ['领奖台', '排名', '冠军', '第一名', '排行榜', 'podium'],
    layers: [
      L(join(rr(2, 10.5, 7, 8.5, [1.5, 0, 0, 1.5]), rr(15, 13, 7, 6, [0, 1.5, 1.5, 0])), 'back'),
      L(rr(8.5, 5, 7, 14, [1.5, 1.5, 0, 0]), 'body'),
      L(join(pill(11.5, 8.5, 2.25, 7), rr(10.25, 8.5, 2.5, 2.25, [1.1, 0, 0, 1.1])), 'paper'),
      glint(9.75, 6.25, 2.5, false),
    ],
  },
  badminton: {
    zh: '羽毛球', key: 'square', cat: 'sports', words: ['羽毛球', '球拍运动', '运动', '羽球', 'badminton'],
    layers: [
      L(bd(rr(9, 13, 6, 7.5, [0, 0, 3, 3])), 'back'),
      L(bd(poly([[4.75, 1.75], [19.25, 1.75], [14.75, 13.5], [9.25, 13.5]], [1.5, 1.5, 0, 0])), 'body'),
      S(bd(line([12, 5.75], [12, 11.25])), 'deep'),
      { ...glint(7.25, 3.5, 3, false), shape: bd(pill(7.75, 2.75, 3, 1.25)) },
    ],
  },
  bowling: {
    zh: '保龄球', key: 'square', cat: 'sports', words: ['保龄球', '球瓶', '全中', '球馆', 'bowling'],
    layers: [
      L(raw(['M', 7.5, 3], ['C', 9, 3, 10, 4.1, 10, 5.5], ['C', 10, 6.9, 9.1, 7.6, 9.1, 8.75], ['C', 9.1, 10.4, 11.75, 11.75, 11.75, 15], ['C', 11.75, 17.75, 10.75, 19.75, 10, 21], ['L', 5, 21], ['C', 4.25, 19.75, 3.25, 17.75, 3.25, 15], ['C', 3.25, 11.75, 5.9, 10.4, 5.9, 8.75], ['C', 5.9, 7.6, 5, 6.9, 5, 5.5], ['C', 5, 4.1, 6, 3, 7.5, 3]), 'body'),
      L(rr(5.75, 8.25, 3.5, 1.75, 0.5), 'back', { sheen: false }),
      L(circ(15.5, 15.5, 5.5), 'back'),
      L(join(circ(13.75, 12.75, 1.1), circ(13.6, 15.5, 1.1), circ(16.5, 13.75, 1.1)), 'deep'),
      glint(5.25, 13, 3),
    ],
  },
  'boxing-glove': {
    zh: '拳击手套', key: 'portrait', cat: 'sports', words: ['拳击', '拳套', '格斗', '搏击', 'boxing glove'],
    layers: [
      L(rr(7, 15, 12, 7, [0, 0, 2, 2]), 'back'),
      L(rr(6, 2, 14, 14, [6, 6, 3, 3]), 'body'),
      L(rot(ellipse(6.75, 10.75, 2.75, 4.25), -10, 6.75, 10.75), 'back'),
      L(rr(9, 17.75, 8, 2.5, 1.25), 'paper'),
      glint(10.5, 4.5, 3, false),
    ],
  },
  'chess-king': {
    zh: '国际象棋', key: 'portrait', cat: 'sports', words: ['国际象棋', '象棋', '王', '棋', '策略', 'chess'],
    layers: [
      L(join(rr(10.75, 2, 2.5, 6, 0.75), rr(9.25, 3.25, 5.5, 2.25, 0.75)), 'back'),
      L(poly([[6.5, 7], [17.5, 7], [16, 11.75], [8, 11.75]], [2, 2, 0, 0]), 'body'),
      L(pill(6.75, 11, 10.5, 2.5), 'back'),
      L(poly([[9, 13], [15, 13], [16.5, 18.75], [7.5, 18.75]], 0), 'body'),
      L(rr(4, 18.25, 16, 3.75, 1.5), 'back'),
      glint(9.5, 14.5, 2.5),
    ],
  },
  'golf-flag': {
    zh: '高尔夫', key: 'portrait', cat: 'sports', words: ['高尔夫', '球洞', '旗杆', '果岭', 'golf'],
    layers: [
      L(ellipse(12, 19, 8, 3), 'body'),
      L(ellipse(9.5, 19.25, 2.5, 1.1), 'deep'),
      L(poly([[10, 2.5], [20, 6.5], [10, 10.5]], [0.5, 1, 0.5]), 'body'),
      L(rr(8.75, 2, 2, 17.25, [1, 1, 0.5, 0.5]), 'back'),
      glint(12, 5.25, 2.5, false),
    ],
  },
  'playing-cards': {
    zh: '扑克牌', key: 'square', cat: 'sports', words: ['扑克牌', '纸牌', '扑克', '牌局', 'playing cards'],
    layers: [
      L(rot(rr(4, 4.75, 10.5, 15.75, 2), -14, 9.25, 12), 'back'),
      L(move(rot(rr(9, 3.5, 10.5, 16, 2), 10, 14.25, 11), 0.6, 0), 'body'),
      L(rot(join(circ(13.1, 9.75, 1.6), circ(15.4, 9.75, 1.6), rot(rr(12.85, 9.85, 2.8, 2.8, 0.4), 45, 14.25, 11.25)), 10, 14.25, 11), 'deep'),
      { ...glint(11, 13, 3), shape: move(rot(pill(11.6, 13.5, 1.25, 3), 10, 14.25, 11), 0, 0) },
    ],
  },
  skateboard: {
    zh: '滑板', key: 'square', cat: 'sports', words: ['滑板', '滑板运动', '街头', '极限运动', 'skateboard'],
    layers: [
      L(rot(join(rr(6.75, 4.5, 10.5, 3, 1.25), rr(6.75, 16.5, 10.5, 3, 1.25)), 45), 'back'),
      L(rot(pill(9, 2.25, 6, 19.5), 45), 'body'),
      tilt(glint(10.5, 6, 5), 45),
    ],
  },
  target: {
    zh: '靶心', key: 'circle', cat: 'sports', words: ['靶心', '目标', '飞镖', '瞄准', '射箭', 'target'],
    layers: [
      L(circ(12, 12, 10), 'body'),
      L(circ(12, 12, 6.75), 'back', { cut: [circ(12, 12, 3.75)] }),
      S(line([12, 12], [19, 5]), 'back', 1.75),
      L(rot(join(poly([[18.5, 3], [20.5, 3], [20.5, 5.5]], 0.5), poly([[21, 3.5], [21, 5.5], [18.5, 5.5]], 0.5)), 0), 'back'),
      glint(4.5, 9.5, 3),
    ],
  },
  'toy-robot': {
    zh: '玩具机器人', key: 'portrait', cat: 'sports', words: ['机器人', '玩具', '铁皮玩具', '复古', 'toy robot'],
    layers: [
      L(join(circ(12, 3.25, 1.25), rr(11.4, 3.5, 1.2, 2.5, 0), rr(10, 11.5, 4, 2.5, 0), pill(4, 14.25, 2.75, 5.5), pill(17.25, 14.25, 2.75, 5.5), rr(7.5, 19.5, 3, 2.5, [0, 0, 1, 1]), rr(13.5, 19.5, 3, 2.5, [0, 0, 1, 1])), 'back'),
      L(rr(7, 5.5, 10, 6.5, 2), 'body'),
      L(rr(5.75, 13.5, 12.5, 6.25, 2), 'body'),
      L(join(circ(10, 8.75, 1.25), circ(14, 8.75, 1.25)), 'paper'),
      L(rr(9.25, 15.25, 6.25, 2.75, 1), 'paper'),
      glint(7.25, 15, 2.5),
    ],
  },
};
