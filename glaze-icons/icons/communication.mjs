// 沟通与消息。规范见 SPEC.md。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

// 铃铛：cx 为中线，top 为顶端，s 为缩放（1 时占 portrait 4..20 × 2..22）
const bell = (cx, top, s) => {
  const X = (u) => cx + (u - 12) * s, Y = (v) => top + (v - 2) * s;
  return [
    L(circ(cx, Y(3.75), 1.75 * s), 'back'),
    L(circ(cx, Y(19.5), 2.5 * s), 'body'),
    L(join(rr(X(6.25), Y(4.5), 11.5 * s, 11 * s, [5.75 * s, 5.75 * s, 0, 0]), poly([[X(6.25), Y(11)], [X(17.75), Y(11)], [X(20), Y(16.5)], [X(4), Y(16.5)]], 0)), 'body'),
    L(rr(X(4), Y(15.5), 16 * s, 3 * s, 1.5 * s), 'back'),
  ];
};


// 听筒：弯把绕过左上，两端朝右下（右下角留给徽标）。s=1 时占 3..21；以左上角 (3, 3) 为原点缩放。
const handset = (s = 1) => {
  const X = (u) => 3 + (u - 3) * s;
  return [
    S(arc(X(21), X(21), 15 * s, 192, 258), 'body', 6 * s),
    L(join(rr(X(3), X(13.75), 7.5 * s, 7.25 * s, 2.5 * s), rr(X(13.75), X(3), 7.25 * s, 7.5 * s, 2.5 * s)), 'back'),
  ];
};
// 听筒弯把上的釉光
const handsetGlint = (s = 1) => {
  const c = 3 + 18 * s, r = 15.75 * s, a = (218 * Math.PI) / 180;
  const x = c + r * Math.cos(a), y = c + r * Math.sin(a), len = 3.5 * s;
  const g = glint(x - 0.625, y - len / 2, len);
  return { ...g, shape: rot(g.shape, 38, x, y) };
};

// 气泡尾巴（左下）
const tail = (x, y) => poly([[x, y - 6], [x + 6, y - 2], [x, y]], [0, 0, 1]);

export default {
  bell: {
    zh: '铃铛', key: 'portrait', cat: 'communication', words: ['通知', '提醒', '铃铛', '消息提醒', 'bell', 'notification'],
    layers: [...bell(12, 2, 1), glint(8.25, 7.75, 4)],
  },
  'bell-ring': {
    zh: '响铃', key: 'square', cat: 'communication', words: ['响铃', '来电提醒', '闹铃', '新通知', 'ringing', 'bell ring'],
    layers: [
      S(join(arc(12, 11.4, 8.5, 205, 240), arc(12, 11.4, 8.5, -60, -25)), 'back', 2),
      ...bell(12, 4, 0.85),
      glint(8.9, 9, 3.25),
    ],
  },
  mail: {
    zh: '邮件', key: 'landscape', cat: 'communication', words: ['邮件', '信封', '电子邮件', '信件', 'mail', 'email'],
    layers: [
      L(rr(2, 4, 20, 16, 3.5), 'back'),
      L(poly([[2, 9], [12, 15], [22, 9], [22, 20], [2, 20]], [1, 1.5, 1, 3.5, 3.5]), 'body'),
      glint(4, 12.5, 4),
    ],
  },
  mails: {
    zh: '多封邮件', key: 'landscape', cat: 'communication', words: ['多封邮件', '群发', '邮件列表', '订阅邮件', 'mails', 'newsletter'],
    layers: [
      L(rot(rr(6, 4.75, 15.5, 10.5, 3), -7, 13.75, 10), 'body'),
      L(rr(2, 8.5, 15.5, 11.5, 3), 'back'),
      L(poly([[2, 12.25], [9.75, 16.25], [17.5, 12.25], [17.5, 20], [2, 20]], [1, 1.25, 1, 3, 3]), 'body'),
      glint(9.5, 6.1, 4, false),
    ],
  },
  mailbox: {
    zh: '邮箱', key: 'square', cat: 'communication', words: ['信箱', '邮筒', '收件箱', '邮箱', 'mailbox', 'letterbox'],
    layers: [
      L(rr(9, 14, 3.5, 7, [0, 0, 1.25, 1.25]), 'back'),
      L(join(rr(18.25, 3, 1.75, 10, [0.875, 0, 0.875, 0]), rr(18.25, 3, 2.75, 4, [0.875, 1.25, 1.25, 0])), 'back'),
      L(rr(3, 5.5, 15.5, 9.5, [4.75, 4.75, 1.5, 1.5]), 'body'),
      S(line([7.25, 9.5], [7.25, 12.5]), 'deep'),
      glint(9.5, 7.25, 5, false),
    ],
  },
  'at-sign': {
    zh: '提及', key: 'circle', cat: 'communication', words: ['艾特', '提及', '邮箱地址', '@', 'at', 'mention'],
    layers: [
      S(circ(12, 12, 3.75), 'back', 2.75),
      S(join(line([16.25, 9.5], [16.25, 13]), arc(18.4, 13, 2.15, 180, 0), arc(12, 12, 8.625, 0, -300)), 'body', 2.75),
      glint(2.9, 10.75, 2.5),
    ],
  },
  hash: {
    zh: '话题', key: 'square', cat: 'communication', words: ['井号', '话题', '标签', '频道', 'hash', 'hashtag'],
    layers: [
      L(join(pill(3, 7.25, 18, 3), pill(3, 13.75, 18, 3)), 'back'),
      L(join(rot(pill(7.25, 3, 3, 18), 10, 8.75, 12), rot(pill(13.75, 3, 3, 18), 10, 15.25, 12)), 'body'),
      { ...glint(8.125, 4.5, 2.5), shape: rot(glint(8.125, 4.5, 2.5).shape, 10, 8.75, 12) },
    ],
  },
  forward: {
    zh: '转发', key: 'square', cat: 'communication', words: ['转发', '转寄', '分享出去', 'forward'],
    layers: [
      S(join(line([14, 10.5], [10.5, 10.5]), arc(10.5, 15.75, 5.25, 270, 180), line([5.25, 15.75], [5.25, 18.75])), 'back', 4.5),
      L(poly([[12.5, 2.25], [21.25, 10.5], [12.5, 18.75]], [0.75, 0.75, 0.75]), 'body'),
      glint(13.75, 6.5, 3.5),
    ],
  },
  reply: {
    zh: '回复', key: 'square', cat: 'communication', words: ['回复', '答复', '回信', 'reply', 'respond'],
    layers: [
      S(flip(join(line([14, 10.5], [10.5, 10.5]), arc(10.5, 15.75, 5.25, 270, 180), line([5.25, 15.75], [5.25, 18.75]))), 'back', 4.5),
      L(flip(poly([[12.5, 2.25], [21.25, 10.5], [12.5, 18.75]], [0.75, 0.75, 0.75])), 'body'),
      glint(9, 6.5, 3.5),
    ],
  },
  'send-horizontal': {
    zh: '发送', key: 'landscape', cat: 'communication', words: ['发送', '纸飞机', '提交', 'send'],
    layers: [
      L(poly([[7.5, 12], [23, 12], [1.25, 20.5]], [0.5, 0.75, 0.75]), 'back'),
      L(poly([[1.25, 3.5], [23, 12], [7.5, 12]], [0.75, 0.75, 0.5]), 'body'),
      { ...glint(6.5, 7.25, 4, false), shape: rot(glint(6.5, 7.25, 4, false).shape, 21.3, 8.5, 7.9) },
    ],
  },
  send: {
    zh: '发出', key: 'square', cat: 'communication', words: ['发送', '纸飞机', '发出', '投递', 'send', 'paper plane'],
    layers: [
      L(poly([[11, 13], [21.75, 2.25], [14.25, 22]], [0.5, 0.75, 0.75]), 'back'),
      L(poly([[1.9, 10.25], [21.75, 2.25], [11, 13]], [0.75, 0.75, 0.5]), 'body'),
      { ...glint(7, 9, 4, false), shape: rot(glint(7, 9, 4, false).shape, -22, 9, 9.6) },
    ],
  },
  'inbox-arrow-down': {
    zh: '收件', key: 'square', cat: 'communication', words: ['收件', '收件箱', '接收', '下载到', 'inbox', 'receive'],
    layers: [
      L(poly([[3, 12], [8, 12], [9.5, 15], [14.5, 15], [16, 12], [21, 12], [21, 21], [3, 21]], [1.5, 0.75, 0.75, 0.75, 0.75, 1.5, 3.5, 3.5]), 'body'),
      L(join(rr(10.25, 3, 3.5, 6.5, [1.75, 1.75, 0, 0]), poly([[6.75, 9], [17.25, 9], [12, 13.5]], [0.75, 0.75, 1])), 'back'),
      glint(4.5, 14.25, 3, false),
    ],
  },
  'message-circle': {
    zh: '聊天', key: 'square', cat: 'communication', words: ['聊天', '消息', '对话', '评论', 'message', 'chat'],
    layers: [
      L(join(circ(12.25, 11.75, 8.75), poly([[3.25, 14], [9.5, 18.75], [3, 21]], [0, 0, 1])), 'body'),
      L(join(circ(8, 11.75, 1.2), circ(12.25, 11.75, 1.2), circ(16.5, 11.75, 1.2)), 'deep'),
      glint(9, 5.25, 4, false),
    ],
  },
  'message-square': {
    zh: '留言', key: 'square', cat: 'communication', words: ['留言', '消息', '评论', '反馈', 'message', 'comment'],
    layers: [
      L(join(rr(3, 3, 18, 15, 4), poly([[3, 14], [10, 14], [3, 22.1]], [0, 0, 1])), 'body'),
      S(join(line([7.75, 8.75], [16.25, 8.75]), line([7.75, 12.75], [12.75, 12.75])), 'deep'),
      glint(6.5, 5.25, 4, false),
    ],
  },
  'messages-square': {
    zh: '会话', key: 'square', cat: 'communication', words: ['会话', '群聊', '讨论', '多条消息', 'messages', 'conversation'],
    layers: [
      L(join(rr(8.5, 3, 12.5, 10.5, 3), poly([[15, 11], [21, 11], [21, 16.5]], [0, 0, 1])), 'back'),
      L(join(rr(3, 8, 13.5, 10.5, 3.5), poly([[3, 15], [9.5, 15], [3, 22.1]], [0, 0, 1])), 'body'),
      S(join(line([7.5, 11.75], [13, 11.75]), line([7.5, 15], [10.5, 15])), 'deep'),
      glint(4.6, 11.25, 3),
    ],
  },
  phone: {
    zh: '电话', key: 'square', cat: 'communication', words: ['电话', '通话', '打电话', '听筒', 'phone', 'call'],
    layers: [...handset(), handsetGlint()],
  },
  'phone-call': {
    zh: '通话中', key: 'square', cat: 'communication', words: ['通话中', '来电', '响铃', '拨打', 'phone call', 'ringing'],
    layers: [
      ...handset(0.78),
      S(join(arc(11.5, 11.5, 5.25, 5, 85), arc(11.5, 11.5, 8.5, 0, 90)), 'body', 2),
      handsetGlint(0.78),
    ],
  },
  'phone-incoming': {
    zh: '来电', key: 'square', cat: 'communication', words: ['来电', '呼入', '接听', '已接来电', 'incoming call'],
    layers: [
      ...handset(0.78),
      S(line([13, 13], [19.75, 19.75]), 'body', 2.75),
      L(poly([[11, 11], [18, 11], [11, 18]], [0.75, 0.75, 0.75]), 'body'),
      handsetGlint(0.78),
    ],
  },
  'phone-outgoing': {
    zh: '去电', key: 'square', cat: 'communication', words: ['去电', '呼出', '拨出', '已拨电话', 'outgoing call'],
    layers: [
      ...handset(0.78),
      S(line([12.25, 12.25], [17, 17]), 'body', 2.75),
      L(poly([[21.25, 21.25], [14, 21.25], [21.25, 14]], [0.75, 0.75, 0.75]), 'body'),
      handsetGlint(0.78),
    ],
  },
  megaphone: {
    zh: '公告', key: 'square', cat: 'communication', words: ['公告', '喇叭', '广播', '宣传', '推广', 'megaphone', 'announcement'],
    layers: [
      L(rr(10, 15, 3, 6, [0, 0, 1.5, 1.5]), 'back'),
      L(rr(3, 8.5, 6.5, 7, [2.5, 0, 0, 2.5]), 'back'),
      L(poly([[8.75, 8.5], [19, 3], [19, 21], [8.75, 15.5]], [0, 1, 1, 0]), 'body'),
      L(ellipse(19, 12, 2, 9), 'back'),
      { ...glint(10.75, 7.6, 3.5, false), shape: rot(glint(10.75, 7.6, 3.5, false).shape, -28.2, 12.5, 8.2) },
    ],
  },
  share: {
    zh: '分享', key: 'square', cat: 'communication', words: ['分享', '共享', '转发', '社交', 'share', 'network'],
    layers: [
      S(join(line([6.75, 12], [17.25, 6.5]), line([6.75, 12], [17.25, 17.5])), 'back', 2.25),
      L(join(circ(6.75, 12, 3.75), circ(17.5, 6.5, 3.5), circ(17.5, 17.5, 3.5)), 'body'),
      glint(4.6, 10.5, 2),
    ],
  },
  'share-2': {
    zh: '分享到', key: 'square', cat: 'communication', words: ['分享到', '导出', '共享', '发送到', 'share', 'export'],
    layers: [
      L(rr(3, 10, 18, 11, [2, 2, 3.5, 3.5]), 'body'),
      L(join(rr(10.25, 8, 3.5, 8.5, 1.75), poly([[12, 2.5], [17.25, 8.5], [6.75, 8.5]], [0.75, 0.75, 0.75])), 'back'),
      glint(4.75, 12, 4, false),
    ],
  },
  'contact-book': {
    zh: '通讯录', key: 'portrait', cat: 'communication', words: ['通讯录', '联系人', '电话簿', '地址簿', 'contacts', 'address book'],
    layers: [
      L(join(rr(16.5, 4.75, 3.5, 3.5, [0, 1.25, 1.25, 0]), rr(16.5, 10.25, 3.5, 3.5, [0, 1.25, 1.25, 0]), rr(16.5, 15.75, 3.5, 3.5, [0, 1.25, 1.25, 0])), 'back'),
      L(rr(4, 2, 14, 20, [2, 3, 3, 2]), 'body'),
      L(rr(4, 2, 3, 20, [2, 0, 0, 2]), 'back'),
      L(join(circ(12.25, 9.25, 2.5), rr(8.5, 13, 7.5, 4.5, [2.75, 2.75, 1, 1])), 'deep'),
      glint(8.5, 4, 3.5, false),
    ],
  },
  'dial-pad': {
    zh: '拨号盘', key: 'portrait', cat: 'communication', words: ['拨号盘', '键盘', '拨号', '按键', 'dial pad', 'keypad'],
    layers: [
      L(join(...[2, 7.375, 12.75].flatMap((y) => [4, 9.833, 15.667].map((x) => rr(x, y, 4.333, 3.875, 1.5)))), 'body'),
      L(join(...[4, 9.833, 15.667].map((x) => rr(x, 18.125, 4.333, 3.875, 1.5))), 'back'),
      glint(4.85, 2.85, 2, false),
    ],
  },
  headset: {
    zh: '耳麦', key: 'square', cat: 'communication', words: ['耳麦', '客服', '在线客服', '头戴耳机', 'headset', 'support'],
    layers: [
      S(arc(12, 12.25, 7.75, 180, 360), 'back', 2.5),
      S(arc(10, 16, 4.25, 180, 90), 'back', 1.75),
      L(pill(9.75, 18.75, 4.75, 2.25), 'body'),
      L(join(rr(3, 10.5, 5.5, 8.5, 2.25), rr(15.5, 10.5, 5.5, 8.5, 2.25)), 'body'),
      glint(4.4, 12.25, 3.25),
    ],
  },
  podcast: {
    zh: '播客', key: 'circle', cat: 'communication', words: ['播客', '电台', '音频节目', '收听', 'podcast'],
    layers: [
      S(join(arc(12, 12, 5.75, 135, 405), arc(12, 12, 9.125, 135, 405)), 'body', 1.75),
      L(join(circ(12, 12, 3), rr(10.75, 13, 2.5, 9, 1.25)), 'back'),
      glint(10.2, 11, 1.6),
    ],
  },
  'radio-tower': {
    zh: '信号塔', key: 'square', cat: 'communication', words: ['信号塔', '广播', '发射塔', '天线', '直播', 'radio tower', 'broadcast'],
    layers: [
      S(line([7.25, 19.625], [12, 9.5], [16.75, 19.625]), 'back', 2.75),
      S(join(arc(12, 8, 4.5, 160, 200), arc(12, 8, 8.125, 148, 212), arc(12, 8, 4.5, -20, 20), arc(12, 8, 8.125, -32, 32)), 'body', 1.75),
      L(circ(12, 8, 2), 'body'),
      { ...glint(8.4, 14.25, 2.5), shape: rot(glint(8.4, 14.25, 2.5).shape, 25.4, 9.025, 15.5) },
    ],
  },
  'rotary-phone': {
    zh: '座机', key: 'square', cat: 'communication', words: ['座机', '固定电话', '老式电话', '拨号电话', 'telephone', 'landline'],
    layers: [
      L(poly([[6.5, 9.5], [17.5, 9.5], [21, 21], [3, 21]], [1.5, 1.5, 2.5, 2.5]), 'body'),
      L(join(rr(3, 3, 18, 3.75, 1.875), rr(3, 3, 5.5, 7.25, [1.875, 0, 2, 2]), rr(15.5, 3, 5.5, 7.25, [0, 1.875, 2, 2])), 'back'),
      L(circ(12, 15.25, 3.75), 'back', { cut: [circ(12, 15.25, 1.5)] }),
      { ...glint(6.875, 11.75, 2.5), shape: rot(glint(6.875, 11.75, 2.5).shape, 16, 7.5, 13) },
    ],
  },
  rss: {
    zh: '订阅源', key: 'square', cat: 'communication', words: ['订阅', 'RSS', '订阅源', '资讯', 'feed', 'rss'],
    layers: [
      L(rr(3, 3, 18, 18, 4.5), 'body'),
      L(circ(8, 16, 2), 'paper'),
      S(join(arc(8, 16, 5, 270, 360), arc(8, 16, 9.25, 270, 360)), 'paper', 2.5),
      glint(4.75, 6.25, 4),
    ],
  },
  sticker: {
    zh: '贴纸', key: 'square', cat: 'communication', words: ['贴纸', '表情贴', '表情包', '贴图', 'sticker'],
    layers: [
      L(poly([[3, 3], [21, 3], [21, 13.5], [13.5, 21], [3, 21]], [4, 4, 1, 1, 4]), 'body'),
      L(poly([[13.5, 21], [21, 13.5], [15.5, 15.5]], [1, 1, 1.5]), 'back'),
      L(poly([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => { const a = (-90 + i * 36) * Math.PI / 180, r = i % 2 ? 2.1 : 4.5; return [11.25 + r * Math.cos(a), 11 + r * Math.sin(a)]; }), 0.5), 'paper'),
      glint(4.9, 6, 4),
    ],
  },
  'video-call': {
    zh: '视频通话', key: 'wide', cat: 'communication', words: ['视频通话', '视频会议', '视频聊天', '摄像头', 'video call', 'meeting'],
    layers: [
      L(poly([[14, 9.5], [22, 5.5], [22, 18.5], [14, 14.5]], [0, 1.5, 1.5, 0]), 'back'),
      L(rr(2, 5, 14, 14, 3.5), 'body'),
      L(join(circ(9, 9.75, 2.25), rr(5, 13.5, 8, 3.25, [1.625, 1.625, 0.75, 0.75])), 'paper'),
      glint(3.5, 7, 3),
    ],
  },
  vote: {
    zh: '投票', key: 'square', cat: 'communication', words: ['投票', '选举', '票箱', '表决', '民意调查', 'vote', 'ballot'],
    layers: [
      L(rr(7, 3, 10, 11, 1.75), 'back'),
      S(line([9.75, 7.25], [11.5, 9], [14.5, 5.5]), 'deep'),
      L(rr(3, 12, 18, 9, [2, 2, 3.5, 3.5]), 'body'),
      glint(4.75, 14, 4, false),
    ],
  },
};
