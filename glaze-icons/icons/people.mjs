// 人物与角色。规范见 SPEC.md。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

// 人像：s=1 时占 portrait 4..20 × 2..22；x0、y0 为左上角。round=true 时肩膀是圆顶。
const R2 = (v) => Math.round(v * 1000) / 1000;
const head = (x0, y0, s) => circ(x0 + 8 * s, y0 + 4.5 * s, 4.5 * s);
const shoulders = (x0, y0, s, round) => {
  const X = (u) => R2(x0 + (u - 4) * s), Y = (v) => R2(y0 + (v - 2) * s);
  if (!round) return rr(X(4), Y(13), 16 * s, 9 * s, [4.5 * s, 4.5 * s, 2 * s, 2 * s]);
  return raw(
    ['M', X(4), Y(20)], ['C', X(4), Y(15.5), X(7.6), Y(13), X(12), Y(13)], ['C', X(16.4), Y(13), X(20), Y(15.5), X(20), Y(20)],
    ['C', X(20), Y(21.1), X(19.1), Y(22), X(18), Y(22)], ['L', X(6), Y(22)], ['C', X(4.9), Y(22), X(4), Y(21.1), X(4), Y(20)],
  );
};
// 一个人（同一色调）
const person = (x0, y0, s, round, tone) => L(join(head(x0, y0, s), shoulders(x0, y0, s, round)), tone);

// 两个人：前面的人在左下（主体），后面的人在右上（后片）
const pair = (round) => [
  round ? person(8.84, 3.5, 0.76, true, 'back') : person(9.5, 3, 0.72, false, 'back'),
  person(3, 5, 0.8, round, 'body'),
  glint(7.6, 7.9 - 0.75, 2.25),
];
// 三个人：中间一人在前（主体），两侧各一人稍矮、在后（后片）
const group = (round) => [
  person(2, 8, 0.6, round, 'back'),
  person(12.4, 8, 0.6, round, 'back'),
  person(5.6, 4, 0.8, round, 'body'),
  glint(9.6, 6.15, 2.25),
];

// 心形：两个圆加一块菱形
const heartShape = () => {
  const d = 7.456, r = d / Math.SQRT2, c = 12;
  return {
    left: circ(12 - d / 2, c - d / 2, r),
    right: circ(12 + d / 2, c - d / 2, r),
    tip: poly([[12 - d, c], [12, c - d], [12 + d, c], [12, 22]], [0, 0, 0, 1.75]),
  };
};

// 表情：同一张脸，五官用细节色
const face = (...features) => [
  L(circ(12, 12, 10), 'body'),
  ...features,
  { ...glint(5.7, 5.2, 3), shape: rot(glint(5.7, 5.2, 3).shape, 45, 6.325, 6.7) },
];
const eyes = L(join(circ(8.75, 9.5, 1.35), circ(15.25, 9.5, 1.35)), 'deep');

export default {
  user: {
    zh: '用户', key: 'portrait', cat: 'people', words: ['用户', '个人', '账号', '头像', '我的', 'user', 'account'],
    layers: [
      L(shoulders(4, 2, 1, false), 'back'),
      L(head(4, 2, 1), 'body'),
      glint(9.4, 4.4, 2.75),
    ],
  },
  'user-round': {
    zh: '个人', key: 'portrait', cat: 'people', words: ['个人', '头像', '成员', '个人资料', 'user', 'avatar', 'profile'],
    layers: [
      L(shoulders(4, 2, 1, true), 'back'),
      L(head(4, 2, 1), 'body'),
      glint(9.4, 4.4, 2.75),
    ],
  },
  users: {
    zh: '多人', key: 'square', cat: 'people', words: ['多人', '用户组', '成员', '好友', 'users', 'people'],
    layers: pair(false),
  },
  'users-round': {
    zh: '成员', key: 'square', cat: 'people', words: ['成员', '好友', '联系人', '团队', 'users', 'members'],
    layers: pair(true),
  },
  'user-group': {
    zh: '群组', key: 'landscape', cat: 'people', words: ['群组', '团队', '社群', '组织', '部门', 'group', 'team'],
    layers: group(false),
  },
  'person-standing': {
    zh: '人物', key: 'tall', cat: 'people', words: ['人物', '站立', '行人', '人形', 'person', 'human'],
    layers: [
      L(join(rot(pill(6, 9.25, 3, 7.5), 9, 9, 10.75), rot(pill(15, 9.25, 3, 7.5), -9, 15, 10.75)), 'back'),
      L(join(pill(8.5, 14, 2.75, 8), pill(12.75, 14, 2.75, 8)), 'back'),
      L(circ(12, 4.75, 2.75), 'body'),
      L(rr(8.5, 9, 7, 8.5, [3, 3, 1.5, 1.5]), 'body'),
      glint(9.9, 10.6, 3),
    ],
  },
  accessibility: {
    zh: '无障碍', key: 'circle', cat: 'people', words: ['无障碍', '辅助功能', '残障', '包容', 'accessibility', 'a11y'],
    layers: [
      L(circ(12, 12, 10), 'body'),
      L(join(circ(12, 6.5, 2), rr(6.75, 9.25, 10.5, 2.25, 1.125), rr(10.875, 9.5, 2.25, 5.5, 0)), 'paper'),
      S(line([9.25, 18.25], [12, 14.25], [14.75, 18.25]), 'paper', 2.25),
      { ...glint(6.4, 5.55, 3), shape: rot(glint(6.4, 5.55, 3).shape, 45, 7.025, 7.05) },
    ],
  },
  contact: {
    zh: '联系人', key: 'landscape', cat: 'people', words: ['联系人', '名片', '个人卡片', '资料卡', 'contact'],
    layers: [
      L(rr(2, 4, 20, 16, 3.5), 'body'),
      L(join(circ(12, 9.75, 3), rr(7.25, 14.25, 9.5, 5.75, [4, 4, 0, 0])), 'back'),
      glint(4, 7, 4),
    ],
  },
  'id-card': {
    zh: '身份证', key: 'landscape', cat: 'people', words: ['身份证', '证件', '身份', '实名', 'id card', 'identity'],
    layers: [
      L(rr(2, 4, 20, 16, 3.75), 'body'),
      L(rr(4.75, 7.5, 6.25, 7.5, 2), 'back'),
      S(line([13.75, 9.25], [18.5, 9.25]), 'deep'),
      S(line([13.75, 12.75], [17, 12.75]), 'deep'),
      glint(5, 17, 4, false),
    ],
  },
  'id-badge': {
    zh: '工牌', key: 'portrait', cat: 'people', words: ['工牌', '胸牌', '员工卡', '门禁卡', '通行证', 'badge', 'id badge'],
    layers: [
      L(rr(4, 4.5, 16, 17.5, 3.5), 'body'),
      L(rr(9, 2, 6, 4.5, 1.5), 'back'),
      L(join(circ(12, 11.25, 2.75), rr(7.75, 15.5, 8.5, 3.75, [3, 3, 1, 1])), 'back'),
      glint(5.75, 8, 3.5),
    ],
  },
  crown: {
    zh: '皇冠', key: 'wide', cat: 'fashion', words: ['皇冠', '会员', 'VIP', '高级版', '冠军', 'crown', 'premium'],
    layers: [
      L(poly([[3.75, 6.75], [8, 12], [12, 6.75], [16, 12], [20.25, 6.75], [19, 16], [5, 16]], [0.75, 0.75, 0.75, 0.75, 0.75, 0, 0]), 'body'),
      L(join(circ(3.75, 6.75, 1.75), circ(12, 6.75, 1.75), circ(20.25, 6.75, 1.75)), 'back'),
      L(rr(5, 15.5, 14, 3.5, [0, 0, 1.5, 1.5]), 'back'),
      glint(6.25, 13, 3.5, false),
    ],
  },
  heart: {
    zh: '喜欢', key: 'square', cat: 'people', words: ['喜欢', '爱心', '收藏', '点赞', 'heart', 'like', 'love'],
    layers: [
      L(join(heartShape().right, heartShape().tip), 'back'),
      L(join(heartShape().left, poly([[12 - 7.456, 12], [12, 12 - 7.456], [12 + 7.456, 12], [12, 22]], [0, 0, 0, 1.75])), 'body'),
      { ...glint(5.9, 6.25, 3), shape: rot(glint(5.9, 6.25, 3).shape, 40, 6.525, 7.75) },
    ],
  },
  smile: {
    zh: '微笑', key: 'circle', cat: 'emoji', words: ['微笑', '开心', '满意', '好评', 'smile', 'happy'],
    layers: face(eyes, S(arc(12, 12, 4.75, 30, 150), 'deep')),
  },
  frown: {
    zh: '难过', key: 'circle', cat: 'emoji', words: ['难过', '不开心', '不满意', '差评', 'frown', 'sad'],
    layers: face(eyes, S(arc(12, 19.75, 4.5, 215, 325), 'deep')),
  },
  meh: {
    zh: '一般', key: 'circle', cat: 'emoji', words: ['一般', '无感', '还行', '中评', 'meh', 'neutral'],
    layers: face(eyes, S(line([8.5, 15.75], [15.5, 15.75]), 'deep')),
  },
  laugh: {
    zh: '大笑', key: 'circle', cat: 'emoji', words: ['大笑', '哈哈', '欢乐', '好笑', 'laugh', 'joy'],
    layers: face(
      S(join(arc(8.75, 10.75, 1.9, 200, 340), arc(15.25, 10.75, 1.9, 200, 340)), 'deep'),
      L(rr(7.5, 13, 9, 4.75, [0.75, 0.75, 4.5, 4.5]), 'deep'),
    ),
  },
  angry: {
    zh: '生气', key: 'circle', cat: 'emoji', words: ['生气', '愤怒', '不满', '恼火', 'angry', 'mad'],
    layers: face(
      S(join(line([8, 8.75], [10.5, 10.25]), line([16, 8.75], [13.5, 10.25])), 'deep', 2),
      S(arc(12, 19.75, 4.5, 215, 325), 'deep'),
    ),
  },
  ghost: {
    zh: '幽灵', key: 'portrait', cat: 'people', words: ['幽灵', '鬼', '万圣节', '匿名', '隐身', 'ghost'],
    layers: [
      L(join(rr(4, 2, 16, 17.5, [8, 8, 0, 0]), circ(7, 19, 3), circ(12, 19, 3), circ(17, 19, 3)), 'body'),
      L(join(ellipse(9.25, 10, 1.3, 1.8), ellipse(14.75, 10, 1.3, 1.8)), 'deep'),
      { ...glint(6.9, 4.4, 3), shape: rot(glint(6.9, 4.4, 3).shape, 45, 7.525, 5.9) },
    ],
  },
  glasses: {
    zh: '眼镜', key: 'wide', cat: 'fashion', words: ['眼镜', '近视镜', '墨镜', '阅读', 'glasses', 'eyewear'],
    layers: [
      S(join(line([3.25, 11], [5.25, 6]), line([20.75, 11], [18.75, 6])), 'back', 2),
      L(join(rr(2, 10, 9, 9, 3.5), rr(13, 10, 9, 9, 3.5), rr(10, 11, 4, 2, 0)), 'body'),
      L(join(rr(3.5, 11.5, 6, 6, 2.25), rr(14.5, 11.5, 6, 6, 2.25)), 'back'),
      { ...glint(4.75, 13.75, 2.75, false), shape: rot(glint(4.75, 13.75, 2.75, false).shape, -45, 6.125, 14.375) },
    ],
  },
  balloon: {
    zh: '气球', key: 'tall', cat: 'celebration', words: ['气球', '派对', '生日', '庆祝', 'balloon', 'party'],
    layers: [
      S(arc(9, 18.25, 3, 0, 75), 'back', 1.5),
      L(poly([[12, 15.75], [14, 18.5], [10, 18.5]], [0.5, 0.75, 0.75]), 'back'),
      L(ellipse(12, 9.25, 7, 7.25), 'body'),
      { ...glint(7.4, 5.6, 3.5), shape: rot(glint(7.4, 5.6, 3.5).shape, 30, 8.025, 7.35) },
    ],
  },
  'party-popper': {
    zh: '庆祝', key: 'square', cat: 'celebration', words: ['庆祝', '礼花', '派对', '恭喜', '成功', 'party popper', 'celebrate'],
    layers: [
      L(poly([[2.3, 21.7], [7.75, 9.25], [14.75, 16.25]], [1, 0.5, 0.5]), 'body'),
      L(rot(ellipse(11.25, 12.75, 4.95, 1.75), 45, 11.25, 12.75), 'back'),
      L(join(circ(12.75, 4.75, 1.6), circ(19.4, 11.25, 1.6)), 'back', { sheen: false }),
      L(join(rot(pill(16.25, 2.75, 2.25, 5.5), 35, 17.375, 5.5), rot(pill(16.5, 13.5, 2.25, 4.5), -30, 17.625, 15.75)), 'body', { sheen: false }),
      { ...glint(6.15, 14.25, 3), shape: rot(glint(6.15, 14.25, 3).shape, 21, 6.775, 15.75) },
    ],
  },
  shirt: {
    zh: 'T 恤', key: 'square', cat: 'fashion', words: ['T恤', '衣服', '上衣', '服装', 'shirt', 't-shirt'],
    layers: [
      L(join(poly([[7.5, 2.6], [2.5, 7], [5.75, 11.75], [9, 9]], [0.5, 1.5, 1.5, 0]), poly([[16.5, 2.6], [21.5, 7], [18.25, 11.75], [15, 9]], [0.5, 1.5, 1.5, 0])), 'back'),
      L(rr(6.5, 3, 11, 18, [0.5, 0.5, 2.25, 2.25]), 'body'),
      L(raw(['M', 9.25, 3], ['L', 14.75, 3], ['C', 14.75, 5, 13.6, 6.25, 12, 6.25], ['C', 10.4, 6.25, 9.25, 5, 9.25, 3]), 'back'),
      glint(8, 8.5, 4.5),
    ],
  },
};
