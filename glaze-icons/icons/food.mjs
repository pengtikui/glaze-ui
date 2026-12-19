// 餐饮。规范见 SPEC.md。部分图形移植自归物图标（同一套规范）。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

const egg = (cx, top, bottom, hw) => {
  const mid = top + (bottom - top) * 0.58, k = hw * 0.55;
  return raw(['M', cx, top], ['C', cx + k, top, cx + hw, mid - (mid - top) * 0.5, cx + hw, mid], ['C', cx + hw, mid + (bottom - mid) * 0.55, cx + k, bottom, cx, bottom], ['C', cx - k, bottom, cx - hw, mid + (bottom - mid) * 0.55, cx - hw, mid], ['C', cx - hw, mid - (mid - top) * 0.5, cx - k, top, cx, top]);
};
const drop = (cx, top, h) => poly([[cx, top], [cx + h * 0.42, top + h * 0.62], [cx, top + h], [cx - h * 0.42, top + h * 0.62]], [0.5, h * 0.3, h * 0.3, h * 0.3]);
// 一缕热气：从下往上的竖向波浪线
const steam = (x, bottom, top, amp = 0.85) => line(...Array.from({ length: 13 }, (_, i) => [x + amp * Math.sin((i / 12) * 2 * Math.PI), bottom - ((bottom - top) * i) / 12]));
// 横向波浪线（面条）
const wave = (x0, x1, y, amp = 0.7) => line(...Array.from({ length: 17 }, (_, i) => [x0 + ((x1 - x0) * i) / 16, y + amp * Math.sin((i / 16) * 4 * Math.PI)]));
// 叶片：两头尖的菱形，绕中心旋转
const leaf = (cx, cy, len, wid, deg) => rot(poly([[cx, cy - len / 2], [cx + wid / 2, cy], [cx, cy + len / 2], [cx - wid / 2, cy]], [0.5, wid * 0.45, 0.5, wid * 0.45]), deg, cx, cy);
const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });

export default {
  apple: {
    zh: '苹果', key: 'square', cat: 'food', words: ['苹果', '水果', '健康', '零食', 'apple'],
    layers: [
      S(line([12, 8], [12.9, 3.9]), 'back', 1.9),
      L(rot(ellipse(16, 5, 2.9, 1.6), -24, 16, 5), 'back'),
      L(join(ellipse(8.6, 13.75, 5.6, 7.25), ellipse(15.4, 13.75, 5.6, 7.25)), 'body'),
      glint(5.6, 10.5, 3.5),
    ],
  },
  carrot: {
    zh: '胡萝卜', key: 'tall', cat: 'food', words: ['胡萝卜', '蔬菜', '素食', '健康', 'carrot'],
    layers: [
      L(join(rot(pill(10.6, 2, 2.8, 7.5), -34, 12, 9), rot(pill(10.6, 2, 2.8, 7.5), 34, 12, 9)), 'back'),
      L(pill(10.4, 2, 3.2, 8), 'body'),
      L(poly([[3.1, 7.6], [20.9, 7.6], [12, 24.1]], [2.6, 2.6, 2]), 'body'),
      tilt(glint(6.5, 9.5, 3), -27, 7.1, 9.5),
    ],
  },
  milk: {
    zh: '牛奶', key: 'tall', cat: 'food', words: ['牛奶', '鲜奶', '奶盒', '乳制品', 'milk'],
    layers: [
      L(poly([[5, 8.5], [8.5, 3.75], [15.5, 3.75], [19, 8.5]], [0, 1.5, 1.5, 0]), 'back'),
      L(rr(8.25, 2, 7.5, 3, 1), 'body', { sheen: false }),
      L(rr(5, 8, 14, 14, [0, 0, 3.5, 3.5]), 'body'),
      L(rr(9.25, 12, 7, 6.25, 1.75), 'paper'),
      L(drop(12.75, 13.25, 3.75), 'deep'),
      glint(6.6, 10, 4.5),
    ],
  },
  egg: {
    zh: '鸡蛋', key: 'portrait', cat: 'food', words: ['鸡蛋', '蛋', '早餐', '蛋白质', 'egg'],
    layers: [
      L(egg(12, 2, 22, 8), 'back'),
      L(egg(11.1, 2.6, 20.4, 6.9), 'body'),
      glint(7.25, 9, 4),
    ],
  },
  bread: {
    zh: '面包', key: 'square', cat: 'food', words: ['面包', '吐司', '烘焙', '早餐', 'bread'],
    layers: [
      L(join(rr(3, 3, 18, 10, 5), rr(5, 8, 14, 13, [0, 0, 3, 3])), 'back'),
      L(join(rr(5.25, 5.25, 13.5, 6, 3), rr(7.25, 8, 9.5, 10.75, [0, 0, 1.25, 1.25])), 'body'),
      glint(7.25, 7, 3, false),
    ],
  },
  cookie: {
    zh: '饼干', key: 'circle', cat: 'food', words: ['饼干', '曲奇', '点心', '零食', 'cookie'],
    layers: [
      L(circ(12, 12, 10), 'back'),
      L(circ(11.25, 11.25, 8.5), 'body'),
      L(circ(8.25, 9.75, 1.2), 'deep'),
      L(circ(13.75, 8, 1.2), 'deep'),
      L(circ(15, 13.5, 1.2), 'deep'),
      L(circ(10, 15, 1.2), 'deep'),
      glint(5.75, 11.25, 2.5),
    ],
  },
  cheese: {
    zh: '奶酪', key: 'wide', cat: 'food', words: ['奶酪', '芝士', '乳酪', '乳制品', 'cheese'],
    layers: [
      L(poly([[2, 14.5], [22, 5], [22, 8], [2, 17.5]], [1, 1, 0, 0]), 'back'),
      L(poly([[2, 17], [22, 7.5], [22, 19], [2, 19]], [0, 0, 2, 1]), 'body'),
      L(join(circ(15.5, 14, 1.75), circ(9.5, 16.5, 1.1)), 'back'),
      glint(17.75, 11, 3, false),
    ],
  },
  beer: {
    zh: '啤酒', key: 'landscape', cat: 'food', words: ['啤酒', '扎啤', '酒吧', '干杯', 'beer'],
    layers: [
      L(rr(14.5, 8.5, 7.5, 9, 3.5), 'back', { cut: [rr(16.5, 10.5, 3.5, 5, 1.25)] }),
      L(rr(2, 8, 15, 12, [0, 0, 3.5, 3.5]), 'body'),
      L(join(circ(4.75, 7.5, 2.75), circ(9, 6.75, 2.75), circ(13.75, 7.25, 2.75), rr(2, 7.5, 15, 3.25, [0, 0, 1.25, 1.25])), 'back'),
      glint(4, 12.75, 4),
    ],
  },
  wine: {
    zh: '葡萄酒', key: 'tall', cat: 'food', words: ['葡萄酒', '红酒', '酒杯', '香槟', 'wine'],
    layers: [
      L(rr(7.25, 2, 3.5, 7, [1, 1, 0, 0]), 'back'),
      L(poly([[7.25, 8.5], [10.75, 8.5], [13, 12.5], [13, 22], [5, 22], [5, 12.5]], [0, 0, 2.5, 1.5, 1.5, 2.5]), 'body'),
      L(rr(6.5, 15, 5, 4.5, 1.25), 'paper'),
      L(join(rr(12.5, 10.5, 6.5, 6.5, [0.5, 0.5, 3.25, 3.25]), rr(15, 16, 1.5, 4.5, 0), rr(12.5, 20, 6.5, 2, 1)), 'back'),
      L(rr(13.75, 12.75, 4, 3, [0, 0, 2, 2]), 'body', { sheen: false }),
      glint(6.4, 12.75, 1.75),
    ],
  },
  bottle: {
    zh: '水瓶', key: 'tall', cat: 'food', words: ['水瓶', '矿泉水', '饮料瓶', '喝水', 'bottle'],
    layers: [
      L(rr(9.25, 2, 5.5, 3.25, 1.25), 'back'),
      L(poly([[9.75, 4.75], [14.25, 4.75], [19, 9.25], [19, 22], [5, 22], [5, 9.25]], [0, 0, 2.5, 3.5, 3.5, 2.5]), 'body'),
      L(rr(5, 12.5, 14, 6.5, 0), 'back'),
      L(drop(12, 14, 3.5), 'deep'),
      glint(6.75, 9.5, 1.75),
    ],
  },
  'baby-bottle': {
    zh: '奶瓶', key: 'tall', cat: 'food', words: ['奶瓶', '婴儿', '喂奶', '奶粉', 'baby bottle'],
    layers: [
      L(join(circ(12, 3.9, 1.9), rr(8.25, 4.5, 7.5, 3.5, 1.75)), 'body', { sheen: false }),
      L(rr(5, 7, 14, 3.5, 1.25), 'back'),
      L(rr(5.75, 9.75, 12.5, 12.25, [1, 1, 4.5, 4.5]), 'body'),
      S(line([13.5, 13.25], [15.75, 13.25]), 'deep'),
      S(line([13.5, 16.75], [15.75, 16.75]), 'deep'),
      glint(7.4, 12, 4.5),
    ],
  },
  'ice-cream': {
    zh: '冰淇淋', key: 'tall', cat: 'food', words: ['冰淇淋', '甜筒', '冰激凌', '甜品', 'ice cream'],
    layers: [
      L(poly([[6.25, 12], [17.75, 12], [12, 23.1]], [0.5, 0.5, 1.25]), 'back'),
      S(line([10.25, 14.25], [13.5, 17.5]), 'deep'),
      L(join(circ(12, 7.5, 5.5), pill(5, 9.75, 14, 4)), 'body'),
      glint(8.5, 5.25, 2.5, false),
    ],
  },
  cake: {
    zh: '蛋糕', key: 'square', cat: 'food', words: ['蛋糕', '生日蛋糕', '生日', '庆祝', 'cake'],
    layers: [
      L(drop(12, 3, 4.5), 'back', { sheen: false }),
      L(rr(10.75, 6.75, 2.5, 5.5, [0.75, 0.75, 0, 0]), 'body', { sheen: false }),
      L(rr(3, 11.5, 18, 9.5, [1.5, 1.5, 3.5, 3.5]), 'body'),
      L(join(rr(3, 11, 18, 3, [1.5, 1.5, 0, 0]), pill(5.5, 12, 2.5, 4.5), pill(11, 12, 2.5, 3.5), pill(16.25, 12, 2.5, 5)), 'back'),
      glint(5, 16, 3),
    ],
  },
  candy: {
    zh: '糖果', key: 'wide', cat: 'food', words: ['糖果', '糖', '甜食', '零食', 'candy'],
    layers: [
      L(join(poly([[9, 10.25], [2, 3.6], [2, 20.4], [9, 13.75]], [0, 1.5, 1.5, 0]), poly([[15, 13.75], [22, 20.4], [22, 3.6], [15, 10.25]], [0, 1.5, 1.5, 0])), 'back'),
      L(ellipse(12, 12, 6.5, 5), 'body'),
      S(line([9.25, 15], [12, 9]), 'deep'),
      S(line([12.75, 15], [15.25, 9.5]), 'deep'),
      glint(7.75, 10.25, 1.75),
    ],
  },
  'chocolate-bar': {
    zh: '巧克力', key: 'tall', cat: 'food', words: ['巧克力', '巧克力棒', '可可', '甜食', 'chocolate bar'],
    layers: [
      L(poly([[5, 2], [13.25, 2], [14.75, 4.25], [17, 4], [19, 6.5], [19, 22], [5, 22]], [3, 0.5, 0.5, 0.5, 0.5, 3, 3]), 'back'),
      L(join(rr(6.5, 3.5, 4.75, 4.75, 1), poly([[12.75, 3.5], [13, 3.5], [14.25, 5.5], [16.75, 5.25], [17.5, 6.5], [17.5, 8.25], [12.75, 8.25]], [1, 0.5, 0.5, 0.5, 0.5, 1, 1]),
        rr(6.5, 9.75, 4.75, 4.75, 1), rr(12.75, 9.75, 4.75, 4.75, 1), rr(6.5, 16, 4.75, 4.75, 1), rr(12.75, 16, 4.75, 4.75, 1)), 'body'),
      glint(7.5, 4.5, 2.5, false),
    ],
  },
  coffee: {
    zh: '咖啡', key: 'landscape', cat: 'food', words: ['咖啡', '咖啡杯', '拿铁', '下午茶', 'coffee'],
    layers: [
      S(join(steam(7.5, 9.125, 4.875), steam(12, 9.125, 4.875)), 'back', 1.75),
      L(rr(14.5, 11.5, 7.5, 7, 3), 'back', { cut: [rr(16.5, 13.25, 3.25, 2.5, 1.25)] }),
      L(rr(3.5, 11.25, 13, 7.75, [1, 1, 4, 4]), 'body'),
      L(pill(2, 17.75, 17, 2.25), 'back'),
      glint(5.25, 12.75, 2.5),
    ],
  },
  mug: {
    zh: '马克杯', key: 'landscape', cat: 'food', words: ['马克杯', '茶杯', '茶', '茶包', '杯子', 'mug'],
    layers: [
      L(rr(12, 7.5, 10, 9.5, 4), 'back', { cut: [rr(14.5, 10, 5, 4.5, 1.75)] }),
      L(rr(2, 4, 15, 16, [1.5, 1.5, 4.5, 4.5]), 'body'),
      S(line([11.5, 5.5], [11.5, 10.5]), 'deep', 1.5),
      L(rr(9.25, 10.25, 4.5, 5, 1.25), 'paper'),
      glint(4, 6.5, 4),
    ],
  },
  'cup-soda': {
    zh: '汽水杯', key: 'tall', cat: 'food', words: ['汽水', '可乐', '饮料', '吸管杯', '果汁', 'soda'],
    layers: [
      S(line([13.5, 7], [13.5, 3]), 'back', 2),
      L(poly([[6, 8.5], [18, 8.5], [16.25, 22], [7.75, 22]], [0, 0, 1.75, 1.75]), 'body'),
      L(poly([[6.6, 13], [17.4, 13], [16.9, 17], [7.1, 17]], 0), 'back'),
      L(join(rr(5, 6.75, 14, 2.75, 1.25), rr(8, 5.5, 8, 2, [1, 1, 0, 0])), 'back'),
      glint(7.6, 10, 1.75),
    ],
  },
  'glass-water': {
    zh: '一杯水', key: 'tall', cat: 'food', words: ['水杯', '一杯水', '喝水', '玻璃杯', 'glass of water'],
    layers: [
      L(poly([[5, 2], [19, 2], [17.5, 22], [6.5, 22]], [1, 1, 2.5, 2.5]), 'back'),
      L(poly([[6.35, 3.4], [17.65, 3.4], [17.2, 9.5], [6.8, 9.5]], [0.5, 0.5, 0, 0]), 'paper'),
      L(raw(['M', 6.8, 9.75], ['C', 8.75, 8.5, 10.25, 8.5, 12, 9.75], ['C', 13.75, 11, 15.25, 11, 17.2, 9.75], ['L', 16.4, 20], ['L', 7.6, 20]), 'body'),
      glint(8.6, 12.5, 3),
    ],
  },
  cocktail: {
    zh: '鸡尾酒', key: 'square', cat: 'food', words: ['鸡尾酒', '马天尼', '酒吧', '调酒', 'cocktail'],
    layers: [
      L(join(pill(11, 11, 2, 9), rr(6.5, 19, 11, 2, 1)), 'back'),
      L(poly([[2, 3], [22, 3], [12, 14]], [1, 1, 1]), 'body'),
      S(line([15.25, 4.75], [13, 7.25]), 'deep', 1.5),
      L(circ(12.25, 8.25, 1.6), 'back', { sheen: false }),
      glint(6, 4.6, 3, false),
    ],
  },
  donut: {
    zh: '甜甜圈', key: 'circle', cat: 'food', words: ['甜甜圈', '多拿滋', '甜品', '烘焙', 'donut'],
    layers: [
      L(circ(12, 12, 10), 'back', { cut: [circ(12, 12, 3)] }),
      L(circ(11.5, 11.25, 8.25), 'body', { cut: [circ(12, 12, 4.5)] }),
      S(line([14.75, 5.75], [16.5, 6.75]), 'deep'),
      S(line([7, 15.25], [8.25, 16.75]), 'deep'),
      glint(5.25, 9, 3),
    ],
  },
  fries: {
    zh: '薯条', key: 'portrait', cat: 'food', words: ['薯条', '炸薯条', '快餐', '小吃', 'fries'],
    layers: [
      L(join(...[[6.75, 6, -10], [10.25, 2.25, -3.5], [13.75, 3.75, 3.5], [17.25, 6.5, 10]].map(([cx, top, deg]) => rot(rr(cx - 1.125, top, 2.25, 16 - top, 0.5), deg, cx, 16))), 'back'),
      L(poly([[4, 10.5], [12, 13], [20, 10.5], [17.75, 22], [6.25, 22]], [1, 3, 1, 2, 2]), 'body'),
      glint(6.75, 13.5, 3),
    ],
  },
  burger: {
    zh: '汉堡', key: 'landscape', cat: 'food', words: ['汉堡', '汉堡包', '快餐', '外卖', 'burger'],
    layers: [
      L(rr(3, 14, 18, 6, [0.5, 0.5, 3, 3]), 'body'),
      L(raw(['M', 2.5, 11.25], ['C', 2.5, 6.75, 6.75, 4, 12, 4], ['C', 17.25, 4, 21.5, 6.75, 21.5, 11.25], ['L', 2.5, 11.25]), 'body'),
      L(pill(2, 10.75, 20, 4), 'back'),
      glint(5.25, 16.25, 3, false),
    ],
  },
  pizza: {
    zh: '披萨', key: 'portrait', cat: 'food', words: ['披萨', '比萨', '意式', '外卖', 'pizza'],
    layers: [
      L(poly([[5, 5], [19, 5], [12, 23.4]], [0, 0, 1.25]), 'body'),
      L(pill(4, 2, 16, 4.5), 'back'),
      L(join(circ(9.25, 9.25, 1.75), circ(14.5, 10.75, 1.5), circ(11.75, 15.5, 1.5)), 'back'),
      glint(7, 7.75, 1.5, false),
    ],
  },
  avocado: {
    zh: '牛油果', key: 'portrait', cat: 'food', words: ['牛油果', '鳄梨', '水果', '轻食', 'avocado'],
    layers: [
      L(egg(12, 2, 22, 8), 'back'),
      L(egg(12, 4, 20.25, 6.25), 'body'),
      L(circ(12, 15, 3.25), 'back'),
      glint(7.5, 9, 3),
    ],
  },
  cherry: {
    zh: '樱桃', key: 'square', cat: 'food', words: ['樱桃', '车厘子', '水果', '浆果', 'cherry'],
    layers: [
      S(join(line([8, 12], [13.75, 4.5]), line([16.5, 11], [13.75, 4.5])), 'back', 1.75),
      L(rot(ellipse(17.25, 5, 3.25, 1.75), -20, 17.25, 5), 'body', { sheen: false }),
      L(circ(16.25, 15.75, 4.75), 'back'),
      L(circ(7.75, 16.25, 4.75), 'body'),
      glint(4.9, 15, 2.5),
    ],
  },
  grape: {
    zh: '葡萄', key: 'portrait', cat: 'food', words: ['葡萄', '提子', '水果', '一串葡萄', 'grape'],
    layers: [
      L(rot(ellipse(15.25, 4.5, 3, 1.6), -25, 15.25, 4.5), 'body', { sheen: false }),
      L(pill(11.25, 2.5, 1.75, 6), 'back', { sheen: false }),
      L(join(poly([[6.75, 9.5], [17.25, 9.5], [12, 19.25]], 0), circ(6.75, 9.5, 2.75), circ(12, 9.5, 2.75), circ(17.25, 9.5, 2.75), circ(9.375, 14.25, 2.75), circ(14.625, 14.25, 2.75), circ(12, 19.25, 2.75)), 'back'),
      L(join(circ(6.5, 9.25, 2), circ(11.75, 9.25, 2), circ(17, 9.25, 2), circ(9.125, 14, 2), circ(14.375, 14, 2), circ(11.75, 19, 2)), 'body'),
      glint(5.25, 8.5, 1.5),
    ],
  },
  strawberry: {
    zh: '草莓', key: 'portrait', cat: 'food', words: ['草莓', '莓果', '水果', '甜品', 'strawberry'],
    layers: [
      L(join(ellipse(12, 10.5, 8, 4.5), poly([[4.25, 11], [19.75, 11], [12, 24]], [0, 0, 2.5])), 'body'),
      L(poly([[12, 5.25], [15, 4.5], [18.5, 6.5], [15.5, 8.25], [12, 9.75], [8.5, 8.25], [5.5, 6.5], [9, 4.5]], [1, 0.5, 1, 0.75, 1, 0.75, 1, 0.5]), 'back'),
      L(pill(11.1, 2, 1.8, 5), 'back', { sheen: false }),
      L(join(ellipse(8.25, 12.5, 0.85, 1.3), ellipse(12, 12.25, 0.85, 1.3), ellipse(15.75, 12.5, 0.85, 1.3), ellipse(10.25, 16.25, 0.85, 1.3)), 'paper'),
      glint(5.75, 8.75, 2.5),
    ],
  },
  'ice-pop': {
    zh: '冰棍', key: 'tall', cat: 'food', words: ['冰棍', '冰棒', '雪糕', '冷饮', 'ice pop'],
    layers: [
      L(rr(10.25, 15, 3.5, 7, [0, 0, 1.75, 1.75]), 'back'),
      L(raw(['M', 5, 6.5], ['C', 5, 4, 7, 2, 9.5, 2], ['L', 13, 2], ['C', 13, 5.3, 15.7, 8, 19, 8], ['L', 19, 15], ['C', 19, 16.1, 18.1, 17, 17, 17], ['L', 7, 17], ['C', 5.9, 17, 5, 16.1, 5, 15], ['L', 5, 6.5]), 'body'),
      glint(6.75, 6.5, 4),
    ],
  },
  muffin: {
    zh: '纸杯蛋糕', key: 'portrait', cat: 'food', words: ['纸杯蛋糕', '玛芬', '杯子蛋糕', '甜点', 'muffin'],
    layers: [
      L(poly([[5.5, 13], [18.5, 13], [17, 22], [7, 22]], [0, 0, 2, 2]), 'back'),
      S(line([10, 16.75], [10.25, 19.75]), 'deep'),
      S(line([14, 16.75], [13.75, 19.75]), 'deep'),
      L(join(ellipse(12, 10, 7.5, 4.75), circ(6.5, 12.25, 2.5), circ(12, 12.75, 2.5), circ(17.5, 12.25, 2.5)), 'body'),
      L(circ(12, 4, 2), 'back'),
      glint(7, 8.5, 2.5, false),
    ],
  },
  'salt-shaker': {
    zh: '调料瓶', key: 'tall', cat: 'food', words: ['盐瓶', '胡椒瓶', '调料', '调味', 'salt shaker'],
    layers: [
      L(poly([[6.5, 8], [17.5, 8], [19, 22], [5, 22]], [0, 0, 3.5, 3.5]), 'body'),
      L(rr(6, 2, 12, 6.75, [5, 5, 0.5, 0.5]), 'back'),
      L(join(circ(9.25, 6, 1.1), circ(12, 4.75, 1.1), circ(14.75, 6, 1.1)), 'deep'),
      glint(7.25, 10.5, 4),
    ],
  },
  'chef-hat': {
    zh: '厨师帽', key: 'square', cat: 'food', words: ['厨师帽', '厨师', '厨房', '烹饪', '菜谱', 'chef hat'],
    layers: [
      L(join(circ(7.5, 9.5, 4.5), circ(12, 7.5, 4.5), circ(16.5, 9.5, 4.5), rr(6.5, 9.5, 11, 7, 0)), 'body'),
      L(rr(6.5, 15.75, 11, 5.25, [0, 0, 1.75, 1.75]), 'back'),
      glint(5.25, 8.25, 2.5),
    ],
  },
  noodles: {
    zh: '拉面', key: 'landscape', cat: 'food', words: ['面条', '拉面', '面', '筷子', '汤面', 'noodles'],
    layers: [
      S(join(line([12.5, 9], [19.25, 4.75]), line([15.75, 10.5], [21.25, 7])), 'back', 1.5),
      L(ellipse(12, 12.75, 9.25, 6.25), 'body'),
      L(raw(['M', 2, 13], ['L', 22, 13], ['C', 22, 17.5, 17.5, 20, 12, 20], ['C', 6.5, 20, 2, 17.5, 2, 13]), 'back'),
      S(wave(8.25, 16.25, 9.5, 0.6), 'deep'),
      glint(5.1, 10, 2),
    ],
  },
  soup: {
    zh: '汤', key: 'landscape', cat: 'food', words: ['汤', '一碗汤', '热汤', '晚餐', 'soup'],
    layers: [
      S(join(steam(9.5, 10, 4.875), steam(14.5, 10, 4.875)), 'back', 1.75),
      L(raw(['M', 2, 12.5], ['L', 22, 12.5], ['C', 22, 17.25, 17.5, 20, 12, 20], ['C', 6.5, 20, 2, 17.25, 2, 12.5]), 'back'),
      L(ellipse(12, 12.5, 9.25, 3), 'body'),
      glint(5.5, 11.9, 3, false),
    ],
  },
  salad: {
    zh: '沙拉', key: 'landscape', cat: 'food', words: ['沙拉', '蔬菜沙拉', '轻食', '健康', 'salad'],
    layers: [
      L(join(leaf(6.25, 11, 8.5, 5, -60), leaf(12, 8.5, 9, 6.5, 0), leaf(17.75, 11, 8.5, 5, 60)), 'body'),
      L(raw(['M', 2, 12.5], ['L', 22, 12.5], ['C', 22, 17.25, 17.5, 20, 12, 20], ['C', 6.5, 20, 2, 17.25, 2, 12.5]), 'back'),
      glint(10.75, 6.75, 2.5),
    ],
  },
  pancake: {
    zh: '松饼', key: 'landscape', cat: 'food', words: ['松饼', '煎饼', '薄饼', '早餐', 'pancake'],
    layers: [
      L(pill(2, 17.75, 20, 2.25), 'back'),
      L(pill(3.5, 14.5, 17, 3.75), 'body'),
      L(pill(3, 11.25, 18, 3.75), 'back'),
      L(pill(3.5, 8, 17, 3.75), 'body'),
      L(rr(9.5, 4, 5, 4.5, 1), 'back'),
      glint(5.25, 9.25, 2.5, false),
    ],
  },
  popcorn: {
    zh: '爆米花', key: 'portrait', cat: 'food', words: ['爆米花', '电影', '影院', '零食', 'popcorn'],
    layers: [
      L(join(circ(7, 8, 3), circ(11.25, 5, 3), circ(16.75, 7.25, 3.25), circ(13.5, 8.5, 2.5)), 'body'),
      L(poly([[5, 11], [19, 11], [17, 22], [7, 22]], [0, 0, 2, 2]), 'body'),
      L(join(poly([[9.5, 11], [11.25, 11], [11.4, 22], [10.1, 22]], 0), poly([[14.25, 11], [16, 11], [14.8, 22], [13.5, 22]], 0)), 'back'),
      L(rr(4, 9.5, 16, 2.5, 1.25), 'back'),
      glint(6.5, 13, 3),
    ],
  },
  utensils: {
    zh: '刀叉', key: 'portrait', cat: 'food', words: ['刀叉', '餐具', '餐厅', '用餐', '吃饭', 'utensils'],
    layers: [
      L(join(pill(4, 2, 1.75, 7.5), pill(7.25, 2, 1.75, 7.5), pill(10.5, 2, 1.75, 7.5), rr(4, 7, 8.25, 4, [0, 0, 3, 3]), pill(6.75, 9, 2.75, 13)), 'back'),
      L(join(poly([[14, 2], [15.5, 2], [20, 7.5], [20, 13.5], [14, 13.5]], [1, 2, 2, 0, 0]), pill(14.25, 12, 3.25, 10)), 'body'),
      glint(15.25, 5, 4),
    ],
  },
};
