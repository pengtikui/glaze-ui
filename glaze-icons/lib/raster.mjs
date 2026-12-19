// 把图标栅格化到每单位 8 像素的网格上，用来测量。纯计算，不依赖浏览器。
export const PX = 8; // 每个网格单位的像素数
export const N = 24 * PX;

function flattenSub(seg, out) {
  let x = 0, y = 0;
  const pts = [];
  for (const c of seg) {
    if (c[0] === 'M' || c[0] === 'L') { x = c[1]; y = c[2]; pts.push([x, y]); }
    else if (c[0] === 'C') {
      const [, x1, y1, x2, y2, x3, y3] = c;
      for (let i = 1; i <= 12; i++) {
        const t = i / 12, u = 1 - t;
        pts.push([u * u * u * x + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3, u * u * u * y + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3]);
      }
      x = x3; y = y3;
    }
  }
  out.push(pts);
}

export function flatten(shape) {
  const out = [];
  for (const seg of shape.subs) flattenSub(seg, out);
  return out;
}

// 非零环绕数填充；evenodd 用于带挖孔的层
function fillPolys(polys, evenodd) {
  const m = new Uint8Array(N * N);
  for (let py = 0; py < N; py++) {
    const y = (py + 0.5) / PX;
    const xs = [];
    for (const pts of polys) {
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i], b = pts[(i + 1) % pts.length];
        if ((a[1] <= y && b[1] > y) || (b[1] <= y && a[1] > y)) {
          xs.push([a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0]), b[1] > a[1] ? 1 : -1]);
        }
      }
    }
    xs.sort((p, q) => p[0] - q[0]);
    let wind = 0;
    for (let i = 0; i < xs.length - 1; i++) {
      wind += xs[i][1];
      const inside = evenodd ? (i + 1) % 2 === 1 : wind !== 0;
      if (!inside) continue;
      const x0 = Math.max(0, Math.ceil(xs[i][0] * PX - 0.5)), x1 = Math.min(N - 1, Math.floor(xs[i + 1][0] * PX - 0.5));
      for (let px = x0; px <= x1; px++) m[py * N + px] = 1;
    }
  }
  return m;
}

function strokePolys(polys, width) {
  const m = new Uint8Array(N * N), r = width / 2;
  for (const pts of polys) {
    for (let i = 0; i < pts.length - 1 || (pts.length === 1 && i === 0); i++) {
      const a = pts[i], b = pts[i + 1] || a;
      const x0 = Math.floor((Math.min(a[0], b[0]) - r) * PX), x1 = Math.ceil((Math.max(a[0], b[0]) + r) * PX);
      const y0 = Math.floor((Math.min(a[1], b[1]) - r) * PX), y1 = Math.ceil((Math.max(a[1], b[1]) + r) * PX);
      const dx = b[0] - a[0], dy = b[1] - a[1], len2 = dx * dx + dy * dy || 1e-9;
      for (let py = Math.max(0, y0); py <= Math.min(N - 1, y1); py++) for (let px = Math.max(0, x0); px <= Math.min(N - 1, x1); px++) {
        const x = (px + 0.5) / PX, y = (py + 0.5) / PX;
        const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / len2));
        if (Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy) <= r) m[py * N + px] = 1;
      }
    }
  }
  return m;
}

export function mask(layer) {
  if (layer.kind === 'stroke') return strokePolys(flatten(layer.shape), layer.width);
  const polys = flatten(layer.shape);
  if (layer.cut) for (const c of layer.cut) polys.push(...flatten(c));
  return fillPolys(polys, !!layer.cut);
}

export const area = (m) => { let s = 0; for (let i = 0; i < m.length; i++) s += m[i]; return s / (PX * PX); };

export function bbox(m) {
  let x0 = N, y0 = N, x1 = -1, y1 = -1;
  for (let i = 0; i < m.length; i++) if (m[i]) { const x = i % N, y = (i / N) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 < 0) return null;
  return { x: x0 / PX, y: y0 / PX, w: (x1 - x0 + 1) / PX, h: (y1 - y0 + 1) / PX };
}

// 以圆盘做膨胀（r 为网格单位）
export function dilate(m, r) {
  const k = Math.round(r * PX), out = new Uint8Array(m.length), offs = [];
  for (let dy = -k; dy <= k; dy++) for (let dx = -k; dx <= k; dx++) if (dx * dx + dy * dy <= k * k) offs.push([dx, dy]);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    if (!m[y * N + x]) continue;
    for (const [dx, dy] of offs) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < N && Y < N) out[Y * N + X] = 1; }
  }
  return out;
}
export const erode = (m, r) => { const inv = m.map((v) => 1 - v); return dilate(inv, r).map((v) => 1 - v); };

// 连通块：返回每块的面积和外框
export function components(m) {
  const seen = new Uint8Array(m.length), out = [];
  for (let i = 0; i < m.length; i++) {
    if (!m[i] || seen[i]) continue;
    const stack = [i]; seen[i] = 1;
    let n = 0, x0 = N, y0 = N, x1 = 0, y1 = 0;
    while (stack.length) {
      const j = stack.pop(), x = j % N, y = (j / N) | 0; n++;
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= N || Y >= N) continue;
        const q = Y * N + X; if (m[q] && !seen[q]) { seen[q] = 1; stack.push(q); }
      }
    }
    out.push({ area: n / (PX * PX), w: (x1 - x0 + 1) / PX, h: (y1 - y0 + 1) / PX, x: x0 / PX, y: y0 / PX });
  }
  return out;
}
