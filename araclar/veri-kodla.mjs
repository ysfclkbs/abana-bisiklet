// Sayı dizilerini küçük metne çevirir; oyunda src/dunya.ts (coz) açar. Her sayının komşusundan farkı yazılır, düşük ve yüksek baytlar ayrı durur.
//   ızgara: soldan, üstten ve çaprazdan kestirim (w: satır boyu); ağaç: [x, z, tür] üçlüleri, z öncekinden farktır
const zz = v => ((v << 1) ^ (v >> 31)) & 0xffff;
const yaz = o => { const n = o.length, b = Buffer.alloc(2 * n); o.forEach((v, i) => { b[i] = v & 255; b[n + i] = v >> 8; }); return b; };
export const kestir = (i, w, a) => { const x = i % w; return i < w ? x ? a[i - 1] : 0 : x ? a[i - 1] + a[i - w] - a[i - w - 1] : a[i - w]; };
export const izgara = (a, w) => yaz(Array.from(a, (v, i) => zz(v - kestir(i, w, a))));
export const agac = a => { const n = a.length / 3, o = []; for (let i = 0; i < n; i++) o.push(zz(a[i * 3])); for (let i = 0; i < n; i++) o.push(zz(a[i * 3 + 1] - (i ? a[i * 3 - 2] : 0))); const b = Buffer.alloc(n); for (let i = 0; i < n; i++) b[i] = a[i * 3 + 2]; return Buffer.concat([yaz(o), b]); };
