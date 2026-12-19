// 安全与权限：锁、钥匙、盾牌、生物识别、监控。
// 四把锁共用同一个锁身和锁梁，靠锁梁是否扣上、锁身上有没有锁孔区分。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });

// 挂锁：锁身 16×12，锁梁是后片描边
const lockBody = () => L(rr(4, 10, 16, 12, 3.5), 'body');
const shackle = S(join(line([7.375, 11], [7.375, 8]), arc(12, 8, 4.625, 180, 360), line([16.625, 8], [16.625, 11])), 'back', 2.75);
const shackleOpen = S(join(line([7.375, 11], [7.375, 8]), arc(12, 8, 4.625, 180, 318)), 'back', 2.75);
const keyhole = L(join(circ(12, 14.75, 1.75), poly([[11.4, 15.5], [12.6, 15.5], [13.1, 19], [10.9, 19]], 0.5)), 'deep');
const lockGlint = glint(6.5, 12, 3.5, false);

// 盾牌：左右两半分色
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

// 认证徽章：12 个尖的花边圆，和盾牌一样左右分色。正上方和正下方是凹处
const rosettePts = Array.from({ length: 24 }, (_, i) => {
  const a = (i * 15 - 90) * Math.PI / 180, r = i % 2 ? 10.35 : 8.6;
  return [12 + r * Math.cos(a), 12 + r * Math.sin(a)];
});
const rosette = poly(rosettePts, 1.1);
const rosetteRight = poly(rosettePts.slice(0, 13), rosettePts.slice(0, 13).map((_, i) => (i === 0 || i === 12 ? 0 : 1.1)));

// 星号：三根胶囊
const asterisk = (cx, cy) => join(...[0, 60, 120].map((a) => rot(pill(cx - 0.8, cy - 2, 1.6, 4), a, cx, cy)));

// 扫描框：四个角，从左上角镜像得到
const corner = line([4.25, 9], [4.25, 4.25], [9, 4.25]);
const flipY = (shape) => ({ ...shape, subs: shape.subs.map((seg) => seg.map((c) => { const o = [c[0]]; for (let i = 1; i < c.length; i += 2) o.push(c[i], 24 - c[i + 1]); return o; })) });
const scanFrame = join(corner, flip(corner), flipY(corner), flipY(flip(corner)));

// 雷达扫过的扇形
const sweep = raw(['M', 12, 12], ['L', 12, 3.5], ...arc(12, 12, 8.5, -90, -20).subs[0].slice(1));

export default {
  lock: {
    zh: '锁', key: 'portrait', cat: 'security', words: ['锁', '挂锁', '加锁', '已锁定', '私密', 'lock'],
    layers: [shackle, lockBody(), lockGlint],
  },
  'lock-open': {
    zh: '解锁', key: 'portrait', cat: 'security', words: ['解锁', '已解锁', '开锁', '打开', 'unlock'],
    layers: [shackleOpen, lockBody(), lockGlint],
  },
  'lock-keyhole': {
    zh: '锁孔', key: 'portrait', cat: 'security', words: ['锁孔', '门锁', '锁', '安全', 'keyhole lock'],
    layers: [shackle, lockBody(), keyhole, lockGlint],
  },
  'lock-keyhole-open': {
    zh: '锁孔解锁', key: 'portrait', cat: 'security', words: ['解锁', '开锁', '锁孔', '已打开', 'unlocked keyhole'],
    layers: [shackleOpen, lockBody(), keyhole, lockGlint],
  },
  key: {
    zh: '钥匙', key: 'square', cat: 'security', words: ['钥匙', '密码', '访问权限', '登录', 'key'],
    layers: [
      L(rot(join(rr(10, 10.5, 13.75, 3, [0, 1, 1, 0]), rr(15.75, 13, 2.25, 2.75, [0, 0, 1, 1]), rr(19.25, 13, 2.25, 2.25, [0, 0, 1, 1])), 45), 'back'),
      L(rot(circ(6.25, 12, 5), 45), 'body', { cut: [rot(circ(6.25, 12, 1.75), 45)] }),
      tilt(glint(4.53, 4.905, 2, false), -45, 5.53, 5.53),
    ],
  },
  'key-card': {
    zh: '房卡', key: 'portrait', cat: 'security', words: ['房卡', '门禁卡', '钥匙卡', '工卡', 'key card'],
    layers: [
      L(rr(4, 7.5, 16, 14.5, [0, 0, 3.5, 3.5]), 'body'),
      L(rr(4, 2, 16, 6, [3.5, 3.5, 0, 0]), 'back', { cut: [pill(9, 4.25, 6, 1.75)] }),
      L(join(circ(12, 12.5, 3), rr(11.1, 14, 1.8, 5.5, [0, 0, 0.9, 0.9]), rr(12.5, 17, 2.25, 1.75, [0, 0.75, 0.75, 0])), 'paper', { cut: [circ(12, 12.5, 1.2)] }),
      glint(6, 10, 4),
    ],
  },
  shield: {
    zh: '盾牌', key: 'portrait', cat: 'security', words: ['盾牌', '保护', '安全', '防护', '守护', 'shield'],
    layers: [L(shieldShape, 'body'), L(shieldRight, 'back'), glint(6.5, 6, 4.5)],
  },
  'shield-user': {
    zh: '用户保护', key: 'portrait', cat: 'security', words: ['账号保护', '用户安全', '隐私保护', '实名', 'protected user'],
    layers: [
      L(shieldShape, 'body'), L(shieldRight, 'back'),
      L(join(circ(12, 9, 2.5), rr(8.25, 12.75, 7.5, 4.25, [3.75, 3.75, 1.25, 1.25])), 'paper'),
      glint(6.25, 6.5, 3.5),
    ],
  },
  'badge-verified': {
    zh: '认证', key: 'circle', cat: 'security', words: ['认证', '已认证', '官方', '徽章', '审核通过', 'verified'],
    layers: [
      L(rosette, 'body'), L(rosetteRight, 'back'),
      S(line([8.25, 12.25], [10.75, 14.75], [15.75, 9.5]), 'paper', 2.5),
      glint(5.75, 8.5, 3),
    ],
  },
  cctv: {
    zh: '监控', key: 'square', cat: 'security', words: ['监控', '摄像头', '监控摄像头', '安防', 'cctv'],
    layers: [
      L(join(rr(3, 12.5, 3, 8.5, 1.25), rr(5, 15.25, 6.5, 2.5, 0), rr(9.5, 11, 2.5, 6.75, 0)), 'back'),
      L(move(rot(rr(5.5, 5, 13.5, 7, [3, 0, 0, 3]), 18, 13, 8.5), -0.8, -0.6), 'body'),
      L(move(rot(rr(18.25, 4.25, 3, 8.5, 1.5), 18, 13, 8.5), -0.8, -0.6), 'back'),
      tilt(glint(6.95, 5.9, 4, false), 18, 12.2, 7.9),
    ],
  },
  detective: {
    zh: '无痕模式', key: 'square', cat: 'security', words: ['无痕', '隐身', '匿名', '侦探', '私密浏览', 'incognito'],
    layers: [
      L(poly([[5.75, 11], [7.5, 4.5], [10, 3], [12, 4.25], [14, 3], [16.5, 4.5], [18.25, 11]], [0, 1.5, 1.5, 1, 1.5, 1.5, 0]), 'body'),
      L(pill(3, 10, 18, 2.75), 'back'),
      L(join(circ(7.75, 17.75, 3.25), circ(16.25, 17.75, 3.25)), 'back'),
      S(arc(12, 17.75, 2, 205, 335), 'back', 1.75),
      glint(8.75, 6, 3),
    ],
  },
  fingerprint: {
    zh: '指纹', key: 'portrait', cat: 'security', words: ['指纹', '指纹识别', '生物识别', '触控 ID', 'fingerprint'],
    layers: [
      L(rr(4, 2, 16, 20, [8, 8, 5, 5]), 'body'),
      S(join(line([6.25, 17], [6.25, 12]), arc(12, 12, 5.75, 180, 360), line([17.75, 12], [17.75, 16])), 'back', 1.5),
      S(join(line([9.25, 19.5], [9.25, 12.5]), arc(12, 12.5, 2.75, 180, 360), line([14.75, 12.5], [14.75, 19.5])), 'back', 1.5),
      S(line([12, 13.5], [12, 17.25]), 'back', 1.5),
      tilt(glint(6.3, 5.6, 2, false), -45, 7.3, 6.2),
    ],
  },
  passkey: {
    zh: '通行密钥', key: 'square', cat: 'security', words: ['通行密钥', '免密登录', '账号密钥', '数字钥匙', 'passkey'],
    layers: [
      L(join(circ(8.75, 7.75, 4.5), rr(3, 14, 11.25, 7, [5, 5, 2, 2])), 'body'),
      L(join(circ(16.75, 8.75, 4.25), rr(15.75, 11, 2, 10, [0, 0, 1, 1]), rr(17.5, 15.5, 2.5, 1.75, [0, 0.75, 0.75, 0]), rr(17.5, 18.5, 2, 1.75, [0, 0.75, 0.75, 0])), 'back', { cut: [circ(16.75, 7.75, 1.4)] }),
      glint(5.75, 5.5, 2.5),
    ],
  },
  password: {
    zh: '密码', key: 'wide', cat: 'security', words: ['密码', '密码框', '口令', 'PIN 码', 'password'],
    layers: [
      L(rr(2, 5, 20, 14, 4), 'body'),
      L(join(asterisk(6.5, 12.5), asterisk(12, 12.5), asterisk(17.5, 12.5)), 'deep'),
      glint(4.75, 6.75, 4, false),
    ],
  },
  radar: {
    zh: '雷达', key: 'circle', cat: 'security', words: ['雷达', '扫描', '探测', '附近', '追踪', 'radar'],
    layers: [
      L(circ(12, 12, 10), 'body'),
      L(sweep, 'paper'),
      S(arc(12, 12, 5.5, 0, 360), 'back', 1.5),
      L(circ(12, 12, 1.75), 'back'),
      L(circ(8.5, 15.5, 1.25), 'deep'),
      glint(2.95, 10.25, 3),
    ],
  },
  'scan-face': {
    zh: '面容识别', key: 'square', cat: 'security', words: ['面容识别', '人脸识别', '刷脸', '面容 ID', 'face id'],
    layers: [
      S(scanFrame, 'back', 2.5),
      L(circ(12, 12, 5.5), 'body'),
      L(join(circ(10, 11.25, 1.1), circ(14, 11.25, 1.1)), 'deep'),
      S(arc(12, 12.5, 2.5, 35, 145), 'deep', 1.5),
      tilt(glint(8, 8.375, 2, false), -45, 9, 9),
    ],
  },
  siren: {
    zh: '警报', key: 'square', cat: 'security', words: ['警报', '警灯', '报警', '紧急', '警笛', 'siren'],
    layers: [
      S(join(line([12, 4.25], [12, 5.75]), line([5.25, 6.75], [6.5, 8]), line([18.75, 6.75], [17.5, 8])), 'back', 2.5),
      L(rr(6.25, 9, 11.5, 10, [5.75, 5.75, 0, 0]), 'body'),
      L(rr(10.75, 12.5, 2.5, 4.75, 1.25), 'paper'),
      L(rr(3, 18, 18, 3, 1.25), 'back'),
      glint(7.75, 12, 3.5),
    ],
  },
  vault: {
    zh: '保险箱', key: 'square', cat: 'security', words: ['保险箱', '保险柜', '金库', '贵重物品', 'vault'],
    layers: [
      L(join(rr(5, 18, 3.5, 3, [0, 0, 1, 1]), rr(15.5, 18, 3.5, 3, [0, 0, 1, 1])), 'back'),
      L(rr(3, 3, 18, 16, 3.5), 'body'),
      L(join(circ(10.75, 11, 4.25), pill(17, 7.25, 2, 7.5)), 'back'),
      L(pill(10, 7.75, 1.5, 4), 'paper'),
      glint(4.75, 5, 3.5),
    ],
  },
};
