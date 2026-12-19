// 按规范里能量化的规则测量一个图标，返回问题列表。
import { KEYLINES, LIVE, MIN_DETAIL } from '../kit.mjs';
import { N, PX, mask, area, bbox, dilate, erode, components } from './raster.mjs';

const f1 = (v) => Math.round(v * 10) / 10;

export function measure(name, icon) {
  const found = [];
  const add = (rule, text) => { if (!(icon.allow && icon.allow[rule])) found.push({ rule, text }); };
  // knock：徽标四周挖掉的空隙，作用在标了 knock 的层上
  const fillOf = (shapes) => (shapes?.length ? mask({ kind: 'fill', shape: { subs: shapes.flatMap((s) => s.subs) } }) : null);
  const knocks = { 1: fillOf(icon.knock), 2: fillOf(icon.knockWide || icon.knock) };
  const layers = icon.layers.map((l) => {
    const m = mask(l);
    const k = l.knock && knocks[l.knock === 2 ? 2 : 1];
    if (k) for (let p = 0; p < m.length; p++) if (k[p]) m[p] = 0;
    return { l, m };
  });
  const solid = layers.filter((x) => x.l.tone !== 'glint');

  // 可见色调图：0 为空，其余为层序号 + 1
  const top = new Int16Array(N * N);
  solid.forEach((x, i) => { for (let p = 0; p < x.m.length; p++) if (x.m[p]) top[p] = i + 1; });
  const painted = Uint8Array.from(top, (v) => (v ? 1 : 0));
  const total = area(painted);
  const toneArea = {};
  solid.forEach((x, i) => { let s = 0; for (let p = 0; p < top.length; p++) if (top[p] === i + 1) s++; x.visible = s / (PX * PX); toneArea[x.l.tone] = (toneArea[x.l.tone] || 0) + x.visible; });

  // key：必须声明关键形状
  const key = KEYLINES[icon.key];
  if (!key) { add('key', `没有声明关键形状，可选：${Object.keys(KEYLINES).join('、')}`); return found; }

  // bounds：不得超出活动区 2..22
  const bb = bbox(painted);
  if (!bb) { add('empty', '没有任何可见内容'); return found; }
  const tol = 0.15;
  if (bb.x < LIVE.min - tol || bb.y < LIVE.min - tol || bb.x + bb.w > LIVE.max + tol || bb.y + bb.h > LIVE.max + tol) {
    add('bounds', `超出活动区 2..22：外框 x ${f1(bb.x)}..${f1(bb.x + bb.w)}，y ${f1(bb.y)}..${f1(bb.y + bb.h)}`);
  }

  // keyline：整体外框应填满关键形状，四边各差不超过 0.5
  const d = { 左: bb.x - key.x, 上: bb.y - key.y, 右: key.x + key.w - (bb.x + bb.w), 下: key.y + key.h - (bb.y + bb.h) };
  const off = Object.entries(d).filter(([, v]) => Math.abs(v) > 0.5).map(([k, v]) => `${k}边${v > 0 ? '缺' : '超'} ${f1(Math.abs(v))}`);
  if (off.length) add('keyline', `没有填满 ${icon.key}（${key.w}×${key.h}）：${off.join('，')}`);

  // tones：色调构成
  if (!toneArea.body) add('tones', '没有主体（body）层');
  if (!toneArea.back && !toneArea.deep && !toneArea.paper) add('tones', '只有一种色调，至少还需要后片（back）、细节（deep）或纸面（paper）');
  const share = (t) => (toneArea[t] || 0) / total;
  if (share('deep') > 0.3) add('tones', `细节色占可见面积 ${Math.round(share('deep') * 100)}%，上限 30%`);
  if (share('paper') > 0.3) add('tones', `纸面色占可见面积 ${Math.round(share('paper') * 100)}%，上限 30%`);
  if (share('body') < 0.3) add('tones', `主体色只占可见面积 ${Math.round(share('body') * 100)}%，至少 30%`);

  // layers：复杂度
  if (icon.layers.length > 10) add('layers', `共 ${icon.layers.length} 层，上限 10 层`);

  solid.forEach((x, i) => {
    const a = area(x.m), label = `第 ${icon.layers.indexOf(x.l) + 1} 层（${x.l.tone}）`;
    if (a === 0) { add('empty', `${label}没有面积`); return; }
    // hidden：大部分被盖住
    if (x.visible / a < 0.2) add('hidden', `${label}只露出 ${Math.round((x.visible / a) * 100)}%，几乎全被盖住`);
    // merge：压在同色调上，看不出边界
    let same = 0;
    const below = new Int16Array(N * N);
    solid.slice(0, i).forEach((y, j) => { for (let p = 0; p < y.m.length; p++) if (y.m[p]) below[p] = j + 1; });
    for (let p = 0; p < x.m.length; p++) if (x.m[p] && below[p] && solid[below[p] - 1].l.tone === x.l.tone) same++;
    if (same / (PX * PX) / a > 0.9) add('merge', `${label}完全压在同色调的层上，看不出来`);
    // detail：细节与纸面的最小尺寸
    if (x.l.tone === 'deep' || x.l.tone === 'paper') {
      if (x.l.kind === 'stroke' && x.l.width < MIN_DETAIL) add('detail', `${label}线宽 ${x.l.width}，最小 ${MIN_DETAIL}`);
      const vis = Uint8Array.from(top, (v) => (v === i + 1 ? 1 : 0));
      for (const c of components(vis)) {
        if (c.area < 0.3) continue; // 抗锯齿碎屑
        if (Math.min(c.w, c.h) < MIN_DETAIL - 0.13 || c.area < 2) add('detail', `${label}有一块过小：${f1(c.w)}×${f1(c.h)}，面积 ${f1(c.area)}（最小边 ${MIN_DETAIL}，面积 2）`);
      }
    }
    // edge：纸面色和细节色不能露在轮廓外沿
    if (x.l.tone === 'paper' || x.l.tone === 'deep') {
      const ring = dilate(Uint8Array.from(top, (v) => (v === i + 1 ? 1 : 0)), 0.4);
      let out = 0; for (let p = 0; p < ring.length; p++) if (ring[p] && !painted[p]) out++;
      if (out / (PX * PX) > 0.4) add('edge', `${label}露在图标轮廓外沿：${x.l.tone === 'paper' ? '放在白色底上会消失' : '深色模式下会和底色混在一起'}。轮廓只能由 body 和 back 构成`);
    }
  });

  // sliver：部件之间不足 1 的细缝
  const closed = erode(dilate(painted, 0.5), 0.5);
  const sliver = new Uint8Array(N * N);
  for (let p = 0; p < closed.length; p++) if (closed[p] && !painted[p]) sliver[p] = 1;
  const big = components(sliver).filter((c) => c.area > 0.6);
  if (big.length) add('sliver', `有 ${big.length} 处不足 1 的细缝或内凹（约在 ${big.slice(0, 3).map((c) => `${f1(c.x + c.w / 2)},${f1(c.y + c.h / 2)}`).join('；')}）：让部件相接或拉开到 1.5 以上`);

  // glint：釉光
  const glints = layers.filter((x) => x.l.tone === 'glint');
  if (glints.length > 1) add('glint', `有 ${glints.length} 处釉光，最多 1 处`);
  if (!glints.length && (toneArea.body || 0) + (toneArea.back || 0) >= 60) add('glint', '主体够大却没有釉光：在主体左上方加一处');
  const carrier = Uint8Array.from(top, (v) => (v && ['body', 'back'].includes(solid[v - 1].l.tone) ? 1 : 0));
  for (const g of glints) {
    const b = bbox(g.m);
    if (!b) continue; // 被徽标空隙整个挖掉
    const len = Math.max(b.w, b.h);
    if (len < 1.5 || len > 6) add('glint', `釉光长 ${f1(len)}，应在 1.5 到 6 之间`);
    const halo = dilate(g.m, 0.75);
    let out = 0; for (let p = 0; p < halo.length; p++) if (halo[p] && !carrier[p]) out++;
    if (out / (PX * PX) > 0.3) add('glint', '釉光没有完整落在主体或后片内（四周需留 0.75）');
    if (b.x + b.w / 2 > 13.5 && b.y + b.h / 2 > 13.5) add('glint', '釉光在右下方：光从左上来，应放在左侧或上方');
  }
  return found;
}
