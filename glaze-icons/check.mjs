#!/usr/bin/env node
// 自检：测量可量化的规则，并生成一张对照图供逐条目检。
//   node check.mjs                      检查整套
//   node check.mjs --only milk,egg      只检查这几个
//   node check.mjs --only milk --with fridge,jar   旁边放几个已有图标作对比
//   node check.mjs --cat devices        只检查某个分类（逗号分隔多个）
//   node check.mjs --src devices.mjs    只检查 icons/ 下某个文件里的图标
//   node check.mjs --out dir            输出目录，默认 check-out/
// 有动效的图标另外生成 frames.png：静止、动作过程中的几帧、悬停停留姿态，以及 22px 的静止 / 停留对比。
// 可以在任意目录运行，路径相对于当前目录。
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, KEYLINES, tonesFor, HUES } from './kit.mjs';
import { ICONS, SOURCE } from './icons/index.mjs';
import { CATEGORIES, hueOf } from './categories.mjs';
import { measure } from './lib/measure.mjs';
import { screenshot, findChrome } from './lib/chrome.mjs';
import { MOTIONS, MOTION_BROKEN, motionOf } from './motions/index.mjs';
import { checkMotion, poseAt, durationOf } from './motion.mjs';

const arg = (k) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : null; };
const only = arg('only')?.split(',').filter(Boolean);
const withs = arg('with')?.split(',').filter(Boolean) || [];
const cats = arg('cat')?.split(',').filter(Boolean);
const src = arg('src')?.split(',').filter(Boolean);
const out = resolve(arg('out') || new URL('check-out', import.meta.url).pathname);
mkdirSync(out, { recursive: true });

const unknown = [...(only || []), ...withs].filter((n) => !ICONS[n]);
if (unknown.length) { console.error(`没有这些图标：${unknown.join('、')}`); process.exit(2); }
const targets = only || Object.keys(ICONS).filter((n) => (!cats || cats.includes(ICONS[n].cat)) && (!src || src.includes(SOURCE[n])));
const shown = [...targets, ...withs.filter((n) => !targets.includes(n))];

// ---- 测量
let md = '# Findings\n\n', count = 0;
const allowed = [];
for (const name of targets) {
  const icon = ICONS[name];
  const found = measure(name, icon);
  if (!icon.zh) found.push({ rule: 'meta', text: '缺少中文名 zh' });
  if (!icon.words?.length) found.push({ rule: 'meta', text: '缺少匹配关键词 words' });
  if (!icon.cat) found.push({ rule: 'meta', text: '缺少分类 cat' });
  else if (!CATEGORIES[icon.cat]) found.push({ rule: 'meta', text: `分类 ${icon.cat} 不存在，可选：${Object.keys(CATEGORIES).join('、')}` });
  if (icon.hue && !HUES.includes(icon.hue)) found.push({ rule: 'meta', text: `颜色 ${icon.hue} 不存在，可选：${HUES.join('、')}` });
  const motion = motionOf(name);
  if (!motion) found.push({ rule: 'motion', text: '还没有悬停动效（motions/ 下与图形同名的文件）' });
  else found.push(...checkMotion(name, icon, motion));
  for (const [rule, why] of Object.entries(icon.allow || {})) allowed.push(`- \`${name}\` · ${rule}：${why}`);
  if (!found.length) continue;
  count += found.length;
  md += `## ${name}（${icon.zh || '?'}）\n\n${found.map((f) => `- **${f.rule}**：${f.text}`).join('\n')}\n\n`;
}
const orphans = Object.keys(MOTIONS).filter((n) => !ICONS[n]);
if (orphans.length && !only) { count += orphans.length; md += `## 动效\n\n- **motion**：这些名字没有图标：${orphans.join('、')}\n\n`; }
if (MOTION_BROKEN.length) { count += MOTION_BROKEN.length; md += `## 动效\n\n- **motion**：这些文件加载失败：${MOTION_BROKEN.join('、')}\n\n`; }
if (!count) md += '没有问题。\n\n';
if (allowed.length) md += `# Allowed\n\n${allowed.join('\n')}\n`;
writeFileSync(`${out}/findings.md`, md);

// ---- 对照图
const cell = (svg, bg, size, radius = 10) => `<span style="display:grid;place-items:center;width:${size}px;height:${size}px;border-radius:${radius}px;background:${bg}">${svg}</span>`;
const keyline = (key) => {
  const k = KEYLINES[key]; if (!k) return '';
  const shape = k.round ? `<circle cx="12" cy="12" r="10"/>` : `<rect x="${k.x}" y="${k.y}" width="${k.w}" height="${k.h}"/>`;
  let grid = '';
  for (let i = 0; i <= 24; i += 2) grid += `<path d="M${i} 0V24M0 ${i}H24" stroke="rgba(0,0,0,.07)" stroke-width=".05"/>`;
  return `<svg viewBox="0 0 24 24" width="144" height="144" style="position:absolute;inset:0" fill="none">${grid}<rect x="2" y="2" width="20" height="20" stroke="rgba(0,0,0,.25)" stroke-width=".06" stroke-dasharray=".4 .4"/><g stroke="#E5603B" stroke-width=".1">${shape}</g></svg>`;
};
const row = (name) => {
  const icon = ICONS[name], hue = hueOf(icon);
  const r = (o) => render(icon, { mode: 'flat', hue, ...o });
  const L = tonesFor(hue, 'light'), D = tonesFor(hue, 'dark');
  return `<div class="row"><div class="name"><b>${name}</b><br>${icon.zh || ''}<br><i>${icon.key} · ${hue}${targets.includes(name) ? '' : ' · 对比'}</i></div>
<span style="position:relative;width:144px;height:144px;background:#fff">${r({ size: 144 })}${keyline(icon.key)}</span>
${cell(r({ size: 60 }), L.ground, 96, 22)}${cell(r({ size: 26 }), L.ground, 48, 12)}${cell(r({ size: 24 }), L.ground, 40)}${cell(r({ size: 24 }), '#fff', 40)}${cell(r({ size: 20 }), L.ground, 32, 8)}${cell(r({ size: 16, texture: false }), L.ground, 24, 6)}${cell(r({ size: 16, texture: false }), '#fff', 24, 6)}
<span class="dark">${cell(r({ size: 60, theme: 'dark' }), D.ground, 96, 22)}${cell(r({ size: 24, theme: 'dark' }), D.ground, 40)}${cell(r({ size: 24, theme: 'dark' }), '#181B21', 40)}${cell(r({ size: 16, theme: 'dark', texture: false }), D.ground, 24, 6)}</span></div>`;
};
const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;padding:16px;font:12px/1.4 -apple-system,"PingFang SC","Noto Sans CJK SC",sans-serif;color:#1B1F27;background:#F2F4F8}
.row{display:flex;align-items:center;gap:12px;height:160px}.name{width:120px}.name i{color:#6B7280;font-style:normal}.dark{display:flex;align-items:center;gap:12px;background:#0D0F13;padding:8px 12px;border-radius:16px;height:112px}
.head{display:flex;gap:12px;color:#6B7280;height:20px}</style>
<div class="head"><span style="width:120px">名称</span><span style="width:144px">144 · 参考线</span><span>96/60 · 48/26 · 40/24 · 白底 24 · 32/20 · 16 平涂 · 白底 16 ｜ 深色</span></div>${shown.map(row).join('')}`;
writeFileSync(`${out}/sheet.html`, html);
const ok = screenshot(`${out}/sheet.html`, `${out}/sheet.png`, 1180, 52 + shown.length * 160, 1.5);
// ---- 动效帧
const STEPS = [0, 0.15, 0.3, 0.45, 0.6, 0.8, 1];
const moving = shown.filter((n) => motionOf(n));
const frameRow = (name) => {
  const icon = ICONS[name], hue = hueOf(icon), motion = motionOf(name), L = tonesFor(hue, 'light');
  const r = (q, size) => render(icon, { mode: 'flat', hue, size, motion, pose: poseAt(motion, q) });
  return `<div class="row"><div class="name"><b>${name}</b><br>${icon.zh || ''}<br><i>${durationOf(motion)}ms</i></div>
${STEPS.map((q) => `<span class="f"><span class="b" style="background:${L.ground}">${r(q, 72)}</span><em>${q === 0 ? '静止' : q === 1 ? '停留' : Math.round(q * 100) + '%'}</em></span>`).join('')}
<span class="f"><span class="s" style="background:${L.ground}">${r(0, 22)}</span><span class="s" style="background:${L.ground}">${r(1, 22)}</span><em>22 静止 / 停留</em></span>
<div class="say">${motion.say || ''}</div></div>`;
};
let framesOk = false;
if (moving.length) {
  writeFileSync(`${out}/frames.html`, `<!doctype html><meta charset="utf-8"><style>body{margin:0;padding:16px;font:12px/1.4 -apple-system,"PingFang SC","Noto Sans CJK SC",sans-serif;color:#1B1F27;background:#F2F4F8}
.row{display:flex;align-items:center;gap:10px;height:124px}.name{width:120px}.name i{color:#6B7280;font-style:normal}.f{display:flex;flex-direction:column;align-items:center;gap:4px}.f em{font-style:normal;color:#6B7280}
.b{display:grid;place-items:center;width:96px;height:96px;border-radius:22px;outline:1px dashed rgba(0,0,0,.12);outline-offset:-12px}.s{display:inline-grid;place-items:center;width:34px;height:34px;border-radius:9px;margin:0 2px}.say{width:200px;color:#374151}</style>
${moving.map(frameRow).join('')}`);
  framesOk = screenshot(`${out}/frames.html`, `${out}/frames.png`, 1280, 32 + moving.length * 124, 1.25);
}
console.log(`${targets.length} 个图标，${count} 个问题 → ${out}/findings.md`);
if (framesOk) console.log(`动效帧 → ${out}/frames.png`);
console.log(ok ? `对照图 → ${out}/sheet.png` : `没有找到 Chrome（${findChrome() || '可用环境变量 CHROME 指定'}），只生成了 ${out}/sheet.html`);
process.exit(count ? 1 : 0);
