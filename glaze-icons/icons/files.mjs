// 文件与文档。file-* 共用同一个文件底形，只换纸面上的符号；folder 系列同理。
import { L, S, rr, pill, circ, ellipse, poly, raw, rot, move, flip, join, line, arc, glint } from '../kit.mjs';

// 文件：右上角折角。符号放在 x 7..17、y 9.5..19 之间。
const page = () => L(poly([[4, 2], [14.5, 2], [20, 7.5], [20, 22], [4, 22]], [3.5, 0.75, 0.75, 3.5, 3.5]), 'body');
const fold = () => L(poly([[14.5, 2], [20, 7.5], [14.5, 7.5]], [0.5, 0.5, 1.5]), 'back');
const fileGlint = () => glint(6.25, 4.75, 3.5);
const file = (...marks) => [page(), fold(), ...marks, fileGlint()];


// 文件夹：左上角带页签的后片，前片盖住下半部分。
const folderBack = (dx = 0, dy = 0, w = 20, h = 10) => move(join(rr(2, 4, 8.5, 5, [2, 2, 0, 0]), rr(2, 6, w, h, 3)), dx, dy);

// 云：一大一小两个圆坐在胶囊上，填满 wide。
const cloud = join(circ(13, 10.5, 5.5), circ(6.75, 12.75, 4.25), circ(18, 13, 4), pill(2, 12, 20, 7));

// 线圈本：左侧一排线圈伸出封面。
const rings = (x, ys) => join(...ys.map((y) => pill(x, y, 4.5, 1.75)));
// 便签：右下角折起。
const note = (x, y, w, f) => poly([[x, y], [x + w, y], [x + w, y + w - f], [x + w - f, y + w], [x, y + w]], [2.75, 2.75, 0.5, 0.5, 2.75]);
const noteFold = (x, y, w, f) => poly([[x + w, y + w - f], [x + w - f, y + w], [x + w - f, y + w - f]], [0.5, 0.5, 1]);
// 笔：沿 x 轴画好，笔尖朝左，再整体旋转。
const pen = (deg, cx, cy) => [
  L(rot(join(poly([[4, 12], [7.5, 10.25], [7.5, 13.75]], [0.5, 0, 0]), rr(7.25, 10.25, 12.75, 3.5, [0, 1.25, 1.25, 0])), deg, 12, 12), 'back'),
].map((l) => ({ ...l, shape: move(l.shape, cx - 12, cy - 12) }));

export default {
  file: {
    zh: '文件', key: 'portrait', cat: 'files', words: ['文件', '文档', '纸张', '页面', 'file'],
    layers: file(),
  },
  'file-text': {
    zh: '文本文件', key: 'portrait', cat: 'files', words: ['文档', '文本', '记事', 'txt', 'document'],
    layers: file(
      S(line([8, 12.25], [16, 12.25]), 'deep'),
      S(line([8, 16.5], [13, 16.5]), 'deep'),
    ),
  },
  'file-code': {
    zh: '代码文件', key: 'portrait', cat: 'files', words: ['代码文件', '源码', '脚本', 'html', 'code file'],
    layers: file(
      S(line([10, 11.25], [7.75, 14.25], [10, 17.25]), 'deep'),
      S(line([14, 11.25], [16.25, 14.25], [14, 17.25]), 'deep'),
    ),
  },
  'file-image': {
    zh: '图片文件', key: 'portrait', cat: 'files', words: ['图片', '照片', '图像文件', 'jpg', 'image file'],
    layers: file(
      L(rr(7, 9.5, 10, 9, 1.5), 'paper'),
      L(poly([[8.5, 17], [11.25, 13], [13.25, 15.5], [14.25, 14.5], [15.5, 17]], [0.5, 0.75, 0.5, 0.75, 0.5]), 'deep'),
      L(circ(14.25, 12.25, 1.1), 'deep'),
    ),
  },
  'file-audio': {
    zh: '音频文件', key: 'portrait', cat: 'files', words: ['音频', '音乐', '歌曲', 'mp3', 'audio file'],
    layers: file(
      L(join(circ(10.5, 16.5, 2.25), rr(11, 10, 1.75, 6.5, 0), rr(11, 10, 4.5, 2.25, [0, 1.1, 1.1, 0])), 'deep'),
    ),
  },
  'file-video': {
    zh: '视频文件', key: 'portrait', cat: 'files', words: ['视频', '影片', '录像', 'mp4', 'video file'],
    layers: file(
      L(poly([[9.75, 10.5], [16, 14.25], [9.75, 18]], 1), 'deep'),
    ),
  },
  'file-chart': {
    zh: '报表文件', key: 'portrait', cat: 'files', words: ['报表', '报告', '统计', '图表', 'report'],
    layers: file(
      L(join(rr(7.75, 15, 2.25, 3.25, 0.75), rr(10.875, 12.25, 2.25, 6, 0.75), rr(14, 9.75, 2.25, 8.5, 0.75)), 'deep'),
    ),
  },
  'file-spreadsheet': {
    zh: '表格文件', key: 'portrait', cat: 'files', words: ['表格', '电子表格', 'excel', 'csv', 'spreadsheet'],
    layers: file(
      L(join(...[9.75, 13.25, 16.75].flatMap((y) => [rr(7.25, y, 4, 2.25, 0.75), rr(12.75, y, 4, 2.25, 0.75)])), 'paper'),
    ),
  },
  'file-archive': {
    zh: '压缩包', key: 'portrait', cat: 'files', words: ['压缩包', '压缩文件', 'zip', 'rar', 'archive file'],
    layers: file(
      L(join(rr(8.75, 3.75, 2.25, 1.75, 0.5), rr(11, 5.5, 2.25, 1.75, 0.5), rr(8.75, 7.25, 2.25, 1.75, 0.5), rr(11, 9, 2.25, 1.75, [0.5, 0.5, 0, 0])), 'deep'),
      L(rr(8.75, 10.75, 4.5, 6.25, [0, 0, 1.25, 1.25]), 'deep', { cut: [rr(10.25, 13.5, 1.5, 2, 0.6)] }),
    ),
  },
  'file-diff': {
    zh: '文件对比', key: 'portrait', cat: 'files', words: ['对比', '差异', '修订', '版本', 'diff'],
    layers: file(
      L(join(pill(11.125, 9, 1.75, 5.5), pill(9.25, 10.875, 5.5, 1.75)), 'deep'),
      L(pill(9.25, 16.25, 5.5, 1.75), 'deep'),
    ),
  },
  'file-warning': {
    zh: '异常文件', key: 'portrait', cat: 'files', words: ['文件异常', '警告', '损坏', '风险文件', 'file warning'],
    layers: file(
      L(join(pill(10.875, 9.5, 2.25, 6), circ(12, 17.75, 1.3)), 'deep'),
    ),
  },
  folder: {
    zh: '文件夹', key: 'landscape', cat: 'files', words: ['文件夹', '目录', '归档', 'folder'],
    layers: [
      L(folderBack(), 'back'),
      L(rr(2, 9, 20, 11, [1.5, 1.5, 3.5, 3.5]), 'body'),
      glint(4, 11, 4, false),
    ],
  },
  'folder-open': {
    zh: '打开的文件夹', key: 'landscape', cat: 'files', words: ['打开文件夹', '浏览', '目录', 'open folder'],
    layers: [
      L(folderBack(0, 0, 17.5, 14), 'back'),
      L(rr(5, 7.5, 11, 9, 1.5), 'paper'),
      L(poly([[6, 10.5], [22.5, 10.5], [18.75, 20], [2, 20]], [1.5, 1, 3, 3]), 'body'),
      glint(6.5, 12.25, 3.5, false),
    ],
  },
  folders: {
    zh: '多个文件夹', key: 'landscape', cat: 'files', words: ['文件夹', '项目', '工作区', '分类', 'folders'],
    layers: [
      L(folderBack(3, 0, 17, 11), 'back'),
      L(join(rr(2, 8, 7, 4, [1.75, 1.75, 0, 0]), rr(2, 10, 17, 10, [0, 3, 3, 3])), 'body'),
      glint(4, 12.25, 3.5, false),
    ],
  },
  files: {
    zh: '多个文件', key: 'portrait', cat: 'files', words: ['文件', '多个文件', '批量', '文档', 'files'],
    layers: [
      L(rot(rr(4.75, 2.25, 11, 15.5, 3), -10, 10, 11), 'back'),
      L(poly([[7.5, 5], [15.5, 5], [20, 9.5], [20, 22], [7.5, 22]], [3, 0.75, 0.75, 3.25, 3.25]), 'body'),
      L(poly([[15.5, 5], [20, 9.5], [15.5, 9.5]], [0.5, 0.5, 1.25]), 'back'),
      S(line([10.75, 13.5], [16.75, 13.5]), 'deep'),
      S(line([10.75, 17.5], [14.25, 17.5]), 'deep'),
      glint(9.25, 7, 3),
    ],
  },
  clipboard: {
    zh: '剪贴板', key: 'portrait', cat: 'files', words: ['剪贴板', '清单', '表单', '待办', 'clipboard'],
    layers: [
      L(rr(4, 3.5, 16, 18.5, 3.5), 'body'),
      L(rr(8, 2, 8, 4.5, 1.5), 'back'),
      S(line([8, 10.75], [14.5, 10.75]), 'deep'),
      S(line([8, 14.75], [11, 14.75]), 'deep'),
      glint(5.75, 6, 3),
    ],
  },
  archive: {
    zh: '归档箱', key: 'square', cat: 'files', words: ['归档', '档案盒', '存档', '收纳', 'archive'],
    layers: [
      L(rr(3, 3, 18, 6, 2.25), 'back'),
      L(rr(4.25, 8.5, 15.5, 12.5, [0, 0, 3.25, 3.25]), 'body'),
      L(pill(9.25, 11.75, 5.5, 2), 'deep'),
      glint(5.75, 10.25, 4),
    ],
  },
  inbox: {
    zh: '收件箱', key: 'landscape', cat: 'files', words: ['收件箱', '收件', '待处理', '托盘', 'inbox'],
    layers: [
      L(poly([[5, 4], [19, 4], [22, 12], [2, 12]], [2, 2, 0, 0]), 'back'),
      L(rr(6.5, 6.5, 11, 9, 1.5), 'paper'),
      L(poly([[2, 11.5], [7.25, 11.5], [9, 14.75], [15, 14.75], [16.75, 11.5], [22, 11.5], [22, 20], [2, 20]], [0.5, 0.5, 1, 1, 0.5, 0.5, 3.5, 3.5]), 'body'),
      glint(4, 13.5, 3, false),
    ],
  },
  'filing-cabinet': {
    zh: '文件柜', key: 'tall', cat: 'files', words: ['文件柜', '档案柜', '抽屉柜', '存档', 'filing cabinet'],
    layers: [
      L(rr(5, 2, 14, 20, 3.25), 'back'),
      L(join(rr(6.75, 3.75, 10.5, 4.5, [1.75, 1.75, 1, 1]), rr(6.75, 15.75, 10.5, 4.5, [1, 1, 1.75, 1.75])), 'body'),
      L(join(pill(10, 5.25, 4, 1.5), pill(10, 17.25, 4, 1.5)), 'deep'),
      L(rr(6.75, 9.75, 10.5, 4.5, 1), 'body'),
      L(pill(10, 11.25, 4, 1.5), 'deep'),
      glint(7.5, 4.5, 3),
    ],
  },
  certificate: {
    zh: '证书', key: 'landscape', cat: 'files', words: ['证书', '奖状', '资质', '认证', 'certificate'],
    layers: [
      L(rr(2, 4, 20, 12.5, 3), 'body'),
      L(join(poly([[13.75, 15], [18.25, 15], [18.25, 20], [16, 18.5], [13.75, 20]], [0, 0, 0.5, 0.5, 0.5]), circ(16, 14.25, 3.75)), 'back'),
      S(line([5.5, 9.25], [13, 9.25]), 'deep'),
      S(line([5.5, 12.75], [9.5, 12.75]), 'deep'),
      glint(5.5, 6, 3.5, false),
    ],
  },
  contract: {
    zh: '合同', key: 'portrait', cat: 'files', words: ['合同', '协议', '签约', '签字', 'contract'],
    layers: file(
      S(line([8, 11.5], [14, 11.5]), 'deep'),
      S(join(arc(9.25, 17, 1.5, 180, 360), arc(12.25, 17, 1.5, 0, 180), arc(15.25, 17, 1.5, 180, 360)), 'deep'),
    ),
  },
  'cloud-download': {
    zh: '云端下载', key: 'wide', cat: 'files', words: ['下载', '云端', '同步', '离线', 'cloud download'],
    layers: [
      L(cloud, 'body'),
      S(join(line([12, 9.5], [12, 16]), line([9.25, 13.5], [12, 16.25], [14.75, 13.5])), 'deep', 2.25),
      glint(4.75, 10.75, 2.25, false),
    ],
  },
  'cloud-upload': {
    zh: '上传到云端', key: 'wide', cat: 'files', words: ['上传', '云端', '备份', '同步', 'cloud upload'],
    layers: [
      L(cloud, 'body'),
      S(join(line([12, 16.25], [12, 9.75]), line([9.25, 12.25], [12, 9.5], [14.75, 12.25])), 'deep', 2.25),
      glint(4.75, 10.75, 2.25, false),
    ],
  },
  library: {
    zh: '书库', key: 'square', cat: 'files', words: ['书库', '图书馆', '书架', '藏书', 'library'],
    layers: [
      L(rr(3, 5, 4.5, 16, [1.25, 0, 0, 1.25]), 'back'),
      L(rr(7.5, 3, 5, 18, 1.25), 'body'),
      L(join(rr(9, 6, 2, 1.5, 0.5), rr(9, 16.5, 2, 1.5, 0.5)), 'deep'),
      L(rot(rr(13.875, 7, 3.5, 14, 1.25), 15, 17.375, 21), 'back'),
      glint(8.5, 9, 4.5),
    ],
  },
  newspaper: {
    zh: '报纸', key: 'landscape', cat: 'files', words: ['报纸', '新闻', '文章', '资讯', 'newspaper'],
    layers: [
      L(rr(2, 8, 6, 12, [2.5, 0, 0, 2.5]), 'back'),
      L(rr(5.5, 4, 16.5, 16, 3), 'body'),
      L(pill(9, 6.75, 10, 2.75), 'deep'),
      L(rr(9, 11.5, 5.25, 5.5, 1.5), 'paper'),
      S(line([16.25, 12.5], [18.5, 12.5]), 'deep'),
      S(line([16.25, 16], [18.5, 16]), 'deep'),
      glint(6.75, 7, 3.5),
    ],
  },
  notebook: {
    zh: '笔记本', key: 'portrait', cat: 'files', words: ['笔记本', '记事本', '日记', '手账', 'notebook'],
    layers: [
      L(rr(6.5, 2, 13.5, 20, [2, 3.5, 3.5, 2]), 'body'),
      L(rings(4, [4.75, 8.75, 12.75, 16.75]), 'back'),
      L(rr(10.25, 8.5, 6.75, 5, 1.5), 'paper'),
      glint(10, 4.5, 3.5, false),
    ],
  },
  'notebook-pen': {
    zh: '写笔记', key: 'portrait', cat: 'files', words: ['写笔记', '记录', '日记', '撰写', 'notebook pen'],
    layers: [
      L(rr(6.5, 2, 11.5, 20, [2, 3.5, 3.5, 2]), 'body'),
      L(rings(4, [4.75, 8.75, 12.75, 16.75]), 'back'),
      ...pen(-60, 15.5, 12),
      glint(9.5, 4.5, 3),
    ],
  },
  notepad: {
    zh: '便笺本', key: 'portrait', cat: 'files', words: ['便笺', '记事贴', '备忘', '记录本', 'notepad'],
    layers: [
      L(rr(4, 6, 16, 16, [0, 0, 3.5, 3.5]), 'body'),
      L(rr(4, 2, 16, 5, [2, 2, 0, 0]), 'back'),
      S(line([8, 12], [16, 12]), 'deep'),
      S(line([8, 16.25], [13, 16.25]), 'deep'),
      glint(6, 8.25, 4, false),
    ],
  },
  scroll: {
    zh: '卷轴', key: 'tall', cat: 'files', words: ['卷轴', '古籍', '诏书', '历史', 'scroll'],
    layers: [
      L(rr(7, 5, 10.5, 14.5, 0), 'body'),
      L(join(pill(5, 2, 14, 5), pill(7, 17.5, 12, 4.5)), 'back'),
      L(join(circ(7.5, 4.5, 1.1), circ(9.25, 19.75, 1.1)), 'deep'),
      S(line([11.25, 10.25], [15, 10.25]), 'deep'),
      S(line([11.25, 14], [13.25, 14]), 'deep'),
      glint(8.25, 8, 3.5),
    ],
  },
  'sticky-note': {
    zh: '便利贴', key: 'square', cat: 'files', words: ['便利贴', '便签', '备忘', '提醒', 'sticky note'],
    layers: [
      L(note(3, 3, 18, 6), 'body'),
      L(noteFold(3, 3, 18, 6), 'back'),
      S(line([7, 8.5], [16.5, 8.5]), 'deep'),
      S(line([7, 12.5], [12.5, 12.5]), 'deep'),
      glint(6, 5, 4, false),
    ],
  },
  'sticky-notes': {
    zh: '一叠便利贴', key: 'square', cat: 'files', words: ['便利贴', '便签', '贴纸墙', '备忘', 'sticky notes'],
    layers: [
      L(rot(rr(3.75, 3.5, 13, 13, 2.75), -10, 10, 10), 'back'),
      L(note(7, 7, 14, 5), 'body'),
      L(noteFold(7, 7, 14, 5), 'back'),
      S(line([10.25, 12], [16.5, 12]), 'deep'),
      glint(9.25, 8.75, 3, false),
    ],
  },
};
