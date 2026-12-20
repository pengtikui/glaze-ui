// 时间与日程。规范见 SPEC.md。
// 钟表一组都是圆形表盘，靠伸出轮廓的部件区分：闹钟有两只铃，秒表有顶钮和侧钮，计时器有顶钮和扇形余量，手表有表带。
// 日历一组共用同一个底形（页面、表头、两只挂环），只换纸面内容。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });

// 扇形：圆心 (cx, cy)，半径 r，角度 a0..a1（度，0 在右侧，顺时针）
const wedge = (cx, cy, r, a0, a1) => {
  const o = arc(cx, cy, r, a0, a1).subs[0];
  return raw(['M', cx, cy], ['L', o[0][1], o[0][2]], ...o.slice(1));
};

// 圆心 (12, 12) 上角度 a、半径 r 处的点
const at = (a, r, cx = 12, cy = 12) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];

// 日历底形：页面、表头、两只挂环
const calendarBase = () => [
  L(rr(3, 4.5, 18, 16.5, 3.75), 'body'),
  L(rr(3, 4.5, 18, 5.5, [3.75, 3.75, 0, 0]), 'back'),
  L(join(pill(6.75, 3, 2.5, 4.5), pill(14.75, 3, 2.5, 4.5)), 'body', { sheen: false }),
];

export default {
  clock: {
    zh: '时钟', key: 'circle', cat: 'time', words: ['时钟', '时间', '钟表', '几点', 'clock', 'time'],
    layers: [
      L(circ(12, 12, 10), 'back'),
      L(circ(12, 12, 8), 'body'),
      S(line([12, 7], [12, 12]), 'deep', 2),
      S(line([12, 12], [9.25, 12]), 'deep', 2),
      glint(5.75, 9.75, 3),
    ],
  },
  'alarm-clock': {
    zh: '闹钟', key: 'square', cat: 'time', words: ['闹钟', '闹铃', '叫醒', '提醒', 'alarm clock'],
    layers: [
      L(join(rot(rr(3, 3.7, 7, 4.5, [3.5, 3.5, 0.75, 0.75]), -40, 6.5, 5.95), rot(rr(14, 3.7, 7, 4.5, [3.5, 3.5, 0.75, 0.75]), 40, 17.5, 5.95)), 'back'),
      L(join(rot(pill(6.5, 15.5, 2.5, 5.5), 35, 7.75, 18.25), rot(pill(15, 15.5, 2.5, 5.5), -35, 16.25, 18.25)), 'back'),
      L(circ(12, 12.75, 7.75), 'body'),
      S(line([12, 8.75], [12, 12.75], [9.5, 12.75]), 'deep', 2),
      glint(5.5, 10.5, 2.75),
    ],
  },
  stopwatch: {
    zh: '秒表', key: 'portrait', cat: 'time', words: ['秒表', '计时', '跑表', '圈速', 'stopwatch'],
    layers: [
      L(join(rr(10.75, 3.5, 2.5, 3.5, 0), rr(8.75, 2, 6.5, 2.5, 1.25)), 'back'),
      tilt(L(join(rr(16.35, 6.65, 2, 3, 0), rr(15.35, 5.15, 4, 2, 1)), 'back'), 45, 17.35, 7.4),
      L(circ(12, 14, 8), 'body'),
      S(line([12, 14], [14.75, 10.25]), 'deep', 2),
      L(circ(12, 14, 1.4), 'deep'),
      glint(6, 10.5, 3),
    ],
  },
  timer: {
    zh: '计时器', key: 'portrait', cat: 'time', words: ['计时器', '倒计时', '定时', '剩余时间', 'timer', 'countdown'],
    layers: [
      L(join(rr(10.75, 3.5, 2.5, 3.5, 0), rr(8.75, 2, 6.5, 2.5, 1.25)), 'back'),
      L(circ(12, 14, 8), 'body'),
      L(wedge(12, 14, 5.75, -90, 15), 'back'),
      glint(6, 10.5, 3),
    ],
  },
  wristwatch: {
    zh: '手表', key: 'tall', cat: 'time', words: ['手表', '腕表', '表', '机械表', 'watch', 'wristwatch'],
    layers: [
      L(rr(8.25, 2, 7, 20, 1.75), 'body'),
      L(join(circ(11.75, 12, 6.5), rr(17.5, 10.75, 1.5, 2.5, 0.75)), 'back'),
      L(circ(11.75, 12, 5), 'body'),
      S(line([11.75, 9.25], [11.75, 12], [14, 12]), 'deep'),
      glint(8, 10, 2.5),
    ],
  },
  hourglass: {
    zh: '沙漏', key: 'tall', cat: 'time', words: ['沙漏', '等待', '加载中', '处理中', 'hourglass'],
    layers: [
      L(poly([[6.5, 4], [17.5, 4], [13, 12], [17.5, 20], [6.5, 20], [11, 12]], [1.5, 1.5, 1, 1.5, 1.5, 1]), 'body'),
      L(poly([[8.5, 17.5], [12, 14.25], [15.5, 17.5], [15.5, 18.5], [8.5, 18.5]], [0, 1, 0, 0, 0]), 'back'),
      L(join(rr(5, 2, 14, 3, 1.5), rr(5, 19, 14, 3, 1.5)), 'back'),
      glint(9, 5.75, 3.5, false),
    ],
  },
  history: {
    zh: '历史记录', key: 'square', cat: 'time', words: ['历史记录', '最近', '浏览记录', '往期', 'history', 'recent'],
    layers: [
      S(arc(12, 12, 8, 222, 530), 'back', 2.5),
      L(poly([at(228, 4.5), at(228, 10.75), at(194, 8)], [0.5, 0.5, 0.5]), 'back'),
      L(circ(12, 12, 5.25), 'body'),
      S(line([12, 9.5], [12, 12], [13.75, 13]), 'deep'),
      glint(8.25, 10, 2.25),
    ],
  },
  metronome: {
    zh: '节拍器', key: 'portrait', cat: 'time', words: ['节拍器', '节奏', '拍子', '速度', 'metronome', 'tempo'],
    layers: [
      L(poly([[9, 2], [15, 2], [20.7, 22], [3.3, 22]], [2, 2, 2.5, 2.5]), 'body'),
      L(poly([[10.25, 6], [13.75, 6], [16.25, 17.5], [7.75, 17.5]], [1, 1, 1, 1]), 'paper'),
      S(line([12, 16], [14.25, 7.75]), 'deep', 1.75),
      tilt(L(rr(12.25, 10, 3, 2.25, 0.75), 'deep'), 15, 13.75, 11.1),
      glint(10.25, 3.25, 3.5, false),
    ],
  },
  calendar: {
    zh: '日历', key: 'square', cat: 'time', words: ['日历', '日期', '日程', '行程', 'calendar', 'date'],
    layers: [
      ...calendarBase(),
      L(join(rr(7, 12.25, 2.5, 2.5, 0.75), rr(10.75, 12.25, 2.5, 2.5, 0.75), rr(14.5, 12.25, 2.5, 2.5, 0.75), rr(7, 16, 2.5, 2.5, 0.75)), 'paper'),
      glint(4.5, 12, 3.5),
    ],
  },
  'calendar-days': {
    zh: '月历', key: 'square', cat: 'time', words: ['月历', '日历', '每日', '排期', 'calendar days', 'month'],
    layers: [
      ...calendarBase(),
      L(join(
        rr(10.75, 12.25, 2.5, 2.5, 0.75), rr(14.5, 12.25, 2.5, 2.5, 0.75),
        rr(7, 16, 2.5, 2.5, 0.75), rr(10.75, 16, 2.5, 2.5, 0.75), rr(14.5, 16, 2.5, 2.5, 0.75),
      ), 'paper'),
      L(rr(7, 12.25, 2.5, 2.5, 0.75), 'deep'),
      glint(4.5, 12, 3.5),
    ],
  },
  'calendar-range': {
    zh: '日期范围', key: 'square', cat: 'time', words: ['日期范围', '时间段', '起止日期', '区间', 'date range'],
    layers: [
      ...calendarBase(),
      L(join(rr(7, 12.25, 2.5, 2.5, 0.75), rr(14.5, 16, 2.5, 2.5, 0.75)), 'paper'),
      L(join(rr(10.75, 12.25, 6.25, 2.5, 1.25), rr(7, 16, 6.25, 2.5, 1.25)), 'deep'),
      glint(4.5, 12, 3.5),
    ],
  },
};
