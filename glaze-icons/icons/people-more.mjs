// 人物与角色（补充）：角色、手势、头像变体。规范见 SPEC.md。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint, scale as kscale } from '../kit.mjs';

// 半身像的肩膀：宽 16，顶部圆角 4.5
const torso = (y, h = 22 - y) => rr(4, y, 16, h, [4.5, 4.5, 2, 2]);

// 局部变换：按 (ox, oy) 缩放；以 y = cy 上下翻转
const remap = (shape, f) => ({ ...shape, subs: shape.subs.map((seg) => seg.map((c) => { const o = [c[0]]; for (let i = 1; i < c.length; i += 2) o.push(...f(c[i], c[i + 1])); return o; })) });
const scale = (shape, s, ox = 12, oy = 12) => remap(shape, (x, y) => [ox + (x - ox) * s, oy + (y - oy) * s]);
const vflip = (shape, cy = 12) => { const m = remap(shape, (x, y) => [x, 2 * cy - y]); return { ...m, subs: m.subs.map((seg) => reverse(seg)) }; };
// 反转一条子路径的方向，保持顺时针
function reverse(seg) {
  const pts = [], ctrl = [];
  let cur = [seg[0][1], seg[0][2]];
  pts.push(cur);
  for (let i = 1; i < seg.length; i++) {
    const c = seg[i];
    if (c[0] === 'C') { ctrl.push([[c[1], c[2]], [c[3], c[4]]]); cur = [c[5], c[6]]; } else { ctrl.push(null); cur = [c[1], c[2]]; }
    pts.push(cur);
  }
  const out = [['M', ...pts[pts.length - 1]]];
  for (let i = ctrl.length - 1; i >= 0; i--) {
    const p = pts[i], k = ctrl[i];
    out.push(k ? ['C', ...k[1], ...k[0], ...p] : ['L', ...p]);
  }
  return out;
}

// 张开的手掌：四指在后，掌心在前，拇指在左
const palm = () => [
  L(join(pill(6.5, 4.75, 2.5, 9), pill(10.5, 3, 2.5, 10), pill(14.5, 3.75, 2.5, 9), pill(18.5, 6.5, 2.5, 7)), 'back'),
  L(rot(pill(4.4, 10, 3, 8), -35, 5.9, 14), 'back'),
  L(rr(6.5, 11, 14.5, 10, [1.5, 1.5, 5, 5]), 'body'),
];
// 一只张开的手（单一色调）：四指分开、拇指在左，用于 clap
const openHand = () => join(
  pill(6.5, 4.75, 2.5, 9), pill(10.5, 3, 2.5, 10), pill(14.5, 3.75, 2.5, 9), pill(18.5, 6.5, 2.5, 7),
  rot(pill(4.4, 10, 3, 8), -35, 5.9, 14), rr(6.5, 11, 14.5, 10, [1.5, 1.5, 5, 5]),
);
const posedHand = (k, deg, dx, dy, mirror = false) => move(rot(kscale(mirror ? flip(openHand()) : openHand(), k), deg), dx, dy);
// 竖起拇指的拳头：袖口在左
const thumbFist = () => [
  L(rr(3, 10.25, 4, 10.75, [1.25, 0, 0, 1.25]), 'back'),
  L(join(rot(pill(7.75, 3, 4.5, 10), 12, 10, 8), rr(7, 10.25, 14, 10.75, [1.5, 3.5, 3.5, 0])), 'body'),
  S(join(line([14, 13.75], [18.25, 13.75])), 'deep'),
  S(join(line([14, 17.25], [18.25, 17.25])), 'deep'),
];

// 铅笔：笔尖在原点，向右展开，再整体旋转、平移
const pencil = (deg, x, y) => {
  const t = (sh) => move(rot(sh, deg, 0, 0), x, y);
  return [
    L(t(join(poly([[0, 0], [3, -2.25], [3, 2.25]], [0.6, 0, 0]), rr(3, -2.25, 5.75, 4.5, 0))), 'body'),
    L(t(rr(8.75, -2.25, 2.75, 4.5, [0, 1.5, 1.5, 0])), 'back'),
  ];
};
// 头像底托里的人像肩膀：与圆底托相交的部分（肩膀是圆心 (12, 22.5)、半径 8.5 的圆）
const circleShoulders = () => {
  const dome = arc(12, 22.5, 8.5, 207.5, 332.5).subs[0];
  const rim = arc(12, 12, 10, 41.07, 138.93).subs[0].map((c, i) => (i ? c : ['L', c[1], c[2]]));
  return raw(...dome, ...rim);
};

export default {
  baby: {
    zh: '婴儿', key: 'portrait', cat: 'people', words: ['婴儿', '宝宝', '新生儿', '母婴', 'baby', 'infant'],
    layers: [
      L(rr(4, 14.5, 16, 7.5, [3.75, 3.75, 2, 2]), 'back'),
      L(circ(12, 11, 6), 'body'),
      S(arc(13.25, 4.25, 1.5, 135, 335), 'back', 1.75),
      glint(7.9, 8.25, 3),
    ],
  },

  child: {
    zh: '儿童', key: 'square', cat: 'people', words: ['儿童', '孩子', '小朋友', '亲子', 'child', 'kid'],
    layers: [
      S(line([15.75, 12], [11.75, 15]), 'back', 1.5),
      L(join(pill(4, 17, 2.75, 4), pill(8.25, 17, 2.75, 4)), 'back'),
      L(rr(3, 12.5, 9, 6.5, [3.75, 3.75, 1.5, 1.5]), 'body'),
      L(circ(7.5, 7.25, 3.75), 'body'),
      L(ellipse(16.75, 7.75, 4.25, 4.75), 'back'),
      glint(5.35, 5.4, 2.25),
    ],
  },

  man: {
    zh: '男士', key: 'portrait', cat: 'people', words: ['男士', '男性', '男生', '先生', 'man', 'male'],
    layers: [
      L(torso(13.5), 'body'),
      L(circ(12, 7, 4.5), 'body'),
      L(raw(['M', 7.5, 7], ['C', 7.5, 4.2, 9.6, 2, 12.25, 2], ['C', 15, 2, 16.75, 4, 16.75, 6.75], ['L', 16.75, 7.75], ['C', 14.5, 7.4, 12, 6.25, 10.75, 4.75], ['C', 9.75, 6.1, 8.75, 6.9, 7.5, 7]), 'back'),
      glint(7.25, 16.5, 3),
    ],
  },
  woman: {
    zh: '女士', key: 'portrait', cat: 'people', words: ['女士', '女性', '女生', '小姐', 'woman', 'female'],
    layers: [
      L(join(circ(12, 7.5, 5.5), rr(6.5, 7.5, 11, 7.5, [0, 0, 2, 2])), 'back'),
      L(circ(12, 8.5, 4), 'body'),
      L(torso(14), 'body'),
      glint(7.25, 17, 3),
    ],
  },
  elder: {
    zh: '老人', key: 'tall', cat: 'people', words: ['老人', '长辈', '老年', '敬老', '养老', 'elder', 'senior'],
    layers: [
      L(join(pill(5.75, 15, 2.75, 7), pill(10, 15, 2.75, 7)), 'back'),
      S(join(line([15.25, 21], [15.25, 12.5]), arc(16.75, 12.5, 1.5, 180, 360)), 'back', 2),
      L(rot(pill(10.5, 9, 2.75, 6.5), -55, 11.875, 10.375), 'back'),
      L(rot(rr(5.5, 8.25, 7.5, 9, [3.5, 3.5, 1.5, 1.5]), 12, 9.25, 12.75), 'body'),
      L(circ(9.5, 4.5, 2.5), 'body'),
      glint(6.9, 10.5, 3),
    ],
  },

  family: {
    zh: '家庭', key: 'landscape', cat: 'people', words: ['家庭', '家人', '亲子', '一家人', 'family', 'parents'],
    layers: [
      L(join(circ(6.75, 7.25, 3.25), circ(17.25, 7.25, 3.25), rr(2, 12, 10.5, 8, [4.25, 4.25, 1.5, 1.5]), rr(11.5, 12, 10.5, 8, [4.25, 4.25, 1.5, 1.5])), 'body'),
      L(join(circ(12, 12.25, 2.5), rr(7.75, 16.25, 8.5, 3.75, [3, 3, 0, 0])), 'back'),
      glint(4.25, 14.5, 3),
    ],
  },
  astronaut: {
    zh: '宇航员', key: 'portrait', cat: 'people', words: ['宇航员', '航天员', '太空', '航天', 'astronaut', 'space'],
    layers: [
      L(torso(14), 'back'),
      L(circ(12, 8.5, 6.5), 'body'),
      L(rr(7.75, 6, 8.5, 5.5, 2.75), 'back'),
      L(rr(13.75, 17.5, 3.5, 2.5, 0.75), 'paper'),
      glint(7.1, 9.25, 2.5),
    ],
  },
  doctor: {
    zh: '医生', key: 'portrait', cat: 'people', words: ['医生', '大夫', '医疗', '问诊', 'doctor', 'physician'],
    layers: [
      L(torso(13), 'back'),
      L(circ(12, 6.5, 4.5), 'body'),
      S(join(line([8.75, 14.75], [8.75, 16]), arc(12, 16, 3.25, 180, 0), line([15.25, 16], [15.25, 14.75])), 'deep'),
      glint(9.4, 4.4, 2.75),
    ],
  },
  nurse: {
    zh: '护士', key: 'portrait', cat: 'people', words: ['护士', '护理', '医护', '病房', 'nurse', 'care'],
    layers: [
      L(torso(16.5), 'body'),
      L(circ(12, 11.5, 3.75), 'body'),
      L(poly([[8.25, 2], [15.75, 2], [18, 8.75], [6, 8.75]], [1.5, 1.5, 1, 1]), 'back'),
      L(join(rr(11.25, 3.5, 1.5, 4, 0.5), rr(10, 4.75, 4, 1.5, 0.5)), 'paper'),
      glint(6.25, 18.25, 2.25, false),
    ],
  },

  chef: {
    zh: '厨师', key: 'portrait', cat: 'people', words: ['厨师', '大厨', '餐厅', '烹饪', 'chef', 'cook'],
    layers: [
      L(torso(15.75), 'back'),
      L(circ(12, 10.5, 3.75), 'body'),
      L(join(circ(8.5, 5.25, 3), circ(12, 4.5, 2.5), circ(15.5, 5.25, 3), rr(8, 5.25, 8, 2, 0)), 'body'),
      L(rr(8, 6.75, 8, 2.25, 0.5), 'back'),
      glint(6.5, 4.5, 2),
    ],
  },
  'police-officer': {
    zh: '警察', key: 'portrait', cat: 'people', words: ['警察', '民警', '公安', '执勤', 'police', 'officer'],
    // 大檐帽：平顶宽帽墙、帽徽、深一档的帽檐压住额头；制服的领口和领带
    layers: [
      L(torso(16), 'body'),
      L(poly([[8.75, 15.5], [15.25, 15.5], [12, 19.75]], [0, 0, 0.75]), 'back'),
      L(poly([[11.1, 16.75], [12.9, 16.75], [13.5, 20], [12, 21.25], [10.5, 20]], [0.3, 0.3, 0.4, 0.4, 0.4]), 'deep'),
      L(circ(12, 12, 4), 'body'),
      L(join(ellipse(12, 4.5, 8, 2.5), poly([[4, 4.5], [20, 4.5], [16.75, 8], [7.25, 8]], [0, 0, 0.5, 0.5])), 'back'),
      L(rr(7.25, 7.25, 9.5, 2, 0), 'body'),
      L(poly([[7, 9.25], [17, 9.25], [15.75, 10.75], [8.25, 10.75]], [0.6, 0.6, 0.6, 0.6]), 'back'),
      L(poly([[10.5, 3], [13.5, 3], [13.5, 5], [12, 6.5], [10.5, 5]], [0.4, 0.4, 0.75, 0.5, 0.75]), 'paper'),
      glint(6, 18.5, 2.25, false),
    ],
  },
  worker: {
    zh: '工人', key: 'portrait', cat: 'people', words: ['工人', '施工', '工程师', '劳动者', 'worker', 'builder'],
    layers: [
      L(torso(16.5), 'back'),
      L(circ(12, 11.25, 3.75), 'body'),
      L(rr(6.5, 2, 11, 7, [5.5, 5.5, 0, 0]), 'body'),
      L(join(rr(10.75, 2, 2.5, 6.5, [1.25, 1.25, 0, 0]), rr(4, 7.75, 16, 2.25, 1.125)), 'back'),
      glint(8, 4.5, 2.25),
    ],
  },
  pregnant: {
    zh: '孕妇', key: 'tall', cat: 'people', words: ['孕妇', '怀孕', '母婴', '孕期', 'pregnant', 'maternity'],
    layers: [
      L(join(pill(6, 15, 2.75, 7), pill(10.25, 15, 2.75, 7)), 'back'),
      L(rr(5.5, 8.75, 7.5, 8.5, [3.75, 3.75, 1, 1]), 'back'),
      L(circ(10, 4.75, 2.75), 'body'),
      L(circ(14.25, 13.25, 4.75), 'body'),
      glint(11.25, 10.75, 2.5),
    ],
  },
  'person-walking': {
    zh: '步行', key: 'tall', cat: 'people', words: ['步行', '走路', '行人', '散步', 'walking', 'walk'],
    layers: [
      L(join(rot(pill(10.5, 8.5, 2.5, 7), 62, 11.75, 9.75), rot(pill(9.75, 14.25, 2.75, 8.25), 50, 11.125, 15.625)), 'back'),
      L(join(circ(13.25, 4.25, 2.25), rot(pill(10, 7.75, 4.5, 8.5), 12, 12.25, 12), rot(pill(12, 8.5, 2.5, 7), -68, 13.25, 9.75), rot(pill(10.75, 14.25, 2.75, 8.25), -36, 12.125, 15.625)), 'body'),
      glint(11.5, 9.25, 2.5),
    ],
  },
  hand: {
    zh: '手掌', key: 'square', cat: 'people', words: ['手掌', '手', '停止', '手势', 'hand', 'palm'],
    layers: [...palm(), glint(8.25, 12.75, 3.5)],
  },
  'hand-wave': {
    zh: '挥手', key: 'square', cat: 'people', words: ['挥手', '你好', '再见', '打招呼', 'wave', 'hello'],
    layers: [
      S(arc(16.25, 7.5, 3.5, -80, 0), 'back', 1.75),
      ...palm().map((l) => ({ ...l, shape: move(rot(scale(l.shape, 0.82, 12, 12), 16, 12, 12), -1.85, 0.9) })),
      glint(8.4, 12.75, 2.5),
    ],
  },
  'thumbs-up': {
    zh: '点赞', key: 'square', cat: 'people', words: ['点赞', '赞', '好评', '支持', 'thumbs up', 'like'],
    layers: [...thumbFist(), glint(9.25, 6.5, 3)],
  },
  'thumbs-down': {
    zh: '点踩', key: 'square', cat: 'people', words: ['点踩', '踩', '差评', '不喜欢', 'thumbs down', 'dislike'],
    layers: [...thumbFist().map((l) => ({ ...l, shape: vflip(l.shape) })), glint(8.75, 5.25, 2.5)],
  },
  handshake: {
    zh: '握手', key: 'wide', cat: 'people', words: ['握手', '合作', '协议', '成交', '伙伴', 'handshake', 'deal'],
    // 两人的手臂从左下、右下斜着伸进来，在中间相握：左边后片袖口 + 主体的手，右边主体袖口 + 后片的手；
    // 右手的手指分开、搭在左手背上，指尖从左手下沿露出；左手拇指压在右手上方
    layers: (() => {
      const fit = (sh) => move(kscale(sh, 0.87, 12, 12.2, 0.959), 0, -0.2);
      const lf = (sh) => fit(rot(sh, -22, 5, 14.5));
      const rt = (sh) => fit(rot(sh, 22, 19, 14.5));
      return [
        L(lf(rr(1.5, 10, 4, 9, [1.5, 0, 0, 1.5])), 'back'),
        L(lf(rr(5.5, 11, 11, 7, [0, 3.5, 3.5, 0])), 'body'),
        L(rt(rr(18.5, 10, 4, 9, [0, 1.5, 1.5, 0])), 'body'),
        L(join(rt(rr(13, 11, 5.5, 7, [1.5, 0, 0, 0])), lf(rr(7.5, 8.5, 10.5, 4, [2, 2.5, 0, 0])), ...[[7.5, 10.5, 8.5], [10.75, 10.5, 9], [14, 10.5, 8.5]].map(([x, y, h]) => lf(pill(x, y, 2.25, h)))), 'back'),
        L(lf(rot(pill(7, 8, 6.5, 3.25), -10, 8.5, 9.625)), 'body'),
        { ...glint(0, 0, 3, false), shape: lf(rot(glint(8.5, 9, 3, false).shape, -10, 8.5, 9.625)) },
      ];
    })(),
  },

  'hand-heart': {
    zh: '爱心', key: 'square', cat: 'people', words: ['爱心', '关爱', '公益', '捐赠', '慈善', 'care', 'charity'],
    layers: [
      L(rr(3, 13.5, 3.5, 7.5, [1, 0, 0, 1]), 'body'),
      L(join(rr(6.5, 14, 12.5, 7, [0, 3.5, 3.5, 0]), rot(pill(7, 11, 3, 6.5), -30, 8.5, 14.25), pill(13, 14, 8, 3.5)), 'back'),
      L(scale(join(circ(8.272, 8.272, 5.272), circ(15.728, 8.272, 5.272), poly([[4.544, 12], [12, 4.544], [19.456, 12], [12, 22]], [0, 0, 0, 1.75])), 0.52, 12, 3), 'body'),
      glint(9, 4.5, 2),
    ],
  },
  'hand-raised': {
    zh: '举手', key: 'portrait', cat: 'people', words: ['举手', '提问', '发言', '报名', 'raise hand', 'question'],
    layers: [
      L(rr(4, 14, 14, 8, [4.5, 4.5, 2, 2]), 'back'),
      L(circ(10, 8.25, 4.25), 'body'),
      L(join(rr(15.75, 2, 4.25, 7, [2.125, 2.125, 1, 1]), rr(16.25, 7, 3.25, 11, [0, 0, 1.625, 1.625])), 'body'),
      glint(7.1, 6.5, 2.5),
    ],
  },
  clap: {
    zh: '鼓掌', key: 'square', cat: 'people', words: ['鼓掌', '拍手', '喝彩', '祝贺', 'clap', 'applause'],
    // 两只张开的手向内倾斜、前后叠放，后面的手镜像；左上一组短线表示拍击
    layers: [
      S(join(line([3.5, 7.5], [5.25, 8.5]), line([6.25, 3.5], [7.25, 5.25])), 'back', 1.75),
      L(posedHand(0.72, -12, 3.1, 0, true), 'back'),
      L(posedHand(0.72, 22, -2.25, 1.75), 'body'),
      glint(6.5, 14, 2.5),
    ],
  },
  fist: {
    zh: '拳头', key: 'square', cat: 'people', words: ['拳头', '加油', '力量', '团结', 'fist', 'power'],
    layers: [
      L(rr(8, 17, 8.5, 4, [0, 0, 1.75, 1.75]), 'back'),
      L(join(pill(3, 3, 4.5, 10), pill(7.5, 3.5, 4.5, 10), pill(12, 3, 4.5, 10), pill(16.5, 4.25, 4.5, 9), rr(3, 7, 18, 11, [0, 0, 4, 4])), 'body'),
      L(rr(3, 10, 11.5, 4.25, [0, 2.125, 2.125, 0]), 'back'),
      glint(4.6, 4.75, 2.5),
    ],
  },
  footprints: {
    zh: '脚印', key: 'square', cat: 'people', words: ['脚印', '足迹', '步数', '走过', 'footprints', 'steps'],
    layers: [
      L(join(rot(ellipse(7, 11.25, 3.5, 4.5), -8, 7, 11.25), ellipse(6.5, 19.25, 2.5, 1.75)), 'back'),
      L(join(rot(ellipse(17, 7.5, 3.5, 4.5), 8, 17, 7.5), ellipse(17.5, 15.5, 2.5, 1.75)), 'body'),
      glint(14.75, 5.25, 2.5),
    ],
  },
  skull: {
    zh: '骷髅', key: 'portrait', cat: 'people', words: ['骷髅', '危险', '致命', '万圣节', '海盗', 'skull', 'danger'],
    layers: [
      L(rr(7.75, 15, 8.5, 7, [0, 0, 2.5, 2.5]), 'back'),
      L(circ(12, 10, 8), 'body'),
      L(join(ellipse(8.75, 10.75, 2.25, 2.5), ellipse(15.25, 10.75, 2.25, 2.5)), 'deep'),
      S(join(line([10.75, 19], [10.75, 20.25]), line([13.25, 19], [13.25, 20.25])), 'deep'),
      { ...glint(6.4, 5.6, 2.5), shape: rot(glint(6.4, 5.6, 2.5).shape, 40, 7.025, 6.85) },
    ],
  },
  alien: {
    zh: '外星人', key: 'portrait', cat: 'people', words: ['外星人', '外星', '宇宙', '科幻', 'alien', 'ufo'],
    layers: [
      L(raw(['M', 12, 2], ['C', 16.6, 2, 20, 5.2, 20, 9.75], ['C', 20, 15, 15.25, 22, 12, 22], ['C', 8.75, 22, 4, 15, 4, 9.75], ['C', 4, 5.2, 7.4, 2, 12, 2]), 'body'),
      L(join(rot(ellipse(8.75, 11.25, 2.75, 1.6), 30, 8.75, 11.25), rot(ellipse(15.25, 11.25, 2.75, 1.6), -30, 15.25, 11.25)), 'deep'),
      { ...glint(6.5, 4.75, 2.5), shape: rot(glint(6.5, 4.75, 2.5).shape, 40, 7.125, 6) },
    ],
  },
  'user-circle': {
    zh: '圆形头像', key: 'circle', cat: 'people', words: ['头像', '个人中心', '账号', '我的', 'user circle', 'avatar'],
    layers: [
      L(circ(12, 12, 10), 'body'),
      L(join(circ(12, 9.25, 3.75), circleShoulders()), 'back'),
      { ...glint(5.4, 6.4, 2.75), shape: rot(glint(5.4, 6.4, 2.75).shape, 40, 6.025, 7.775) },
    ],
  },
  'user-square': {
    zh: '方形头像', key: 'square', cat: 'people', words: ['头像', '个人资料', '账号', '用户卡', 'user square', 'profile'],
    layers: [
      L(rr(3, 3, 18, 18, 4.5), 'body'),
      L(join(circ(12, 8.75, 3.75), raw(['M', 3, 14.25], ['C', 4.4, 13, 7.9, 13.75, 12, 13.75], ['C', 16.1, 13.75, 19.6, 13, 21, 14.25], ['C', 21, 19.7355, 19.7355, 21, 14.25, 21], ['L', 9.75, 21], ['C', 4.2645, 21, 3, 19.7355, 3, 14.25])), 'back'),
      glint(5.25, 5.5, 3),
    ],
  },
  'user-pen': {
    zh: '编辑资料', key: 'square', cat: 'people', words: ['编辑资料', '修改信息', '个人资料', '签名', 'user edit', 'edit profile'],
    layers: [
      L(rr(3, 13, 14, 8, [4.5, 4.5, 2, 2]), 'back'),
      L(circ(10, 7.25, 4.25), 'body'),
      ...pencil(-45, 11.85, 20.75),
      glint(7.6, 5.5, 2.5),
    ],
  },
  'user-tie': {
    zh: '商务人士', key: 'portrait', cat: 'people', words: ['商务人士', '职员', '经理', '上班族', 'businessman', 'professional'],
    layers: [
      L(torso(13), 'back'),
      L(poly([[8.75, 13], [15.25, 13], [12, 18.5]], [0, 0, 0.75]), 'body'),
      L(poly([[11, 14.5], [13, 14.5], [12.6, 16], [13.4, 19.25], [12, 20.5], [10.6, 19.25], [11.4, 16]], [0.4, 0.4, 0, 0.4, 0.4, 0.4, 0]), 'deep'),
      L(circ(12, 6.5, 4.5), 'body'),
      glint(9.4, 4.4, 2.75),
    ],
  },
};
