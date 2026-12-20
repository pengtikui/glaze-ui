// 动效：时间与日程。格式见 ../motion.mjs，规则见 ../SPEC.md「动效」。
export default {
  clock: {
    say: '分针转一圈，时针走一格',
    moves: { 2: { r: 360 }, 3: { r: 30 } },
  },
  'alarm-clock': {
    say: '闹钟响了，头上两只铃来回抖',
    ms: 640,
    moves: { 0: { r: [-8, 8, -6, 5, -2, 0], o: [12, 12.75] } },
  },
  stopwatch: {
    say: '按下顶钮，秒针转一圈',
    moves: { 0: { y: [1, 0, 0] }, 3: { r: [0, 360], o: [12, 14] } },
  },
  timer: {
    say: '剩余时间的扇形绕表盘走一圈',
    moves: { 2: { r: 360, o: [12, 14] } },
  },
  wristwatch: {
    say: '指针拨快一刻钟',
    moves: { 3: { r: 90, o: [11.75, 12] } },
  },
  hourglass: {
    say: '沙漏翻过来',
    moves: { '0,1,2': { sy: [-1, -1] } },
  },
  history: {
    say: '箭头和指针倒着转回去',
    moves: { '0,1': { r: [-40, 0] }, 3: { r: [-120, 0] } },
  },
  metronome: {
    say: '摆杆左右打拍子',
    moves: { '2,3': { r: [-30, 0, -30, 0], o: [12, 16] } },
  },
  calendar: {
    say: '日历向上翻过一页',
    moves: { '0,3,4': { sy: [0.3, 1], o: [12, 10] } },
  },
  'calendar-days': {
    say: '选中的日子往后挪两天再回来',
    moves: { 4: { x: [3.75, 7.5, 0] } },
  },
  'calendar-range': {
    say: '选中的日期范围拉开',
    moves: { 4: { sx: [0.4, 1] } },
  },
};
