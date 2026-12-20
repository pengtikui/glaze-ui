// 商业与金融：钱、卡、票据、购物、店铺。
// 钱币一组：纸币是“点、大圆、点”，一叠纸币错开两张，硬币是摞起来的两堆，货币符号是一枚带符号的硬币。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });

// 硬币：主体外圈 + 后片内圆，符号用纸面
const coinRim = L(circ(12, 12, 10), 'body');
const coinFace = L(circ(12, 12, 7), 'back');
const coinGlint = tilt(glint(4.5, 5.365, 3, false), -45, 6, 6);

// 花边徽章：和 badge-verified 同一个形状
const rosettePts = Array.from({ length: 24 }, (_, i) => {
  const a = (i * 15 - 90) * Math.PI / 180, r = i % 2 ? 10.35 : 8.6;
  return [12 + r * Math.cos(a), 12 + r * Math.sin(a)];
});
const rosette = poly(rosettePts, 1.1);
const rosetteRight = poly(rosettePts.slice(0, 13), rosettePts.slice(0, 13).map((_, i) => (i === 0 || i === 12 ? 0 : 1.1)));

// 摞起来的硬币：每枚 8.25×4.5，从下往上主体、后片交替
const coinStack = (x, n, tone0) => Array.from({ length: n }, (_, i) => L(rr(x, 16.5 - i * 4.5, 8.25, 4.5, 1.75), (i % 2 === 0) === (tone0 === 'body') ? 'body' : 'back'));

export default {
  'credit-card': {
    zh: '银行卡', key: 'wide', cat: 'commerce', words: ['银行卡', '信用卡', '储蓄卡', '刷卡', '支付', 'credit card'],
    layers: [
      L(rr(2, 5, 20, 14, 3), 'body'),
      L(rr(2, 8.5, 20, 3, 0), 'back'),
      L(rr(4.75, 14, 4.75, 3.25, 1), 'paper'),
      glint(4.5, 6.25, 3.5, false),
    ],
  },
  banknote: {
    zh: '纸币', key: 'wide', cat: 'commerce', words: ['纸币', '钞票', '现金', '付款', 'banknote'],
    layers: [
      L(rr(2, 5, 20, 14, 3), 'body'),
      L(join(circ(5.75, 12, 1.15), circ(12, 12, 2.75), circ(18.25, 12, 1.15)), 'deep'),
      glint(4.5, 6.75, 4, false),
    ],
  },
  banknotes: {
    zh: '一叠钞票', key: 'landscape', cat: 'commerce', words: ['钞票', '一叠钱', '现金', '工资', '收入', 'banknotes'],
    layers: [
      L(rr(5, 4, 17, 10.5, 2.75), 'back'),
      L(rr(2, 9.5, 17, 10.5, 2.75), 'body'),
      L(join(circ(5.5, 14.75, 1.1), circ(10.5, 14.75, 2.5), circ(15.5, 14.75, 1.1)), 'deep'),
      glint(4, 11.25, 3, false),
    ],
  },
  coins: {
    zh: '硬币', key: 'square', cat: 'commerce', words: ['硬币', '零钱', '余额', '积蓄', '金币', 'coins'],
    layers: [
      ...coinStack(12.75, 4, 'body'),
      ...coinStack(3, 2, 'back'),
      glint(14.75, 4.625, 3, false),
    ],
  },
  'currency-dollar': {
    zh: '美元', key: 'circle', cat: 'commerce', words: ['美元', '价格', '金额', '货币', 'dollar'],
    layers: [
      coinRim, coinFace,
      S(join(arc(12, 10, 2.1, -20, -270), arc(12, 14, 2.1, -90, 160)), 'paper', 1.75),
      S(line([12, 6.75], [12, 17.25]), 'paper', 1.75),
      coinGlint,
    ],
  },
  'currency-yuan': {
    zh: '人民币', key: 'circle', cat: 'commerce', words: ['人民币', '元', '日元', '价格', '货币', 'yuan'],
    layers: [
      coinRim, coinFace,
      S(join(line([9, 7.75], [12, 11.75], [15, 7.75]), line([12, 11.75], [12, 17]), line([9.5, 12.25], [14.5, 12.25]), line([9.5, 14.75], [14.5, 14.75])), 'paper', 1.75),
      coinGlint,
    ],
  },
  percent: {
    zh: '百分比', key: 'square', cat: 'commerce', words: ['百分比', '百分号', '折扣', '比例', 'percent'],
    layers: [
      L(join(circ(6.5, 6.5, 3.5), circ(17.5, 17.5, 3.5)), 'back', { cut: [circ(6.5, 6.5, 1.5), circ(17.5, 17.5, 1.5)] }),
      L(rot(pill(2.75, 10.5, 18.5, 3), -45), 'body'),
      tilt(glint(13.5, 8.375, 3, false), -45, 15, 9),
    ],
  },
  'badge-percent': {
    zh: '优惠', key: 'circle', cat: 'commerce', words: ['优惠', '折扣', '促销', '优惠券', '特价', 'discount'],
    layers: [
      L(rosette, 'body'), L(rosetteRight, 'back'),
      S(line([14.5, 9], [9.5, 15]), 'paper', 2),
      L(join(circ(9.25, 9.25, 1.4), circ(14.75, 14.75, 1.4)), 'paper'),
      glint(5.75, 8.5, 3),
    ],
  },
  barcode: {
    zh: '条形码', key: 'landscape', cat: 'commerce', words: ['条形码', '条码', '扫码', '商品编码', 'barcode'],
    layers: [
      L(rr(2, 4, 20, 16, 3.5), 'body'),
      L(join(rr(5.5, 8, 1.5, 8, 0.5), rr(8.5, 8, 2.75, 8, 0.5), rr(12.75, 8, 1.5, 8, 0.5), rr(15.75, 8, 1.5, 8, 0.5)), 'deep'),
      glint(4.25, 6, 3.5, false),
    ],
  },
  'qr-code': {
    zh: '二维码', key: 'square', cat: 'commerce', words: ['二维码', '扫一扫', '扫码', '付款码', 'qr code'],
    layers: [
      L(join(rr(3, 3, 8, 8, 2.25), rr(13, 3, 8, 8, 2.25), rr(3, 13, 8, 8, 2.25)), 'body'),
      L(join(rr(5.875, 5.875, 2.25, 2.25, 0.75), rr(15.875, 5.875, 2.25, 2.25, 0.75), rr(5.875, 15.875, 2.25, 2.25, 0.75)), 'paper'),
      L(join(rr(13, 13, 3, 3, 1), rr(18, 13, 3, 3, 1), rr(13, 18, 3, 3, 1)), 'back'),
      glint(3.8, 5.25, 2),
    ],
  },
  wallet: {
    zh: '钱包', key: 'landscape', cat: 'commerce', words: ['钱包', '余额', '支付', '零钱包', 'wallet'],
    layers: [
      L(rr(3.5, 4, 15, 6, 2.5), 'back'),
      L(rr(2, 6.5, 20, 13.5, 3.5), 'body'),
      L(rr(14.5, 10.5, 7.5, 5.5, [2.75, 0, 0, 2.75]), 'back'),
      L(circ(17.25, 13.25, 1.25), 'paper'),
      glint(4, 8.5, 3.5),
    ],
  },
  'piggy-bank': {
    zh: '存钱罐', key: 'wide', cat: 'commerce', words: ['存钱罐', '储蓄', '攒钱', '理财', '预算', 'piggy bank'],
    layers: [
      L(join(rr(6.25, 15, 3, 4, [0, 0, 1.25, 1.25]), rr(13.75, 15, 3, 4, [0, 0, 1.25, 1.25])), 'back'),
      L(ellipse(11, 12.25, 9, 6.25), 'body'),
      L(poly([[11.75, 7.25], [13.75, 5], [15.75, 7.75]], [0.5, 0.75, 0.5]), 'back'),
      L(rr(18.25, 10, 3.75, 4.75, [1.25, 1.75, 1.75, 1.25]), 'back'),
      L(join(pill(7.5, 8.25, 5, 1.75), circ(15.75, 10.75, 1.1)), 'deep'),
      glint(4.75, 10.5, 3),
    ],
  },
  basket: {
    zh: '购物篮', key: 'landscape', cat: 'commerce', words: ['购物篮', '菜篮', '买菜', '采购', '订单', 'basket'],
    layers: [
      S(arc(12, 11, 6, 200, 340), 'back', 2),
      L(pill(2, 9.75, 20, 3.5), 'back'),
      L(poly([[3.5, 13], [20.5, 13], [18.75, 20], [5.25, 20]], [0, 0, 2.5, 2.5]), 'body', { cut: [pill(7.75, 14.75, 1.75, 3.25), pill(11.125, 14.75, 1.75, 3.25), pill(14.5, 14.75, 1.75, 3.25)] }),
      glint(5, 14, 3.5),
    ],
  },
  'shopping-cart': {
    zh: '购物车', key: 'square', cat: 'commerce', words: ['购物车', '加购', '结算', '下单', 'shopping cart'],
    layers: [
      S(line([4.25, 4.25], [6.25, 4.25], [8.5, 15.75], [17.5, 15.75]), 'back', 2.5),
      L(join(circ(9.5, 19, 2), circ(16.5, 19, 2)), 'back'),
      L(poly([[6.5, 6.5], [21, 6.5], [19.1, 14.5], [8.1, 14.5]], [1, 1.5, 1.5, 0]), 'body'),
      glint(8.75, 8.25, 4, false),
    ],
  },
  'shopping-bag': {
    zh: '购物袋', key: 'portrait', cat: 'commerce', words: ['购物袋', '购物', '买东西', '订单', '商城', 'shopping bag'],
    layers: [
      S(join(line([8.75, 9], [9.25, 3]), line([9.25, 3], [14.75, 3]), line([14.75, 3], [15.25, 9])), 'back', 2),
      L(poly([[5.25, 7], [18.75, 7], [20, 22], [4, 22]], [1.5, 1.5, 3, 3]), 'body'),
      L(poly([[5.25, 7], [18.75, 7], [19.05, 10.5], [4.95, 10.5]], [1.5, 1.5, 0, 0]), 'back'),
      glint(6.25, 12.5, 4),
    ],
  },
  handbag: {
    zh: '手提包', key: 'landscape', cat: 'fashion', words: ['手提包', '女包', '包包', '时尚', '配饰', 'handbag'],
    layers: [
      S(arc(12, 9.5, 4.5, 180, 360), 'back', 2),
      L(poly([[5.5, 9], [18.5, 9], [23.1, 20], [0.9, 20]], [1.5, 1.5, 3, 3]), 'body'),
      L(poly([[5.5, 9], [18.5, 9], [20.2, 13], [3.8, 13]], [1.5, 1.5, 0, 0]), 'back'),
      L(rr(10.5, 11.5, 3, 3, 1), 'paper'),
      glint(4.75, 15.25, 4, false),
    ],
  },
  briefcase: {
    zh: '公文包', key: 'landscape', cat: 'commerce', words: ['公文包', '工作', '商务', '职业', '办公', 'briefcase'],
    layers: [
      L(rr(8, 4, 8, 5.5, 2), 'back', { cut: [rr(10, 6, 4, 3.5, 0.75)] }),
      L(rr(2, 7.5, 20, 12.5, 3.5), 'body'),
      L(rr(2, 12, 20, 2.5, 0), 'back'),
      L(rr(10.25, 11, 3.5, 4.5, 1), 'paper'),
      glint(4.25, 9.25, 4.5, false),
    ],
  },
  calculator: {
    zh: '计算器', key: 'portrait', cat: 'commerce', words: ['计算器', '计算', '算账', '会计', 'calculator'],
    layers: [
      L(rr(4, 2, 16, 20, 3.5), 'body'),
      L(rr(7.75, 5, 9.5, 4.5, 1.5), 'paper'),
      L(join(rr(6.375, 12.25, 2.75, 2.75, 0.75), rr(10.625, 12.25, 2.75, 2.75, 0.75), rr(14.875, 12.25, 2.75, 2.75, 0.75),
        rr(6.375, 16.5, 2.75, 2.75, 0.75), rr(10.625, 16.5, 2.75, 2.75, 0.75), rr(14.875, 16.5, 2.75, 2.75, 0.75)), 'back'),
      glint(5.25, 5, 3),
    ],
  },
  gem: {
    zh: '钻石', key: 'landscape', cat: 'commerce', words: ['钻石', '宝石', '会员', '高级', 'VIP', 'gem'],
    layers: [
      L(poly([[6.5, 4], [17.5, 4], [22, 9.5], [12, 20.6], [2, 9.5]], [1.5, 1.5, 1, 1.5, 1]), 'body'),
      L(poly([[12, 9.5], [22, 9.5], [12, 20.6]], [0, 1, 1.5]), 'back'),
      L(poly([[14.5, 4], [17.5, 4], [22, 9.5], [17, 9.5]], [0, 1.5, 1, 0]), 'back'),
      glint(6.5, 6, 3.5, false),
    ],
  },
  gift: {
    zh: '礼物', key: 'square', cat: 'commerce', words: ['礼物', '礼品', '礼盒', '奖励', '生日', 'gift'],
    layers: [
      L(join(rot(ellipse(8.75, 5.75, 3.25, 2), -25, 8.75, 5.75), rot(ellipse(15.25, 5.75, 3.25, 2), 25, 15.25, 5.75)), 'body'),
      L(join(rr(3, 7.5, 18, 4.5, 1.25), circ(12, 6.25, 1.75)), 'back'),
      L(rr(4, 11.5, 16, 9.5, [0, 0, 3, 3]), 'body'),
      L(rr(10.5, 11.5, 3, 9.5, 0), 'back'),
      glint(5.75, 13, 3.5),
    ],
  },
  invoice: {
    zh: '账单', key: 'portrait', cat: 'commerce', words: ['账单', '发票', '对账单', '缴费', '开票', 'invoice'],
    layers: [
      L(poly([[4, 2], [15, 2], [20, 7], [20, 22], [4, 22]], [3.5, 0.5, 0.5, 3.5, 3.5]), 'body'),
      L(poly([[15, 2], [20, 7], [15, 7]], [0.5, 0.5, 1.25]), 'back'),
      S(join(line([7.5, 7], [11.5, 7]), line([7.5, 11], [16.5, 11])), 'deep'),
      L(rr(10, 14.5, 7, 4.5, 1.5), 'paper'),
      glint(5.75, 12.5, 3.5),
    ],
  },
  receipt: {
    zh: '收据', key: 'tall', cat: 'commerce', words: ['收据', '小票', '购物小票', '交易记录', '报销', 'receipt'],
    layers: [
      L(poly([[5, 2], [6.75, 3.75], [8.5, 2], [10.25, 3.75], [12, 2], [13.75, 3.75], [15.5, 2], [17.25, 3.75], [19, 2],
        [19, 22], [17.25, 20.25], [15.5, 22], [13.75, 20.25], [12, 22], [10.25, 20.25], [8.5, 22], [6.75, 20.25], [5, 22]], 0.5), 'body'),
      S(line([9.25, 9], [15.5, 9]), 'deep'),
      S(line([9.25, 13], [13.5, 13]), 'deep'),
      glint(6.6, 7, 4),
    ],
  },
  landmark: {
    zh: '银行', key: 'square', cat: 'commerce', words: ['银行', '金融机构', '政府', '博物馆', '机构', 'landmark'],
    layers: [
      L(poly([[3, 9.25], [12, 3], [21, 9.25]], [1, 1.5, 1]), 'back'),
      L(join(rr(4.25, 9.25, 2.75, 9.25, 0), rr(8.5, 9.25, 2.75, 9.25, 0), rr(12.75, 9.25, 2.75, 9.25, 0), rr(17, 9.25, 2.75, 9.25, 0)), 'body'),
      L(rr(3, 18.5, 18, 2.5, 1.25), 'back'),
      glint(5, 11, 4),
    ],
  },
  package: {
    zh: '包裹', key: 'square', cat: 'commerce', words: ['包裹', '快递', '纸箱', '发货', '物流', 'package'],
    layers: [
      L(rr(3, 3, 18, 6.5, 2.25), 'back'),
      L(join(rr(4.25, 9, 15.5, 12, [0, 0, 3.25, 3.25]), rr(10.25, 3, 3.5, 6.5, 0)), 'body'),
      L(rr(12, 14.25, 5, 4, 1.25), 'paper'),
      glint(6, 11, 4),
    ],
  },
  scale: {
    zh: '天平', key: 'square', cat: 'commerce', words: ['天平', '平衡', '公正', '法律', '对比', 'scale'],
    layers: [
      S(join(line([6.25, 7], [3.75, 12.5]), line([6.25, 7], [8.75, 12.5])), 'back', 1.5),
      S(join(line([17.75, 7], [15.25, 12.5]), line([17.75, 7], [20.25, 12.5])), 'back', 1.5),
      L(join(rr(11, 4.5, 2, 15, 0), pill(3.75, 6, 16.5, 2), circ(12, 4.75, 1.75)), 'back'),
      L(rr(3, 12.25, 6.5, 4, [0, 0, 3.25, 3.25]), 'body'),
      L(rr(14.5, 12.25, 6.5, 4, [0, 0, 3.25, 3.25]), 'body'),
      L(rr(6.5, 18.5, 11, 2.5, [1.25, 1.25, 1.25, 1.25]), 'body'),
      glint(4.5, 13, 2.5, false),
    ],
  },
  store: {
    zh: '商店', key: 'square', cat: 'commerce', words: ['商店', '店铺', '门店', '商家', '零售', 'store'],
    layers: [
      L(rr(4.5, 9, 15, 12, [0, 0, 3, 3]), 'body'),
      L(rr(13, 13, 4.25, 8, [1.5, 1.5, 0, 0]), 'back'),
      L(rr(7, 13, 4, 4, 1.25), 'paper'),
      L(join(rr(3, 3, 18, 5, [2, 2, 0, 0]), circ(5.25, 8, 2.25), circ(9.75, 8, 2.25), circ(14.25, 8, 2.25), circ(18.75, 8, 2.25)), 'back'),
      glint(5.25, 4.25, 3.5, false),
    ],
  },
  tag: {
    zh: '标签', key: 'wide', cat: 'commerce', words: ['标签', '价签', '吊牌', '分类', 'tag'],
    layers: [
      L(poly([[2, 12], [8.5, 5], [22, 5], [22, 19], [8.5, 19]], [1, 1.5, 3, 3, 1.5]), 'body', { cut: [circ(8.75, 12, 1.5)] }),
      L(circ(8.75, 12, 3), 'back', { cut: [circ(8.75, 12, 1.5)] }),
      glint(13.75, 7.5, 5, false),
    ],
  },
  tags: {
    zh: '多个标签', key: 'landscape', cat: 'commerce', words: ['标签', '多个标签', '分类', '关键词', 'tags'],
    layers: [
      L(move(rot(poly([[6, 10], [10.5, 5], [21, 5], [21, 15], [10.5, 15]], [1, 1.5, 2.5, 2.5, 1.5]), -12, 14, 10), 0.6, 0), 'back'),
      L(poly([[2, 14], [6.5, 9], [18, 9], [18, 20], [6.5, 20]], [1, 1.5, 2.5, 2.5, 1.5]), 'body', { cut: [circ(6.75, 14.5, 1.5)] }),
      glint(10.5, 11, 4, false),
    ],
  },
};
