// 商业、时间与旅行的补充图标。规范见 SPEC.md。
// 货币符号沿用 commerce.mjs 的硬币：主体外圈 + 后片内圆，符号用纸面。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });

// 硬币：与 currency-dollar、currency-yuan 相同
const coinRim = L(circ(12, 12, 10), 'body');
const coinFace = L(circ(12, 12, 7), 'back');
const coinGlint = tilt(glint(4.5, 5.365, 3, false), -45, 6, 6);

// 圆心 (cx, cy) 上角度 a、半径 r 处的点
const at = (a, r, cx = 12, cy = 12) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];

// 日历底形：与 time.mjs 相同
const calendarBase = () => [
  L(rr(3, 4.5, 18, 16.5, 3.75), 'body'),
  L(rr(3, 4.5, 18, 5.5, [3.75, 3.75, 0, 0]), 'back'),
  L(join(pill(6.75, 3, 2.5, 4.5), pill(14.75, 3, 2.5, 4.5)), 'body', { sheen: false }),
];

// 水平波浪线：与 nature.mjs 的 waves 相同
const wave = (x0, y, n, c) => {
  const r = c / Math.SQRT2, o = r * Math.SQRT1_2;
  return join(...Array.from({ length: n }, (_, i) => {
    const xc = x0 + c * i + c / 2;
    return i % 2 ? arc(xc, y - o, r, 135, 45) : arc(xc, y + o, r, 225, 315);
  }));
};

// 竖直波浪线（蒸汽）：从 (x, y0) 向上，n 段，每段高 c
const steam = (x, y0, n, c) => {
  const r = c / Math.SQRT2, o = r * Math.SQRT1_2;
  return join(...Array.from({ length: n }, (_, i) => {
    const yc = y0 - c * i - c / 2;
    return i % 2 ? arc(x + o, yc, r, 225, 135) : arc(x - o, yc, r, 45, -45);
  }));
};

// 优惠券：上下两边在 nx 处各有一个半圆缺口
const couponShape = (x0, y0, x1, y1, rc, nx, nr) => {
  const k = 0.5523 * rc, kn = 0.5523 * nr;
  return raw(
    ['M', x0 + rc, y0], ['L', nx - nr, y0], ['C', nx - nr, y0 + kn, nx - kn, y0 + nr, nx, y0 + nr], ['C', nx + kn, y0 + nr, nx + nr, y0 + kn, nx + nr, y0],
    ['L', x1 - rc, y0], ['C', x1 - rc + k, y0, x1, y0 + rc - k, x1, y0 + rc],
    ['L', x1, y1 - rc], ['C', x1, y1 - rc + k, x1 - rc + k, y1, x1 - rc, y1],
    ['L', nx + nr, y1], ['C', nx + nr, y1 - kn, nx + kn, y1 - nr, nx, y1 - nr], ['C', nx - kn, y1 - nr, nx - nr, y1 - kn, nx - nr, y1],
    ['L', x0 + rc, y1], ['C', x0 + rc - k, y1, x0, y1 - rc + k, x0, y1 - rc],
    ['L', x0, y0 + rc], ['C', x0, y0 + rc - k, x0 + rc - k, y0, x0 + rc, y0],
  );
};

export default {
  // ---------- 商业 ----------
  'currency-euro': {
    zh: '欧元', key: 'circle', cat: 'commerce', words: ['欧元', '欧洲', '价格', '货币', 'euro'],
    layers: [
      coinRim, coinFace,
      S(join(arc(13, 12, 4, 50, 310), line([8, 10.6], [12.75, 10.6]), line([8, 13.4], [12.75, 13.4])), 'paper', 1.75),
      coinGlint,
    ],
  },
  'currency-pound': {
    zh: '英镑', key: 'circle', cat: 'commerce', words: ['英镑', '英国', '价格', '货币', 'pound'],
    layers: [
      coinRim, coinFace,
      S(join(arc(12.75, 9.5, 2.5, 0, -180), line([10.25, 9.5], [10.25, 14.25], [9, 16.5]), line([9, 16.5], [15.5, 16.5]), line([8.75, 12.75], [13, 12.75])), 'paper', 1.75),
      coinGlint,
    ],
  },
  'currency-bitcoin': {
    zh: '比特币', key: 'circle', cat: 'commerce', words: ['比特币', '加密货币', '数字货币', '区块链', 'bitcoin'],
    layers: [
      coinRim, coinFace,
      S(join(
        line([9.5, 8.25], [9.5, 15.75]),
        line([9.5, 8.25], [12.25, 8.25]), arc(12.25, 10.125, 1.875, -90, 90), line([12.25, 12], [9.5, 12]),
        line([12.25, 12], [12.75, 12]), arc(12.75, 13.875, 1.875, -90, 90), line([12.75, 15.75], [9.5, 15.75]),
        line([11.25, 6.75], [11.25, 8.25]), line([11.25, 15.75], [11.25, 17.25]),
      ), 'paper', 1.75),
      coinGlint,
    ],
  },
  'currency-exchange': {
    zh: '换汇', key: 'circle', cat: 'commerce', words: ['换汇', '兑换', '汇率', '外汇', 'currency exchange'],
    layers: [
      S(join(arc(12, 12, 8.625, 200, 320), arc(12, 12, 8.625, 20, 140)), 'body', 2.75),
      L(join(poly([at(320, 6.25), at(338, 8.9), at(320, 11.25)], 0.5), poly([at(140, 6.25), at(158, 8.9), at(140, 11.25)], 0.5)), 'body'),
      L(circ(12, 12, 5.25), 'back'),
      S(join(line([9.75, 9.25], [12, 12], [14.25, 9.25]), line([12, 12], [12, 15]), line([10, 12.75], [14, 12.75])), 'paper', 1.75),
      tilt(glint(5.85, 4.4, 2.5, false), -35, 7.1, 5.025),
    ],
  },
  'hand-coins': {
    zh: '支付', key: 'square', cat: 'commerce', words: ['支付', '付款', '收款', '给钱', '捐赠', 'payment'],
    layers: [
      L(circ(16, 8.25, 5), 'back'),
      L(circ(16, 8.25, 2.75), 'body'),
      L(rr(3, 13, 3.5, 8, 1), 'back'),
      L(join(rr(6.5, 13.5, 10, 7.5, [0, 0, 3.25, 0]), pill(9, 12.75, 12, 3.75), rot(pill(6.25, 10.25, 3.25, 6.5), 15, 7.875, 13.5)), 'body'),
      glint(10.5, 16.75, 3.5, false),
    ],
  },
  'cash-register': {
    zh: '收银机', key: 'landscape', cat: 'commerce', words: ['收银机', '收银台', '结账', '收款', 'cash register'],
    layers: [
      L(join(rr(12.5, 4, 8, 3.75, 1.5), rr(15.25, 7.5, 2.5, 2, 0)), 'back'),
      L(rr(14, 5.125, 5, 1.5, 0.75), 'paper'),
      L(poly([[4.5, 9.25], [19.5, 9.25], [20.5, 15], [3.5, 15]], [2, 2, 0, 0]), 'body'),
      L(join(circ(10, 12.5, 1.1), circ(13, 12.5, 1.1), circ(16, 12.5, 1.1)), 'deep'),
      L(rr(2, 15, 20, 5, [0, 0, 2.5, 2.5]), 'back'),
      L(pill(9.25, 16.75, 5.5, 1.75), 'paper'),
      glint(5.75, 10.75, 2.5, false),
    ],
  },
  coupon: {
    zh: '优惠券', key: 'wide', cat: 'commerce', words: ['优惠券', '折扣券', '代金券', '满减', 'coupon'],
    layers: [
      L(couponShape(2, 5, 22, 19, 3, 15.5, 1.75), 'body'),
      L(rr(15.5, 5, 6.5, 14, [0, 3, 3, 0]), 'back'),
      S(line([11.25, 9.25], [6.75, 14.75]), 'paper', 1.75),
      L(join(circ(6.75, 9.5, 1.25), circ(11.25, 14.5, 1.25)), 'paper'),
      glint(3.25, 8, 3),
    ],
  },
  'gift-card': {
    zh: '礼品卡', key: 'wide', cat: 'commerce', words: ['礼品卡', '购物卡', '储值卡', '礼券', 'gift card'],
    layers: [
      L(rr(2, 5, 20, 14, 3), 'body'),
      L(join(rr(7, 5, 3, 14, 0), rr(2, 11, 20, 3, 0)), 'back'),
      L(join(poly([[8.5, 12.5], [5, 9.25], [5, 15.75]], 0.6), poly([[8.5, 12.5], [12, 15.75], [12, 9.25]], 0.6)), 'deep'),
      glint(13.5, 7, 4, false),
    ],
  },
  'money-bag': {
    zh: '钱袋', key: 'portrait', cat: 'commerce', words: ['钱袋', '钱', '财富', '收益', '资金', 'money bag'],
    layers: [
      L(poly([[7.5, 2.25], [16.5, 2.25], [13.75, 7.5], [10.25, 7.5]], [1.25, 1.25, 0, 0]), 'body'),
      L(circ(12, 14, 8), 'body'),
      L(pill(8.5, 6.25, 7, 2.5), 'back'),
      S(join(line([9.75, 10.75], [12, 13.75], [14.25, 10.75]), line([12, 13.75], [12, 18.25]), line([9.75, 15.25], [14.25, 15.25])), 'deep', 1.75),
      glint(5.75, 12, 3),
    ],
  },
  atm: {
    zh: '取款机', key: 'square', cat: 'commerce', words: ['取款机', 'ATM', '取现', '自助银行', 'atm'],
    layers: [
      L(rr(6.5, 9, 11, 12, [0, 0, 2, 2]), 'back'),
      L(circ(12, 17.5, 1.5), 'paper'),
      L(rr(3, 3, 18, 11.5, 3.5), 'body'),
      L(rr(6.5, 5.5, 11, 3.5, 1.5), 'paper'),
      L(pill(6, 10.75, 12, 1.75), 'deep'),
      glint(4.25, 6, 3),
    ],
  },
  'package-open': {
    zh: '拆箱', key: 'square', cat: 'commerce', words: ['拆箱', '开箱', '拆包裹', '收货', 'unboxing', 'package open'],
    layers: [
      L(join(poly([[5, 9.5], [3, 4.75], [8.25, 3], [10.75, 9.5]], [0, 1, 1, 0]), poly([[13.25, 9.5], [15.75, 3], [21, 4.75], [19, 9.5]], [0, 1, 1, 0])), 'body'),
      L(rr(5, 9, 14, 4, 0), 'back'),
      L(rr(5, 12.5, 14, 8.5, [0, 0, 3.25, 3.25]), 'body'),
      L(rr(12, 15, 4.75, 3.75, 1.25), 'paper'),
      glint(6.75, 14, 3.5),
    ],
  },
  gavel: {
    zh: '拍卖', key: 'square', cat: 'commerce', words: ['拍卖', '竞拍', '法槌', '法律', '裁决', 'gavel', 'auction'],
    layers: [
      L(rot(pill(9, 8.6, 16, 2.75), 45, 9.5, 9.975), 'back'),
      L(rr(3, 18.25, 11, 2.75, 1.375), 'back'),
      L(rot(join(rr(3.25, 6.25, 2.75, 7.5, 1), rr(13, 6.25, 2.75, 7.5, 1)), -45, 9.5, 10), 'back'),
      L(rot(rr(5.75, 6.75, 7.5, 6.5, 0), -45, 9.5, 10), 'body'),
      tilt(glint(7, 7.75, 3.5, false), -45, 9.5, 10),
    ],
  },
  'hand-truck': {
    zh: '搬运车', key: 'square', cat: 'commerce', words: ['搬运车', '手推车', '小推车', '搬家', '货运', 'hand truck'],
    layers: [
      L(join(pill(3, 3, 5.5, 2.5), rr(6, 3, 2.5, 17.5, [0, 1.25, 0, 1.25]), rr(6, 18, 15, 2.5, [0, 1.25, 1.25, 1.25])), 'back'),
      L(rr(12.5, 6.5, 8.5, 11.5, 2), 'body'),
      L(circ(8.25, 18.25, 2.75), 'body'),
      L(circ(8.25, 18.25, 1.1), 'deep'),
      glint(14.25, 8.25, 3),
    ],
  },
  'tip-jar': {
    zh: '打赏', key: 'portrait', cat: 'commerce', words: ['打赏', '小费', '赞赏', '捐款', 'tip jar'],
    layers: [
      // 硬币斜着落进罐口，罐身贴着人民币标签
      L(circ(13.5, 5.75, 3.75), 'body'),
      L(circ(13.5, 5.75, 1.5), 'back'),
      L(rr(4, 10.5, 16, 11.5, 4), 'body'),
      L(rr(6, 8.75, 12, 2.5, 1.25), 'back'),
      L(rr(7.5, 12.75, 9, 7.25, 1.75), 'paper'),
      S(join(line([10, 14.25], [12, 16.5], [14, 14.25]), line([12, 16.5], [12, 18.75]), line([10.25, 17], [13.75, 17])), 'deep', 1.5),
      glint(5.5, 13, 3),
    ],
  },
  'membership-card': {
    zh: '会员卡', key: 'wide', cat: 'commerce', words: ['会员卡', '会员', 'VIP', '积分卡', 'membership card'],
    layers: [
      L(rr(2, 5, 20, 14, 3), 'body'),
      L(poly([[5, 9], [7.25, 11.5], [9, 8.75], [10.75, 11.5], [13, 9], [12.25, 15], [5.75, 15]], [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5]), 'back'),
      S(line([15.5, 12], [18.5, 12]), 'deep'),
      glint(4.25, 6.75, 3.5, false),
    ],
  },
  'wallet-cards': {
    zh: '卡包', key: 'landscape', cat: 'commerce', words: ['卡包', '卡夹', '银行卡', '钱包', 'wallet cards'],
    layers: [
      L(rot(rr(4.5, 4, 13, 8, 2), -8, 11, 8), 'back'),
      L(rr(6.5, 6, 13.5, 8, 2), 'body'),
      L(rr(2, 9.5, 20, 10.5, 3.5), 'back'),
      L(rr(2, 12, 20, 8, [0, 0, 3.5, 3.5]), 'body'),
      glint(4, 14, 3.5, false),
    ],
  },
  'barcode-scanner': {
    zh: '扫码', key: 'square', cat: 'commerce', words: ['扫码', '扫码枪', '扫描条码', '收银', 'barcode scanner'],
    // 取景框四角里一组粗细不等的条码竖条，一道扫描线横穿竖条、两端伸出竖条之外。
    // 不画扫码枪：枪形在各个角度都被认成吹风机、锤子、望远镜
    layers: [
      L(join(...[[3, 3, 1, 1], [21, 3, -1, 1], [3, 21, 1, -1], [21, 21, -1, -1]].flatMap(([x, y, sx, sy]) => [
        rr(Math.min(x, x + sx * 2), Math.min(y, y + sy * 5.5), 2, 5.5, 1),
        rr(Math.min(x, x + sx * 5.5), Math.min(y, y + sy * 2), 5.5, 2, 1),
      ])), 'body'),
      L(join(rr(6.5, 6.5, 2.25, 11, 0.5), rr(10.25, 6.5, 1.5, 11, 0.5), rr(13.25, 6.5, 1.5, 11, 0.5), rr(16.25, 6.5, 1.25, 11, 0.5)), 'back'),
      L(pill(2.75, 10.625, 18.5, 2.75), 'body'),
      glint(3.5, 11.375, 2.25, false),
    ],
  },

  // ---------- 时间 ----------
  sundial: {
    zh: '日晷', key: 'square', cat: 'time', words: ['日晷', '古代计时', '时间', '太阳', 'sundial'],
    layers: [
      L(join(rr(9.5, 14, 5, 5, 0), rr(6, 18.5, 12, 2.5, 1.25)), 'back'),
      L(ellipse(12, 13.5, 9, 3.75), 'body'),
      S(line([11.5, 13.5], [8, 15.25]), 'deep'),
      L(poly([[11, 13.5], [11, 2.1], [17, 13.5]], [0.5, 0.75, 0.5]), 'back'),
      glint(4.75, 12.25, 2, false),
    ],
  },
  'calendar-week': {
    zh: '周视图', key: 'square', cat: 'time', words: ['周视图', '本周', '周计划', '日程', 'calendar week', 'week'],
    layers: [
      ...calendarBase(),
      L(rr(7, 12.25, 10, 2.5, 1.25), 'deep'),
      L(join(rr(7, 16, 2.5, 2.5, 0.75), rr(10.75, 16, 2.5, 2.5, 0.75), rr(14.5, 16, 2.5, 2.5, 0.75)), 'paper'),
      glint(4.5, 12, 3.5),
    ],
  },
  'timer-reset': {
    zh: '重新计时', key: 'portrait', cat: 'time', words: ['重新计时', '重置', '重新开始', '计时器', 'timer reset'],
    layers: [
      L(join(rr(10.75, 3.5, 2.5, 3.5, 0), rr(8.75, 2, 6.5, 2.5, 1.25)), 'back'),
      L(circ(12, 14, 8), 'body'),
      S(arc(12, 14, 3.5, -70, 200), 'deep', 1.75),
      L(poly([at(-70, 1.5, 12, 14), at(-110, 4.25, 12, 14), at(-70, 5.5, 12, 14)], 0.4), 'deep'),
      glint(5.5, 11.75, 2.5),
    ],
  },
  'time-zone': {
    zh: '时区', key: 'square', cat: 'time', words: ['时区', '世界时间', '国际时间', '时差', 'time zone'],
    layers: [
      L(circ(10.5, 10.5, 7.5), 'body'),
      L(join(ellipse(10.5, 10.5, 3.5, 7.5), pill(3, 9.5, 15, 2)), 'back', { cut: [ellipse(10.5, 10.5, 1.75, 5.75)] }),
      L(circ(15.75, 15.25, 5.75), 'body'),
      L(circ(15.75, 15.25, 3.75), 'paper'),
      S(line([15.75, 13.25], [15.75, 15.25], [17.25, 15.25]), 'deep', 1.5),
      tilt(glint(4, 7.6, 2.5, false), -45, 5.5, 7.25),
    ],
  },
  pomodoro: {
    zh: '番茄钟', key: 'landscape', cat: 'time', words: ['番茄钟', '番茄工作法', '专注', '计时', 'pomodoro'],
    layers: [
      L(ellipse(12, 13, 10, 7), 'body'),
      L(join(poly([[7, 7], [12, 5.5], [17, 7], [12, 8.75]], 1), rr(11, 4, 2, 3, 0.75)), 'back'),
      S(line([12, 11.5], [12, 14.5], [15, 14.5]), 'deep', 2),
      glint(4.75, 11.5, 3),
    ],
  },

  // ---------- 旅行 ----------
  'ferris-wheel': {
    zh: '摩天轮', key: 'square', cat: 'travel', words: ['摩天轮', '游乐园', '乐园', '游玩', 'ferris wheel'],
    layers: (() => {
      // 轮圈一圈吊着座舱，A 字支架顺着两根辐条落到底座上
      const cy = 11, r = 7;
      const cabin = (a) => { const [x, y] = at(a, r, 12, cy); return rr(x - 1.5, y - 0.75, 3, 2.75, 0.75); };
      return [
        S(join(line([12, cy], at(120, 9.5, 12, cy)), line([12, cy], at(60, 9.5, 12, cy))), 'back', 2.25),
        L(pill(5, 18.75, 14, 2.25), 'back'),
        S(join(...[0, 60, 120].map((a) => line(at(a, r, 12, cy), at(a + 180, r, 12, cy)))), 'body', 1.25),
        S(circ(12, cy, r), 'body', 2),
        L(circ(12, cy, 1.75), 'back'),
        L(join(...[0, 45, 135, 180, 225, 270, 315].map(cabin)), 'back'),
        glint(4.25, 11, 1.5, false),
      ];
    })(),
  },
  'roller-coaster': {
    zh: '过山车', key: 'wide', cat: 'travel', words: ['过山车', '游乐园', '刺激', '游乐设施', 'roller coaster'],
    layers: [
      L(join(rr(3, 14, 1.75, 5, 0), rr(6.75, 14, 1.75, 5, 0), rr(15.5, 14, 1.75, 5, 0), rr(19.25, 14, 1.75, 5, 0)), 'back'),
      S(join(circ(12, 10.875, 4.5), line([3.375, 15.375], [20.625, 15.375])), 'body', 2.75),
      tilt(glint(7.82, 7.065, 2, false), -45, 8.82, 7.69),
    ],
  },
  'picnic-table': {
    zh: '野餐桌', key: 'landscape', cat: 'travel', words: ['野餐桌', '野餐', '露营', '公园', 'picnic table'],
    layers: [
      L(join(rot(pill(7, 6, 2.5, 14.35), 18, 8.25, 13.75), rot(pill(14.5, 6, 2.5, 14.35), -18, 15.75, 13.75)), 'back'),
      L(rr(2.5, 4, 19, 3.5, 1.75), 'body'),
      L(rr(2, 13, 20, 2.75, 1.375), 'body'),
      glint(4.5, 5.1, 3, false),
    ],
  },
  'swimming-pool': {
    zh: '泳池', key: 'landscape', cat: 'travel', words: ['泳池', '游泳池', '游泳', '戏水', 'swimming pool'],
    layers: [
      S(join(arc(6.5, 7.5, 2.5, 180, 360), line([9, 7.5], [9, 12.5]), arc(12.5, 7.5, 2.5, 180, 360), line([15, 7.5], [15, 12.5])), 'back', 2),
      S(wave(3.375, 12.15, 5, 3.45), 'body', 2.75),
      S(wave(3.375, 17.9, 5, 3.45), 'body', 2.75),
      glint(4.375, 10.81, 1.5, false),
    ],
  },
  'summit-flag': {
    zh: '登顶', key: 'landscape', cat: 'travel', words: ['登顶', '山顶', '目标', '成就', '登山', 'summit'],
    layers: [
      L(poly([[12.5, 20], [17.5, 12], [22.6, 20]], [0, 1, 1]), 'back'),
      L(poly([[1, 20], [11, 9.5], [18.5, 20]], [1, 1, 0]), 'body'),
      L(join(rr(10, 3.5, 1.75, 7, 0.5), poly([[11.75, 4], [16.5, 5.75], [11.75, 7.75]], [0, 0.5, 0])), 'back'),
      tilt(glint(6.25, 15, 3), 42, 6.9, 16.25),
    ],
  },
  'hot-spring': {
    zh: '温泉', key: 'square', cat: 'travel', words: ['温泉', '泡汤', '汤泉', '度假', 'hot spring'],
    layers: [
      S(arc(12, 11.5, 8.125, 25, 155), 'body', 2.75),
      S(join(steam(7.5, 15.75, 3, 3.5), steam(12, 14.5, 3, 3.5), steam(16.5, 15.75, 3, 3.5)), 'back', 2.25),
      tilt(glint(3.96, 14.935, 2, false), 60, 4.96, 15.56),
    ],
  },
  'sleeping-bag': {
    zh: '睡袋', key: 'wide', cat: 'travel', words: ['睡袋', '露营', '野营', '户外', 'sleeping bag'],
    layers: [
      // 躺在睡袋里只露出头，睡袋从肩到脚收窄，上方飘着 Z
      S(line([15.5, 5.75], [19, 5.75], [15.5, 9.5], [19, 9.5]), 'back', 1.5),
      L(circ(6, 11.5, 3), 'back'),
      L(poly([[2, 12.25], [11, 12.25], [22, 14], [22, 19], [2, 19]], [3, 4, 2.5, 2.5, 3]), 'body'),
      glint(4.5, 14, 3, false),
    ],
  },
};
