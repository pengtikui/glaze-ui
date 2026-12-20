// 影音与媒体（补充）、游戏与娱乐。规范见 SPEC.md。
import { L, S, rr, pill, circ, ellipse, poly, rot, move, join, line, arc, glint } from '../kit.mjs';

// ---------- 小工具 ----------

const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });
// 以 (cx, cy) 为中心、转 deg 度的釉光
const glintAt = (cx, cy, len, deg) => tilt(glint(cx - len / 2, cy - 0.625, len, false), deg, cx, cy);
const rad = (d) => (d * Math.PI) / 180;
const at = (cx, cy, r, deg) => [cx + r * Math.cos(rad(deg)), cy + r * Math.sin(rad(deg))];
// 点按顺时针排（屏幕坐标），和其他形状并成一层时不会互相抵消
const cw = (pts) => {
  const a = pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
  return a < 0 ? [...pts].reverse() : pts;
};
// 粗线：沿折线中心线给出多边形顶点（斜接）
const band = (pts, w) => {
  const h = w / 2, n = pts.length, left = [], right = [];
  const nrm = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [-dy / l, dx / l]; };
  for (let i = 0; i < n; i++) {
    let o;
    if (i === 0) o = nrm(pts[0], pts[1]).map((v) => v * h);
    else if (i === n - 1) o = nrm(pts[n - 2], pts[n - 1]).map((v) => v * h);
    else {
      const a = nrm(pts[i - 1], pts[i]), b = nrm(pts[i], pts[i + 1]);
      const m = [a[0] + b[0], a[1] + b[1]], ml = Math.hypot(...m);
      const k = h / Math.sqrt((1 + a[0] * b[0] + a[1] * b[1]) / 2);
      o = [(m[0] / ml) * k, (m[1] / ml) * k];
    }
    left.push([pts[i][0] + o[0], pts[i][1] + o[1]]);
    right.push([pts[i][0] - o[0], pts[i][1] - o[1]]);
  }
  return cw([...left, ...right.reverse()]);
};
// 弧线末端的箭头：沿顺时针方向
const arcHead = (cx, cy, r, deg, s) => {
  const p = at(cx, cy, r, deg), d = [-Math.sin(rad(deg)), Math.cos(rad(deg))], n = [Math.cos(rad(deg)), Math.sin(rad(deg))];
  return poly(cw([[p[0] + d[0] * s, p[1] + d[1] * s], [p[0] + n[0] * s, p[1] + n[1] * s], [p[0] - n[0] * s, p[1] - n[1] * s]]), 0.4);
};
// 四角闪光
const sparkle = (cx, cy, R, r) => poly(Array.from({ length: 8 }, (_, i) => at(cx, cy, i % 2 ? r : R, -90 + i * 45)), 0.6);

// 圆形底托：后片垫在下面露出底边，主体是正面，符号画在 (12, 11) 附近
const circleBase = () => [L(circ(12, 12, 10), 'back'), L(circ(12, 10.75, 8.75), 'body'), glintAt(6.75, 5.6, 3, -45)];

// 国际象棋底座，与 chess-king 一致
const chessBase = () => L(rr(4, 18.25, 16, 3.75, 1.5), 'back');

// 面具：上平下圆
const mask = (x, y, w, h) => rr(x, y, w, h, [2.5, 2.5, w / 2, w / 2]);

// 平行四边形面上的 3×3 贴片：o 为起点，u、v 为两条边，g 为缝宽
const stickers = (o, u, v, g) => {
  const lu = Math.hypot(...u), lv = Math.hypot(...v);
  const su = (lu - 2 * g) / 3 / lu, sv = (lv - 2 * g) / 3 / lv, gu = g / lu, gv = g / lv;
  const out = [];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const a = i * (su + gu), b = j * (sv + gv);
    const p = (s, t) => [o[0] + u[0] * s + v[0] * t, o[1] + u[1] * s + v[1] * t];
    out.push(poly(cw([p(a, b), p(a + su, b), p(a + su, b + sv), p(a, b + sv)]), 0.5));
  }
  return join(...out);
};

export default {
  // ---------- 影音 ----------
  'cassette-tape': {
    zh: '磁带', key: 'landscape', cat: 'media', words: ['磁带', '卡带', '录音带', '怀旧', 'cassette', 'tape'],
    layers: [
      L(rr(2, 4, 20, 16, 3), 'body'),
      L(poly([[6, 20], [7.75, 16], [16.25, 16], [18, 20]], [0, 1, 1, 0]), 'back'),
      L(rr(5, 7, 14, 7, 1.75), 'paper'),
      L(join(circ(8.9, 10.5, 2), circ(15.1, 10.5, 2), rr(8.9, 9.5, 6.2, 2, 0)), 'deep'),
      glint(3, 7.5, 3.5),
    ],
  },
  'camera-switch': {
    zh: '切换镜头', key: 'landscape', cat: 'media', words: ['切换镜头', '翻转摄像头', '前后摄像头', '自拍', 'switch camera'],
    layers: [
      L(poly([[7.5, 7], [9.25, 4], [14.75, 4], [16.5, 7]], [0, 1.25, 1.25, 0]), 'back'),
      L(rr(2, 6.5, 20, 13.5, 3.5), 'body'),
      S(join(arc(12, 13.25, 3.9, 195, 300), arc(12, 13.25, 3.9, 15, 120)), 'paper', 2),
      L(join(arcHead(12, 13.25, 3.9, 300, 2), arcHead(12, 13.25, 3.9, 120, 2)), 'paper'),
      glint(3.75, 9, 3.5),
    ],
  },
  'circle-play': {
    zh: '播放', key: 'circle', cat: 'media', words: ['播放', '开始', '视频', '圆形播放', 'play circle'],
    layers: [...circleBase(), L(poly([[9.75, 7], [15.75, 11], [9.75, 15]], 1), 'paper')],
  },
  'circle-pause': {
    zh: '暂停', key: 'circle', cat: 'media', words: ['暂停', '停一下', '圆形暂停', 'pause circle'],
    layers: [...circleBase(), L(join(rr(8.5, 7, 2.75, 8, 1), rr(12.75, 7, 2.75, 8, 1)), 'paper')],
  },
  'circle-stop': {
    zh: '停止', key: 'circle', cat: 'media', words: ['停止', '结束', '圆形停止', 'stop circle'],
    layers: [...circleBase(), L(rr(8.25, 7.25, 7.5, 7.5, 1.75), 'paper')],
  },
  violin: {
    zh: '小提琴', key: 'square', cat: 'media', words: ['小提琴', '提琴', '弦乐', '古典音乐', 'violin'],
    layers: [
      tilt(L(join(circ(12, 1.4, 1.6), rr(11.1, 1.5, 1.8, 10, 0)), 'back'), 45),
      tilt(L(join(ellipse(12, 12, 3.6, 3.2), ellipse(12, 18.4, 4.4, 3.9), rr(10.25, 12, 3.5, 6.5, 0)), 'body'), 45),
      tilt(L(pill(11.1, 8.5, 1.8, 10.5), 'back'), 45),
      tilt(glint(9, 16.75, 2.5), 45),
    ],
  },
  saxophone: {
    zh: '萨克斯', key: 'portrait', cat: 'media', words: ['萨克斯', '萨克斯风', '管乐', '爵士', 'saxophone'],
    layers: [
      L(poly(band([[4, 2.75], [8, 3.25], [10, 6]], 2), 0.75), 'back'),
      L(join(poly(band([[10, 5.5], [10, 16.5], [12.5, 19.75], [15.5, 19.75], [17, 17], [17, 12]], 4.25), 1.5), poly([[13.25, 8], [20, 8], [19.125, 13], [14.875, 13]], [1, 1, 0, 0])), 'body'),
      L(pill(13, 6.75, 7, 2.5), 'back'),
      glint(8.65, 8, 3.5),
    ],
  },
  trumpet: {
    zh: '小号', key: 'wide', cat: 'media', words: ['小号', '喇叭', '铜管', '管乐', 'trumpet'],
    layers: [
      L(rr(5.5, 12, 10.5, 7, 3), 'back', { cut: [rr(7.5, 15, 6.5, 2, 1)] }),
      L(join(rr(6.25, 5, 2.25, 6, [0.75, 0.75, 0, 0]), rr(10, 5, 2.25, 6, [0.75, 0.75, 0, 0])), 'back'),
      L(rr(2, 10.75, 2.5, 2.5, [1, 0, 0, 1]), 'back'),
      L(join(rr(4, 10.5, 11, 3, 0), poly([[14.5, 10.5], [20.75, 7], [22, 8], [22, 16], [20.75, 17], [14.5, 13.5]], [0, 0.5, 0.75, 0.75, 0.5, 0])), 'body'),
      glint(19.5, 9.75, 3.5),
    ],
  },
  theater: {
    zh: '戏剧', key: 'square', cat: 'media', words: ['戏剧', '话剧', '面具', '演出', 'theater', 'drama'],
    layers: [
      L(rot(mask(9.5, 3, 11.5, 12.5), 10, 15.25, 9.25), 'back'),
      L(join(circ(14, 7.25, 1.1), circ(18, 8, 1.1)), 'paper'),
      S(rot(arc(16.5, 14, 2.5, 225, 315), 10, 15.25, 9.25), 'paper', 1.5),
      L(rot(mask(3, 8.5, 11.5, 12.5), -10, 8.75, 14.75), 'body'),
      S(rot(join(arc(6.5, 14, 1.4, 200, 340), arc(11, 14, 1.4, 200, 340), arc(8.75, 16.25, 2.75, 25, 155)), -10, 8.75, 14.75), 'deep', 1.5),
      glintAt(6.5, 10.6, 2.5, -10),
    ],
  },
  'glasses-3d': {
    zh: '3D 眼镜', key: 'wide', cat: 'media', words: ['3D 眼镜', '立体眼镜', '3D 电影', '影院', '3d glasses'],
    layers: [
      S(join(line([3.5, 10], [5.25, 5.75]), line([20.5, 10], [18.75, 5.75])), 'back', 2),
      L(poly([[2, 9], [22, 9], [22, 19], [14.5, 19], [12, 17], [9.5, 19], [2, 19]], [2.5, 2.5, 2.5, 0.75, 1, 0.75, 2.5]), 'body'),
      L(rr(4, 11.75, 7, 4, 1.5), 'paper'),
      L(rr(13, 11.75, 7, 4, 1.5), 'back'),
      glint(4, 9.75, 3, false),
    ],
  },
  'music-score': {
    zh: '乐谱', key: 'portrait', cat: 'media', words: ['乐谱', '曲谱', '五线谱', '谱子', 'sheet music', 'score'],
    layers: [
      L(rr(4, 2, 16, 20, 3), 'body'),
      S(join(line([6.5, 8.5], [17.5, 8.5]), line([6.5, 12.5], [17.5, 12.5])), 'deep'),
      L(join(rot(ellipse(10, 16.5, 2.6, 2), -20, 10, 16.5), rr(11, 6.5, 1.75, 10, 0), poly([[11, 6.5], [12.75, 6.5], [16.5, 9.5], [16.5, 11.25], [12.75, 8.75]], [0.5, 0, 0.75, 0.75, 0])), 'back'),
      glint(5.5, 4, 3, false),
    ],
  },
  audiobook: {
    zh: '有声书', key: 'square', cat: 'media', words: ['有声书', '听书', '有声读物', '播客', 'audiobook'],
    layers: [
      S(arc(12, 10.5, 6.4, 180, 360), 'back', 2.25),
      L(join(rr(3.75, 8.5, 4, 6, 1.75), rr(16.25, 8.5, 4, 6, 1.75)), 'back'),
      L(poly([[3, 15], [12, 16.25], [21, 15], [21, 21], [12, 21], [3, 21]], [1.5, 0, 1.5, 2, 0, 2]), 'back'),
      L(join(poly([[4.25, 12.75], [11.25, 14], [11.25, 19.75], [4.25, 19]], [1.25, 0, 0, 1]), poly([[19.75, 12.75], [12.75, 14], [12.75, 19.75], [19.75, 19]].reverse(), [1, 0, 0, 1.25])), 'body'),
      glint(5.5, 14.75, 2.5, false),
    ],
  },

  // ---------- 游戏 ----------
  'chess-knight': {
    zh: '国际象棋马', key: 'portrait', cat: 'games', words: ['马', '国际象棋', '骑士', '棋子', 'chess knight'],
    layers: [
      L(poly([[8, 18.75], [10.25, 12.75], [6.75, 12.5], [5.25, 10.75], [5.5, 8.75], [10, 4.5], [11.5, 2], [13, 3.25], [16.5, 6.5], [17.5, 11], [17, 18.75]], [0, 1, 1.25, 1.25, 1.5, 0.75, 0.6, 1.5, 3, 2, 0]), 'body'),
      chessBase(),
      glint(14.75, 8.5, 3),
    ],
  },
  'chess-pawn': {
    zh: '国际象棋兵', key: 'portrait', cat: 'games', words: ['兵', '国际象棋', '卒', '棋子', 'chess pawn'],
    layers: [
      L(circ(12, 6, 4), 'body'),
      L(pill(7.25, 9.75, 9.5, 2.5), 'back'),
      L(poly([[9.5, 12.25], [14.5, 12.25], [16.5, 18.75], [7.5, 18.75]], 0), 'body'),
      chessBase(),
      glint(9.5, 14, 2.5),
    ],
  },
  'go-stones': {
    zh: '围棋', key: 'square', cat: 'games', words: ['围棋', '棋盘', '黑白棋', '五子棋', 'go'],
    layers: [
      L(rr(3, 3, 18, 18, 4), 'body'),
      S(join(line([9, 5], [9, 19]), line([15, 5], [15, 19]), line([5, 9], [19, 9]), line([5, 15], [19, 15])), 'back', 1.5),
      L(circ(9, 9, 2.75), 'deep'),
      L(circ(15, 15, 2.75), 'paper'),
      glint(4.5, 4.75, 2.25, false),
    ],
  },
  mahjong: {
    zh: '麻将', key: 'portrait', cat: 'games', words: ['麻将', '麻将牌', '红中', '棋牌', 'mahjong'],
    layers: [
      L(rr(4, 4.25, 16, 17.75, 3), 'back'),
      L(rr(4, 2, 13.75, 17.75, 3), 'body'),
      L(join(rr(6.875, 8.125, 8, 1.75, [0.75, 0.75, 0, 0]), rr(6.875, 11.875, 8, 1.75, [0, 0, 0.75, 0.75]), rr(6.875, 8.125, 1.75, 5.5, [0.75, 0, 0, 0.75]), rr(13.125, 8.125, 1.75, 5.5, [0, 0.75, 0.75, 0]), pill(10, 4.75, 1.75, 12.25)), 'deep'),
      glint(4.75, 4.5, 3),
    ],
  },
  'poker-chip': {
    zh: '筹码', key: 'circle', cat: 'games', words: ['筹码', '赌场', '扑克', '积分', 'poker chip'],
    layers: [
      L(circ(12, 12, 10), 'body'),
      L(join(...[-90, -30, 30, 90, 150, 210].map((a) => poly([at(12, 12, 6.75, a - 11), ...[-12, -6, 0, 6, 12].map((d) => at(12, 12, 10, a + d)), at(12, 12, 6.75, a + 11)], [0.5, 0, 0, 0, 0, 0, 0.5]))), 'back'),
      L(circ(12, 12, 4.75), 'back'),
      glintAt(7.9, 4.9, 2.5, -30),
    ],
  },
  'toy-brick': {
    zh: '积木', key: 'wide', cat: 'games', words: ['积木', '拼搭', '玩具', '搭建', 'toy brick', 'building block'],
    layers: [
      L(join(rr(3.5, 5, 4.5, 3.5, [1.25, 1.25, 0, 0]), rr(9.75, 5, 4.5, 3.5, [1.25, 1.25, 0, 0]), rr(16, 5, 4.5, 3.5, [1.25, 1.25, 0, 0])), 'back'),
      L(rr(2, 8, 20, 11, [1.5, 1.5, 3, 3]), 'body'),
      glint(3.75, 9.75, 4, false),
    ],
  },
  kite: {
    zh: '风筝', key: 'square', cat: 'games', words: ['风筝', '放风筝', '春天', '户外', 'kite'],
    layers: (() => {
      const k = (s) => rot(s, -20, 12, 11);
      const T = [11.5, 2], R = [19, 8], B = [11.5, 19.5], Lf = [3.1, 8], C = [11.5, 8];
      return [
        S(k(line(B, [12.75, 21.25], [15.25, 21], [17.25, 22.25])), 'back', 1.5),
        L(k(poly([T, R, B, Lf], [1, 1, 1, 1])), 'back'),
        L(k(join(poly([T, C, Lf], [1, 0, 1]), poly([C, R, B], [0, 1, 1]))), 'body'),
        glintAt(9.5, 6.75, 2.5, -55),
      ];
    })(),
  },
  'arcade-machine': {
    zh: '街机', key: 'portrait', cat: 'games', words: ['街机', '游戏机', '电玩', '复古游戏', 'arcade'],
    layers: [
      // 正面：招牌、屏幕，伸出的操作台上立着摇杆
      L(rr(5.5, 5.5, 13, 16.5, [0, 0, 1.5, 1.5]), 'body'),
      L(rr(4.5, 2, 15, 3.5, [1.75, 1.75, 0, 0]), 'back'),
      L(rr(8.25, 7, 7.5, 5, 1.25), 'paper'),
      L(join(circ(9, 13.75, 1.4), rr(8.5, 13.75, 1, 2, 0)), 'back'),
      L(poly([[5.5, 15.25], [18.5, 15.25], [20, 18.25], [4, 18.25]], [0, 0, 1, 1]), 'back'),
      L(join(circ(13.5, 13.9, 1.1), circ(16, 13.9, 1.1)), 'deep'),
      glint(6.25, 7, 4),
    ],
  },
  'claw-machine': {
    zh: '抓娃娃机', key: 'portrait', cat: 'games', words: ['抓娃娃机', '娃娃机', '夹娃娃', '游戏厅', 'claw machine'],
    // 只画最有辨识度的部分：绳子吊着一只三爪的机械爪，左右两爪从两侧夹住下面的小熊头
    layers: (() => {
      // 一根爪：从 (x0, y0) 斜向外下到肘点，再斜回内下到爪尖，粗 w
      const seg = ([x0, y0], [x1, y1], w) => {
        const len = Math.hypot(x1 - x0, y1 - y0) + w, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
        return rot(pill(cx - len / 2, cy - w / 2, len, w), (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI, cx, cy);
      };
      const prong = (s) => join(seg([12 + s * 2.75, 8.25], [12 + s * 7, 12], 2.25), seg([12 + s * 7, 12], [12 + s * 4.5, 18.5], 2.25));
      return [
        L(rr(11.25, 2, 1.5, 4, 0), 'back', { sheen: false }),
        L(join(circ(8.25, 13, 1.9), circ(15.75, 13, 1.9), circ(12, 17.25, 4.75)), 'back'),
        L(join(prong(-1), prong(1), rr(7.75, 5, 8.5, 4.5, [4.25, 4.25, 1.25, 1.25]), pill(10.875, 8, 2.25, 4.5)), 'body'),
        L(ellipse(12, 18.25, 2.75, 2.1), 'paper'),
        L(ellipse(12, 17.6, 1.3, 0.95), 'deep'),
        glint(9.5, 6.5, 2.5, false),
      ];
    })(),
  },
  potion: {
    zh: '药水', key: 'tall', cat: 'games', words: ['药水', '魔药', '血瓶', '道具', 'potion'],
    layers: (() => {
      const liquid = poly(cw([...Array(13)].map((_, i) => at(12, 15, 7, 4 + i * 14.33))), 0);
      return [
        L(rr(9.75, 2, 4.5, 3.25, [1, 1, 0.5, 0.5]), 'back'),
        L(join(rr(10.25, 5, 3.5, 5, 0), circ(12, 15, 7)), 'body'),
        L(liquid, 'back'),
        L(join(circ(9.75, 18.75, 1.1), circ(14, 16.75, 1.1)), 'paper'),
        glint(7.6, 10.75, 2.5),
      ];
    })(),
  },
  sword: {
    zh: '剑', key: 'square', cat: 'games', words: ['剑', '宝剑', '武器', '战斗', 'sword'],
    layers: [
      tilt(L(poly([[12, -0.9], [14, 2.1], [14, 15.5], [10, 15.5], [10, 2.1]], [0.5, 0.5, 0, 0, 0.5]), 'back'), 45),
      tilt(L(poly([[12, -0.9], [12.75, 0.2], [12.75, 15.5], [10, 15.5], [10, 2.1]], [0.5, 0, 0, 0, 0.5]), 'body'), 45),
      tilt(L(rr(10.75, 17.5, 2.5, 4, 0), 'body'), 45),
      tilt(L(join(rr(7, 15.5, 10, 2.5, 1.25), circ(12, 22.5, 1.75)), 'back'), 45),
      tilt(glint(10.75, 5, 5), 45),
    ],
  },
  'treasure-chest': {
    zh: '宝箱', key: 'landscape', cat: 'games', words: ['宝箱', '宝藏', '奖励', '开箱', 'treasure chest'],
    layers: [
      L(rr(2, 4, 20, 7, [6, 6, 0, 0]), 'back'),
      L(rr(2, 11, 20, 9, [0, 0, 3, 3]), 'body'),
      L(join(rr(5, 11, 2.5, 9, 0), rr(16.5, 11, 2.5, 9, 0)), 'back'),
      L(rr(9.75, 8.5, 4.5, 6, 1.25), 'paper'),
      L(pill(11.25, 10.5, 1.5, 2.5), 'deep'),
      glint(2.9, 12.25, 3),
    ],
  },

  'crystal-ball': {
    zh: '水晶球', key: 'portrait', cat: 'games', words: ['水晶球', '占卜', '预言', '魔法', 'crystal ball'],
    layers: [
      L(poly([[7.5, 17], [16.5, 17], [18.5, 22], [5.5, 22]], [1, 1, 1, 1]), 'back'),
      L(circ(12, 10, 8), 'body'),
      L(sparkle(13.5, 10.5, 3.75, 1.35), 'paper'),
      glintAt(7.5, 6.5, 3, -45),
    ],
  },
  'puzzle-cube': {
    zh: '魔方', key: 'square', cat: 'games', words: ['魔方', '益智', '解谜', '立方', 'puzzle cube'],
    layers: [
      L(poly([[3, 6.5], [6.5, 3], [21, 3], [21, 17.5], [17.5, 21], [17.5, 6.5]], [1, 1.5, 1.5, 1.5, 1, 0]), 'back'),
      S(join(line([8.6, 5.65], [10.9, 3.35]), line([13.45, 5.65], [15.75, 3.35]), line([18.35, 15.15], [20.15, 13.35]), line([18.35, 10.15], [20.15, 8.35])), 'body', 1.5),
      L(rr(3, 6.5, 14.5, 14.5, [1, 0, 1, 2.5]), 'body'),
      S(join(line([7.83, 7.4], [7.83, 20.1]), line([12.67, 7.4], [12.67, 20.1]), line([3.9, 11.33], [16.6, 11.33]), line([3.9, 16.17], [16.6, 16.17])), 'back', 1.5),
      glint(4.35, 7.75, 2.25),
    ],
  },


  'teddy-bear': {
    zh: '玩具熊', key: 'portrait', cat: 'games', words: ['玩具熊', '泰迪熊', '毛绒玩具', '公仔', 'teddy bear'],
    layers: [
      L(join(circ(7, 4.5, 2.5), circ(17, 4.5, 2.5), circ(8, 19.5, 2.5), circ(16, 19.5, 2.5), rot(pill(4.5, 13, 3, 6), -20, 6, 16), rot(pill(16.5, 13, 3, 6), 20, 18, 16)), 'back'),
      L(join(circ(12, 9, 6), ellipse(12, 16.5, 5.5, 5)), 'body'),
      L(ellipse(12, 11.75, 3, 2.1), 'paper'),
      L(poly([[10.4, 10.5], [13.6, 10.5], [12, 12.6]], [0.6, 0.6, 0.6]), 'deep'),
      glint(7.6, 6.5, 2.5),
    ],
  },
  billiards: {
    zh: '台球', key: 'circle', cat: 'games', words: ['台球', '桌球', '黑八', '斯诺克', 'billiards'],
    layers: [
      L(circ(12, 12, 10), 'body'),
      L(circ(12.5, 11.75, 5.75), 'paper'),
      S(join(circ(12.5, 9.8, 1.6), circ(12.5, 13.2, 1.8)), 'deep', 1.5),
      glintAt(5.9, 7.1, 3, -50),
    ],
  },

  'tic-tac-toe': {
    zh: '井字棋', key: 'square', cat: 'games', words: ['井字棋', '圈叉棋', '三连棋', '小游戏', 'tic tac toe'],
    layers: [
      L(rr(3, 3, 18, 18, 4.5), 'body'),
      S(join(line([9, 5], [9, 19]), line([15, 5], [15, 19]), line([5, 9], [19, 9]), line([5, 15], [19, 15])), 'back', 1.5),
      S(join(line([10.6, 10.6], [13.4, 13.4]), line([13.4, 10.6], [10.6, 13.4])), 'paper', 1.75),
      glint(5, 4.75, 2.5, false),
    ],
  },
};
