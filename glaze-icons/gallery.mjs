#!/usr/bin/env node
// 总览页：全部图标按分类排开，浅色和深色各一栏。
//   node gallery.mjs                      → check-out/gallery.html（有 Chrome 时另出 gallery.png）
//   node gallery.mjs --cat devices,media  只看这几个分类
//   node gallery.mjs --out dir            输出目录
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, tonesFor } from './kit.mjs';
import { ICONS } from './icons/index.mjs';
import { CATEGORIES, hueOf } from './categories.mjs';
import { screenshot } from './lib/chrome.mjs';

const arg = (k) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : null; };
const only = arg('cat')?.split(',').filter(Boolean);
const out = resolve(arg('out') || new URL('check-out', import.meta.url).pathname);
mkdirSync(out, { recursive: true });
const names = Object.keys(ICONS).sort();
const cats = Object.keys(CATEGORIES).filter((c) => (!only || only.includes(c)) && names.some((n) => ICONS[n].cat === c));
const tile = (name, theme) => {
  const hue = hueOf(ICONS[name]), t = tonesFor(hue, theme);
  return `<figure><span class="box" style="background:${t.ground}">${render(ICONS[name], { mode: 'flat', hue, theme, size: 32 })}</span><figcaption>${ICONS[name].zh}<br><code>${name}</code></figcaption></figure>`;
};
const col = (theme) => `<section class="${theme}"><h1>Glaze Icons · ${theme === 'light' ? '浅色' : '深色'} · ${names.length} 个</h1>${cats.map((c) => `<h2>${CATEGORIES[c].zh}</h2><div class="grid">${names.filter((n) => ICONS[n].cat === c).map((n) => tile(n, theme)).join('')}</div>`).join('')}</section>`;
const rows = cats.reduce((s, c) => s + Math.ceil(names.filter((n) => ICONS[n].cat === c).length / 6), 0);
const html = `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>Glaze Icons</title><style>
body{margin:0;display:flex;font:12px/1.35 -apple-system,"PingFang SC","Noto Sans CJK SC",sans-serif}
section{flex:1;padding:24px}.light{background:#F7F8FB;color:#1B1F27}.dark{background:#0D0F13;color:#EDEFF3}
h1{font-size:17px;margin:0 0 4px}h2{font-size:13px;margin:20px 0 10px;opacity:.7}
.grid{display:grid;grid-template-columns:repeat(6,84px);gap:14px 8px}figure{margin:0;text-align:center}
.box{display:grid;place-items:center;width:56px;height:56px;border-radius:14px;margin:0 auto 6px}code{opacity:.6;font-size:11px}
</style>${col('light')}${col('dark')}</html>`;
writeFileSync(`${out}/gallery.html`, html);
const ok = screenshot(`${out}/gallery.html`, `${out}/gallery.png`, 1200, 70 + cats.length * 44 + rows * 100, 1.5);
const shownCount = names.filter((n) => cats.includes(ICONS[n].cat)).length;
console.log(`${out}/gallery.html${ok ? ' 和 gallery.png' : ''}，共 ${shownCount} 个图标`);
