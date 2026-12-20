// 影音与媒体
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

// ---------- 小工具 ----------

// 立体符号：后片是完整轮廓，主体从左上收小，右下露出一道厚度 d。
// 矩形按两个方向各收 d；三角形以最靠左上的顶点为锚点等比收小，经过锚点的两条边不动。
const solid = (pts, r, d = 2) => {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
  let inner;
  if (pts.length === 4) inner = pts.map(([x, y]) => [x0 + (x - x0) * (1 - d / w), y0 + (y - y0) * (1 - d / h)]);
  else {
    const a = pts.reduce((m, p) => (p[0] + p[1] < m[0] + m[1] ? p : m));
    const far = Math.max(...pts.map((p) => Math.hypot(p[0] - a[0], p[1] - a[1])));
    const s = 1 - (1.2 * d) / far;
    inner = pts.map(([x, y]) => [a[0] + (x - a[0]) * s, a[1] + (y - a[1]) * s]);
  }
  return [L(poly(pts, r), 'back'), L(poly(inner, r), 'body')];
};
const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

// 粗线：沿折线中心线给出多边形顶点（斜接），配合 poly 使用。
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
  const out = [...left, ...right.reverse()];
  const a = out.reduce((s, p, i) => { const q = out[(i + 1) % out.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
  return a < 0 ? out.reverse() : out; // 统一为顺时针，和其他形状并成一层时不会互相抵消
};

const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });

// 播放三角：左边竖直，尖朝右
const tri = (x, y, w, h) => [[x, y], [x + w, y + h / 2], [x, y + h]];

// 循环箭头的一半：左侧竖臂向上拐到顶边，再接朝右的箭头
const T = 2.75;
const loopArm = () => join(
  poly([[3, 13.25], [3, 4.875], [15.5, 4.875], [15.5, 7.625], [5.75, 7.625], [5.75, 13.25]], [1.375, 3.25, 0, 0, 0.75, 1.375]),
  poly([[15, 2.75], [21.4, 6.25], [15, 9.75]], [0.5, 0.9, 0.5]),
);

export default {
  play: {
    zh: '播放', key: 'portrait', cat: 'media', words: ['播放', '开始', '继续', '视频', 'play'],
    layers: [
      ...solid([[4, 0.27], [21.77, 12], [4, 23.73]], [2.25, 2.25, 2.25]),
      glint(5.9, 6.5, 4),
    ],
  },
  pause: {
    zh: '暂停', key: 'square', cat: 'media', words: ['暂停', '停一下', '中断', 'pause'],
    layers: [
      ...solid(box(3, 3, 6, 18), 2.25),
      ...solid(box(15, 3, 6, 18), 2.25),
      glint(4.5, 5, 4),
    ],
  },
  stop: {
    zh: '停止', key: 'square', cat: 'media', words: ['停止', '结束', '终止', 'stop'],
    layers: [
      ...solid(box(3, 3, 18, 18), 4.5),
      glint(5.5, 6.25, 4),
    ],
  },
  'skip-forward': {
    zh: '下一首', key: 'landscape', cat: 'media', words: ['下一首', '下一曲', '下一个', '跳过', 'next', 'skip forward'],
    layers: [
      ...solid(tri(2, 3.12, 13.6, 17.76), 2),
      ...solid(box(16.5, 4, 5.5, 16), 2),
      glint(3.9, 7.75, 3.5),
    ],
  },
  'skip-back': {
    zh: '上一首', key: 'landscape', cat: 'media', words: ['上一首', '上一曲', '上一个', '返回', 'previous', 'skip back'],
    layers: [
      ...solid(box(2, 4, 5.5, 16), 2),
      ...solid([[22, 3.12], [22, 20.88], [8.4, 12]], 2),
      glint(3.5, 6.25, 3.5),
    ],
  },
  'fast-forward': {
    zh: '快进', key: 'landscape', cat: 'media', words: ['快进', '前进', '加速', 'fast forward'],
    layers: [
      ...solid(tri(2, 2.12, 11.5, 19.76), 2),
      ...solid(tri(11.65, 2.12, 11.5, 19.76), 2),
      glint(3.9, 7.75, 3.5),
    ],
  },
  rewind: {
    zh: '快退', key: 'landscape', cat: 'media', words: ['快退', '后退', '倒带', 'rewind'],
    layers: [
      ...solid([[12.35, 2.12], [12.35, 21.88], [0.85, 12]], 2),
      ...solid([[22, 2.12], [22, 21.88], [10.5, 12]], 2),
      tilt(glint(5.75, 8.125, 3.5, false), -37.7, 7.5, 8.75),
    ],
  },
  eject: {
    zh: '弹出', key: 'square', cat: 'media', words: ['弹出', '推出', '退出光盘', 'eject'],
    layers: [
      ...solid([[1.9, 13.6], [12, 2], [22.1, 13.6]], [1.5, 2, 1.5]),
      ...solid(box(3, 15.5, 18, 5.5), 2),
      glint(5.5, 17.1, 4, false),
    ],
  },
  'play-pause': {
    zh: '播放暂停', key: 'wide', cat: 'media', words: ['播放暂停', '播放', '暂停', '切换', 'play pause'],
    layers: [
      ...solid(tri(2, 4.12, 12, 15.76), 2),
      L(join(rr(14.5, 5, 3, 14, 1.25), rr(19, 5, 3, 14, 1.25)), 'back'),
      glint(3.9, 8.25, 3),
    ],
  },
  repeat: {
    zh: '循环播放', key: 'square', cat: 'media', words: ['循环', '列表循环', '重复', 'repeat', 'loop'],
    layers: [
      L(rot(loopArm(), 180), 'back'),
      L(loopArm(), 'body'),
      glint(6.5, 5.6, 4, false),
    ],
  },
  'repeat-1': {
    zh: '单曲循环', key: 'square', cat: 'media', words: ['单曲循环', '循环一次', '重复', 'repeat one'],
    layers: [
      L(rot(loopArm(), 180), 'back'),
      L(loopArm(), 'body'),
      L(join(rr(12, 9.125, 2.5, 5.75, [0.75, 1.25, 1.25, 1.25]), poly(band([[10.1, 11.4], [12.9, 9.9]], 2.25), [1.1, 0, 0, 1.1])), 'body'),
      glint(6.5, 5.6, 4, false),
    ],
  },
  shuffle: {
    zh: '随机播放', key: 'square', cat: 'media', words: ['随机播放', '随机', '打乱', 'shuffle'],
    layers: [
      L(join(poly(band([[3, 6.5], [6.5, 6.5], [12.5, 17.5], [15.5, 17.5]], T), [1.375, 0.5, 0.5, 0, 0, 0.5, 0.5, 1.375]), poly([[15, 13.75], [21.9, 17.5], [15, 21.25]], [0.5, 0.9, 0.5])), 'back'),
      L(join(poly(band([[3, 17.5], [6.5, 17.5], [12.5, 6.5], [15.5, 6.5]], T), [1.375, 0.5, 0.5, 0, 0, 0.5, 0.5, 1.375]), poly([[15, 2.75], [21.9, 6.5], [15, 10.25]], [0.5, 0.9, 0.5])), 'body'),
      tilt(glint(8.25, 11.4, 3, false), -61.4, 9.75, 12),
    ],
  },
  // ---------- 音频 ----------
  music: {
    zh: '音乐', key: 'square', cat: 'media', words: ['音乐', '音符', '歌曲', '旋律', 'music'],
    layers: [
      L(join(rr(8, 5.5, 2.5, 12.5, 0), rr(18.5, 3.5, 2.5, 12.5, 0), poly([[8, 6.25], [21, 3], [21, 7.25], [8, 10.5]], [1, 1, 0, 0])), 'back'),
      L(join(rot(ellipse(6.75, 18.1, 3.75, 2.75), -20, 6.75, 18.1), rot(ellipse(17.25, 16.1, 3.75, 2.75), -20, 17.25, 16.1)), 'body'),
      tilt(glint(4.9, 16.65, 2.5, false), -20, 6.75, 18.1),
    ],
  },
  'music-2': {
    zh: '音符', key: 'square', cat: 'media', words: ['音符', '音乐', '单音符', '歌曲', 'music note'],
    layers: [
      L(join(rr(11, 3, 2.75, 15, [1.375, 0, 0, 0]), poly(band([[12.4, 4.4], [17.4, 6.5], [20.1, 11]], 3), [0, 0.5, 1.5, 1.5, 1, 0])), 'back'),
      L(rot(ellipse(7.8, 17.6, 4.9, 3.5), -20, 7.8, 17.6), 'body'),
      tilt(glint(4.8, 16, 3, false), -20, 7.8, 17.6),
    ],
  },
  mic: {
    zh: '麦克风', key: 'portrait', cat: 'media', words: ['麦克风', '话筒', '录音', '语音', 'microphone'],
    layers: [
      S(arc(12, 10, 6.75, 0, 180), 'back', 2.5),
      L(join(rr(10.75, 17, 2.5, 3.5, 0), pill(7, 19.75, 10, 2.25)), 'back'),
      L(pill(8, 2, 8, 12), 'body'),
      glint(9.6, 4.5, 4),
    ],
  },
  'mic-vocal': {
    zh: '手持麦克风', key: 'square', cat: 'media', words: ['手持麦克风', '唱歌', 'K歌', '演讲', '话筒', 'vocal mic'],
    layers: [
      tilt(L(join(rr(9, 11.75, 6, 2.75, 0.75), poly([[9.25, 13], [14.75, 13], [13.4, 24.25], [10.6, 24.25]], [0, 0, 1.4, 1.4])), 'back'), 45, 12, 12),
      tilt(L(circ(12, 6.75, 5.25), 'body'), 45, 12, 12),
      tilt(glint(8.25, 5.5, 3), 45, 12, 12),
    ],
  },
  headphones: {
    zh: '耳机', key: 'square', cat: 'media', words: ['耳机', '头戴耳机', '耳麦', '听音乐', 'headphones'],
    layers: [
      S(arc(12, 12.25, 7.75, 170, 370), 'back', 2.5),
      L(join(rr(3, 11, 5.5, 10, 2.25), rr(15.5, 11, 5.5, 10, 2.25)), 'body'),
      glint(4.5, 13, 3.5),
    ],
  },
  speaker: {
    zh: '音箱', key: 'tall', cat: 'media', words: ['音箱', '音响', '扬声器', '喇叭', 'speaker'],
    layers: [
      L(rr(5, 2, 14, 20, 3.5), 'body'),
      L(join(circ(12, 6.25, 2), circ(12, 15, 4.75)), 'back'),
      L(circ(12, 15, 1.9), 'body'),
      glint(6.6, 4.25, 4),
    ],
  },
  volume: {
    zh: '音量', key: 'landscape', cat: 'media', words: ['音量', '声音', '扬声器', '外放', 'volume', 'sound'],
    layers: [
      S(join(arc(12.25, 12, 4.25, -50, 50), arc(12.25, 12, 8.5, -52, 52)), 'back', 2.5),
      L(poly([[2, 8.5], [6.75, 8.5], [12.25, 3.4], [12.25, 20.6], [6.75, 15.5], [2, 15.5]], [2, 0.75, 1.5, 1.5, 0.75, 2]), 'body'),
      glint(3.5, 10, 2.5, false),
    ],
  },
  'volume-1': {
    zh: '小音量', key: 'square', cat: 'media', words: ['小音量', '音量', '声音小', 'volume low'],
    layers: [
      S(arc(14.1, 12, 5.5, -50, 50), 'back', 2.75),
      L(poly([[3, 8.25], [8.25, 8.25], [14.25, 1.2], [14.25, 22.8], [8.25, 15.75], [3, 15.75]], [2.25, 0.75, 1.5, 1.5, 0.75, 2.25]), 'body'),
      glint(4.5, 9.75, 3, false),
    ],
  },
  live: {
    zh: '直播', key: 'wide', cat: 'media', words: ['直播', '广播', '在线', '信号', 'live', 'broadcast'],
    layers: [
      S(join(arc(12, 12, 5.125, -42, 42), arc(12, 12, 5.125, 138, 222)), 'back', 2.25),
      S(join(arc(12, 12, 8.875, -42, 42), arc(12, 12, 8.875, 138, 222)), 'body', 2.25),
      L(circ(12, 12, 2.6), 'body'),
      glint(10.6, 10.75, 1.5),
    ],
  },
  'audio-lines': {
    zh: '声音条', key: 'landscape', cat: 'media', words: ['声音', '音频', '语音', '音量条', 'audio lines'],
    layers: [
      L(join(pill(2, 9, 2.8, 6), pill(19.2, 9, 2.8, 6)), 'back'),
      L(join(pill(6.3, 6, 2.8, 12), pill(10.6, 4, 2.8, 16), pill(14.9, 6.5, 2.8, 11)), 'body'),
      glint(11.375, 6, 4),
    ],
  },
  'audio-waveform': {
    zh: '声波', key: 'wide', cat: 'media', words: ['声波', '波形', '音频', '录音', 'waveform'],
    layers: [
      L(pill(2, 10.75, 20, 2.5), 'back'),
      L(poly(band([...Array(25)].map((_, i) => [3.6 + i * 0.7, 12 - 5.375 * Math.sin((i / 24) * Math.PI * 2)]), 3.25), 0), 'body'),
      glint(6.95, 5.75, 1.5, false),
    ],
  },
  equalizer: {
    zh: '均衡器', key: 'square', cat: 'media', words: ['均衡器', '调音', '音效', '混音', 'equalizer', 'EQ'],
    layers: [
      L(join(pill(4.875, 3, 2.25, 18), pill(10.875, 3, 2.25, 18), pill(16.875, 3, 2.25, 18)), 'back'),
      L(rr(3.25, 12, 5.5, 4, 2), 'body'),
      L(rr(9.25, 5, 5.5, 4, 2), 'body'),
      L(rr(15.25, 10, 5.5, 4, 2), 'body'),
      glint(10.5, 5.75, 3, false),
    ],
  },
  // ---------- 拍摄与影像 ----------
  camera: {
    zh: '相机', key: 'landscape', cat: 'media', words: ['相机', '拍照', '照相机', '摄影', 'camera'],
    layers: [
      L(poly([[7.5, 7], [9.25, 4], [14.75, 4], [16.5, 7]], [0, 1.25, 1.25, 0]), 'back'),
      L(rr(2, 6.5, 20, 13.5, 3.5), 'body'),
      L(circ(12, 13.25, 4.75), 'back'),
      L(circ(12, 13.25, 2.25), 'paper'),
      glint(3.75, 9, 3.5),
    ],
  },
  'camera-retro': {
    zh: '胶片相机', key: 'landscape', cat: 'media', words: ['胶片相机', '复古相机', '旁轴', '老相机', 'film camera'],
    layers: [
      L(join(rr(3.5, 4, 6, 3.5, [1.25, 1.25, 0, 0]), rr(15.5, 4.5, 4, 3, [1, 1, 0, 0])), 'back'),
      L(rr(2, 6.5, 20, 13.5, 3), 'body'),
      L(rr(2, 10.25, 20, 6, 0), 'back'),
      L(circ(13.5, 13.25, 4.75), 'body'),
      L(circ(13.5, 13.25, 2), 'deep'),
      glint(3.75, 7.9, 3.5, false),
    ],
  },
  camcorder: {
    zh: '摄像机', key: 'wide', cat: 'media', words: ['摄像机', '电影摄影机', '拍摄', '录像', 'camcorder', 'movie camera'],
    layers: [
      L(join(circ(5.25, 8, 3), circ(13, 8, 3)), 'back'),
      L(poly([[14.5, 14.75], [22, 11.5], [22, 19], [14.5, 17.5]], [0, 1, 1, 0]), 'back'),
      L(rr(2, 11, 14.5, 8, 2.5), 'body'),
      glint(3.75, 12.5, 3.5, false),
    ],
  },
  video: {
    zh: '视频', key: 'wide', cat: 'media', words: ['视频', '录像', '摄像', '视频通话', 'video'],
    layers: [
      L(poly([[14, 11], [22, 6.6], [22, 15.4], [14, 13]], [0, 1.25, 1.25, 0]), 'back'),
      L(rr(2, 5, 14.25, 14, 3.5), 'body'),
      glint(3.6, 10.75, 4),
    ],
  },
  aperture: {
    zh: '光圈', key: 'circle', cat: 'media', words: ['光圈', '镜头', '快门', '曝光', 'aperture'],
    layers: (() => {
      const h = 3.6, R0 = 10, c = 12;
      const V = [...Array(6)].map((_, i) => [c + h * Math.cos((i * 60 - 90) * Math.PI / 180), c + h * Math.sin((i * 60 - 90) * Math.PI / 180)]);
      // 第 i 片：顶点 i 沿上一条边的方向延伸到外圈
      const hit = (p, d) => { const fx = p[0] - c, fy = p[1] - c, b = fx * d[0] + fy * d[1], t = -b + Math.sqrt(b * b - (fx * fx + fy * fy - R0 * R0)); return [p[0] + d[0] * t, p[1] + d[1] * t]; };
      const dir = (i) => { const a = V[(i + 5) % 6], b = V[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
      const ang = (p) => Math.atan2(p[1] - c, p[0] - c);
      const blade = (i) => {
        const p0 = hit(V[i], dir(i)), p1 = hit(V[(i + 1) % 6], dir((i + 1) % 6));
        let a0 = ang(p0), a1 = ang(p1); if (a1 < a0) a1 += 2 * Math.PI;
        const rim = [...Array(9)].map((_, k) => { const a = a1 - ((a1 - a0) * k) / 8; return [c + R0 * Math.cos(a), c + R0 * Math.sin(a)]; });
        return poly([V[i], V[(i + 1) % 6], ...rim], 0);
      };
      return [
        L(circ(12, 12, 10), 'back'),
        L(join(blade(0), blade(2), blade(4)), 'body'),
        L(circ(12, 12, 1.6), 'paper'),
        glint(4.5, 9, 2.5),
      ];
    })(),
  },
  focus: {
    zh: '对焦', key: 'square', cat: 'media', words: ['对焦', '取景框', '扫描', '聚焦', 'focus'],
    layers: [
      L(join(...[0, 90, 180, 270].map((d) => rot(poly([[3, 9.25], [3, 3], [9.25, 3], [9.25, 5.75], [5.75, 5.75], [5.75, 9.25]], [1.375, 3, 1.375, 0, 0.75, 1.375]), d))), 'body'),
      L(circ(12, 12, 3.5), 'back'),
      glint(5.5, 3.75, 2, false),
    ],
  },
  film: {
    zh: '胶片', key: 'portrait', cat: 'media', words: ['胶片', '胶卷', '电影', '底片', 'film'],
    layers: [
      L(rr(4, 2, 16, 20, 3), 'back', { cut: [4.5, 8.75, 13, 17.25].flatMap((y) => [rr(5.5, y, 1.75, 2.25, 0.5), rr(16.75, y, 1.75, 2.25, 0.5)]) }),
      L(join(rr(8.75, 3.5, 6.5, 7.75, 1.25), rr(8.75, 12.75, 6.5, 7.75, 1.25)), 'body'),
      glint(10.1, 5, 3.5),
    ],
  },
  'film-reel': {
    zh: '电影胶盘', key: 'circle', cat: 'media', words: ['胶片盘', '电影', '放映', '影院', 'film reel'],
    layers: [
      L(circ(12, 12, 10), 'back'),
      L(circ(11.25, 11.25, 9.25), 'body', { cut: [0, 72, 144, 216, 288].map((d) => circ(11.25 + 5.4 * Math.sin(d * Math.PI / 180), 11.25 - 5.4 * Math.cos(d * Math.PI / 180), 2.4)) }),
      L(circ(11.25, 11.25, 1.5), 'back'),
      glint(3.9, 9.25, 2.5),
    ],
  },
  clapperboard: {
    zh: '场记板', key: 'square', cat: 'media', words: ['场记板', '电影', '拍摄', '影视', 'clapperboard'],
    layers: [
      tilt(L(rr(3, 6.5, 18, 3.5, 1), 'back'), -12, 3, 10),
      tilt(L(join(...[5.25, 10.75, 16.25].map((a) => poly([[a + 1.25, 6.5], [a + 4, 6.5], [a + 2.75, 10], [a, 10]], 0))), 'body'), -12, 3, 10),
      L(rr(3, 11.5, 18, 9.5, [1, 1, 3.5, 3.5]), 'body'),
      glint(4.6, 13.25, 3.5),
    ],
  },
  image: {
    zh: '图片', key: 'landscape', cat: 'media', words: ['图片', '照片', '图像', '相片', 'image', 'picture'],
    layers: [
      L(rr(2, 4, 20, 16, 3.5), 'body'),
      L(rr(4.75, 6.75, 14.5, 10.5, 1.5), 'back'),
      L(poly([[4.75, 17.25], [8.75, 11.5], [11.75, 15], [13.5, 13.25], [19.25, 17.25]], [0, 0.75, 0.75, 0.75, 0]), 'body', { sheen: false }),
      L(circ(15.75, 9.75, 1.5), 'paper'),
      glint(4.1, 5.1, 3.5, false),
    ],
  },
  images: {
    zh: '图库', key: 'square', cat: 'media', words: ['图库', '相册', '多张图片', '照片', 'images', 'gallery'],
    layers: [
      L(rot(rr(7, 3.5, 13.5, 11.5, 2.75), 9, 13.75, 9.25), 'back'),
      L(rr(3, 8, 15, 13, 3), 'body'),
      L(rr(5.5, 10.5, 10, 8, 1.25), 'back'),
      L(poly([[5.5, 18.5], [9, 14], [11.25, 16.5], [12.5, 15.25], [15.5, 18.5]], [0, 0.75, 0.6, 0.6, 0]), 'paper'),
      glint(4.5, 9.25, 2.5, false),
    ],
  },
  'photo-frame': {
    zh: '相框', key: 'portrait', cat: 'media', words: ['相框', '画框', '挂画', '照片墙', 'photo frame'],
    layers: [
      S(join(line([8.25, 6.5], [12, 3.25], [15.75, 6.5])), 'back', 1.75),
      L(circ(12, 3.25, 1.25), 'back'),
      L(rr(4, 6, 16, 16, 3.25), 'body'),
      L(rr(6.75, 8.75, 10.5, 10.5, 1.25), 'back'),
      L(join(poly([[6.75, 19.25], [10.5, 14], [12.75, 16.75], [14, 15.5], [17.25, 19.25]], [0, 0.75, 0.6, 0.6, 0]), circ(14.25, 11.5, 1.4)), 'paper'),
      glint(5.35, 9, 3.5),
    ],
  },
  polaroid: {
    zh: '拍立得', key: 'portrait', cat: 'media', words: ['拍立得', '相片', '快照', '照片', 'polaroid', 'instant photo'],
    layers: [
      L(rr(4, 2, 16, 20, 2.5), 'body'),
      L(rr(6.25, 4.25, 11.5, 11.5, 1), 'back'),
      L(poly([[6.25, 15.75], [10, 10.75], [12.5, 13.5], [13.75, 12.25], [17.75, 15.75]], [0, 0.75, 0.6, 0.6, 0]), 'paper'),
      glint(6.25, 17.75, 3.5, false),
    ],
  },
  slideshow: {
    zh: '幻灯片', key: 'landscape', cat: 'media', words: ['幻灯片', '轮播', '图集', '演示', 'slideshow', 'carousel'],
    layers: [
      L(join(rr(2, 6, 2.5, 8.5, [1.25, 0.5, 0.5, 1.25]), rr(19.5, 6, 2.5, 8.5, [0.5, 1.25, 1.25, 0.5]), circ(9.5, 18.9, 1.1), circ(14.5, 18.9, 1.1)), 'back'),
      L(join(rr(6, 4, 12, 12.5, 2.5), circ(12, 18.9, 1.1)), 'body'),
      L(poly([[8, 14], [10.75, 10.25], [12.5, 12.25], [13.5, 11.25], [16, 14]], [0.4, 0.75, 0.6, 0.6, 0.4]), 'paper'),
      glint(7.5, 5.4, 3, false),
    ],
  },
  'picture-in-picture': {
    zh: '画中画', key: 'landscape', cat: 'media', words: ['画中画', '小窗', '悬浮播放', 'picture in picture', 'PiP'],
    layers: [
      L(rr(2, 4, 20, 16, 3.5), 'body'),
      L(rr(11.25, 11.25, 8.25, 6.25, 1.5), 'back'),
      glint(4, 5.6, 4, false),
    ],
  },
  'screen-share': {
    zh: '屏幕共享', key: 'landscape', cat: 'media', words: ['屏幕共享', '共享屏幕', '投屏', '演示', 'screen share'],
    layers: [
      L(join(rr(10.5, 16, 3, 3, 0), pill(7, 18.25, 10, 1.75)), 'back'),
      L(rr(2, 4, 20, 13, 3), 'body'),
      S(join(line([9.25, 13.25], [14.25, 8.25]), line([10.5, 7.75], [14.75, 7.75], [14.75, 12])), 'paper', 2.25),
      glint(3.6, 6.4, 3.5),
    ],
  },
  airplay: {
    zh: '无线投屏', key: 'landscape', cat: 'media', words: ['无线投屏', '投屏', '隔空播放', '镜像', 'airplay'],
    layers: [
      L(rr(2, 4, 20, 12.5, 3), 'body'),
      L(poly([[12, 11.25], [17.75, 20], [6.25, 20]], [1.25, 1, 1]), 'back'),
      glint(3.6, 6.4, 3.5),
    ],
  },
  'square-play': {
    zh: '播放按钮', key: 'square', cat: 'media', words: ['播放按钮', '播放', '视频', '开始', 'play button'],
    layers: [
      ...solid(box(3, 3, 18, 18), 4.5),
      L(poly([[9.5, 7.5], [16.25, 11.25], [9.5, 15]], [1, 1, 1]), 'paper'),
      glint(5.25, 6.5, 3.5),
    ],
  },
  subtitles: {
    zh: '字幕', key: 'landscape', cat: 'media', words: ['字幕', '隐藏字幕', '说明文字', 'CC', 'subtitles', 'captions'],
    layers: [
      L(rr(2, 4, 20, 16, 3.5), 'body'),
      L(join(pill(5.25, 11.5, 4, 2.25), pill(10.75, 11.5, 8, 2.25), pill(5.25, 15, 8.5, 2.25), pill(15.25, 15, 3.5, 2.25)), 'deep'),
      glint(4, 5.6, 4, false),
    ],
  },
  'video-library': {
    zh: '视频库', key: 'square', cat: 'media', words: ['视频库', '视频合集', '片库', '影片', 'video library'],
    layers: [
      L(rot(rr(7, 3.5, 13.5, 11.5, 2.75), 9, 13.75, 9.25), 'back'),
      L(rr(3, 8, 15, 13, 3), 'body'),
      L(poly([[8.75, 11.25], [13.75, 14.5], [8.75, 17.75]], [0.9, 0.9, 0.9]), 'paper'),
      glint(4.5, 9.25, 2.5, false),
    ],
  },
  'music-library': {
    zh: '音乐库', key: 'square', cat: 'media', words: ['音乐库', '歌单', '专辑', '曲库', 'music library'],
    layers: [
      L(rot(rr(7, 3.5, 13.5, 11.5, 2.75), 9, 13.75, 9.25), 'back'),
      L(rr(3, 8, 15, 13, 3), 'body'),
      L(join(circ(9.25, 17, 1.9), rr(9.4, 10.75, 1.75, 6.25, 0), rr(9.4, 10.75, 4.5, 1.75, [0, 0.875, 0.875, 0])), 'paper'),
      glint(4.5, 9.25, 2.5, false),
    ],
  },
  playlist: {
    zh: '播放列表', key: 'square', cat: 'media', words: ['播放列表', '歌单', '待播', '曲目', 'playlist', 'queue'],
    layers: [
      L(join(pill(3, 3, 18, 2.75), pill(3, 8.75, 10.75, 2.75), pill(3, 14.5, 7, 2.75)), 'back'),
      L(join(rr(17.5, 8.75, 2.5, 9.5, [1.25, 0, 0, 0]), rr(17.5, 8.75, 3.5, 2.75, [1.25, 1.375, 1.375, 0]), rot(ellipse(15.9, 18.4, 3.4, 2.5), -20, 15.9, 18.4)), 'body'),
      glint(4.75, 3.75, 4, false),
    ],
  },
  vinyl: {
    zh: '黑胶唱片', key: 'circle', cat: 'media', words: ['黑胶', '唱片', '专辑', '碟片', 'vinyl', 'record'],
    layers: [
      L(circ(12, 12, 10), 'body'),
      S(join(arc(12, 12, 7, 110, 155), arc(12, 12, 7, 290, 335)), 'deep'),
      L(circ(12, 12, 3.5), 'back'),
      L(circ(12, 12, 1.1), 'paper'),
      glint(5.25, 8.5, 2.5),
    ],
  },
  turntable: {
    zh: '唱片机', key: 'landscape', cat: 'media', words: ['唱片机', '黑胶机', '留声机', '打碟', 'turntable'],
    layers: [
      L(rr(2, 4, 20, 16, 3), 'body'),
      L(circ(10, 12, 5.75), 'back'),
      L(circ(10, 12, 1.9), 'body'),
      S(line([18.5, 7.5], [18.5, 13], [15.5, 15.75]), 'deep'),
      glint(3.6, 6, 3),
    ],
  },
  // ---------- 乐器与播放设备 ----------
  radio: {
    zh: '收音机', key: 'landscape', cat: 'media', words: ['收音机', '电台', '广播', '调频', 'radio'],
    layers: [
      S(line([15, 8.5], [17.6, 4.9]), 'back'),
      L(rr(2, 8, 20, 12, 3), 'body'),
      L(join(rr(4.5, 10.5, 8.5, 7.25, 1.5), circ(17, 14.25, 2.6)), 'back', { cut: [pill(6, 12.25, 5.5, 1.5), pill(6, 14.75, 5.5, 1.5)] }),
      glint(3.4, 10, 2.5),
    ],
  },
  piano: {
    zh: '钢琴', key: 'landscape', cat: 'media', words: ['钢琴', '琴键', '键盘乐器', '电子琴', 'piano'],
    layers: [
      L(rr(2, 4, 3.875, 16, [2, 0.5, 1.5, 2]), 'body'),
      L(rr(7.375, 4, 3.875, 16, [0.5, 0.5, 1.5, 1.5]), 'body'),
      L(rr(12.75, 4, 3.875, 16, [0.5, 0.5, 1.5, 1.5]), 'body'),
      L(rr(18.125, 4, 3.875, 16, [0.5, 2, 2, 1.5]), 'body'),
      L(join(...[6.625, 12, 17.375].map((x) => rr(x - 1.6, 4, 3.2, 9.5, [0, 0, 1.1, 1.1]))), 'back'),
      glint(2.9, 14, 3.5),
    ],
  },
  guitar: {
    zh: '吉他', key: 'square', cat: 'media', words: ['吉他', '木吉他', '弹唱', '乐器', 'guitar'],
    layers: [
      tilt(L(join(rr(10, 0.4, 4, 4.5, 1.25), rr(10.75, 4, 2.5, 10, 0)), 'back'), 45, 12, 12),
      tilt(L(join(circ(12, 13.1, 3.7), circ(12, 18.5, 4.6)), 'body'), 45, 12, 12),
      tilt(L(circ(12, 15.6, 1.7), 'deep'), 45, 12, 12),
      tilt(glint(8.3, 16.5, 3.25), 45, 12, 12),
    ],
  },
  drum: {
    zh: '鼓', key: 'square', cat: 'media', words: ['鼓', '小军鼓', '架子鼓', '打击乐', 'drum'],
    layers: [
      S(join(line([4.75, 3.9], [15.5, 9.25]), line([19.25, 3.9], [8.5, 9.25])), 'body', 2),
      L(join(rr(3, 10, 18, 8.5, 0), ellipse(12, 18.5, 9, 2.5)), 'body'),
      L(rr(3, 15.25, 18, 2.25, 0), 'back'),
      L(ellipse(12, 10, 9, 3), 'back'),
      L(ellipse(12, 10, 6.75, 1.6), 'paper'),
      glint(4.1, 13.1, 1.5, false),
    ],
  },
  jukebox: {
    zh: '点唱机', key: 'portrait', cat: 'media', words: ['点唱机', '自动唱机', '复古音乐', '投币点歌', 'jukebox'],
    layers: [
      L(rr(4, 2, 16, 20, [8, 8, 2.5, 2.5]), 'body'),
      L(rr(6.75, 4.75, 10.5, 8.25, [5.25, 5.25, 0, 0]), 'back'),
      L(rr(8.5, 9.25, 7, 3.75, [3.5, 3.5, 0, 0]), 'paper'),
      S(join(line([7.5, 18.25], [16.5, 18.25]), line([7.5, 20.25], [16.5, 20.25])), 'deep', 1.5),
      glint(5.6, 8.5, 3.5),
    ],
  },
};
