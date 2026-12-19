// 文本与编辑：对齐、列表、字母、笔和剪贴板。规范见 SPEC.md。
// 横线类（对齐、列表、缩进）用 3–4 根高 3 的胶囊：文字用主体，标记（圆点、对勾、箭头、页码）用后片。
// 字母用圆角矩形和胶囊拼：笔画主体在前，竖干或衬线用后片。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';
import { withBadge } from '../badges.mjs';

// ---- 横线
const H = 3; // 胶囊高
const ROWS = [3, 8, 13, 18]; // 四行的顶边
const bar = (x, y, w) => pill(x, y, w, H);

// 对齐：长短两种胶囊，长的用主体、短的用后片，align 决定短胶囊靠哪边
const LONG = 18, SHORT = 11;
const aligned = (align) => ROWS.map((y, i) => {
  const w = align === 'justify' || i % 2 === 0 ? LONG : SHORT;
  const x = align === 'right' ? 21 - w : align === 'center' ? 12 - w / 2 : 3;
  return L(bar(x, y, w), i % 2 === 0 ? 'body' : 'back');
});
const alignIcon = (align, zh, words) => ({
  zh, key: 'square', cat: 'text', words,
  layers: [...aligned(align), glint(5.5, 3.875, 5, false)],
});

// 对勾：中心 (cx, cy)，左短右长
const tick = (cx, cy) => line([cx - 2.25, cy - 0.25], [cx - 0.75, cy + 1.25], [cx + 2.25, cy - 1.75]);

// 缩进箭头：实心三角
const wedge = (dir) => dir > 0
  ? poly([[3, 8.5], [8.5, 12], [3, 15.5]], 0.75)
  : poly([[8.5, 8.5], [3, 12], [8.5, 15.5]], 0.75);
const dentIcon = (dir, zh, words) => ({
  zh, key: 'square', cat: 'text', words,
  layers: [
    L(join(bar(3, 3, 18), bar(10.5, 8, 10.5), bar(10.5, 13, 10.5), bar(3, 18, 18)), 'body'),
    L(wedge(dir), 'back'),
    glint(5.5, 3.875, 5, false),
  ],
});

// 斜放的层：绕 (cx, cy) 转 deg 度
const tilt = (layer, deg, cx = 12, cy = 12) => ({ ...layer, shape: rot(layer.shape, deg, cx, cy) });

// ---- 字母
// T：顶横（两端带下垂的衬线）用主体，竖干和底座用后片。x0 为左边，w 为横宽
const letterT = (x0, w) => {
  const cx = x0 + w / 2;
  return [
    L(join(rr(cx - 2.25, 5, 4.5, 13, 0), rr(cx - 4.5, 17.5, 9, 3.5, 1.5)), 'back'),
    L(join(rr(x0, 3, w, 4, [1.5, 1.5, 0, 0]), rr(x0, 3, 3.5, 7.5, [1.5, 0, 1.5, 1.5]), rr(x0 + w - 3.5, 3, 3.5, 7.5, [0, 1.5, 1.5, 1.5])), 'body'),
    glint(x0 + 4.5, 4.375, Math.min(5, w - 9), false),
  ];
};
// A：两条腿拼成的尖顶，横杠用后片压在腿上
const letterA = [
  L(poly([[7.5, 3], [12.5, 3], [17.5, 21], [13.25, 21], [10, 9.5], [6.75, 21], [2.5, 21]], [1.25, 1.25, 1.25, 1.25, 0.5, 1.25, 1.25]), 'body'),
  L(rr(5.25, 13, 9.5, 3, 1.25), 'back'),
  tilt(glint(7.75, 6, 3.5), 16, 8.4, 7.75),
];

export default {
  'align-left': alignIcon('left', '左对齐', ['左对齐', '居左', '段落', '对齐', 'align left']),
  'align-center': alignIcon('center', '居中对齐', ['居中', '居中对齐', '段落', '对齐', 'align center']),
  'align-right': alignIcon('right', '右对齐', ['右对齐', '居右', '段落', '对齐', 'align right']),
  'align-justify': alignIcon('justify', '两端对齐', ['两端对齐', '分散对齐', '段落', '对齐', 'justify']),

  list: {
    zh: '列表', key: 'square', cat: 'text', words: ['列表', '项目符号', '无序列表', '清单', 'list', 'bullets'],
    layers: [
      L(join(bar(9.5, 3.5, 11.5), bar(9.5, 10.5, 9), bar(9.5, 17.5, 11.5)), 'body'),
      L(join(circ(5, 5, 2), circ(5, 12, 2), circ(5, 19, 2)), 'back'),
      glint(11, 4.375, 5, false),
    ],
  },
  'list-ordered': {
    zh: '有序列表', key: 'square', cat: 'text', words: ['有序列表', '编号', '序号', '步骤', 'numbered list', 'ordered list'],
    layers: [
      L(join(bar(11, 3, 10), bar(11, 7.5, 7), bar(11, 13.5, 10), bar(11, 18, 7)), 'body'),
      S(line([4, 5.5], [6.25, 4], [6.25, 9.5]), 'back', 2),
      S(join(arc(5.75, 16.5, 2, 200, 350), line([7.72, 16.15], [4, 20], [8, 20])), 'back', 2),
      glint(12.5, 3.875, 4.5, false),
    ],
  },
  'list-checks': {
    zh: '核对清单', key: 'square', cat: 'text', words: ['核对清单', '已完成', '检查项', '任务', 'checklist'],
    layers: [
      L(join(bar(11, 4, 10), bar(11, 10.5, 10), bar(11, 17, 10)), 'body'),
      S(join(tick(6.25, 5.75), tick(6.25, 12.25), tick(6.25, 18.75)), 'back', 2),
      glint(12.5, 4.875, 4.5, false),
    ],
  },
  'list-todo': {
    zh: '待办', key: 'square', cat: 'text', words: ['待办', '待办事项', '任务清单', '勾选', 'todo'],
    layers: [
      L(join(bar(12.5, 5, 8.5), bar(12.5, 15.5, 8.5)), 'body'),
      L(rr(3, 3, 7.5, 7.5, 2), 'back'),
      S(line([5.5, 6.75], [6.6, 7.85], [8.4, 5.85]), 'paper'),
      L(rr(3, 13.5, 7.5, 7.5, 2), 'back', { cut: [rr(5.25, 15.75, 3, 3, 0.75)] }),
      glint(14, 5.875, 4, false),
    ],
  },
  indent: dentIcon(1, '增加缩进', ['增加缩进', '缩进', '段落', '右移', 'indent']),
  outdent: dentIcon(-1, '减少缩进', ['减少缩进', '取消缩进', '段落', '左移', 'outdent']),
  'wrap-text': {
    zh: '自动换行', key: 'square', cat: 'text', words: ['自动换行', '换行', '折行', '文字环绕', 'wrap text'],
    layers: [
      L(join(bar(3, 3, 18), bar(3, 16.5, 5)), 'body'),
      S(join(line([4.5, 10.5], [15.75, 10.5]), arc(15.75, 14.25, 3.75, 270, 450), line([15.75, 18], [13, 18])), 'back', 3),
      L(poly([[13.75, 14.25], [13.75, 21.75], [9.5, 18]], 0.75), 'back'),
      glint(5.5, 3.875, 5, false),
    ],
  },
  'table-of-contents': {
    zh: '目录', key: 'square', cat: 'text', words: ['目录', '大纲', '章节', '导航', 'table of contents', 'toc'],
    layers: [
      L(join(bar(3, 3, 11.5), bar(6.5, 8, 8), bar(6.5, 13, 8), bar(3, 18, 11.5)), 'body'),
      L(join(...ROWS.map((y) => bar(17, y, 4))), 'back'),
      glint(5, 3.875, 4.5, false),
    ],
  },

  bold: {
    zh: '加粗', key: 'tall', cat: 'text', words: ['加粗', '粗体', '字重', '强调', 'bold'],
    layers: [
      L(poly([[5, 2], [16.5, 2], [16.5, 10.25], [14.75, 11.5], [19, 12.75], [19, 22], [5, 22]], [1.5, 4, 2.5, 0.5, 3.5, 4.5, 1.5]), 'body', {
        cut: [rr(9.5, 5.5, 3.75, 2.75, [0, 1.25, 1.25, 0]), rr(9.5, 12.75, 5.25, 5.5, [0, 2, 2, 0])],
      }),
      L(rr(5, 2, 4.5, 20, [1.5, 0, 0, 1.5]), 'back'),
      glint(6.625, 4, 4.5),
    ],
  },
  italic: {
    zh: '斜体', key: 'tall', cat: 'text', words: ['斜体', '倾斜', '强调', 'italic'],
    layers: [
      L(join(rr(9.5, 2, 9.5, 3.5, 1.5), rr(5, 18.5, 9.5, 3.5, 1.5)), 'back'),
      L(poly([[12.5, 3.5], [17, 3.5], [11.5, 20.5], [7, 20.5]], 0), 'body'),
      tilt(glint(12.4, 7, 4), 18, 13, 9),
    ],
  },
  underline: {
    zh: '下划线', key: 'square', cat: 'text', words: ['下划线', '底线', '强调', 'underline'],
    layers: [
      L(poly([[5, 3], [9.5, 3], [9.5, 11], [14.5, 11], [14.5, 3], [19, 3], [19, 16], [5, 16]], [1.25, 1.25, 2.5, 2.5, 1.25, 1.25, 5, 5]), 'body'),
      L(pill(3, 18.25, 18, 2.75), 'back'),
      glint(6.25, 4.5, 4),
    ],
  },
  strikethrough: {
    zh: '删除线', key: 'square', cat: 'text', words: ['删除线', '中划线', '划掉', 'strikethrough'],
    layers: [
      S(join(arc(12, 8.5, 3.75, 330, 90), arc(12, 15.5, 3.75, 270, 510)), 'body', 3.5),
      L(pill(3, 10.5, 18, 3), 'back'),
      glint(5, 11.375, 4, false),
    ],
  },
  heading: {
    zh: '标题', key: 'tall', cat: 'text', words: ['标题', '大标题', '标题样式', 'heading', 'title'],
    layers: [
      L(rr(8, 10, 8, 4, 0), 'back'),
      L(join(rr(5, 2, 4.5, 20, 1.5), rr(14.5, 2, 4.5, 20, 1.5)), 'body'),
      glint(6.625, 4, 4.5),
    ],
  },
  'heading-1': {
    zh: '一级标题', key: 'square', cat: 'text', words: ['一级标题', '标题一', '大标题', 'heading 1', 'h1'],
    layers: [
      L(rr(5.5, 10, 5, 4, 0), 'back'),
      L(join(rr(3, 3, 3.5, 18, 1.5), rr(10, 3, 3.5, 18, 1.5)), 'body'),
      S(line([16.5, 11], [19.5, 9], [19.5, 19.5]), 'back', 3),
      glint(4.125, 5, 4),
    ],
  },
  type: {
    zh: '字体', key: 'square', cat: 'text', words: ['字体', '文字', '排版', '字形', 'typography', 'font'],
    layers: letterT(3, 18),
  },
  'text-size': {
    zh: '字号', key: 'square', cat: 'text', words: ['字号', '字体大小', '放大缩小', 'font size', 'text size'],
    layers: [
      L(join(rr(3, 3, 13, 4, 1.5), rr(7.25, 5, 4.5, 16, [0, 0, 1.5, 1.5])), 'body'),
      L(join(rr(13.5, 11, 7.5, 3, 1.25), rr(15.75, 12, 3, 9, [0, 0, 1.25, 1.25])), 'back'),
      glint(5, 4.375, 4.5, false),
    ],
  },
  superscript: {
    zh: '上标', key: 'square', cat: 'text', words: ['上标', '次方', '指数', '角标', 'superscript'],
    layers: [
      L(join(rot(pill(9 - 7.4, 15 - 1.875, 14.8, 3.75), 45, 9, 15), rot(pill(9 - 7.4, 15 - 1.875, 14.8, 3.75), -45, 9, 15)), 'body'),
      S(join(arc(18.25, 5.9, 1.9, 200, 350), line([20.12, 5.57], [16.5, 9.75], [20, 9.75])), 'back', 2),
      tilt(glint(5.375, 10.5, 3), -45, 6, 12),
    ],
  },
  pilcrow: {
    zh: '段落标记', key: 'square', cat: 'text', words: ['段落标记', '段落', '分段符', '格式标记', 'pilcrow', 'paragraph'],
    layers: [
      L(join(rr(11.5, 3, 3.5, 18, [0, 0, 1.5, 1.5]), rr(17.5, 3, 3.5, 18, [0, 1.5, 1.5, 1.5]), rr(11.5, 3, 8, 3.5, [0, 1.5, 0, 0])), 'back'),
      L(rr(3, 3, 8.5, 11, [5.5, 0, 0, 5.5]), 'body'),
      glint(4.5, 7.25, 2.5),
    ],
  },
  'remove-formatting': withBadge({ key: 'square', cat: 'text', layers: letterT(3, 14) }, 'x', {
    zh: '清除格式', words: ['清除格式', '去除格式', '纯文本', 'remove formatting', 'clear formatting'],
  }),
  'spell-check': withBadge({ key: 'square', cat: 'text', layers: letterA }, 'check', {
    zh: '拼写检查', words: ['拼写检查', '校对', '错别字', '语法检查', 'spell check', 'proofread'],
  }),

  copy: {
    zh: '复制', key: 'square', cat: 'text', words: ['复制', '拷贝', '副本', '克隆', 'copy', 'duplicate'],
    layers: [
      L(rr(3, 3, 12.5, 12.5, 3), 'back'),
      L(rr(8.5, 8.5, 12.5, 12.5, 3.25), 'body'),
      glint(10.25, 10.5, 4),
    ],
  },
  'clipboard-paste': {
    zh: '粘贴', key: 'portrait', cat: 'text', words: ['粘贴', '剪贴板', '贴上', 'paste'],
    layers: [
      L(rr(4, 3.5, 12.5, 18.5, 3.25), 'back'),
      L(rr(7, 2, 6.5, 4.5, 1.5), 'body'),
      L(rr(10, 9, 10, 13, 2.75), 'body'),
      S(line([13, 13.5], [17, 13.5]), 'deep'),
      S(line([13, 17.25], [15.25, 17.25]), 'deep'),
      glint(5.5, 8.5, 4),
    ],
  },
  eraser: {
    zh: '橡皮擦', key: 'square', cat: 'text', words: ['橡皮擦', '橡皮', '擦除', '清除', 'eraser'],
    layers: [
      L(rot(rr(2.5, 7.75, 7.5, 7.5, [1.75, 0, 0, 1.75]), -45, 11.5, 11.5), 'back'),
      L(rot(rr(10, 7.75, 10.5, 7.5, [0, 1.75, 1.75, 0]), -45, 11.5, 11.5), 'body'),
      L(pill(12, 18.25, 9, 2.75), 'back'),
      tilt(glint(11.75, 9, 5, false), -45, 11.5, 11.5),
    ],
  },
  highlighter: {
    zh: '荧光笔', key: 'square', cat: 'text', words: ['荧光笔', '马克笔', '标记', '划重点', 'highlighter', 'marker'],
    layers: [
      tilt(L(join(poly([[1.25, 10.25], [5, 8.75], [5, 15.25], [1.25, 13.75]], [0.75, 0, 0, 0.75]), rr(4.75, 8.25, 4, 7.5, 0)), 'back'), -45),
      tilt(L(rr(8.5, 7.5, 14, 9, [1.5, 2.75, 2.75, 1.5]), 'body'), -45),
      tilt(glint(10.5, 8.75, 5.5, false), -45),
    ],
  },
  pencil: {
    zh: '铅笔', key: 'square', cat: 'text', words: ['铅笔', '编辑', '书写', '修改', 'pencil', 'edit'],
    layers: [
      tilt(L(poly([[-1.25, 12], [4.75, 9.25], [4.75, 14.75]], [0.6, 0, 0]), 'back'), -45),
      tilt(L(rr(4.5, 9.25, 13.75, 5.5, 0), 'body'), -45),
      tilt(L(rr(18, 9.25, 5.25, 5.5, [0, 1.75, 1.75, 0]), 'back'), -45),
      tilt(glint(7, 10.4, 5.5, false), -45),
    ],
  },
  pen: {
    zh: '钢笔', key: 'tall', cat: 'text', words: ['钢笔', '笔尖', '书写', '钢笔工具', 'pen', 'nib'],
    layers: [
      L(poly([[6, 6], [18, 6], [19, 12], [12, 22.75], [5, 12]], [0, 0, 2.5, 1, 2.5]), 'body'),
      L(rr(7, 2, 10, 5, [1.75, 1.75, 0.5, 0.5]), 'back'),
      L(circ(12, 12.5, 1.6), 'deep'),
      S(line([12, 15.5], [12, 18.25]), 'deep'),
      tilt(glint(7.6, 9.5, 3), 28, 8.2, 11),
    ],
  },
  'square-pen': {
    zh: '编辑', key: 'square', cat: 'text', words: ['编辑', '修改', '撰写', '写笔记', 'edit', 'compose'],
    layers: [
      L(rr(3, 5, 16, 16, 3.75), 'body'),
      ...[
        L(poly([[3.5, 12], [7.25, 9.75], [7.25, 14.25]], [0.5, 0, 0]), 'back'),
        L(rr(7, 9.75, 11, 4.5, [0, 1.5, 1.5, 0]), 'back'),
      ].map((l) => ({ ...l, shape: move(rot(l.shape, -45, 12, 12), 3.8, -3.8) })),
      glint(4.75, 11, 4),
    ],
  },
  quote: {
    zh: '引号', key: 'square', cat: 'text', words: ['引号', '引用', '语录', '评价', 'quote', 'quotation'],
    layers: [
      L(join(circ(7, 16.75, 4.25), poly([[2.75, 16.75], [4.25, 8.5], [8.75, 2.75], [10.5, 4.5], [7.5, 10], [7.5, 12.5]], [0, 2.5, 0.75, 0.75, 1.5, 0])), 'back'),
      L(join(circ(17, 17, 4), poly([[13, 17], [14.5, 8.5], [18.75, 2.75], [20.5, 4.5], [17.5, 10], [17.5, 13]], [0, 2.5, 0.75, 0.75, 1.5, 0])), 'body'),
      glint(4.4, 14.25, 3),
    ],
  },
  table: {
    zh: '表格', key: 'square', cat: 'text', words: ['表格', '数据表', '电子表格', '行列', 'table', 'sheet'],
    layers: [
      L(rr(3, 3, 18, 18, 4), 'body', { cut: [10.75, 15.5].flatMap((y) => [rr(5.25, y, 5.75, 3.25, 1), rr(13, y, 5.75, 3.25, 1)]) }),
      L(rr(3, 3, 18, 6, [4, 4, 0, 0]), 'back'),
      glint(6, 4.75, 5, false),
    ],
  },
  'text-cursor': {
    zh: '输入光标', key: 'landscape', cat: 'text', words: ['光标', '输入框', '文本框', '输入', 'text cursor', 'caret'],
    layers: [
      L(rr(2, 8, 20, 8, 2.75), 'body'),
      L(join(rr(13.25, 5, 2.5, 14, 0), pill(10.75, 4, 7.5, 2.5), pill(10.75, 17.5, 7.5, 2.5)), 'back'),
      S(line([5.5, 12], [9.25, 12]), 'deep'),
      glint(6.25, 9, 3.5, false),
    ],
  },
  'text-quote': {
    zh: '引用块', key: 'square', cat: 'text', words: ['引用块', '引文', '摘录', '块引用', 'blockquote', 'text quote'],
    layers: [
      L(pill(3, 3, 3.25, 18), 'back'),
      L(join(bar(9, 3, 12), bar(9, 8, 9), bar(9, 13, 12), bar(9, 18, 7)), 'body'),
      glint(10.5, 3.875, 5, false),
    ],
  },
  signature: {
    zh: '签名', key: 'square', cat: 'text', words: ['签名', '签字', '签署', '电子签名', 'signature', 'sign'],
    layers: [
      S(join(line([4.5, 14.75], [6.875, 11.75]), arc(8.75, 8.5, 3.75, 120, 400), arc(14.75, 11, 3, 180, 0), line([17.75, 11], [19.5, 8.25])), 'body', 3),
      L(pill(3, 18.25, 18, 2.75), 'back'),
      glint(5.5, 19, 4, false),
    ],
  },
};
