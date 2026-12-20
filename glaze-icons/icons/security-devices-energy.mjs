// 安全、设备与能源的补充图标。规范见 SPEC.md。
// 盾牌沿用 security.mjs 的轮廓（左主体右后片），在上面放纸面符号。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });
// 逐点变换
const xf = (shape, f) => ({
  ...shape,
  subs: shape.subs.map((seg) => seg.map((c) => {
    const o = [c[0]];
    for (let i = 1; i < c.length; i += 2) o.push(...f(c[i], c[i + 1]));
    return o;
  })),
});
const scale = (shape, s, cx = 12, cy = 12) => xf(shape, (x, y) => [cx + (x - cx) * s, cy + (y - cy) * s]);
const flipY = (shape, cy = 12) => xf(shape, (x, y) => [x, 2 * cy - y]);

// 盾牌：与 security.mjs 相同
const shieldShape = raw(
  ['M', 11.2, 2.2], ['C', 11.7, 2, 12.3, 2, 12.8, 2.2],
  ['C', 15, 3.1, 17, 3.8, 18.9, 4.1], ['C', 19.6, 4.2, 20, 4.7, 20, 5.4],
  ['L', 20, 11.25], ['C', 20, 16.25, 16.75, 20, 12, 22],
  ['C', 7.25, 20, 4, 16.25, 4, 11.25],
  ['L', 4, 5.4], ['C', 4, 4.7, 4.4, 4.2, 5.1, 4.1],
  ['C', 7, 3.8, 9, 3.1, 11.2, 2.2],
);
const shieldRight = raw(
  ['M', 12, 2.05], ['C', 12.3, 2.05, 12.55, 2.1, 12.8, 2.2],
  ['C', 15, 3.1, 17, 3.8, 18.9, 4.1], ['C', 19.6, 4.2, 20, 4.7, 20, 5.4],
  ['L', 20, 11.25], ['C', 20, 16.25, 16.75, 20, 12, 22], ['L', 12, 2.05],
);
const shield = () => [L(shieldShape, 'body'), L(shieldRight, 'back')];

// 扫描框四角（与 security.mjs 的 scan-face 相同）
const corner = line([4.25, 9], [4.25, 4.25], [9, 4.25]);
const scanFrame = join(corner, flip(corner), flipY(corner), flipY(flip(corner)));

// 火焰（nature.mjs 的 flame），按 s 缩放后左上角放到 (x, y)
const flameRaw = raw(
  ['M', 12, 22], ['C', 7.5, 22, 4, 18.75, 4, 14.5], ['C', 4, 10.75, 5, 7.75, 6.75, 5.5],
  ['C', 7.25, 7.75, 8.25, 9.5, 9.75, 10.25], ['C', 9.5, 6.75, 11.25, 4, 14, 2],
  ['C', 14.25, 5, 16, 6.75, 17.75, 9], ['C', 19.25, 10.75, 20, 12.5, 20, 14.5], ['C', 20, 18.75, 16.5, 22, 12, 22],
);
const flameCore = raw(
  ['M', 12, 20.25], ['C', 9.75, 20.25, 8.5, 18.75, 8.5, 17], ['C', 8.5, 15, 10.25, 13.75, 12.5, 11.75],
  ['C', 14.25, 13.75, 15.5, 15.25, 15.5, 17], ['C', 15.5, 18.75, 14.25, 20.25, 12, 20.25],
);
const place = (shape, s, x, y) => xf(shape, (px, py) => [x + (px - 4) * s, y + (py - 2) * s]);

// 叶子：从 a 到 b，w 为半宽
const leafShape = (ax, ay, bx, by, w) => {
  const dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy);
  const nx = -dy / d, ny = dx / d, h = w / 0.75;
  const p = (t, s) => [ax + dx * t + nx * h * s, ay + dy * t + ny * h * s];
  return raw(['M', ax, ay], ['C', ...p(0.2, 1), ...p(0.8, 1), bx, by], ['C', ...p(0.8, -1), ...p(0.2, -1), ax, ay]);
};

// 闪电：以 (cx, cy) 为中心，s 为缩放（1 时约 10 高）
const bolt = (cx, cy, s = 1) => poly([[1.1, -5.1], [-3, 0.65], [-0.4, 0.65], [-1.1, 5.15], [3, -0.7], [0.4, -0.7]].map(([x, y]) => [cx + x * s, cy + y * s]), 0.45 * s);

// 五角星
const star = (cx, cy, ro, ri, r = 0.4) => poly(Array.from({ length: 10 }, (_, i) => {
  const a = (i * 36 - 90) * Math.PI / 180, rad = i % 2 ? ri : ro;
  return [cx + rad * Math.cos(a), cy + rad * Math.sin(a)];
}), r);

// 灯泡（home.mjs 的 lightbulb）
const bulb = raw(['M', 12, 2], ['C', 16.4, 2, 20, 5.6, 20, 10], ['C', 20, 13, 17, 14.75, 16, 17.25], ['L', 8, 17.25], ['C', 7, 14.75, 4, 13, 4, 10], ['C', 4, 5.6, 7.6, 2, 12, 2]);

// 竖放的钥匙：环心 (12, 11)，环上挖孔；绕钥匙圈 (12, 5.75) 转 deg 度，mirror 时齿朝左
const keyLayers = (deg, tone, mirror = false) => {
  const f = (sh) => move(rot(mirror ? flip(sh) : sh, deg, 12, 5.75), -2.5, 0);
  return [
    L(f(join(
      rr(10.75, 14, 2.5, 8.25, [0, 0, 1.25, 1.25]),
      rr(13, 17, 2.25, 2, [0, 0.8, 0.8, 0]),
      rr(13, 20, 1.75, 1.75, [0, 0.75, 0.75, 0]),
    )), tone),
    L(f(circ(12, 11, 4)), tone, { cut: [f(circ(12, 11, 1.4))] }),
  ];
};
const KG = (() => { // 前一把钥匙环左上的釉光中心
  const t = 20 * Math.PI / 180, bx = 12 - 5.25 * Math.sin(t), by = 5.75 + 5.25 * Math.cos(t);
  const a = 215 * Math.PI / 180;
  return [bx - 2.5 + 2.7 * Math.cos(a), by + 2.7 * Math.sin(a)];
})();

// 太阳能板向右倾斜：顶边右移 3.5
const shear = (shape) => xf(shape, (x, y) => [x - 0.4 + (16 - y) * 0.325, y]);

// 足迹：向右转 10° 后缩进 tall 框
const foot = (shape, deg = 10) => move(scale(rot(shape, deg, 12, 14), 0.975, 12, 12), -0.75, 0.05);

// 回收标志：三支沿三角形边走的箭头
const recycleParts = () => {
  const P = [[12, 5.75], [19.75, 18.25], [4.25, 18.25]];
  const w = 3, head = 4, hw = 3.5, g0 = 4.25, g1 = 1;
  const shafts = [], heads = [];
  let gl = null;
  for (let i = 0; i < 3; i++) {
    const [ax, ay] = P[i], [bx, by] = P[(i + 1) % 3];
    const d = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / d, uy = (by - ay) / d, nx = -uy, ny = ux;
    const at = (t, s) => [ax + ux * t + nx * s, ay + uy * t + ny * s];
    const s0 = g0, s1 = d - g1 - head;
    shafts.push(poly([at(s0, -w / 2), at(s1 + 0.3, -w / 2), at(s1 + 0.3, w / 2), at(s0, w / 2)], 0.75));
    heads.push(poly([at(s1, -hw), at(d - g1, 0), at(s1, hw)], 0.6));
    if (i === 2) { const [gx, gy] = at(s0 + 2.5, 0); gl = rot(pill(gx - 1.25, gy - 0.625, 2.5, 1.25), Math.atan2(uy, ux) * 180 / Math.PI, gx, gy); }
  }
  const fit = (sh) => xf(sh, (x, y) => [11.6 + (x - 12.2) * 1.38, 4 + (y - 6.8) * 1.119]);
  return { shafts: fit(join(...shafts)), heads: fit(join(...heads)), glint: { ...glint(0, 0, 1), shape: fit(gl) } };
};
const rc = recycleParts();

// 水波
const wave = (x0, y, n, c) => {
  const r = c / Math.SQRT2, o = r * Math.SQRT1_2;
  return join(...Array.from({ length: n }, (_, i) => {
    const xc = x0 + c * i + c / 2;
    return i % 2 ? arc(xc, y - o, r, 135, 45) : arc(xc, y + o, r, 225, 315);
  }));
};

// 国标三孔，中心 (cx, cy)
const holes = (cx, cy, s = 1) => join(
  pill(cx - 0.875 * s, cy - 4 * s, 1.75 * s, 3 * s),
  rot(pill(cx - 3.3 * s, cy + 0.25 * s, 1.75 * s, 3.5 * s), 35, cx - 2.425 * s, cy + 2 * s),
  rot(pill(cx + 1.55 * s, cy + 0.25 * s, 1.75 * s, 3.5 * s), -35, cx + 2.425 * s, cy + 2 * s),
);


export default {
  // ---------- 安全 ----------
  'shield-half': {
    zh: '基础防护', key: 'portrait', cat: 'security', words: ['基础防护', '部分保护', '防护等级', '安全', 'shield half'],
    layers: [
      L(shieldShape, 'body'),
      L(scale(shieldShape, 0.62), 'paper'),
      L(scale(shieldRight, 0.62), 'back'),
      glint(4.9, 6.5, 4),
    ],
  },
  'door-lock': {
    zh: '智能门锁', key: 'portrait', cat: 'security', words: ['智能门锁', '门锁', '指纹锁', '密码锁', 'door lock'],
    layers: [
      L(rr(8, 2, 12, 20, 4), 'body'),
      L(rr(11.5, 4.5, 6.5, 6.5, 1.5), 'paper'),
      L(join(pill(4, 13.25, 10, 3), circ(14, 14.75, 2.75)), 'back'),
      glint(9.25, 4.5, 3.5),
    ],
  },
  keys: {
    zh: '钥匙串', key: 'square', cat: 'security', words: ['钥匙串', '一串钥匙', '钥匙', '门禁', 'keys'],
    layers: [
      L(circ(9.5, 5.75, 2.75), 'back', { cut: [circ(9.5, 5.75, 1.25)] }),
      ...keyLayers(-42, 'back', true),
      ...keyLayers(20, 'body'),
      tilt(glint(KG[0] - 0.625, KG[1] - 0.875, 1.75), 35, KG[0], KG[1]),
    ],
  },
  firewall: {
    zh: '防火墙', key: 'square', cat: 'security', words: ['防火墙', '网络防护', '拦截', '安全', 'firewall'],
    layers: [
      L(join(
        rr(3, 10.5, 8, 5, [2, 0.75, 0.75, 0.75]), rr(12.5, 10.5, 8.5, 5, [0.75, 2, 0.75, 0.75]),
        rr(3, 17, 3.5, 4, [0.75, 0.75, 0.75, 2.5]), rr(8, 17, 8, 4, 0.75), rr(17.5, 17, 3.5, 4, [0.75, 0.75, 2.5, 0.75]),
      ), 'back'),
      L(place(flameRaw, 0.6, 7.2, 3), 'body'),
      L(place(flameCore, 0.6, 7.2, 3), 'paper'),
      tilt(glint(8.4, 8.6, 2.5), 25, 9, 9.85),
    ],
  },
  'shield-bug': {
    zh: '漏洞防护', key: 'portrait', cat: 'security', words: ['漏洞防护', '病毒查杀', '漏洞', '杀毒', 'bug'],
    layers: [
      ...shield(),
      S(join(line([7.75, 12], [16.25, 12]), line([8, 15.75], [16, 15.75])), 'paper', 1.75),
      L(join(ellipse(12, 14, 3.25, 4.5), circ(12, 8.75, 2)), 'paper'),
      S(line([12, 11.25], [12, 16.75]), 'deep', 1.5),
      glint(6.25, 5.75, 3.5),
    ],
  },
  'scan-eye': {
    zh: '虹膜识别', key: 'square', cat: 'security', words: ['虹膜识别', '眼纹识别', '生物识别', '扫描', 'iris scan'],
    layers: [
      S(scanFrame, 'back', 2.5),
      L(raw(['M', 5, 12], ['C', 7.75, 6.25, 16.25, 6.25, 19, 12], ['C', 16.25, 17.75, 7.75, 17.75, 5, 12]), 'body'),
      L(circ(12, 12, 2.5), 'back'),
      L(circ(12, 12, 1.1), 'deep'),
      tilt(glint(7.6, 9.475, 2, false), -21, 8.6, 10.1),
    ],
  },
  'two-factor': {
    zh: '双重验证', key: 'tall', cat: 'security', words: ['双重验证', '两步验证', '手机验证', '动态码', '2FA', 'two factor'],
    layers: [
      L(rr(5, 2, 14, 20, 4), 'body'),
      L(rr(7, 4, 10, 16, 2.25), 'back'),
      L(move(scale(shieldShape, 0.45), 0, 0.75), 'paper'),
      S(line([10.25, 12.75], [11.6, 14.1], [13.9, 11.6]), 'deep', 1.75),
      glint(8.25, 5.25, 2),
    ],
  },
  handcuffs: {
    zh: '手铐', key: 'wide', cat: 'security', words: ['手铐', '逮捕', '警察', '执法', 'handcuffs'],
    layers: [
      S(join(ellipse(13.5, 7, 1.9, 1.4), line([15.4, 7], [18, 7])), 'back', 1.25),
      L(circ(7, 14.25, 4.75), 'body', { cut: [circ(7, 14.25, 2.4)] }),
      L(rot(ellipse(18.75, 14, 3, 5), -12, 18.75, 14), 'back', { cut: [rot(ellipse(18.75, 14, 1.1, 3), -12, 18.75, 14)] }),
      L(rot(rr(8.5, 7, 3.5, 4.5, 1.25), 30, 10.25, 9.25), 'back'),
      L(rot(rr(17.75, 6, 3.5, 4, 1.25), -12, 19.5, 8), 'body'),
      tilt(glint(9.25, 8, 2.5), 30, 10.25, 9.25),
    ],
  },
  'police-badge': {
    zh: '警徽', key: 'portrait', cat: 'security', words: ['警徽', '警察', '公安', '执法', 'police badge'],
    layers: [
      L(circ(12, 4.5, 2.5), 'back'),
      L(poly([[4, 3.75], [12, 6.25], [20, 3.75], [19.25, 13.5], [12, 22.6], [4.75, 13.5]], [1, 1.5, 1, 3, 1, 3]), 'body'),
      L(star(12, 13, 4.5, 1.9, 0.45), 'paper'),
      glint(5.25, 6, 3.5),
    ],
  },
  'shield-eye': {
    zh: '隐私保护', key: 'portrait', cat: 'security', words: ['隐私保护', '隐私', '防偷窥', '数据保护', 'privacy'],
    layers: [
      ...shield(),
      L(raw(['M', 6.5, 12.25], ['C', 9, 7.75, 15, 7.75, 17.5, 12.25], ['C', 15, 16.75, 9, 16.75, 6.5, 12.25]), 'paper'),
      L(circ(12, 12.25, 1.75), 'deep'),
      glint(6.25, 5.5, 3.5),
    ],
  },

  // ---------- 设备 ----------
  'robot-vacuum': {
    zh: '扫地机器人', key: 'wide', cat: 'devices', words: ['扫地机器人', '扫地机', '扫拖一体', '清洁', 'robot vacuum'],
    layers: [
      // 斜侧看的扁圆柱：顶面主体、侧壁后片，顶上一个矮圆凸起；左前方贴地的三叉边刷从机身下伸出
      L(xf(join(...[0, 60, 120, 180, 240, 300].map((a) => rot(pill(5.9, 15.75, 1.8, 5.25), a, 6.8, 15.75))), (x, y) => [x, 15.75 + (y - 15.75) * 0.62]), 'body'),
      L(join(ellipse(13, 13.25, 9, 3.75), rr(4, 10, 18, 3.25, 0)), 'back'),
      L(ellipse(13, 10, 9, 3.75), 'body'),
      L(pill(11.5, 14.5, 6, 1.5), 'paper'),
      L(join(ellipse(15.5, 7.75, 2.75, 1.1), rr(12.75, 6.25, 5.5, 1.5, 0), ellipse(15.5, 6.25, 2.75, 1.1)), 'back', { sheen: false }),
      glint(7, 9.5, 3, false),
    ],
  },
  'smart-speaker': {
    zh: '智能音箱', key: 'square', cat: 'devices', words: ['智能音箱', '语音助手', '音箱', '小音箱', 'smart speaker'],
    layers: [
      L(rr(3, 6, 10, 15, [1, 1, 4, 4]), 'body'),
      L(ellipse(8, 6, 5, 3), 'back'),
      S(ellipse(8, 6, 3, 1), 'paper', 1.5),
      S(join(arc(13.25, 13.5, 3, -50, 50), arc(13.25, 13.5, 6.75, -50, 50)), 'back', 2.25),
      glint(4.75, 10.5, 4),
    ],
  },
  thermostat: {
    zh: '温控器', key: 'circle', cat: 'devices', words: ['温控器', '恒温器', '温度调节', '地暖', 'thermostat'],
    layers: [
      L(circ(12, 12, 10), 'body'),
      L(circ(12, 12, 7), 'back'),
      L(join(pill(10.9, 7, 2.2, 7), circ(12, 14.5, 2.5)), 'paper'),
      tilt(glint(4.74, 5.365, 2.5, false), -45, 5.99, 5.99),
    ],
  },
  'smart-plug': {
    zh: '智能插座', key: 'portrait', cat: 'devices', words: ['智能插座', '智能插头', '定时插座', '远程开关', 'smart plug'],
    layers: [
      L(join(rr(7.75, 2, 2.5, 6, 1), rr(13.75, 2, 2.5, 6, 1)), 'back'),
      L(rr(4, 6.5, 16, 15.5, 4.5), 'body'),
      L(circ(12, 14.25, 5.25), 'back'),
      L(holes(12, 14.5, 0.8), 'deep'),
      glint(5, 9, 3),
    ],
  },
  sensor: {
    zh: '传感器', key: 'square', cat: 'devices', words: ['传感器', '人体感应', '探测器', '物联网', 'sensor'],
    layers: [
      S(join(arc(12, 12, 7.9, 200, 340), arc(12, 12, 4.1, 220, 320)), 'back', 2.25),
      L(rr(5.5, 12, 13, 9, 3.5), 'body'),
      L(circ(12, 16.5, 2.25), 'back'),
      glint(7, 13.5, 3.5),
    ],
  },
  fax: {
    zh: '传真机', key: 'landscape', cat: 'devices', words: ['传真机', '传真', '办公设备', '电话传真', 'fax'],
    layers: [
      L(rr(9.5, 4, 9.5, 7, [1.25, 1.25, 0, 0]), 'back'),
      S(line([12, 6.25], [16.5, 6.25]), 'deep'),
      L(rr(4, 9, 18, 11, 3), 'body'),
      L(rr(2, 6.5, 5.5, 13.5, 2.5), 'back'),
      L(join(circ(15.25, 12.75, 1.1), circ(18.75, 12.75, 1.1), circ(15.25, 16.25, 1.1), circ(18.75, 16.25, 1.1)), 'deep'),
      glint(8.75, 10, 3.5, false),
    ],
  },
  'set-top-box': {
    zh: '机顶盒', key: 'wide', cat: 'devices', words: ['机顶盒', '电视盒子', '网络盒子', '电视', 'set-top box'],
    layers: [
      L(join(rr(4.5, 16, 3.5, 3, [0, 0, 1, 1]), rr(16, 16, 3.5, 3, [0, 0, 1, 1])), 'back'),
      L(rr(2, 5, 20, 3.5, [3, 3, 0, 0]), 'back'),
      L(rr(2, 8.25, 20, 8.5, [0, 0, 3, 3]), 'body'),
      L(rr(4.5, 11, 7.5, 3.75, 1.25), 'paper'),
      L(pill(15, 12, 4.5, 1.75), 'deep'),
      glint(4.5, 9, 3, false),
    ],
  },
  hub: {
    zh: '智能网关', key: 'square', cat: 'devices', words: ['智能网关', '网关', '智能家居', '中枢', '集线器', 'hub'],
    layers: [
      L(rr(15.25, 4, 2.75, 5, [1, 1, 0, 0]), 'back'),
      L(poly([[12, 3], [21, 10.5], [21, 21], [3, 21], [3, 10.5]], [1.5, 1, 3, 3, 1]), 'body'),
      L(circ(12, 18, 1.4), 'paper'),
      S(join(arc(12, 18, 3.25, -135, -45), arc(12, 18, 6.25, -135, -45)), 'paper', 1.75),
      glint(4.75, 12, 3.5),
    ],
  },
  'smart-glasses': {
    zh: '智能眼镜', key: 'wide', cat: 'devices', words: ['智能眼镜', 'AR 眼镜', '眼镜', '可穿戴', 'smart glasses'],
    layers: [
      S(join(line([3.25, 11], [5.25, 6]), line([20.75, 11], [18.75, 6])), 'back', 2),
      L(join(rr(2, 10, 9, 9, 3.5), rr(13, 10, 9, 9, 3.5), rr(10, 11, 4, 2, 0)), 'body'),
      L(join(rr(3.5, 11.5, 6, 6, 2.25), rr(14.5, 11.5, 6, 6, 2.25)), 'back'),
      L(rr(16, 13, 3, 3, 1), 'paper'),
      tilt(glint(4.75, 13.75, 2.75, false), -45, 6.125, 14.375),
    ],
  },
  'power-strip': {
    zh: '排插', key: 'wide', cat: 'devices', words: ['排插', '插线板', '插排', '拖线板', 'power strip'],
    layers: [
      S(line([5.25, 13], [5.25, 17.5], [9.5, 17.5]), 'back', 2.25),
      L(rr(9, 15.75, 4.5, 3.25, 1), 'back'),
      L(rr(2, 5, 20, 9, 3.5), 'body'),
      L(join(circ(6.25, 10, 2), circ(12, 10, 2), circ(17.75, 10, 2)), 'back'),
      glint(5.25, 5.85, 3, false),
    ],
  },
  cable: {
    zh: '数据线', key: 'square', cat: 'devices', words: ['数据线', '充电线', 'USB 线', '连接线', 'cable'],
    layers: [
      // 左上 USB-A 朝左，右下 Type-C 朝右，中间一根 S 形线；插头外壳用后片压住，金属头用主体
      S(join(line([14, 7], [15.5, 7]), arc(15.5, 10.25, 3.25, -90, 90), line([15.5, 13.5], [9.25, 13.5]), arc(9.25, 16.125, 2.625, -90, -270), line([9.25, 18.75], [12.5, 18.75])), 'body', 2),
      L(rr(3, 3.25, 6.5, 7.5, [1.25, 0, 0, 1.25]), 'body'),
      L(join(rr(5.75, 4.75, 2.5, 1.5, 0.5), rr(5.75, 7.75, 2.5, 1.5, 0.5)), 'deep'),
      L(rr(9.25, 3, 5.75, 8, [1.5, 2.75, 2.75, 1.5]), 'back'),
      L(rr(17, 17, 4, 3.5, [0, 1.75, 1.75, 0]), 'body'),
      L(rr(12, 16, 5.5, 5, [1.5, 1.5, 1.5, 1.5]), 'back'),
      glint(3.75, 4.75, 4.5),
    ],
  },
  'smart-display': {
    zh: '智能屏', key: 'landscape', cat: 'devices', words: ['智能屏', '智能音箱屏', '带屏音箱', '中控屏', 'smart display'],
    layers: [
      L(rr(4.5, 14, 15, 6, [0, 0, 3, 3]), 'back'),
      L(rr(2, 4, 20, 12, 3), 'body'),
      L(rr(4, 6.75, 16, 7.25, 1.5), 'back'),
      L(join(pill(6.25, 8.5, 6.5, 1.75), pill(6.25, 11, 4, 1.75)), 'paper'),
      glint(5.75, 4.75, 3, false),
    ],
  },

  // ---------- 能源与环保 ----------
  'solar-panel': {
    zh: '太阳能板', key: 'landscape', cat: 'energy', words: ['太阳能', '光伏', '太阳能板', '新能源', 'solar panel'],
    layers: [
      L(join(rr(10, 15, 2, 4, 0), rr(6, 18, 10, 2, 1)), 'back'),
      L(shear(rr(2, 4, 16.5, 12, 1.25)), 'back'),
      L(shear(join(...[0, 1, 2].flatMap((c) => [0, 1].map((r) => rr(3.5 + c * 4.667, 5.5 + r * 4.875, 3.833, 4, 0.75))))), 'body'),
      { ...glint(4.75, 6.25, 2.5, false), shape: shear(glint(4.75, 6.25, 2.5, false).shape) },
    ],
  },

  'power-plant': {
    zh: '发电厂', key: 'square', cat: 'energy', words: ['发电厂', '电厂', '火电', '供电', 'power plant'],
    layers: [
      L(join(rr(5, 3, 3.5, 9, [1.25, 1.25, 0, 0]), rr(10.5, 5.5, 3.5, 6.5, [1.25, 1.25, 0, 0])), 'back'),
      L(rr(3, 11, 18, 10, [2, 2, 3, 3]), 'body'),
      L(bolt(13.5, 16, 0.65), 'paper'),
      glint(4.75, 12, 3, false),
    ],
  },
  'nuclear-plant': {
    zh: '核电站', key: 'square', cat: 'energy', words: ['核电站', '核电', '冷却塔', '核能', 'nuclear plant'],
    layers: [
      L(join(circ(8.25, 6, 2.75), circ(11.75, 5.75, 2.75), circ(14.25, 7, 1.75)), 'back'),
      L(raw(['M', 13.25, 12], ['L', 19.25, 12], ['C', 19, 15, 19.5, 18.25, 21, 21], ['L', 13, 21], ['L', 13.25, 12]), 'back'),
      L(raw(['M', 6.25, 8.5], ['L', 14, 8.5], ['C', 13.5, 12.5, 14.25, 17.25, 17.5, 21], ['L', 3, 21], ['C', 6.25, 17.25, 6.75, 12.5, 6.25, 8.5]), 'body'),
      glint(7, 11, 3.5),
    ],
  },

  'electric-tower': {
    zh: '输电塔', key: 'tall', cat: 'energy', words: ['输电塔', '电塔', '高压线', '电网', 'pylon'],
    layers: [
      L(join(rr(5, 6, 14, 2.25, 1.1), rr(5, 11, 14, 2.25, 1.1)), 'back'),
      L(poly([[11, 2], [13, 2], [19, 22], [15.25, 22], [12, 15.5], [8.75, 22], [5, 22]], [0.75, 0.75, 0.75, 0.75, 1, 0.75, 0.75]), 'body', { cut: [poly([[12, 7.75], [13.4, 11], [10.6, 11]], 0.4)] }),
      glint(11.4, 2.75, 3),
    ],
  },

  dam: {
    zh: '水坝', key: 'landscape', cat: 'energy', hue: 'sky', words: ['水坝', '大坝', '水电站', '水力发电', 'dam'],
    layers: [
      // 正面：坝后一片蓄水（波浪顶），两侧山坡夹着白色坝墙，墙上三股水流落进坝下水池；水全用主体色
      L(raw(['M', 2, 12], ['L', 2, 5.5], ['C', 3.000, 4.033, 4.333, 4.033, 5.333, 5.5], ['C', 6.333, 6.967, 7.667, 6.967, 8.667, 5.5], ['C', 9.667, 4.033, 11.000, 4.033, 12.000, 5.5], ['C', 13.000, 6.967, 14.333, 6.967, 15.333, 5.5], ['C', 16.333, 4.033, 17.667, 4.033, 18.667, 5.5], ['C', 19.667, 6.967, 21.000, 6.967, 22.000, 5.5], ['L', 22, 12]), 'body'),
      L(join(poly([[2, 9], [4.5, 8.25], [9, 12.5], [9, 20], [2, 20]], [1, 3, 0, 0, 2]), poly([[15, 12.5], [19.5, 8.25], [22, 9], [22, 20], [15, 20]], [0, 3, 1, 2, 0])), 'back'),
      L(poly([[6.75, 10.25], [17.25, 10.25], [15.75, 17.5], [8.25, 17.5]], [0.75, 0.75, 0, 0]), 'paper'),
      L(join(rr(6, 17, 12, 3, 0), pill(9, 12, 1.75, 6), pill(11.125, 12, 1.75, 6), pill(13.25, 12, 1.75, 6)), 'body'),
      glint(3.5, 7, 3, false),
    ],
  },
  'oil-barrel': {
    zh: '油桶', key: 'tall', cat: 'energy', words: ['油桶', '石油', '原油', '油价', 'oil barrel'],
    layers: [
      L(rr(5, 2, 14, 20, 3), 'body'),
      L(join(rr(5, 5.5, 14, 2, 0), rr(5, 16.5, 14, 2, 0)), 'back'),
      L(join(circ(12, 13.1, 1.9), poly([[12, 9.25], [13.65, 12.25], [10.35, 12.25]], [0.4, 0, 0])), 'deep'),
      glint(6.5, 9, 4),
    ],
  },
  'oil-pump': {
    zh: '抽油机', key: 'landscape', cat: 'energy', words: ['抽油机', '采油', '油井', '石油', 'oil pump'],
    layers: [
      L(rr(2, 18, 20, 2, 1), 'back'),
      S(line([4.25, 12], [4.25, 18.5]), 'back', 1.75),
      L(poly([[11.25, 8], [12.75, 8], [16, 18.5], [8, 18.5]], [0.5, 0.5, 0, 0]), 'back'),
      S(line([19, 15.25], [19, 8.5]), 'back', 1.75),
      L(circ(19, 15.25, 2.75), 'back'),
      L(join(rr(5, 6.25, 17, 2.75, 1.375), rr(2, 4, 5, 9, [4.5, 0, 0, 4.5])), 'body'),
      glint(3.5, 7, 2.5),
    ],
  },
  recycle: {
    zh: '回收', key: 'landscape', cat: 'energy', words: ['回收', '可回收', '循环利用', '环保', 'recycle'],
    layers: [
      L(rc.shafts, 'body'),
      L(rc.heads, 'back'),
      rc.glint,
    ],
  },
  'electric-meter': {
    zh: '电表', key: 'portrait', cat: 'energy', words: ['电表', '电能表', '用电量', '抄表', 'electric meter'],
    layers: [
      L(rr(4, 2, 16, 20, 3.5), 'body'),
      L(rr(7, 4.5, 10, 7, [5, 5, 1.5, 1.5]), 'paper'),
      S(line([12, 9.75], [14.25, 7.25]), 'deep'),
      L(bolt(12, 16.5, 0.55), 'deep'),
      glint(5, 5, 3.5),
    ],
  },
  'carbon-footprint': {
    zh: '碳足迹', key: 'tall', cat: 'energy', words: ['碳足迹', '碳排放', '低碳', '碳中和', 'carbon footprint'],
    layers: [
      L(foot(join(circ(7.25, 5, 2.75), circ(11.25, 3.75, 1.9), circ(14.5, 4.5, 1.7), circ(17.25, 6.25, 1.5))), 'back'),
      L(foot(join(ellipse(12, 14, 6.25, 5.25), ellipse(12.75, 18.5, 4.25, 3.5))), 'body'),
      L(foot(leafShape(9, 16, 14.5, 9.75, 2.1), 0), 'paper'),
      { ...glint(7.25, 11.75, 2.5), shape: foot(glint(7.25, 11.75, 2.5).shape) },
    ],
  },

  'waste-sorting': {
    zh: '垃圾分类', key: 'landscape', cat: 'energy', words: ['垃圾分类', '分类回收', '垃圾桶', '环保', 'waste sorting'],
    layers: [
      L(join(
        rr(2, 8.5, 7.5, 2.25, 1), poly([[2.5, 10.5], [9, 10.5], [8.5, 20], [3, 20]], [0, 0, 1.5, 1.5]),
        flip(rr(2, 8.5, 7.5, 2.25, 1)), flip(poly([[2.5, 10.5], [9, 10.5], [8.5, 20], [3, 20]], [0, 0, 1.5, 1.5])),
      ), 'back'),
      L(poly([[7.5, 7.5], [16.5, 7.5], [15.75, 20], [8.25, 20]], [0, 0, 2, 2]), 'body'),
      L(rr(6.75, 4, 10.5, 3.75, [1.25, 1.25, 0.75, 0.75]), 'back'),
      glint(9.25, 9.5, 4),
    ],
  },
  'eco-bulb': {
    zh: '节能灯', key: 'portrait', cat: 'energy', words: ['节能灯', '节能', '绿色能源', '低碳', 'eco bulb'],
    layers: [
      L(bulb, 'body'),
      L(rr(8, 16.5, 8, 4, [0, 0, 1, 1]), 'back'),
      L(rr(10, 20, 4, 2, [0, 0, 1, 1]), 'body', { sheen: false }),
      L(leafShape(9, 13.25, 15.25, 6.5, 2.25), 'paper'),
      glint(6.25, 6.75, 3.5),
    ],
  },
};
