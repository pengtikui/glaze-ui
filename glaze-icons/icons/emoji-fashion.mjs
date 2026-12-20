// 表情、服饰与美妆。规范见 SPEC.md。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });

// 表情：与 people.mjs 的 smile、frown 同一张脸、同一套眼睛和嘴
const face = (...features) => [
  L(circ(12, 12, 10), 'body'),
  ...features,
  tilt(glint(5.7, 5.2, 3), 45, 6.325, 6.7),
];
const eyeL = circ(8.75, 9.5, 1.35);
const eyeR = circ(15.25, 9.5, 1.35);
const eyes = L(join(eyeL, eyeR), 'deep');
// 眯起的眼睛（∩），与 laugh 相同
const happyL = arc(8.75, 10.75, 1.9, 200, 340);
const happyR = arc(15.25, 10.75, 1.9, 200, 340);
const smileMouth = arc(12, 12, 4.75, 30, 150);
const frownMouth = arc(12, 19.75, 4.5, 215, 325);

// 水滴：尖头朝上，top 为尖端，h 为高度
const drop = (cx, top, h) => poly([[cx, top], [cx + h * 0.42, top + h * 0.62], [cx, top + h], [cx - h * 0.42, top + h * 0.62]], [0.5, h * 0.3, h * 0.3, h * 0.3]);

// 小爱心：宽 w，(cx, cy) 为两瓣圆心连线的中点
const heart = (cx, cy, w) => {
  const s = w / 18, d = 7.456 * s, r = d / Math.SQRT2;
  return join(
    circ(cx - d / 2, cy, r),
    circ(cx + d / 2, cy, r),
    poly([[cx - d, cy + d / 2], [cx, cy - d / 2], [cx + d, cy + d / 2], [cx, cy + d / 2 + d]], [0, 0, 0, 0.5]),
  );
};

// 墨镜镜片：上宽下圆
const lens = poly([[2.25, 9.5], [10.75, 9.5], [10.25, 15], [7.75, 19], [4.75, 19], [2.25, 15]], [0.5, 0.5, 2.5, 2, 2, 2.5]);

// 口红：竖着画好后整体斜放
const lip = (shape) => move(rot(shape, 40), 0.25, -0.75);

export default {
  // ---------- 表情 ----------
  wink: {
    zh: '眨眼', key: 'circle', cat: 'emoji', words: ['眨眼', '调皮', '俏皮', '使眼色', 'wink'],
    layers: face(S(happyL, 'deep'), L(eyeR, 'deep'), S(smileMouth, 'deep')),
  },
  surprised: {
    zh: '惊讶', key: 'circle', cat: 'emoji', words: ['惊讶', '吃惊', '震惊', '哇', 'surprised', 'wow'],
    layers: face(eyes, L(ellipse(12, 15.75, 2, 2.5), 'deep')),
  },
  cry: {
    zh: '哭泣', key: 'circle', cat: 'emoji', words: ['哭泣', '伤心', '流泪', '难受', 'cry', 'tear'],
    layers: face(L(drop(8.75, 10, 5), 'paper'), eyes, S(frownMouth, 'deep')),
  },
  'heart-eyes': {
    zh: '喜爱', key: 'circle', cat: 'emoji', words: ['喜爱', '爱心眼', '心动', '喜欢', 'heart eyes', 'love'],
    layers: face(L(join(heart(8.5, 9.75, 5), heart(15.5, 9.75, 5)), 'deep'), S(smileMouth, 'deep')),
  },
  cool: {
    zh: '酷', key: 'circle', cat: 'emoji', words: ['酷', '墨镜', '得意', '帅气', 'cool', 'sunglasses'],
    layers: face(
      L(join(rr(5, 9, 6.25, 4.5, [1, 1, 2.5, 2.5]), rr(12.75, 9, 6.25, 4.5, [1, 1, 2.5, 2.5]), rr(10.5, 9.25, 3, 1.75, 0)), 'deep'),
      S(arc(12.5, 12.25, 4, 30, 140), 'deep'),
    ),
  },
  sleepy: {
    zh: '困倦', key: 'circle', cat: 'emoji', words: ['困倦', '困了', '犯困', '睡觉', 'sleepy', 'tired'],
    layers: face(S(join(arc(8.75, 8.75, 1.9, 20, 160), arc(15.25, 8.75, 1.9, 20, 160)), 'deep'), L(ellipse(12, 16, 1.5, 1.75), 'deep')),
  },
  sick: {
    zh: '不舒服', key: 'circle', cat: 'emoji', words: ['不舒服', '生病', '口罩', '感冒', 'sick', 'mask'],
    layers: face(
      S(join(line([6, 13.25], [2.75, 10.75]), line([18, 13.25], [21.25, 10.75])), 'back', 1.5),
      eyes,
      L(rr(5.5, 12.25, 13, 7, [2, 2, 4.5, 4.5]), 'paper'),
    ),
  },
  kiss: {
    zh: '飞吻', key: 'circle', cat: 'emoji', words: ['飞吻', '亲亲', '么么哒', '爱你', 'kiss'],
    layers: face(
      eyes,
      S(join(arc(11.5, 14.25, 1.35, -90, 90), arc(11.5, 16.95, 1.35, -90, 90)), 'deep'),
      L(heart(16.5, 15, 4.5), 'back'),
    ),
  },
  tongue: {
    zh: '吐舌', key: 'circle', cat: 'emoji', words: ['吐舌', '调皮', '鬼脸', '略略略', 'tongue', 'playful'],
    layers: face(eyes, L(rr(11, 15.75, 4.25, 4.5, [0, 0, 2.125, 2.125]), 'back'), S(smileMouth, 'deep')),
  },
  confused: {
    zh: '困惑', key: 'circle', cat: 'emoji', words: ['困惑', '疑惑', '不解', '纳闷', 'confused'],
    layers: face(eyes, S(line([8.75, 16.5], [15.25, 14.75]), 'deep')),
  },
  grin: {
    zh: '露齿笑', key: 'circle', cat: 'emoji', words: ['露齿笑', '咧嘴笑', '嘿嘿', '开心', 'grin'],
    layers: face(eyes, L(poly([[6, 12.75], [18, 12.75], [15.75, 18.75], [8.25, 18.75]], [1, 1, 3, 3]), 'paper'), S(line([8.75, 15.25], [15.25, 15.25]), 'deep')),
  },
  'tears-of-joy': {
    zh: '笑哭', key: 'circle', cat: 'emoji', words: ['笑哭', '笑出眼泪', '哈哈哈', '笑死', 'tears of joy', 'lol'],
    layers: face(
      L(join(drop(5.5, 11.25, 4.5), drop(18.5, 11.25, 4.5)), 'paper'),
      S(join(happyL, happyR), 'deep'),
      L(rr(8.5, 13, 7, 4.5, [0.75, 0.75, 3.5, 3.5]), 'deep'),
    ),
  },
  sweat: {
    zh: '尴尬', key: 'circle', cat: 'emoji', words: ['尴尬', '冷汗', '汗颜', '捏把汗', 'sweat', 'awkward'],
    layers: face(
      S(join(happyL, happyR), 'deep'),
      L(rr(7.5, 13, 9, 4.75, [0.75, 0.75, 4.5, 4.5]), 'deep'),
      L(drop(18.5, 2.25, 6.5), 'back'),
    ),
  },

  // ---------- 服饰 ----------
  dress: {
    zh: '连衣裙', key: 'portrait', cat: 'fashion', words: ['连衣裙', '裙子', '女装', '礼服', 'dress'],
    layers: [
      L(poly([[7.75, 2], [9.75, 2], [12, 5.25], [14.25, 2], [16.25, 2], [15.75, 11], [8.25, 11]], [0.75, 0.75, 1.5, 0.75, 0.75, 0, 0]), 'body'),
      L(poly([[8.25, 12.5], [15.75, 12.5], [21.25, 22], [2.75, 22]], [0, 0, 1.75, 1.75]), 'body'),
      L(rr(7.75, 10.5, 8.5, 2.5, 1), 'back'),
      tilt(glint(8.25, 14.75, 4), 24, 8.875, 16.75),
    ],
  },
  jacket: {
    zh: '夹克', key: 'square', cat: 'fashion', words: ['夹克', '外套', '上衣', '风衣', 'jacket', 'coat'],
    layers: [
      L(join(poly([[6.5, 3.25], [8, 3.25], [8, 19.5], [3, 19.5], [3, 8]], [2.5, 0, 0, 1.25, 2]), flip(poly([[6.5, 3.25], [8, 3.25], [8, 19.5], [3, 19.5], [3, 8]], [2.5, 0, 0, 1.25, 2]))), 'back'),
      L(rr(6.5, 3, 11, 18, [2, 2, 1.5, 1.5]), 'body'),
      L(poly([[9.25, 3], [14.75, 3], [12, 8.5]], [0.5, 0.5, 0.75]), 'back'),
      S(line([12, 10.75], [12, 18.75]), 'deep'),
      glint(8, 9, 4),
    ],
  },
  hoodie: {
    zh: '卫衣', key: 'square', cat: 'fashion', words: ['卫衣', '连帽衫', '帽衫', '运动服', 'hoodie', 'sweatshirt'],
    // 长袖向两侧斜伸；帽兜从领口后面露出，前襟收成 V；两根抽绳向两侧张开；下摆收口
    layers: [
      L(join(
        poly([[8, 5.5], [8.25, 11.5], [6.5, 18], [3, 16.75], [4.75, 7.75]], [0, 0, 0.75, 0.75, 2.5]),
        poly([[16, 5.5], [19.25, 7.75], [21, 16.75], [17.5, 18], [15.75, 11.5]], [0, 2.5, 0.75, 0.75, 0]),
      ), 'back'),
      L(rr(7, 5.5, 10, 15.5, [3, 3, 1.5, 1.5]), 'body'),
      L(rr(7, 18.75, 10, 2.25, [0, 0, 1.5, 1.5]), 'back'),
      L(join(rr(7.75, 3, 8.5, 5, [4.25, 4.25, 0, 0]), poly([[7.75, 7.5], [16.25, 7.5], [12, 12]], [0, 0, 1])), 'back'),
      S(join(line([10, 10], [9.25, 14]), line([14, 10], [14.75, 14])), 'back', 1.75),
      glint(8, 15.5, 2.5),
    ],
  },
  pants: {
    zh: '裤子', key: 'portrait', cat: 'fashion', words: ['裤子', '长裤', '牛仔裤', '下装', 'pants', 'trousers'],
    layers: [
      L(poly([[5.5, 5], [18.5, 5], [20, 22], [14, 22], [12.75, 11.5], [11.25, 11.5], [10, 22], [4, 22]], [0, 0, 1, 1, 0.5, 0.5, 1, 1]), 'body'),
      L(rr(5.5, 2, 13, 3.5, [1, 1, 0, 0]), 'back'),
      tilt(glint(6.5, 8, 4), 5, 7.125, 10),
    ],
  },
  skirt: {
    zh: '半身裙', key: 'square', cat: 'fashion', words: ['半身裙', '裙子', '短裙', 'A字裙', 'skirt'],
    layers: [
      L(join(poly([[6.75, 6], [17.25, 6], [20.75, 18], [3.25, 18]], [0, 0, 1, 1]), ellipse(12, 18.25, 8.75, 2.75)), 'body'),
      L(rr(6.5, 3, 11, 3.5, [1.25, 1.25, 0.5, 0.5]), 'back'),
      S(join(line([10.25, 9.25], [9, 16.5]), line([13.75, 9.25], [15, 16.5])), 'deep'),
      tilt(glint(6.5, 9, 4), 16, 7.125, 11),
    ],
  },
  sock: {
    zh: '袜子', key: 'portrait', cat: 'fashion', words: ['袜子', '长袜', '棉袜', '圣诞袜', 'sock'],
    layers: [
      L(poly([[4, 2], [12.5, 2], [12.5, 12.5], [20, 12.5], [20, 22], [4, 22]], [0.75, 0.75, 1, 4.25, 4.25, 3.75]), 'back'),
      L(poly([[4, 5.5], [12.5, 5.5], [12.5, 12.5], [15.75, 12.5], [15.75, 22], [4, 22]], [0, 0, 1, 0, 0, 3.75]), 'body'),
      glint(5.75, 7.5, 4),
    ],
  },
  sneaker: {
    zh: '运动鞋', key: 'wide', cat: 'fashion', words: ['运动鞋', '球鞋', '跑鞋', '鞋子', 'sneaker', 'shoe'],
    layers: [
      L(poly([[2.75, 5], [8.5, 5], [13, 9.75], [18.75, 11], [22, 14.5], [22, 16.5], [2, 16.5], [2, 7.5]], [1.5, 1.5, 2, 3, 2.5, 0, 0, 2]), 'body'),
      L(rr(2, 15.5, 20, 3.5, [0, 0, 1.75, 1.75]), 'back'),
      S(join(line([8.5, 10], [10.25, 8.5]), line([11, 12], [12.5, 10.5])), 'deep'),
      glint(3.75, 8, 3.5),
    ],
  },
  'high-heel': {
    zh: '高跟鞋', key: 'wide', cat: 'fashion', words: ['高跟鞋', '女鞋', '单鞋', '鞋子', 'high heel', 'heels'],
    layers: [
      L(poly([[3, 11], [7, 11], [5.75, 19], [4.25, 19]], [0, 0, 0.75, 0.75]), 'back'),
      L(poly([[2, 6.5], [4.5, 5], [10.5, 12], [16.5, 12], [21.5, 15], [22, 17.5], [20.5, 18.5], [13, 18.5], [7.5, 13.5], [2.5, 12.5]], [1, 1.5, 1.5, 2.5, 2, 1, 1, 2, 2, 1]), 'body'),
      tilt(glint(4.5, 8, 3), -40, 5.125, 9.5),
    ],
  },
  boot: {
    zh: '靴子', key: 'portrait', cat: 'fashion', words: ['靴子', '短靴', '马丁靴', '雨靴', 'boot'],
    layers: [
      L(poly([[4.75, 2], [13.25, 2], [13.25, 11.5], [18, 13], [20, 17], [20, 19.5], [4.75, 19.5]], [1, 1, 1.5, 2.5, 2.5, 0, 0]), 'body'),
      L(join(rr(4.5, 18.75, 15.5, 2.25, [0, 0, 1.25, 1.25]), rr(4.5, 18.75, 6, 3.25, [0, 0, 1, 1])), 'back'),
      L(rr(4.75, 2, 8.5, 3, [1, 1, 0, 0]), 'back'),
      glint(6.25, 7, 4),
    ],
  },
  'top-hat': {
    zh: '礼帽', key: 'wide', cat: 'fashion', words: ['礼帽', '绅士帽', '高顶帽', '魔术', 'top hat'],
    layers: [
      L(rr(6.5, 5, 11, 11.5, [1.5, 1.5, 0, 0]), 'body'),
      L(rr(6.5, 11, 11, 2.75, 0), 'back'),
      L(pill(2, 15.5, 20, 3.5), 'back'),
      glint(8, 6.5, 3),
    ],
  },
  cap: {
    zh: '棒球帽', key: 'wide', cat: 'fashion', words: ['棒球帽', '鸭舌帽', '帽子', '遮阳帽', 'cap', 'baseball cap'],
    layers: [
      L(raw(['M', 2, 17], ['L', 2, 13], ['C', 2, 8.4, 5.4, 5, 9.75, 5], ['C', 14.1, 5, 17.5, 8.4, 17.5, 13], ['L', 17.5, 17]), 'body'),
      L(join(rr(2, 15.5, 15.5, 3.5, [0, 0, 0, 1.5]), poly([[15, 15.5], [20, 15.75], [22, 17.5], [21, 19], [15, 19]], [0, 1.5, 1.25, 1, 0])), 'back'),
      glint(4.5, 9, 3.5),
    ],
  },
  beanie: {
    zh: '毛线帽', key: 'portrait', cat: 'fashion', words: ['毛线帽', '针织帽', '冬帽', '保暖', 'beanie'],
    layers: [
      L(circ(12, 4.75, 2.75), 'back'),
      L(rr(4.5, 6, 15, 11, [6.5, 6.5, 0, 0]), 'body'),
      L(rr(4, 15.5, 16, 6.5, [1.5, 1.5, 2, 2]), 'back', { cut: [rr(7.25, 17.25, 1.5, 3, 0.75), rr(11.25, 17.25, 1.5, 3, 0.75), rr(15.25, 17.25, 1.5, 3, 0.75)] }),
      glint(6.5, 9.5, 3),
    ],
  },
  sunglasses: {
    zh: '墨镜', key: 'wide', cat: 'fashion', words: ['墨镜', '太阳镜', '遮阳', '夏天', 'sunglasses'],
    layers: [
      S(join(line([3, 9], [4.75, 5.5]), line([21, 9], [19.25, 5.5])), 'back', 2),
      L(rr(2, 8, 20, 2.75, 1.375), 'back'),
      L(join(lens, flip(lens)), 'body'),
      glint(4.25, 11.5, 3),
    ],
  },
  tie: {
    zh: '领带', key: 'tall', cat: 'fashion', words: ['领带', '正装', '西装', '商务', 'tie', 'necktie'],
    layers: [
      L(join(poly([[6, 2], [11, 4], [10.5, 10], [5, 5]], [0.75, 0.75, 0.75, 0.75]), flip(poly([[6, 2], [11, 4], [10.5, 10], [5, 5]], [0.75, 0.75, 0.75, 0.75]))), 'back'),
      L(join(poly([[9.75, 3.5], [14.25, 3.5], [13.25, 7.5], [10.75, 7.5]], [0.75, 0.75, 0, 0]), poly([[10.75, 7.25], [13.25, 7.25], [15.75, 18], [12, 22], [8.25, 18]], [0, 0, 1, 1, 1])), 'body'),
      glint(10.5, 11, 3.5),
    ],
  },
  'bow-tie': {
    zh: '领结', key: 'wide', cat: 'fashion', words: ['领结', '蝴蝶结', '正装', '礼服', 'bow tie'],
    layers: [
      L(join(poly([[2.5, 3.5], [11, 9.5], [11, 14.5], [2.5, 20.5]], [2.5, 0, 0, 2.5]), flip(poly([[2.5, 3.5], [11, 9.5], [11, 14.5], [2.5, 20.5]], [2.5, 0, 0, 2.5]))), 'body'),
      L(rr(9, 8.75, 6, 6.5, 1.75), 'back'),
      glint(4, 8.5, 3.5),
    ],
  },
  scarf: {
    zh: '围巾', key: 'square', cat: 'fashion', words: ['围巾', '披肩', '保暖', '冬天', 'scarf'],
    layers: [
      L(join(
        rot(rr(10.5, 8, 4.75, 13, [0, 0, 1, 1]), 8, 12.875, 8),
        rot(rr(16, 8, 4.5, 11.5, [0, 0, 1, 1]), -6, 18.25, 8),
      ), 'body'),
      L(join(
        rot(rr(10.5, 16.25, 4.75, 1.75, 0), 8, 12.875, 8),
        rot(rr(16, 14.75, 4.5, 1.75, 0), -6, 18.25, 8),
      ), 'back'),
      L(rr(3, 3, 18, 7.5, 3.75), 'body', { cut: [pill(7, 5.25, 10, 2.5)] }),
      glint(4.5, 5.75, 2.25),
    ],
  },
  mitten: {
    zh: '手套', key: 'portrait', cat: 'fashion', words: ['手套', '连指手套', '保暖', '冬天', 'mitten', 'glove'],
    layers: [
      L(rot(pill(5, 6.5, 4.5, 9), -25, 7.25, 11), 'back'),
      L(rr(7.5, 2, 12, 15, [6, 6, 0, 0]), 'body'),
      L(rr(7, 15.5, 13, 6.5, [1, 1, 2, 2]), 'back'),
      glint(9.25, 5.5, 4),
    ],
  },
  ring: {
    zh: '戒指', key: 'portrait', cat: 'fashion', words: ['戒指', '钻戒', '婚戒', '求婚', '首饰', 'ring'],
    layers: [
      L(circ(12, 14, 8), 'body', { cut: [circ(12, 14, 5)] }),
      L(poly([[9, 2], [15, 2], [17, 4.75], [12, 9.5], [7, 4.75]], [0.75, 0.75, 0.75, 1, 0.75]), 'back'),
      glint(4.9, 12.5, 3),
    ],
  },
  necklace: {
    zh: '项链', key: 'square', cat: 'fashion', words: ['项链', '吊坠', '首饰', '饰品', 'necklace', 'pendant'],
    layers: [
      S(join(line([4, 4], [4, 7]), arc(12, 7, 8, 180, 0)), 'back', 2),
      L(drop(12, 11, 11.25), 'body'),
      glint(10, 16.25, 2.5),
    ],
  },
  lipstick: {
    zh: '口红', key: 'square', cat: 'fashion', words: ['口红', '唇膏', '化妆', '美妆', 'lipstick'],
    layers: [
      L(lip(rr(8, 12, 8, 10.5, [0.5, 0.5, 2, 2])), 'body'),
      L(lip(rr(8.75, 8.5, 6.5, 4, 0.5)), 'back'),
      L(lip(poly([[9.75, 9], [9.75, 3], [14.25, 0.25], [14.25, 9]], [0, 1.5, 1, 0])), 'body'),
      { ...glint(9.5, 14, 4), shape: lip(glint(9.5, 14, 4).shape) },
    ],
  },
  perfume: {
    zh: '香水', key: 'portrait', cat: 'fashion', words: ['香水', '香氛', '美妆', '气味', 'perfume', 'fragrance'],
    layers: [
      L(rr(8, 2, 8, 5, [2, 2, 1, 1]), 'body'),
      L(rr(9.5, 6.5, 5, 3, 0), 'back'),
      L(poly([[6.5, 9], [17.5, 9], [20, 11.5], [20, 22], [4, 22], [4, 11.5]], [1, 1, 1.5, 3.5, 3.5, 1.5]), 'body'),
      L(rr(8, 13.5, 8, 5, 1.5), 'paper'),
      glint(5.75, 12, 3.5),
    ],
  },
  'nail-polish': {
    zh: '指甲油', key: 'tall', cat: 'fashion', words: ['指甲油', '美甲', '甲油', '美妆', 'nail polish'],
    layers: [
      L(rr(9, 2, 6, 10.5, [1.5, 1.5, 0, 0]), 'back'),
      L(rr(5, 11, 14, 11, 4.5), 'body'),
      glint(6.75, 13.5, 3.5),
    ],
  },
  mirror: {
    zh: '化妆镜', key: 'portrait', cat: 'fashion', words: ['化妆镜', '镜子', '梳妆', '美妆', 'mirror'],
    layers: [
      L(rr(11, 16.5, 2, 4, 0), 'back'),
      L(rr(7, 19.5, 10, 2.5, 1.25), 'body'),
      L(circ(12, 10, 8), 'body'),
      L(circ(12, 10, 5.25), 'back'),
      L(join(rot(pill(9.5, 7, 1.75, 4.5), 45, 10.375, 9.25), rot(pill(12, 8.5, 1.75, 2.5), 45, 12.875, 9.75)), 'paper'),
      glint(5, 7.5, 3),
    ],
  },
  slipper: {
    zh: '拖鞋', key: 'square', cat: 'fashion', words: ['拖鞋', '凉拖', '居家', '鞋子', 'slipper', 'slides'],
    // 俯视的一双拖鞋：脚形鞋底（前宽、腰收、后跟圆），前掌一条比鞋底宽的鞋面；两只向外微张、前后错开
    layers: [
      ...[[7.25, 1, -9], [16.75, -1, 9]].flatMap(([cx, dy, deg]) => [
        L(rot(join(ellipse(cx, 8.25 + dy, 3.5, 4.75), ellipse(cx, 16.75 + dy, 2.5, 3.25), rr(cx - 2.5, 8.25 + dy, 5, 8.5, 0)), deg, cx, 12 + dy), 'back'),
        L(rot(rr(cx - 4.25, 7.5 + dy, 8.5, 4.5, 2), deg, cx, 12 + dy), 'body'),
      ]),
      glint(4.75, 8, 2.5),
    ],
  },
};
