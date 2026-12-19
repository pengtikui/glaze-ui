import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

// 倾斜一层（釉光跟着物体倾斜时用）
const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });

// 云：整套天气图标共用的云朵。基准外框 20×14，(ox, oy) 为左上角，k 为缩放。
// puff 是右上方靠后的那团，main 是左边的大团加底座。
const cloud = (ox, oy, k = 1) => {
  const p = (x, y) => [ox + x * k, oy + y * k];
  const c = (x, y, r) => circ(...p(x, y), r * k);
  return {
    puff: c(14.5, 5, 5),
    main: join(c(8, 6.5, 5.5), pill(...p(0, 7), 20 * k, 7 * k)),
    get all() { return join(this.puff, this.main); },
  };
};

// 太阳：圆盘加一圈光芒。rays 的 rIn..rOut 包含胶囊的圆头。
// 光芒是一圈尖头朝外的圆角三角形，w 为底边宽。
const sunRays = (cx, cy, rIn, rOut, w, n = 8, start = 0) =>
  join(...Array.from({ length: n }, (_, i) => rot(poly([[cx + rIn, cy - w / 2], [cx + rOut, cy], [cx + rIn, cy + w / 2]], [0.6, 0.6, 0.6]), start + (360 / n) * i, cx, cy)));

// 彩虹的一条：外半径 ro、内半径 ri 的半环，两脚平直落到 y = foot。
const band = (cx, cy, ro, ri, foot) => raw(
  ['M', cx - ro, foot], ['L', cx - ro, cy], ...arc(cx, cy, ro, 180, 360).subs[0].slice(1),
  ['L', cx + ro, foot], ['L', cx + ri, foot], ['L', cx + ri, cy], ...arc(cx, cy, ri, 360, 180).subs[0].slice(1),
  ['L', cx - ri, foot],
);

// 月牙：大圆 (cx, cy, R) 减去小圆 (x2, y2, r)，返回自由轮廓。
const crescent = (cx, cy, R, x2, y2, r) => {
  const dx = x2 - cx, dy = y2 - cy, d = Math.hypot(dx, dy);
  const phi = Math.atan2(dy, dx) * 180 / Math.PI;
  const alpha = Math.acos((R * R - r * r + d * d) / (2 * d * R)) * 180 / Math.PI;
  const a0 = phi + alpha, a1 = phi + 360 - alpha;
  const pt = (a) => [cx + R * Math.cos(a * Math.PI / 180), cy + R * Math.sin(a * Math.PI / 180)];
  const ang = (q) => Math.atan2(q[1] - y2, q[0] - x2) * 180 / Math.PI;
  const s = ang(pt(a1)), e = ang(pt(a0)), m = phi + 180;
  const norm = (v) => ((v % 360) + 360) % 360;
  const sw = norm(e - s);
  const end = norm(m - s) < sw ? s + sw : s - (360 - sw);
  const outer = arc(cx, cy, R, a0, a1).subs[0];
  const inner = arc(x2, y2, r, s, end).subs[0].slice(1);
  return raw(...outer, ...inner);
};

// 水滴：尖头朝上，底部是半径 r 的圆。
const drop = (cx, top, bottom, r) => {
  const cy = bottom - r, k = 0.5523 * r, h = cy - top;
  return raw(
    ['M', cx, top],
    ['C', cx + r * 0.3, top + h * 0.35, cx + r, cy - r * 0.75, cx + r, cy],
    ['C', cx + r, cy + k, cx + k, cy + r, cx, cy + r],
    ['C', cx - k, cy + r, cx - r, cy + k, cx - r, cy],
    ['C', cx - r, cy - r * 0.75, cx - r * 0.3, top + h * 0.35, cx, top],
  );
};

// 雨丝：斜的胶囊，上端藏在云后
const streak = (x, y, len) => rot(pill(x, y, 2.25, len), 18, x + 1.125, y + len / 2);

// 闪电
const bolt = (dx = 0, dy = 0, k = 1) => poly(
  [[10.75, 2], [17, 2], [13.5, 9.25], [18.5, 9.25], [8.25, 22.75], [9.75, 12.75], [4.25, 12.75]].map(([x, y]) => [12 + (x - 12) * k + dx, 12 + (y - 12) * k + dy]),
  [1, 1, 0.5, 1, 0.5, 0.5, 1],
);

const C = cloud(3.5, 3, 0.85); // 带雨、雪、雷的云：17×11.9，y 3..14.9
const Cg = (deg = -40) => tilt(glint(6.6, 7.25, 2.25, false), deg, 7.7, 7.85);

export default {
  cloud: {
    zh: '云', key: 'wide', cat: 'weather', words: ['云', '多云', '阴天', '云端', '云存储', 'cloud'],
    layers: [
      L(cloud(2, 5).puff, 'back'),
      L(cloud(2, 5).main, 'body'),
      tilt(glint(6.25, 9.5, 2.75, false), -40, 7.6, 10.1),
    ],
  },
  'cloud-rain': {
    zh: '雨', key: 'square', cat: 'weather', words: ['雨', '下雨', '阵雨', '雨天', 'rain'],
    layers: [
      L(join(streak(6.75, 11, 10), streak(11.25, 11, 10), streak(15.75, 11, 8.5)), 'back'),
      L(C.puff, 'back'),
      L(C.main, 'body'),
      Cg(),
    ],
  },
  'cloud-snow': {
    zh: '雪', key: 'square', cat: 'weather', words: ['雪', '下雪', '小雪', '雪天', 'snow'],
    layers: [
      L(C.puff, 'back'),
      L(C.main, 'body'),
      L(join(circ(4.5, 17.6, 1.2), circ(10.5, 17.6, 1.2), circ(16.5, 17.6, 1.2), circ(7.5, 20.3, 1.2), circ(13.5, 20.3, 1.2), circ(19.5, 20.3, 1.2)), 'back'),
      Cg(),
    ],
  },
  'cloud-lightning': {
    zh: '雷阵雨', key: 'square', cat: 'weather', words: ['雷', '打雷', '雷暴', '雷阵雨', 'thunderstorm'],
    layers: [
      L(C.puff, 'back'),
      L(C.main, 'body'),
      L(poly([[11, 10.5], [16.5, 10.5], [14.25, 14.5], [17.25, 14.5], [10, 21.5], [11.25, 16.75], [8.25, 16.75]], [1, 1, 0.5, 1, 0.75, 0.5, 1]), 'back'),
      Cg(),
    ],
  },
  'cloud-fog': {
    zh: '雾', key: 'square', cat: 'weather', words: ['雾', '大雾', '雾霾', '霾', 'fog'],
    layers: [
      L(cloud(4, 3, 0.8).puff, 'back'),
      L(cloud(4, 3, 0.8).main, 'body'),
      L(join(pill(3, 15.7, 13.5, 2), pill(7.5, 19.2, 13.5, 2)), 'back'),
      tilt(glint(6.9, 7.2, 2.25, false), -40, 8, 7.8),
    ],
  },
  'cloud-sun': {
    zh: '多云', key: 'square', cat: 'weather', words: ['多云', '晴转多云', '少云', '天气', 'partly cloudy'],
    layers: [
      L(join(circ(14.5, 9.5, 3.5), sunRays(14.5, 9.5, 4.75, 7.25, 3, 8, 22.5)), 'back'),
      L(cloud(3, 10.5, 0.75).all, 'body'),
      tilt(glint(6, 14, 2.25, false), -40, 7.1, 14.6),
    ],
  },
  'cloud-moon': {
    zh: '夜间多云', key: 'square', cat: 'weather', words: ['夜间多云', '多云', '夜晚', '月亮', 'cloudy night'],
    layers: [
      L(crescent(15.25, 8.75, 5.75, 19, 6.5, 4.5), 'back'),
      L(cloud(3, 10.5, 0.75).all, 'body'),
      tilt(glint(6, 14, 2.25, false), -40, 7.1, 14.6),
    ],
  },
  'cloud-sun-rain': {
    zh: '晴转阵雨', key: 'square', cat: 'weather', words: ['阵雨', '晴转雨', '太阳雨', '时晴时雨', 'showers'],
    layers: [
      L(join(circ(15.25, 8.75, 3), sunRays(15.25, 8.75, 4.25, 5.75, 2.5)), 'back'),
      L(join(streak(6, 12, 9), streak(10.5, 12, 9), streak(15, 12, 7.5)), 'back'),
      L(cloud(3, 7.25, 0.7).all, 'body'),
      tilt(glint(5.75, 10.5, 2, false), -40, 6.75, 11.1),
    ],
  },
  sun: {
    zh: '太阳', key: 'circle', cat: 'weather', words: ['太阳', '晴天', '晴', '白天', '亮色', 'sun'],
    layers: [
      L(sunRays(12, 12, 6.75, 10, 3.75), 'back'),
      L(circ(12, 12, 5.25), 'body'),
      tilt(glint(8.25, 9.25, 2.5, false), -45, 9.5, 9.9),
    ],
  },
  sunrise: {
    zh: '日出', key: 'square', cat: 'weather', words: ['日出', '清晨', '早上', '黎明', 'sunrise'],
    layers: [
      L(join(poly([[12, 3], [16, 7.25], [8, 7.25]], [0.75, 0.75, 0.75]), rr(10.75, 6.5, 2.5, 3.5, [0, 0, 1.25, 1.25]),
        ...[-150, -120, -60, -30].map((a) => sunRays(12, 18.5, 6.5, 10, 3.5, 1, a))), 'back'),
      L(raw(...arc(12, 18.5, 5, 180, 360).subs[0]), 'body'),
      L(pill(3, 18.5, 18, 2.5), 'back'),
      tilt(glint(8.5, 15.75, 2, false), -40, 9.5, 16.4),
    ],
  },
  sunset: {
    zh: '日落', key: 'square', cat: 'weather', words: ['日落', '傍晚', '黄昏', '夕阳', 'sunset'],
    layers: [
      L(join(poly([[8, 6.25], [16, 6.25], [12, 10.5]], [0.75, 0.75, 0.75]), rr(10.75, 3, 2.5, 4, [1.25, 1.25, 0, 0]),
        ...[-150, -120, -60, -30].map((a) => sunRays(12, 18.5, 6.5, 10, 3.5, 1, a))), 'back'),
      L(raw(...arc(12, 18.5, 5, 180, 360).subs[0]), 'body'),
      L(pill(3, 18.5, 18, 2.5), 'back'),
      tilt(glint(8.5, 15.75, 2, false), -40, 9.5, 16.4),
    ],
  },
  moon: {
    zh: '月亮', key: 'circle', cat: 'weather', words: ['月亮', '夜晚', '月牙', '深色', '睡眠', 'moon'],
    layers: [
      L(crescent(12, 12, 10, 17.5, 7, 8), 'body'),
      L(join(circ(7, 14, 1.4), circ(11.5, 17.75, 1.1)), 'back'),
      glint(4.75, 8.5, 3),
    ],
  },
  'moon-star': {
    zh: '晴夜', key: 'circle', cat: 'weather', words: ['晴夜', '夜晚', '星星', '做梦', '睡觉', 'clear night'],
    layers: [
      L(join(
        poly([[16.5, 3], [17.75, 5.75], [20.5, 7], [17.75, 8.25], [16.5, 11], [15.25, 8.25], [12.5, 7], [15.25, 5.75]], [0.5, 0.25, 0.5, 0.25, 0.5, 0.25, 0.5, 0.25])), 'back'),
      L(crescent(12, 12, 10, 17.5, 7, 8), 'body'),
      glint(4.75, 8.5, 3),
    ],
  },
  droplet: {
    zh: '水滴', key: 'tall', cat: 'weather', words: ['水滴', '水', '湿度', '液体', 'water drop'],
    layers: [
      L(drop(12, 2, 22, 7), 'back'),
      L(drop(11, 2.9, 20.5, 6), 'body'),
      glint(7.5, 13, 3.5),
    ],
  },
  droplets: {
    zh: '水珠', key: 'square', cat: 'weather', words: ['水珠', '水滴', '湿度', '露水', 'droplets'],
    layers: [
      L(drop(17, 3, 13, 4), 'back'),
      L(drop(9.5, 6, 21, 6.5), 'body'),
      glint(5.5, 13.25, 3),
    ],
  },
  thermometer: {
    zh: '温度计', key: 'tall', cat: 'weather', words: ['温度', '气温', '温度计', '高温', 'thermometer'],
    layers: [
      L(join(pill(14.75, 4.5, 4.25, 2.25), pill(14.75, 8.25, 2.75, 2.25), pill(14.75, 12, 4.25, 2.25)), 'back'),
      L(pill(6.5, 2, 6, 15), 'body'),
      L(circ(9.5, 17.5, 4.5), 'back'),
      L(rr(8.25, 7.5, 2.5, 8, [1.25, 1.25, 0, 0]), 'back'),
      glint(7.6, 4.25, 2.5),
    ],
  },
  rainbow: {
    zh: '彩虹', key: 'wide', cat: 'weather', words: ['彩虹', '雨后', '多彩', '骄傲', 'rainbow'],
    layers: [
      L(band(12, 15, 10, 7.5, 19), 'body'),
      L(band(12, 15, 7.5, 5.25, 19), 'back'),
      L(band(12, 15, 5.25, 3, 19), 'body'),
      tilt(glint(4.5, 9.5, 2.5, false), -50, 5.75, 10.1),
    ],
  },
  snowflake: {
    zh: '雪花', key: 'portrait', cat: 'weather', words: ['雪花', '冬天', '寒冷', '冷冻', '霜', 'snowflake'],
    layers: [
      S(join(...[0, 60, 120, 180, 240, 300].map((a) => rot(line([10, 5], [12, 7], [14, 5]), a, 12, 12))), 'back', 2),
      L(join(pill(10.5, 2, 3, 20), rot(pill(10.5, 3.75, 3, 16.5), 60), rot(pill(10.5, 3.75, 3, 16.5), 120)), 'body'),
      glint(11.375, 3.25, 2.75),
    ],
  },
  snowman: {
    zh: '雪人', key: 'tall', cat: 'weather', words: ['雪人', '冬天', '下雪', '圣诞', 'snowman'],
    layers: [
      L(circ(12, 15, 7), 'body'),
      L(circ(12, 6.75, 4.75), 'body'),
      L(join(rr(7.25, 10.25, 9.5, 2.75, 1.375), rr(13.5, 11, 2.75, 4.25, [0, 0, 1, 1])), 'back'),
      L(poly([[11.5, 5.75], [16.75, 7], [11.5, 8.25]], [0.5, 0.5, 0.5]), 'back'),
      L(join(circ(11.5, 16.75, 1.1), circ(11.5, 19.75, 1.1)), 'deep'),
      glint(6.75, 14, 3),
    ],
  },
  tornado: {
    zh: '龙卷风', key: 'square', cat: 'weather', words: ['龙卷风', '台风', '飓风', '旋风', 'tornado'],
    layers: [
      L(pill(3, 3, 18, 3.5), 'body'),
      L(pill(5.5, 6.5, 14, 3.5), 'back'),
      L(pill(6.5, 10, 10.5, 3.5), 'body'),
      L(pill(9.5, 13.5, 7.5, 3.5), 'back'),
      L(pill(8, 17, 5, 3.5), 'body'),
      glint(5, 4.1, 4, false),
    ],
  },
  umbrella: {
    zh: '雨伞', key: 'square', cat: 'weather', words: ['雨伞', '伞', '防护', '保险', '遮阳伞', 'umbrella'],
    layers: [
      S(join(line([12, 10], [12, 17.75]), arc(9.75, 17.75, 2.25, 0, 180)), 'back', 2),
      L(raw(['M', 3, 12], ['C', 3, 6.75, 7, 3, 12, 3], ['C', 17, 3, 21, 6.75, 21, 12], ['C', 19.5, 10.5, 16.5, 10.5, 15, 12], ['C', 13.5, 10.5, 10.5, 10.5, 9, 12], ['C', 7.5, 10.5, 4.5, 10.5, 3, 12]), 'body'),
      tilt(glint(6.5, 6, 3, false), -35, 8, 6.6),
    ],
  },
  wind: {
    zh: '风', key: 'landscape', cat: 'weather', words: ['风', '大风', '微风', '刮风', 'wind'],
    layers: [
      S(join(line([3.5, 14.25], [18.25, 14.25]), arc(18.25, 16.5, 2.25, -90, 180)), 'back', 3),
      S(join(line([3.5, 9.75], [14.5, 9.75]), arc(14.5, 7.5, 2.25, 90, -180)), 'body', 3),
      glint(4.5, 9.25, 3, false),
    ],
  },
  zap: {
    zh: '闪电', key: 'tall', cat: 'weather', words: ['闪电', '电', '快速', '充电', '能量', 'lightning'],
    layers: [
      L(move(bolt(), 1.25, 0), 'back'),
      L(bolt(), 'body'),
      tilt(glint(12.5, 3.5, 3, false), -64, 14, 4.1),
    ],
  },
};
