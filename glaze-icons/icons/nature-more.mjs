import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

// 倾斜一层（釉光跟着物体倾斜时用）
const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });

// 叶片：从 a 到 b 的两头尖的叶子，w 为最宽处的半宽；bend 让叶子向一侧弯（-1..1）。顺时针，可与圆并成一层。
const leafShape = (ax, ay, bx, by, w, bend = 0) => {
  const dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy);
  const nx = -dy / d, ny = dx / d, h = w / 0.75;
  const p = (t, s) => [ax + dx * t + nx * h * s, ay + dy * t + ny * h * s];
  return raw(['M', ax, ay], ['C', ...p(0.2, -1 + bend), ...p(0.8, -1 + bend), bx, by], ['C', ...p(0.8, 1 + bend), ...p(0.2, 1 + bend), ax, ay]);
};

// 圆木：端面圆心 (cx, cy)、半径 r，向 (dx, dy) 方向伸进画面
const logBack = (cx, cy, r, dx, dy) => {
  const d = Math.hypot(dx, dy), nx = -dy / d * r, ny = dx / d * r;
  return join(circ(cx + dx, cy + dy, r), poly([[cx + nx, cy + ny], [cx - nx, cy - ny], [cx + dx - nx, cy + dy - ny], [cx + dx + nx, cy + dy + ny]]));
};

// 麦粒：麦穗一侧的三粒，side 为 -1（左）或 1（右），竖直摆放，用时整体旋转
const grains = (side) => join(...[16.5, 12.75, 9].map((y) => leafShape(12 + side * 0.4, y, 12 + side * 4.4, y - 5, 1.8)));

// 鳞片：上平下尖的盾形，中心 (x, y)，半宽 r，top 为上方两角的圆角
const scale = (x, y, r, top = 0) => poly([[x - r, y - r * 1.2], [x + r, y - r * 1.2], [x + r, y + r * 0.2], [x, y + r * 1.2], [x - r, y + r * 0.2]], [top, top, r * 0.6, r * 0.45, r * 0.6]);

// 樱花花瓣：尖端带缺口，根部在 (cx, cy)，k 为缩放
const petal = (cx, cy, k) => poly([[0, 0], [-3.75, -5.25], [-2.25, -9.5], [0, -7.75], [2.25, -9.5], [3.75, -5.25]].map(([x, y]) => [cx + x * k, cy + y * k]), [0.5, 3, 1.5, 0.5, 1.5, 3].map((r) => r * k));

// 扇贝的一道棱：从铰合点 (12, 19) 出发、朝 a 度方向（0 为正上）张开 half 度，外端落在椭圆上
const shellRib = (a, half) => {
  const end = (deg) => {
    const t = (deg * Math.PI) / 180, dx = Math.sin(t), dy = -Math.cos(t);
    let lo = 0, hi = 20;
    for (let i = 0; i < 40; i++) {
      const m = (lo + hi) / 2, x = 12 + dx * m, y = 19 + dy * m;
      if (((x - 12) / 7.75) ** 2 + ((y - 11.25) / 7.25) ** 2 < 1) lo = m; else hi = m;
    }
    return [12 + dx * lo, 19 + dy * lo];
  };
  return poly([[12, 19], end(a - half), end(a + half)], [0.5, 1.5, 1.5]);
};

// 羽片的一半：从 a 到 b，s 为 -1 或 1 选一侧，w 为最宽处
const vane = (ax, ay, bx, by, w, s) => {
  const dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy);
  const nx = (-dy / d) * s * w * 1.33, ny = (dx / d) * s * w * 1.33;
  return raw(['M', ax, ay], ['C', ax + dx * 0.25 + nx, ay + dy * 0.25 + ny, ax + dx * 0.95 + nx, ay + dy * 0.95 + ny, bx, by], ['L', ax, ay]);
};

// 以 (cx, cy) 为中心缩放后平移
const zoom = (shape, k, dx = 0, dy = 0, cx = 12, cy = 12) => ({
  ...shape,
  subs: shape.subs.map((seg) => seg.map(([c, ...v]) => [c, ...v.map((t, i) => (i % 2 ? cy + (t - cy) * k + dy : cx + (t - cx) * k + dx))])),
});

export default {
  'tree-palm': {
    zh: '棕榈树', key: 'portrait', cat: 'nature', words: ['棕榈树', '椰子树', '热带', '海边', '度假', 'palm tree'],
    layers: [
      L(raw(['M', 11, 8], ['L', 13.25, 8], ['C', 13.5, 13, 14.25, 18, 15.25, 22], ['L', 11, 22], ['C', 10.75, 17, 10.75, 12, 11, 8]), 'back'),
      L(join(
        leafShape(12.25, 7, 4, 13.5, 1.9, 0.9),
        leafShape(12.25, 7, 20, 13.5, 1.9, -0.9),
        leafShape(12.25, 7, 5, 4, 1.9, 0.7),
        leafShape(12.25, 7, 19, 4, 1.9, -0.7),
        leafShape(12.25, 7, 12.25, 2, 1.75),
        circ(12.25, 7.25, 1.75),
      ), 'body'),
      tilt(glint(7.85, 3.65, 2.5, false), 22, 9.1, 4.28),
    ],
  },
  wheat: {
    zh: '麦穗', key: 'square', cat: 'nature', words: ['麦穗', '小麦', '粮食', '丰收', '农业', 'wheat'],
    layers: [
      S(rot(line([12, 23.25], [12, 9]), 45), 'back', 2),
      L(rot(grains(1), 45), 'back'),
      L(rot(join(grains(-1), leafShape(12, 9.5, 12, 1.75, 1.7)), 45), 'body'),
      tilt(glint(11.375, 4.25, 2.5), 45),
    ],
  },
  acorn: {
    zh: '橡果', key: 'tall', cat: 'nature', words: ['橡果', '橡子', '坚果', '秋天', '松鼠', 'acorn'],
    layers: [
      L(raw(['M', 6.5, 10], ['L', 17.5, 10], ['C', 17.5, 16, 15.25, 20.75, 12, 22], ['C', 8.75, 20.75, 6.5, 16, 6.5, 10]), 'body'),
      L(join(rr(5, 5, 14, 6.75, [4, 4, 2, 2]), rr(11, 2, 2, 4, [1, 1, 0, 0])), 'back'),
      glint(8, 13, 3),
    ],
  },
  'flower-lotus': {
    zh: '莲花', key: 'landscape', cat: 'nature', words: ['莲花', '荷花', '瑜伽', '冥想', '禅', 'lotus'],
    layers: [
      L(join(leafShape(12, 19.25, 5.5, 5.75, 3.25, 0.3), leafShape(12, 19.25, 18.5, 5.75, 3.25, -0.3)), 'back'),
      L(join(
        leafShape(12, 19.25, 2.4, 11.5, 2.75, -0.5),
        leafShape(12, 19.25, 21.6, 11.5, 2.75, 0.5),
        leafShape(12, 19.5, 12, 4, 3.5),
      ), 'body'),
      glint(10, 9, 3),
    ],
  },
  sunflower: {
    zh: '向日葵', key: 'circle', cat: 'nature', words: ['向日葵', '葵花', '太阳花', '夏天', 'sunflower'],
    layers: [
      L(join(...Array.from({ length: 8 }, (_, i) => rot(leafShape(12, 8, 12, 2.6, 2.2), i * 45 + 22.5))), 'back'),
      L(join(...Array.from({ length: 8 }, (_, i) => rot(leafShape(12, 8, 12, 2, 2.4), i * 45))), 'body'),
      L(circ(12, 12, 5), 'back'),
      L(circ(12, 12, 2.75), 'deep'),
      glint(11.375, 3.6, 2.5),
    ],
  },
  bamboo: {
    zh: '竹子', key: 'tall', cat: 'nature', words: ['竹子', '竹林', '熊猫', '中国风', 'bamboo'],
    layers: [
      L(join(rr(13, 8, 3.5, 14, [1.5, 1.5, 0, 0]), leafShape(14.75, 10, 19, 3.5, 1.75, -0.3)), 'back'),
      L(join(pill(12.25, 14.5, 5, 1.75)), 'body'),
      L(rr(6.5, 2, 4, 20, [1.75, 1.75, 0, 0]), 'body'),
      L(join(pill(5.5, 8, 6, 2), pill(5.5, 15, 6, 2)), 'back'),
      glint(7.5, 3.75, 3),
    ],
  },
  'maple-leaf': {
    zh: '枫叶', key: 'square', cat: 'nature', words: ['枫叶', '秋天', '红叶', '落叶', '加拿大', 'maple leaf'],
    layers: [
      S(line([12, 15], [12, 19.9]), 'back', 2.25),
      L(poly([
        [12, 2.4], [14.25, 7.25], [16.75, 6.25], [16.25, 10.25], [21, 8.25], [19.75, 12.25], [21, 13.25],
        [16, 16.25], [16.75, 17.75], [12, 16.5],
        [7.25, 17.75], [8, 16.25], [3, 13.25], [4.25, 12.25], [3, 8.25], [7.75, 10.25], [7.25, 6.25], [9.75, 7.25],
      ], [0.6, 0.5, 0.6, 0.5, 0.6, 0.5, 0.6, 0.5, 0.6, 0.5, 0.6, 0.5, 0.6, 0.5, 0.6, 0.5, 0.6, 0.5]), 'body'),
      S(line([12, 14], [12, 8.5]), 'deep'),
      glint(9, 9.25, 3),
    ],
  },
  'pine-cone': {
    zh: '松果', key: 'tall', cat: 'nature', words: ['松果', '松塔', '秋天', '森林', 'pine cone'],
    layers: [
      L(rr(11, 2, 2, 4.5, [1, 1, 0, 0]), 'back', { sheen: false }),
      L(scale(12, 18.75, 3), 'back'),
      L(join(scale(9.5, 14.5, 2.6), scale(14.5, 14.5, 2.6)), 'body'),
      L(join(scale(7.4, 10.5, 2.4), scale(12, 10.5, 2.4), scale(16.6, 10.5, 2.4)), 'back'),
      L(join(scale(9.75, 6.75, 2.4, 1.75), scale(14.25, 6.75, 2.4, 1.75)), 'body'),
      glint(8.5, 4.75, 2, false),
    ],
  },
  'cherry-blossom': {
    zh: '樱花', key: 'circle', cat: 'nature', words: ['樱花', '春天', '花', '日本', '赏花', 'cherry blossom'],
    layers: [
      L(join(...[0, 72, 144, 216, 288].map((a) => rot(petal(12, 12.3, 1.14), a, 12, 12.3))), 'body'),
      L(circ(12, 12.3, 3), 'back'),
      glint(9.25, 5.25, 2.25),
    ],
  },
  firewood: {
    zh: '木柴', key: 'landscape', cat: 'nature', words: ['木柴', '柴火', '木头', '篝火', '取暖', 'firewood'],
    layers: [
      L(logBack(5.25, 16.75, 3.25, 5, -2.75), 'back'),
      L(circ(5.25, 16.75, 3.25), 'body'),
      L(logBack(13.25, 16.75, 3.25, 5, -2.75), 'back'),
      L(circ(13.25, 16.75, 3.25), 'body'),
      L(logBack(9.25, 9.75, 3.25, 5, -2.75), 'back'),
      L(circ(9.25, 9.75, 3.25), 'body'),
      glint(6.75, 8.5, 2),
    ],
  },
  stone: {
    zh: '石头', key: 'wide', cat: 'nature', words: ['石头', '岩石', '矿石', '石块', 'stone'],
    layers: [
      L(poly([[2, 19], [3, 12.5], [7, 7.25], [12, 5], [17.5, 6.5], [21, 11], [21.5, 15]], [1.25, 3, 2.5, 3, 3, 3, 0]), 'back'),
      L(poly([[2, 19], [3, 12.5], [7, 7.25], [12, 5], [12.5, 11], [16, 19]], [1.25, 3, 2.5, 3, 2, 0]), 'body'),
      L(ellipse(18.5, 16.25, 3.5, 2.75), 'body'),
      glint(5, 11.5, 3),
    ],
  },
  island: {
    zh: '小岛', key: 'landscape', cat: 'nature', words: ['小岛', '海岛', '度假', '热带', '海边', 'island'],
    layers: [
      L(raw(['M', 3, 18], ['C', 4.5, 14, 8, 12.5, 12, 12.5], ['C', 16, 12.5, 19.5, 14, 21, 18]), 'body'),
      L(raw(['M', 11.25, 13.5], ['C', 11.25, 11, 11.75, 9.25, 12.75, 8], ['L', 14.75, 8.5], ['C', 13.75, 10, 13.25, 12, 13.25, 13.5]), 'back'),
      L(join(
        leafShape(13.75, 8, 7, 10.75, 1.9, 0.5),
        leafShape(13.75, 8, 20.5, 10.75, 1.9, -0.5),
        leafShape(13.75, 8, 9, 4.5, 1.75, 0.5),
        leafShape(13.75, 8, 18.5, 4.5, 1.75, -0.5),
        leafShape(13.75, 8, 13.75, 4, 1.5),
        circ(13.75, 8, 2),
      ), 'body'),
      L(pill(2, 17.25, 20, 2.75), 'back'),
      glint(6.5, 15.25, 2, false),
    ],
  },
  desert: {
    zh: '沙漠', key: 'landscape', cat: 'nature', words: ['沙漠', '沙丘', '仙人掌', '干旱', '戈壁', 'desert'],
    layers: [
      L(circ(6.5, 7.5, 3.25), 'body'),
      L(raw(['M', 2, 20], ['L', 2, 14.5], ['C', 4.5, 13, 7.5, 12.5, 10, 13.25], ['C', 14, 14.5, 17.5, 17, 19, 20]), 'back'),
      L(join(
        pill(15.75, 5, 2.75, 10.5),
        pill(12.25, 7.5, 2, 5), rr(12.25, 10.25, 4.5, 2.25, [0, 0, 1.1, 1.1]),
        pill(20, 6.75, 2, 4.75), rr(17.5, 9.25, 4.5, 2.25, [0, 0, 1.1, 1.1]),
      ), 'back'),
      L(raw(['M', 6, 20], ['C', 9, 16, 13.5, 14, 17.5, 14], ['C', 19.25, 14, 20.75, 14.25, 22, 14.75], ['L', 22, 20]), 'body'),
      glint(11.5, 17.25, 3, false),
    ],
  },
  shell: {
    zh: '贝壳', key: 'square', cat: 'nature', words: ['贝壳', '扇贝', '海边', '沙滩', '海鲜', 'shell'],
    layers: [
      L(join(ellipse(12, 11.25, 9, 8.25), rr(6.5, 17.5, 11, 3.5, [1, 1, 1.5, 1.5])), 'back'),
      L(join(...[-56, -28, 0, 28, 56].map((a) => shellRib(a, a ? 8 : 9))), 'body'),
      glint(11.375, 5.25, 3),
    ],
  },
  feather: {
    zh: '羽毛', key: 'square', cat: 'nature', words: ['羽毛', '鹅毛', '轻盈', '写作', 'feather'],
    layers: [
      S(zoom(rot(line([12, 21.25], [12, 15]), 45), 1.2, 0.25, -0.2), 'back', 2),
      L(zoom(rot(raw(['M', 12, 2.5], ['C', 14.25, 3.75, 15.75, 6.5, 15.75, 10], ['C', 15.75, 13.5, 14.25, 15.75, 12, 16.75]), 45), 1.2, 0.25, -0.2), 'back'),
      L(zoom(rot(raw(['M', 12, 18.5], ['C', 9.25, 17.5, 7.5, 15.5, 7.5, 13], ['L', 10.25, 11.75], ['L', 7.5, 10.25], ['C', 7.5, 6.5, 9.5, 3.75, 12, 2.5]), 45), 1.2, 0.25, -0.2), 'body'),
      { ...glint(0, 0, 3), shape: zoom(rot(glint(9.5, 5, 3).shape, 45), 1.2, 0.25, -0.2) },
    ],
  },
  rose: {
    zh: '玫瑰', key: 'portrait', cat: 'nature', words: ['玫瑰', '玫瑰花', '鲜花', '爱情', '情人节', 'rose'],
    layers: [
      S(line([12, 15], [12, 20.85]), 'back', 2.25),
      L(leafShape(12.5, 20.25, 19.5, 18, 1.9, -0.3), 'body'),
      L(join(circ(12, 6.75, 4.75), rot(ellipse(7, 8.75, 2.75, 4.25), -25, 7, 8.75), rot(ellipse(17, 8.75, 2.75, 4.25), 25, 17, 8.75)), 'back'),
      S(arc(12, 7.25, 2.5, 200, 340), 'body', 1.75),
      L(raw(['M', 5.5, 9], ['C', 7.5, 10.25, 9.75, 10.5, 12, 9.75], ['C', 14.25, 10.5, 16.5, 10.25, 18.5, 9], ['C', 18.5, 13.25, 15.75, 16, 12, 16], ['C', 8.25, 16, 5.5, 13.25, 5.5, 9]), 'body'),
      glint(7.25, 11, 2.5),
    ],
  },
  bird: {
    zh: '小鸟', key: 'wide', cat: 'animals', words: ['鸟', '小鸟', '麻雀', '飞鸟', 'bird'],
    layers: [
      L(join(poly([[9, 13], [2, 19.6], [6.5, 11.5]], [0.5, 0.6, 0.5]), poly([[18.75, 7], [22.25, 9], [18.75, 10.75]], [0.5, 0.6, 0.5])), 'back'),
      L(join(rot(ellipse(11.25, 13.25, 7, 4.75), -20, 11.25, 13.25), circ(16, 8.75, 3.75)), 'body'),
      L(rot(leafShape(15.5, 12.5, 6.5, 14.75, 2, -0.5), 0), 'back'),
      L(circ(17, 8, 1.1), 'deep'),
      tilt(glint(6.5, 11.5, 2.5, false), -20, 7.75, 12.1),
    ],
  },
  horse: {
    zh: '马', key: 'tall', cat: 'animals', words: ['马', '骏马', '马匹', '骑马', 'horse'],
    layers: [
      L(join(poly([[7.5, 8], [4.5, 1.5], [11, 5.25]], [0.75, 0.75, 0.75]), poly([[13, 5.25], [19.5, 1.5], [16.5, 8]], [0.75, 0.75, 0.75])), 'back'),
      L(poly([[6.75, 4.5], [17.25, 4.5], [15.5, 17], [8.5, 17]], [3.5, 3.5, 0, 0]), 'body'),
      L(rr(8.5, 15, 7, 7, [2.5, 2.5, 3.5, 3.5]), 'back'),
      L(raw(['M', 9, 4.75], ['C', 10.5, 3.25, 13.5, 3, 15.5, 4.5], ['C', 14.5, 6.75, 12.75, 8.5, 10.5, 9.25], ['C', 10.75, 7.75, 10.25, 6, 9, 4.75]), 'back'),
      L(rr(11.25, 10, 1.75, 5.5, 0.875), 'paper'),
      L(join(circ(9.25, 10.75, 1.1), circ(14.75, 10.75, 1.1)), 'deep'),
      glint(8, 6.25, 2),
    ],
  },
  cow: {
    zh: '牛', key: 'landscape', cat: 'animals', words: ['牛', '奶牛', '黄牛', '牧场', 'cow'],
    layers: [
      L(join(leafShape(8.5, 7.5, 5.5, 4, 1.25, 0.5), leafShape(15.5, 7.5, 18.5, 4, 1.25, -0.5)), 'back'),
      L(join(rot(ellipse(5, 10.25, 3, 1.6), 15, 5, 10.25), rot(ellipse(19, 10.25, 3, 1.6), -15, 19, 10.25)), 'back'),
      L(rr(6.5, 5.5, 11, 11, 4.5), 'body'),
      L(rr(5.5, 13.5, 13, 6.5, 3.25), 'back'),
      L(join(circ(9.25, 10, 1.1), circ(14.75, 10, 1.1), circ(9.5, 16.75, 1.1), circ(14.5, 16.75, 1.1)), 'deep'),
      glint(8, 7, 2.5, false),
    ],
  },
  pig: {
    zh: '猪', key: 'landscape', cat: 'animals', words: ['猪', '小猪', '猪猪', '存钱', '生肖', 'pig'],
    layers: [
      L(join(poly([[2.75, 3.25], [10, 6.5], [5, 11]], [1.5, 0.75, 0.75]), poly([[14, 6.5], [21.25, 3.25], [19, 11]], [0.75, 1.5, 0.75])), 'back'),
      L(ellipse(12, 13, 9.5, 7), 'body'),
      L(ellipse(12, 15.25, 4, 2.75), 'back'),
      L(join(pill(9.9, 14.05, 1.6, 2.4), pill(12.5, 14.05, 1.6, 2.4), circ(8.25, 10.75, 1.1), circ(15.75, 10.75, 1.1)), 'deep'),
      tilt(glint(4.25, 11.5, 2.5), 15, 4.9, 12.75),
    ],
  },
  sheep: {
    zh: '羊', key: 'landscape', cat: 'animals', words: ['羊', '绵羊', '小羊', '羊毛', '生肖', 'sheep'],
    layers: [
      L(join(rot(ellipse(4.75, 11.5, 2.75, 1.5), 20, 4.75, 11.5), rot(ellipse(19.25, 11.5, 2.75, 1.5), -20, 19.25, 11.5)), 'back'),
      L(join(circ(8.25, 7.5, 3.25), circ(12, 7, 3), circ(15.75, 7.5, 3.25), circ(6.75, 11.25, 3.25), circ(17.25, 11.25, 3.25), circ(8.5, 14.5, 3), circ(15.5, 14.5, 3), rr(7, 7, 10, 9, 0)), 'body'),
      L(rr(7.75, 9.5, 8.5, 10.5, 4.25), 'back'),
      L(join(circ(10.5, 9.5, 2), circ(13.5, 9.5, 2)), 'body'),
      L(join(circ(9.9, 14, 1.1), circ(14.1, 14, 1.1)), 'deep'),
      glint(6.75, 6, 2.5, false),
    ],
  },
  chicken: {
    zh: '鸡', key: 'square', cat: 'animals', words: ['鸡', '母鸡', '公鸡', '小鸡', '生肖', 'chicken'],
    layers: [
      L(join(
        leafShape(8, 13, 3.5, 3.5, 1.9, 0.3), leafShape(8.5, 13.5, 3, 9.25, 1.9, 0.2),
        circ(12.6, 5, 1.6), circ(15, 4.4, 1.6), circ(17.25, 5.25, 1.5),
        poly([[18, 7], [21.5, 8.5], [18, 10]], [0.5, 0.6, 0.5]),
        ellipse(18, 11.25, 1.5, 2),
      ), 'back'),
      L(join(ellipse(11, 15, 7, 6), circ(14.75, 8.25, 3.75)), 'body'),
      L(leafShape(15.25, 15, 7.5, 14, 2.25, -0.4), 'back'),
      L(circ(15.5, 7.5, 1.1), 'deep'),
      glint(5.75, 14.75, 2.5),
    ],
  },
  duck: {
    zh: '鸭子', key: 'wide', cat: 'animals', words: ['鸭子', '小黄鸭', '鸭', '水禽', 'duck'],
    layers: [
      L(pill(17.5, 8.25, 4.5, 2.5), 'back'),
      L(join(
        raw(['M', 2.5, 11.5], ['C', 5, 12.5, 7, 12.75, 10, 12.75], ['L', 16, 12.75], ['C', 19.5, 12.75, 21, 14.5, 21, 16], ['C', 21, 18, 19, 19, 16.5, 19], ['L', 8, 19], ['C', 4.5, 19, 2.5, 15.5, 2.5, 11.5]),
        circ(15.25, 8.75, 3.75), rr(12.5, 9, 5.5, 5, 0),
      ), 'body'),
      L(leafShape(17, 15.5, 9.5, 14.25, 2, -0.4), 'back'),
      L(circ(16, 7.75, 1.1), 'deep'),
      glint(4.75, 14.25, 3, false),
    ],
  },
  elephant: {
    zh: '大象', key: 'landscape', cat: 'animals', words: ['大象', '象', '动物园', '非洲', 'elephant'],
    layers: [
      L(join(ellipse(5.75, 10.5, 3.75, 5.5), ellipse(18.25, 10.5, 3.75, 5.5)), 'back'),
      L(join(ellipse(12, 9.5, 6.25, 5.5), rr(10, 11, 4, 9, [0, 0, 2, 2])), 'body'),
      L(join(circ(9.5, 9.25, 1.1), circ(14.5, 9.25, 1.1)), 'deep'),
      tilt(glint(7.5, 5.75, 2.5, false), -30, 8.75, 6.4),
    ],
  },
  panda: {
    zh: '熊猫', key: 'landscape', cat: 'animals', words: ['熊猫', '大熊猫', '国宝', '竹子', 'panda'],
    layers: [
      L(join(circ(6, 6.75, 2.75), circ(18, 6.75, 2.75)), 'back'),
      L(ellipse(12, 13, 9.5, 7), 'body'),
      L(join(rot(ellipse(8.25, 12.75, 2.25, 3), 35, 8.25, 12.75), rot(ellipse(15.75, 12.75, 2.25, 3), -35, 15.75, 12.75)), 'back'),
      L(join(circ(8.5, 12.25, 1.1), circ(15.5, 12.25, 1.1)), 'paper'),
      L(ellipse(12, 16.5, 1.6, 1.15), 'deep'),
      tilt(glint(4.6, 11, 2.5), 15, 5.2, 12.25),
    ],
  },
  bear: {
    zh: '熊', key: 'landscape', cat: 'animals', words: ['熊', '狗熊', '小熊', '泰迪熊', 'bear'],
    layers: [
      L(join(circ(5.5, 7, 3), circ(18.5, 7, 3)), 'back'),
      L(ellipse(12, 13, 8.75, 7), 'body'),
      L(ellipse(12, 16.25, 3.75, 2.75), 'paper'),
      L(join(circ(8.5, 11.25, 1.1), circ(15.5, 11.25, 1.1), ellipse(12, 15, 1.6, 1.15)), 'deep'),
      tilt(glint(5, 8.375, 2.5, false), -35, 6.25, 9),
    ],
  },
  fox: {
    zh: '狐狸', key: 'landscape', cat: 'animals', words: ['狐狸', '小狐狸', '狡猾', '森林', 'fox'],
    layers: [
      L(join(poly([[2, 3.5], [10, 7.5], [5.25, 11.5]], [0.5, 0.5, 0.5]), poly([[14, 7.5], [22, 3.5], [18.75, 11.5]], [0.5, 0.5, 0.5])), 'back'),
      L(poly([[2, 9.25], [12, 6.25], [22, 9.25], [12, 21]], [2, 3, 2, 2]), 'body'),
      L(join(circ(8.25, 11.5, 1.1), circ(15.75, 11.5, 1.1), ellipse(12, 16.75, 1.6, 1.15)), 'deep'),
      glint(4.75, 9.25, 2),
    ],
  },
  owl: {
    zh: '猫头鹰', key: 'tall', cat: 'animals', words: ['猫头鹰', '夜猫子', '智慧', '夜晚', 'owl'],
    layers: [
      L(join(rr(5, 5, 14, 17, [3, 3, 7, 7]), poly([[5, 2], [10.5, 5.25], [5, 8.5]], [0.75, 0.5, 0]), poly([[13.5, 5.25], [19, 2], [19, 8.5]], [0.5, 0.75, 0])), 'body'),
      L(join(rot(ellipse(6.75, 16.5, 1.5, 4), 10, 6.75, 16.5), rot(ellipse(17.25, 16.5, 1.5, 4), -10, 17.25, 16.5)), 'back'),
      L(join(circ(9.25, 10.5, 2.75), circ(14.75, 10.5, 2.75)), 'paper'),
      L(join(circ(9.5, 10.75, 1.2), circ(14.5, 10.75, 1.2)), 'deep'),
      L(poly([[10.75, 13.5], [13.25, 13.5], [12, 16]], [0.5, 0.5, 0.5]), 'back'),
      glint(10.75, 5.75, 2.5, false),
    ],
  },
  penguin: {
    zh: '企鹅', key: 'tall', cat: 'animals', words: ['企鹅', '南极', '冰雪', '海鸟', 'penguin'],
    layers: [
      L(join(
        rot(ellipse(7.25, 13.5, 1.75, 4.5), 20, 7.25, 13.5), rot(ellipse(16.75, 13.5, 1.75, 4.5), -20, 16.75, 13.5),
        pill(7.75, 19.5, 3.75, 2.5), pill(12.5, 19.5, 3.75, 2.5),
      ), 'back'),
      L(raw(['M', 12, 2], ['C', 15.75, 2, 17.5, 5.5, 17.5, 10], ['L', 17.5, 15], ['C', 17.5, 18.5, 15, 21, 12, 21], ['C', 9, 21, 6.5, 18.5, 6.5, 15], ['L', 6.5, 10], ['C', 6.5, 5.5, 8.25, 2, 12, 2]), 'body'),
      L(ellipse(12, 15.25, 3.75, 5), 'paper'),
      L(poly([[10.75, 8.75], [13.25, 8.75], [12, 10.5]], [0.5, 0.5, 0.5]), 'back'),
      L(join(circ(9.75, 7.5, 1.1), circ(14.25, 7.5, 1.1)), 'deep'),
      glint(8.75, 4.25, 2.5, false),
    ],
  },
  tiger: {
    zh: '老虎', key: 'landscape', cat: 'animals', words: ['老虎', '虎', '猛兽', '生肖', 'tiger'],
    layers: [
      L(join(circ(5.5, 6.75, 2.75), circ(18.5, 6.75, 2.75)), 'back'),
      L(ellipse(12, 12.75, 9.5, 7.25), 'body'),
      L(join(
        poly([[10.75, 5.25], [13.25, 5.25], [12, 9.25]], [0.25, 0.25, 0.5]),
        poly([[2.25, 11.25], [6.5, 12.5], [2.25, 13.75]], [0.25, 0.5, 0.25]),
        poly([[17.5, 12.5], [21.75, 11.25], [21.75, 13.75]], [0.5, 0.25, 0.25]),
      ), 'back'),
      L(ellipse(12, 16.5, 4, 2.75), 'paper'),
      L(join(circ(8.5, 11, 1.1), circ(15.5, 11, 1.1), ellipse(12, 15.25, 1.6, 1.15)), 'deep'),
      glint(6, 7.75, 2, false),
    ],
  },
};
