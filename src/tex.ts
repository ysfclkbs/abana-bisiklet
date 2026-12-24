// Prosedürel dokular: dış dosya yok, hepsi tuvalde çizilir.
import * as T from 'three';
import { rng } from './geo';
let ANISO = 8; export const setAniso = v => ANISO = v;
export function canvas(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d', { willReadFrequently: true }), w, h); return c; }
export function tex(c, { srgb = true, rep = true, mip = true } = {}) {
  const t = new T.CanvasTexture(c); if (srgb) t.colorSpace = T.SRGBColorSpace; if (rep) t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = ANISO; if (!mip) { t.generateMipmaps = false; t.minFilter = T.LinearFilter; } return t;
}
// döşenebilir değer gürültüsü
function noiser(seed) {
  const r = rng(seed), P = new Float32Array(65536).map(() => r());
  const v = (x, y, n) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, a = f * f * (3 - 2 * f), b = g * g * (3 - 2 * g), q = (p, s) => P[(((p % n) + n) % n) * 256 + (((s % n) + n) % n)]; return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b; };
  return (x, y, n, o = 4) => { let s = 0, k = .5, t = 0; for (let i = 0; i < o; i++) { s += v(x * n, y * n, n) * k; t += k; k *= .55; n *= 2; } return s / t; };
}
function pix(c, w, h, fn) { const d = c.getImageData(0, 0, w, h), D = d.data; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const k = (y * w + x) * 4, o = fn(x / w, y / h, D[k], D[k + 1], D[k + 2]); D[k] = o[0]; D[k + 1] = o[1]; D[k + 2] = o[2]; D[k + 3] = o[3] ?? 255; } c.putImageData(d, 0, 0); }
const rgb = (r, g, b) => `rgb(${r | 0},${g | 0},${b | 0})`;

export function groundTextures() {
  const S = 512, n1 = noiser(1), n2 = noiser(2), r = rng(5);
  const grass = canvas(S, S, c => {
    pix(c, S, S, (u, v) => { const a = n1(u, v, 8), b = n2(u, v, 32, 3); return [78 + a * 50 + b * 22, 104 + a * 42 + b * 30, 46 + a * 22 + b * 12]; });
    for (let i = 0; i < 9000; i++) { const x = r() * S, y = r() * S, g = r(); c.strokeStyle = `rgba(${70 + g * 100},${105 + g * 90},${40 + g * 45},.5)`; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (r() - .5) * 6, y - 3 - r() * 7); c.stroke(); }
  });
  const pebble = canvas(S, S, c => { // Abana sahili: gri çakıl
    c.fillStyle = '#6c6a66'; c.fillRect(0, 0, S, S);
    for (let i = 0; i < 6500; i++) { const x = r() * S, y = r() * S, q = 2 + r() * r() * 9, l = 96 + r() * 88, w = r() < .25 ? 14 : 3; for (const ox of [0, x < 12 ? S : -S]) for (const oy of [0, y < 12 ? S : -S]) { if (Math.abs(ox) && x > 12 && x < S - 12) continue; if (Math.abs(oy) && y > 12 && y < S - 12) continue; c.save(); c.translate(x + ox, y + oy); c.rotate(i); c.fillStyle = 'rgba(30,30,32,.55)'; c.beginPath(); c.ellipse(1.2, 1.6, q, q * .7, 0, 0, 7); c.fill(); c.fillStyle = rgb(l + w, l + w * .5, l); c.beginPath(); c.ellipse(0, 0, q, q * .7, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.16)'; c.beginPath(); c.ellipse(-q * .2, -q * .2, q * .5, q * .3, 0, 0, 7); c.fill(); c.restore(); } }
  });
  const soil = canvas(S, S, c => pix(c, S, S, (u, v) => { const a = n1(u, v, 6), b = n2(u, v, 64, 2); const l = 116 + b * 30 + a * 28; return [l, l - 6, l - 17]; }));
  const forest = canvas(S, S, c => { pix(c, S, S, (u, v) => { const a = n1(u, v, 8), b = n2(u, v, 48, 3); return [52 + a * 34 + b * 22, 62 + a * 40 + b * 20, 30 + a * 18 + b * 12]; }); for (let i = 0; i < 2600; i++) { const g = r(); c.fillStyle = `rgba(${90 + g * 60},${74 + g * 50},${36 + g * 20},.45)`; c.beginPath(); c.ellipse(r() * S, r() * S, 1 + r() * 3, 1 + r() * 2, r() * 3, 0, 7); c.fill(); } });
  const rock = canvas(S, S, c => pix(c, S, S, (u, v) => { const a = n1(u, v * .6, 10, 5), b = n2(u, v, 5), k = Math.abs(a - .5) < .02 ? -34 : 0, l = 92 + a * 80 + b * 26 + k; return [l + 6, l + 2, l - 6]; }));
  return { grass: tex(grass), pebble: tex(pebble), soil: tex(soil), forest: tex(forest), rock: tex(rock) };
}
export function roadTextures() {
  const S = 512, n1 = noiser(11), n2 = noiser(12), r = rng(9);
  const asphalt = canvas(S, S, c => {
    pix(c, S, S, (u, v) => { const a = n1(u, v, 4), b = r(), l = 104 + a * 24 + (b - .5) * 24 + (b > .985 ? 34 : 0); return [l + 2, l, l - 2]; });
    c.strokeStyle = 'rgba(50,48,46,.4)'; for (let i = 0; i < 5; i++) { let x = r() * S, y = r() * S; c.lineWidth = .8 + r(); c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 16; k++) c.lineTo(x += (r() - .5) * 26, y += (r() - .3) * 20); c.stroke(); }
    c.fillStyle = 'rgba(60,58,56,.16)'; for (let i = 0; i < 2; i++) c.fillRect(r() * 400, r() * 400, 40 + r() * 70, 50 + r() * 110);
  });
  const parke = canvas(S, S, c => { // kilit parke taşı
    c.fillStyle = '#5e5a54'; c.fillRect(0, 0, S, S); const w = 32, h = 16;
    for (let y = 0; y < S / h; y++) for (let x = -1; x < S / w; x++) { const l = 128 + r() * 34, q = r() < .12 ? 14 : 0; c.fillStyle = rgb(l + q, l - 3, l - 10); const X = x * w + (y % 2 ? w / 2 : 0); c.fillRect(X + 1, y * h + 1, w - 2, h - 2); if (X + w > S) c.fillRect(X - S + 1, y * h + 1, w - 2, h - 2); c.fillStyle = 'rgba(255,255,255,.1)'; c.fillRect(X + 1, y * h + 1, w - 2, 2); }
  });
  const pave = canvas(256, 256, c => { c.fillStyle = '#8b8378'; c.fillRect(0, 0, 256, 256); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const l = 160 + r() * 26, red = (x + y) % 4 === 0; c.fillStyle = red ? rgb(l, l * .66, l * .56) : rgb(l, l - 6, l - 14); c.fillRect(x * 32 + 1, y * 32 + 1, 30, 30); } });
  const dirt = canvas(S, S, c => pix(c, S, S, (u, v) => { const a = n1(u, v, 6), b = n2(u, v, 64, 2); return [128 + a * 40 + b * 26, 112 + a * 34 + b * 24, 84 + a * 26 + b * 20]; }));
  return { asphalt: tex(asphalt), parke: tex(parke), pave: tex(pave), dirt: tex(dirt) };
}

// Cephe: 4 aks x 4 kat; renk + pürüz/metal + kabartma
function facade(draw, seed, C = 256) {
  const N = 4, S = C * N, r = rng(seed), n = noiser(seed);
  const mr = canvas(S, S, c => { c.fillStyle = 'rgb(0,225,0)'; c.fillRect(0, 0, S, S); }), bp = canvas(S, S, c => { c.fillStyle = '#c0c0c0'; c.fillRect(0, 0, S, S); });
  const m = mr.getContext('2d'), b = bp.getContext('2d');
  const col = canvas(S, S, c => {
    const glass = (x, y, w, h, frame, bars = 1) => {
      b.fillStyle = '#e8e8e8'; b.fillRect(x - 9, y - 9, w + 18, h + 18); b.fillStyle = '#505050'; b.fillRect(x, y, w, h);
      c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(x - 8, y + h + 7, w + 16, 7); c.fillStyle = frame; c.fillRect(x - 8, y - 8, w + 16, h + 16); c.fillStyle = '#e9e5dc'; c.fillRect(x - 13, y + h + 4, w + 26, 7);
      const g = c.createLinearGradient(x, y, x, y + h); g.addColorStop(0, '#26323b'); g.addColorStop(1, '#46545c'); c.fillStyle = g; c.fillRect(x, y, w, h);
      const q = r(); if (q < .6) { c.fillStyle = `rgba(${214 + r() * 34},${206 + r() * 34},${190 + r() * 40},${.35 + r() * .4})`; const cw = w * (.16 + r() * .22); c.fillRect(x, y, cw, h); c.fillRect(x + w - cw, y, cw, h); } else if (q < .75) { c.fillStyle = 'rgba(236,232,222,.8)'; c.fillRect(x, y, w, h * (.3 + r() * .5)); }
      m.fillStyle = 'rgb(0,26,150)'; m.fillRect(x, y, w, h); c.fillStyle = frame;
      for (let i = 1; i <= bars; i++) c.fillRect(x + w * i / (bars + 1) - 3, y, 6, h); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(x, y, w, 5); c.fillRect(x, y, 4, h);
    };
    c.fillStyle = '#fff'; c.fillRect(0, 0, S, S);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) draw({ c, b, m, r, glass, x: i * C, y: j * C, C, i, j });
    pix(c, S, S, (u, v, R, G, B) => { const a = .9 + n(u, v, 8) * .12 + (n(u * 1, v * .25, 64, 2) - .5) * .09; return [R * a, G * a, B * a]; });
  });
  return { map: tex(col), mr: tex(mr, { srgb: false }), bump: tex(bp, { srgb: false }) };
}
export function facades() {
  const line = o => { o.c.fillStyle = 'rgba(0,0,0,.09)'; o.c.fillRect(o.x, o.y + o.C - 5, o.C, 5); };
  const apt = facade(o => { line(o); const { x, y, r, glass } = o, f = '#f4f2ec', q = (o.i + o.j * 0) % 4; if (q === 2) glass(x + 92, y + 78, 72, 74, f, 0); else if (q === 1) glass(x + 40, y + 58, 176, 116, f, 2); else glass(x + 62, y + 58, 132, 116, f, 1); if (r() < .16) { o.c.fillStyle = '#dcdcd8'; o.c.fillRect(x + 6, y + 180, 46, 32); o.c.fillStyle = '#888'; o.c.beginPath(); o.c.arc(x + 25, y + 196, 11, 0, 7); o.c.fill(); } }, 21);
  const house = facade(o => { const { x, y, glass, r } = o; glass(x + 74, y + 60, 108, 122, r() < .5 ? '#f6f3ea' : '#7a5236', 1); }, 22);
  const wood = (a, frame, seed) => facade(o => {
    const { c, b, r, x, y, C, glass } = o; for (let k = 0; k < 14; k++) { const h = C / 14, t = .82 + r() * .3; c.fillStyle = rgb(a[0] * t, a[1] * t, a[2] * t); c.fillRect(x, y + k * h, C, h); c.fillStyle = 'rgba(0,0,0,.38)'; c.fillRect(x, y + k * h + h - 2, C, 2.4); b.fillStyle = '#707070'; b.fillRect(x, y + k * h + h - 2, C, 3); }
    c.fillStyle = frame; if (o.i % 4 === 0) c.fillRect(x, y, 14, C); c.fillRect(x, y + C - 12, C, 12); glass(x + 44, y + 40, 66, 150, frame, 1); glass(x + 146, y + 40, 66, 150, frame, 1); c.fillStyle = frame; for (const q of [44, 146]) { c.fillRect(x + q, y + 112, 66, 6); c.fillRect(x + q - 14, y + 24, 94, 9); }
  }, seed);
  const shop = facade(o => { const { c, x, y, C, r, glass } = o, f = ['#3b3f44', '#e8e6e0', '#6b3a22', '#2d4a3a'][o.j]; c.fillStyle = '#cfcac0'; c.fillRect(x, y, C, C); if (o.i % 4 === 3) { c.fillStyle = f; c.fillRect(x + 60, y + 50, 120, C - 50); glass(x + 74, y + 66, 92, 150, f, 0); } else { glass(x + 16, y + 62, C - 32, 160, f, 1); c.globalAlpha = .55; for (let k = 0; k < 9; k++) { c.fillStyle = `hsl(${r() * 360},${40 + r() * 35}%,${45 + r() * 25}%)`; c.fillRect(x + 24 + r() * 190, y + 150 + r() * 40, 12 + r() * 20, 20 + r() * 26); } c.globalAlpha = 1; } }, 25);
  const official = facade(o => { line(o); const { x, y, c, C, glass } = o; c.fillStyle = 'rgba(120,96,70,.14)'; c.fillRect(x, y, 22, C); glass(x + 48, y + 46, 168, 140, '#e9eef0', 2); }, 26);
  const mosque = facade(o => { const { c, m, b, x, y, C } = o; if (o.j % 2) { for (const [e, k] of [[10, '#e9e4d8'], [0, '#2f4650']] as [number, string][]) { c.fillStyle = k; c.beginPath(); c.moveTo(x + 84 - e, y + 214 + e); c.lineTo(x + 84 - e, y + 108); c.arc(x + 128, y + 108, 44 + e, Math.PI, 0); c.lineTo(x + 172 + e, y + 214 + e); c.fill(); } m.fillStyle = 'rgb(0,30,130)'; m.fillRect(x + 84, y + 80, 88, 134); c.strokeStyle = '#d8d2c2'; c.lineWidth = 3; for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(x + 84 + k * 22, y + 66); c.lineTo(x + 84 + k * 22, y + 214); c.moveTo(x + 84, y + 80 + k * 34); c.lineTo(x + 172, y + 80 + k * 34); c.stroke(); } b.fillStyle = '#555'; b.fillRect(x + 84, y + 80, 88, 134); } else { c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(x, y + C - 6, C, 6); } }, 27);
  const hatil = facade(o => { const { c, x, y, C, glass } = o, k = '#3a2c26'; glass(x + 26, y + 34, 204, 112, k, 3); c.strokeStyle = k; c.lineWidth = 9; c.beginPath(); for (const [a, b, d, e] of [[8, 252, 64, 176], [64, 176, 120, 252], [136, 252, 192, 176], [192, 176, 248, 252]]) { c.moveTo(x + a, y + b); c.lineTo(x + d, y + e); } c.stroke(); c.fillStyle = k; c.fillRect(x, y, 11, C); c.fillRect(x + 124, y + 168, 9, 88); c.fillRect(x, y + 164, C, 9); c.fillRect(x, y + C - 11, C, 11); c.fillRect(x, y + 10, C, 8); }, 28);
  return { hatil, apt, house, wood: wood([104, 86, 70], '#6d5a4a', 23), blue: wood([138, 176, 194], '#f3f1ea', 24), shop, official, mosque };
}
export function roofTexture() {
  const S = 512, r = rng(31);
  const c = canvas(S, S, c => { c.fillStyle = '#6e2f1f'; c.fillRect(0, 0, S, S); const w = 32, h = 42.67; for (let y = 11; y >= 0; y--) for (let x = 0; x < 16; x++) { const l = .8 + r() * .36, d = r() < .1 ? .72 : 1, g = c.createLinearGradient(x * w, 0, x * w + w, 0), k = (a) => rgb(196 * l * d * a, 98 * l * d * a, 66 * l * d * a); g.addColorStop(0, k(.55)); g.addColorStop(.4, k(1.12)); g.addColorStop(1, k(.62)); c.fillStyle = g; c.fillRect(x * w, y * h, w - 1, h); c.fillStyle = 'rgba(30,8,4,.5)'; c.fillRect(x * w, y * h + h - 4, w, 4); } });
  return tex(c);
}
export function woodTexture() { const n = noiser(33); return tex(canvas(256, 256, c => pix(c, 256, 256, (u, v) => { const a = n(u * 1, v * .12, 32, 3), k = Math.floor(u * 8) / 8, l = .75 + a * .45 + ((k * 7.3) % 1) * .12, e = (u * 8) % 1 < .04 ? .5 : 1; return [150 * l * e, 112 * l * e, 76 * l * e]; }))); }

export function plazaTextures() {
  const S = 512, r = rng(51), n = noiser(52);
  const grid = (N, f, gap = 1.5) => tex(canvas(S, S, c => { c.fillStyle = '#77716a'; c.fillRect(0, 0, S, S); const w = S / N; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const [a, b, d] = f(x, y), k = .9 + r() * .16; c.fillStyle = rgb(a * k, b * k, d * k); c.fillRect(x * w + gap, y * w + gap, w - gap * 2, w - gap * 2); } }));
  const kirmizi = grid(16, () => [184, 134, 118]), gri = grid(8, () => [176, 173, 165], 2), desen = grid(16, (x, y) => (x % 4 < 2) !== (y % 4 < 2) ? [186, 122, 108] : [204, 200, 190]);
  const mermer = tex(canvas(S, S, c => pix(c, S, S, (u, v) => { const a = n(u, v, 5, 5), b = n(v, u, 14, 3), k = Math.pow(1 - Math.abs(a - .5) * 2, 9) * 62 + (b > .56 ? (b - .56) * 260 : 0), l = 172 + a * 26 - k; return [l, l + 2, l + 4]; })));
  return { kirmizi, gri, desen, mermer };
}
export function textTexture(lines, bg, fg, w = 512, h = 256, px = 74) { return tex(canvas(w, h, c => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.strokeStyle = fg; c.lineWidth = 6; c.strokeRect(10, 10, w - 20, h - 20); c.fillStyle = fg; c.font = `700 ${px}px "Barlow Condensed","Arial Narrow",Arial`; c.textAlign = 'center'; c.textBaseline = 'middle'; lines.forEach((t, i) => c.fillText(t, w / 2, h / 2 + (i - (lines.length - 1) / 2) * px * 1.12, w - 50)); }), { rep: false }); }

export function leafTexture(kind) {
  const S = 256, r = rng(40 + kind);
  return tex(canvas(S, S, c => {
    c.clearRect(0, 0, S, S);
    if (kind === 1) for (let i = 0; i < 1500; i++) { const a = r() * 6.28, q = Math.sqrt(r()) * 96, x = 128 + Math.cos(a) * q, y = 128 + Math.sin(a) * q * .72, g = r(), d = a + (r() - .5) * 1.6; c.strokeStyle = rgb(34 + g * 52, 66 + g * 58, 32 + g * 34); c.lineWidth = 1.7; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(d) * 24, y + Math.sin(d) * 24); c.stroke(); }
    else { const lob = [0, 1, 2, 3, 4, 5, 6].map(i => [128 + Math.cos(i * .9 + r()) * (i ? 62 : 0), 128 + Math.sin(i * .9 + r()) * (i ? 62 : 0), 22 + r() * 22]); for (let i = 0; i < 900; i++) { const L = lob[i % 7], a = r() * 6.28, q = Math.pow(r(), .7) * L[2] * 1.35, x = L[0] + Math.cos(a) * q, y = L[1] + Math.sin(a) * q, g = r() * .75 + (1 - y / 256) * .25, s = 3.6 + r() * 4.2; c.save(); c.translate(x, y); c.rotate(r() * 6.28); c.fillStyle = rgb(58 + g * 74, 92 + g * 82, 30 + g * 36); c.beginPath(); c.ellipse(0, 0, s, s * .52, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(20,40,10,.2)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-s, 0); c.lineTo(s, 0); c.stroke(); c.restore(); } }
  }), { rep: false });
}
