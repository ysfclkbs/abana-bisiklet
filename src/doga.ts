// Ağaçlar: yakında yaprak kümeli gerçek örgü, uzakta aynı ağaçtan çekilmiş resim kartı
import type { Dunya } from './tipler';
import * as T from 'three';
import { rng } from './geo';
import { leafTexture } from './tex';
const NEAR = 105;
function treeGeo(kind) {
  const r = rng(70 + kind), P = [], N = [], U = [], C = [], I = [], tP = [], tN = [], tI = [];
  const card = (x, y, z, s, cx, cy, cz, ao) => { // merkezden dışa bakan normal = yumuşak hacim
    const a = r() * 6.28, b = (r() - .5) * 1.9, ux = Math.cos(a), uz = Math.sin(a), vx = -uz * Math.sin(b), vy = Math.cos(b), vz = ux * Math.sin(b), k = P.length / 3;
    let nx = x - cx, ny = (y - cy) * 1.1 + s * .35, nz = z - cz; const L = Math.hypot(nx, ny, nz) || 1; nx /= L; ny /= L; nz /= L;
    for (const [p, q] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { P.push(x + (ux * p + vx * q) * s, y + vy * q * s, z + (uz * p + vz * q) * s); N.push(nx, ny, nz); U.push((p + 1) / 2, (q + 1) / 2); C.push(ao, ao, ao); } I.push(k, k + 1, k + 2, k, k + 2, k + 3);
  };
  const tube = (x0, y0, z0, r0, x1, y1, z1, r1, n = 6) => { const k = tP.length / 3; for (const [x, y, z, q] of [[x0, y0, z0, r0], [x1, y1, z1, r1]]) for (let i = 0; i < n; i++) { const a = i / n * 6.283; tP.push(x + Math.cos(a) * q, y, z + Math.sin(a) * q); tN.push(Math.cos(a), .1, Math.sin(a)); } for (let i = 0; i < n; i++) { const a = k + i, b = k + (i + 1) % n; tI.push(a, a + n, b, b, a + n, b + n); } };
  const H = [9, 14, 15, 4.6][kind], cy = [5.9, 10.4, 8, 3][kind];
  if (kind === 1) { tube(0, -.5, 0, .27, .15, 13, 0, .07); for (let i = 0; i < 58; i++) { const t = i / 58, y = 6 + t * 7.6, q = (1 - Math.pow(t, 2.2)) * 3 * (.5 + r() * .5) + .2, a = i * 2.4 + r(); card(Math.cos(a) * q, y + (r() - .5) * .7, Math.sin(a) * q, 1.35 + r() * .5, 0, cy - 2, 0, .55 + .5 * t); if (i % 5 === 0) tube(0, y - .5, 0, .06, Math.cos(a) * q, y, Math.sin(a) * q, .02, 4); } }
  else if (kind === 2) { tube(0, -.5, 0, .22, 0, 13, 0, .05); for (let i = 0; i < 52; i++) { const t = i / 52, y = 1.8 + t * 12.8, q = Math.sin(Math.min(1, t * 1.25 + .22) * Math.PI) * 1.05 * (.5 + r() * .5), a = i * 2.4; card(Math.cos(a) * q, y, Math.sin(a) * q, .95 + r() * .35, 0, y - .8, 0, .6 + .4 * t); } }
  else { const k = kind === 3 ? .48 : 1; tube(0, -.5, 0, .3 * k, .1 * k, 3.4 * k, 0, .2 * k); const bl = [[0, 6.8, 0, 2.5], [1.8, 5.5, .6, 2], [-1.6, 5.7, 1, 2.05], [.2, 5.2, -1.9, 2.05], [-.6, 4.9, 1.9, 1.8]]; for (const b of bl) { tube(.1 * k, 2.9 * k, 0, .13 * k, b[0] * k, (b[1] - .4) * k, b[2] * k, .04 * k, 5); for (let i = 0; i < 22; i++) { const u = r() * 2 - 1, a = r() * 6.283, s = Math.sqrt(1 - u * u), q = b[3] * (.72 + r() * .3); card((b[0] + Math.cos(a) * s * q) * k, (b[1] + u * q * .8) * k, (b[2] + Math.sin(a) * s * q) * k, (.86 + r() * .5) * k * 1.12, b[0] * k * .4, (b[1] - .4) * k, b[2] * k * .4, .58 + .42 * (u * .5 + .5)); } } }
  const mk = (p, n, i, u?: any, c?: any) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); if (u) { g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); } g.setIndex(i); return g; };
  return { leaf: mk(P, N, I, U, C), trunk: mk(tP, tN, tI), H, W: [9.6, 9, 4.6, 4.8][kind] };
}

export function buildTrees(scene, D: Dunya, ren, U, cap = 1500) {
  const tr = D.trees, n = tr.length / 3, CH = 240, chunks = new Map(), r = rng(3), kinds = [0, 1, 2, 3].map(treeGeo), leafT = [0, 1, 2, 3].map(leafTexture);
  const X = new Float32Array(n), Y = new Float32Array(n), Zz = new Float32Array(n), S = new Float32Array(n), Q = new Float32Array(n), K = new Uint8Array(n);
  for (let i = 0; i < n; i++) { X[i] = tr[i * 3] / 10; Zz[i] = tr[i * 3 + 1] / 10; K[i] = tr[i * 3 + 2]; Y[i] = D.G.at(X[i], Zz[i]) - .1; S[i] = .72 + r() * .55; Q[i] = r(); const k = Math.floor(X[i] / CH) * 1000 + Math.floor(Zz[i] / CH); let c = chunks.get(k); if (!c) chunks.set(k, c = []); c.push(i); }
  // resim kartı atlası
  const A = 256, rt = new T.WebGLRenderTarget(A * 4, A * 2, { samples: 4, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, type: T.HalfFloatType }), sc = new T.Scene(), cam = new T.OrthographicCamera(); const old = ren.getClearColor(new T.Color), oa = ren.getClearAlpha(), tm = ren.toneMapping; ren.toneMapping = T.NoToneMapping;
  ren.setClearColor(0x28401a, 0); ren.setRenderTarget(rt); ren.clear(); ren.autoClear = false;
  kinds.forEach((k, i) => { sc.clear(); const m = new T.Mesh(k.leaf, new T.MeshBasicMaterial({ map: leafT[i], alphaTest: .4, side: T.DoubleSide, vertexColors: true })), t = new T.Mesh(k.trunk, new T.MeshBasicMaterial({ color: 0x4a3c2e })); sc.add(m, t); cam.left = -k.W / 2; cam.right = k.W / 2; cam.bottom = 0; cam.top = k.H * 1.06; cam.near = -20; cam.far = 20; cam.updateProjectionMatrix(); for (const v of [0, 1]) { m.rotation.y = t.rotation.y = v * 1.7; rt.viewport.set(i * A, v * A, A, A); rt.scissor.copy(rt.viewport); rt.scissorTest = true; ren.setRenderTarget(rt); ren.render(sc, cam); } });
  rt.scissorTest = false; rt.viewport.set(0, 0, A * 4, A * 2); ren.setRenderTarget(null); ren.autoClear = true; ren.setClearColor(old, oa); ren.toneMapping = tm;

  const uP = { value: new T.Vector3 }, light = { uAmb: { value: new T.Color }, uDir: { value: new T.Color }, uFogC: { value: new T.Color }, uFogD: { value: 0 } };
  const im = new T.ShaderMaterial({ side: T.DoubleSide, alphaToCoverage: true, uniforms: { m: { value: rt.texture }, uP, ...light, uSun: U.uSun, uSz: { value: kinds.map(k => new T.Vector2(k.W, k.H * 1.06)) } },
    vertexShader: `attribute vec4 a;attribute vec2 b;uniform vec3 uP;uniform vec2 uSz[4];varying vec2 vU,vQ;varying float vT,vD;varying vec3 vR,vF;
    void main(){int k=int(b.x);vec2 z=uSz[k]*a.w;vec3 c=a.xyz;float d=distance(c,uP);vec3 f=vec3(cameraPosition.x-c.x,0.,cameraPosition.z-c.z);f/=max(length(f),.001);vec3 r=vec3(f.z,0.,-f.x);vR=r;vF=f;
    vec3 p=c+r*position.x*z.x+vec3(0.,position.y*z.y,0.);if(d<${NEAR.toFixed(1)}*(.93+.07*b.y))p=c-vec3(0.,500.,0.);
    vQ=vec2(position.x*2.,position.y);float fl=fract(b.y*7.)<.5?-1.:1.;vU=vec2((b.x+.5+position.x*fl*.98)/4.,(position.y*.98+.01+(fract(b.y*13.)<.5?0.:1.))/2.);vT=b.y;vec4 v=viewMatrix*vec4(p,1.);vD=-v.z;gl_Position=projectionMatrix*v;}`,
    fragmentShader: `uniform sampler2D m;uniform vec3 uAmb,uDir,uFogC,uSun;uniform float uFogD;varying vec2 vU,vQ;varying float vT,vD;varying vec3 vR,vF;
    void main(){vec4 t=texture2D(m,vU);float al=clamp(t.a*1.5,0.,1.);if(al<.35)discard;vec3 n=normalize(vR*vQ.x*.9+vec3(0.,(vQ.y-.35)*1.5,0.)+vF*.55);float l=max(0.,dot(n,uSun)*.72+.28);
    vec3 c=t.rgb/max(t.a,.3)*mix(vec3(.80,.86,.8),vec3(1.22,1.10,.86),vT)*(uAmb+uDir*l)*(.55+.55*vQ.y);c=mix(c,uFogC,1.-exp(-vD*vD*uFogD*uFogD));gl_FragColor=vec4(c,al);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }` });
  const quad = new Float32Array([-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 1, 0]), grp = new T.Group(); scene.add(grp); const cards = [];
  for (const [, l] of chunks) {
    const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.BufferAttribute(quad, 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const a = new Float32Array(l.length * 4), b = new Float32Array(l.length * 2); let cx = 0, cy = 0, cz = 0;
    l.sort((p, q) => Q[p] - Q[q]); l.forEach((i, k) => { a.set([X[i], Y[i], Zz[i], S[i]], k * 4); b.set([K[i], Q[i]], k * 2); cx += X[i]; cy += Y[i]; cz += Zz[i]; }); g.setAttribute('a', new T.InstancedBufferAttribute(a, 4)); g.setAttribute('b', new T.InstancedBufferAttribute(b, 2)); g.instanceCount = l.length;
    const c = new T.Vector3(cx / l.length, cy / l.length, cz / l.length); let R = 0; for (const i of l) R = Math.max(R, Math.hypot(X[i] - c.x, Y[i] - c.y, Zz[i] - c.z)); g.boundingSphere = new T.Sphere(c, R + 16); const m = new T.Mesh(g, im); m.matrixAutoUpdate = false; grp.add(m); cards.push({ m, c, n: l.length });
  }
  // yakın ağaçlar
  const wind = { value: 0 }, near = kinds.map((k, i) => {
    const lm = new T.MeshLambertMaterial({ map: leafT[i], alphaTest: .38, side: T.DoubleSide, vertexColors: true, alphaToCoverage: true });
    lm.onBeforeCompile = s => { s.uniforms.uT = U.uT; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;').replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat wq=uT*1.7+instanceMatrix[3].x*.3+instanceMatrix[3].z*.2;transformed.x+=sin(wq+position.y)*.018*position.y;transformed.z+=cos(wq*.8+position.x*2.)*.012*position.y;'); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal=normalize(vNormal);'); };
    const L = new T.InstancedMesh(k.leaf, lm, cap), B = new T.InstancedMesh(k.trunk, new T.MeshLambertMaterial({ color: [0x9c8569, 0xa87c5a, 0xb0a792, 0x9c8569][i] }), cap); L.instanceMatrix.setUsage(T.DynamicDrawUsage); for (const m of [L, B]) { m.castShadow = true; m.frustumCulled = false; m.count = 0; grp.add(m); } L.receiveShadow = false; L.setColorAt(0, new T.Color(1, 1, 1)); return { L, B };
  });
  const m4 = new T.Matrix4, q4 = new T.Quaternion, up = new T.Vector3(0, 1, 0), v = new T.Vector3, s3 = new T.Vector3, col = new T.Color; let lx = 1e9, lz = 1e9;
  // gövde çarpışması için küçük sorgu
  const giz = new Uint8Array(n), kart = new Map([...chunks.keys()].map((k, i) => [k, cards[i]])); let eski = new Set;
  // düzenlenen yol ve binaların üstündeki ağaçları gizler
  const maske = (kutu, test) => { const yeni = new Set; for (const [a, b, c, d] of kutu) for (let i = Math.floor(a / CH); i <= Math.floor(c / CH); i++) for (let j = Math.floor(b / CH); j <= Math.floor(d / CH); j++) yeni.add(i * 1000 + j); for (const k of new Set([...eski, ...yeni])) { const l = chunks.get(k); if (!l) continue; const at = kart.get(k).m.geometry.attributes.a; l.forEach((i, q) => { giz[i] = yeni.has(k) && test(X[i], Zz[i]) ? 1 : 0; at.setW(q, giz[i] ? 0 : S[i]); }); at.needsUpdate = true; } eski = yeni; lx = 1e9; };
  // değişen zemine göre ağaçları kaydırır
  const arazi = f => { const [x0, z0, x1, z1] = f.kutu; for (const [k, l] of chunks) { const kr = kart.get(k), at = kr.m.geometry.attributes.a; let en = 0; l.forEach((i, q) => { if (X[i] < x0 || X[i] > x1 || Zz[i] < z0 || Zz[i] > z1) return; const d = f.at(X[i], Zz[i]); if (!d) return; Y[i] += d; at.setY(q, Y[i]); en = Math.max(en, Math.abs(d)); }); if (en) { at.needsUpdate = true; kr.m.geometry.boundingSphere.radius += en; } } lx = 1e9; };
  const hit = (x, z) => { const l = chunks.get(Math.floor(x / CH) * 1000 + Math.floor(z / CH)); if (l) for (const i of l) if (!giz[i] && Math.abs(X[i] - x) < .7 && Math.abs(Zz[i] - z) < .7) return i; return -1; };
  return {
    grp, light, X, Zz, hit, maske, arazi, density: 1,
    update(x: number, y: number, z: number, vis: number, zorla = false) {
      uP.value.set(x, y, z); for (const c of cards) { const d = Math.hypot(c.c.x - x, c.c.z - z); c.m.visible = d < vis; c.m.geometry.instanceCount = Math.ceil(c.n * this.density * (d > 1500 ? .7 : 1)); }
      if (!zorla && Math.hypot(x - lx, z - lz) < 6) return; lx = x; lz = z; const ct = [0, 0, 0, 0], R = NEAR + 4;
      for (let a = Math.floor((x - R) / CH); a <= Math.floor((x + R) / CH); a++) for (let b = Math.floor((z - R) / CH); b <= Math.floor((z + R) / CH); b++) { const l = chunks.get(a * 1000 + b); if (!l) continue; for (const i of l) { const dx = X[i] - x, dz = Zz[i] - z; if (giz[i] || dx * dx + dz * dz > R * R) continue; const k = K[i], o = near[k]; if (ct[k] >= cap || (this.density < 1 && Q[i] > this.density && Math.hypot(dx, dz) > 45)) continue; m4.compose(v.set(X[i], Y[i], Zz[i]), q4.setFromAxisAngle(up, Q[i] * 40), s3.setScalar(S[i])); o.L.setMatrixAt(ct[k], m4); o.B.setMatrixAt(ct[k], m4); const g = Q[i]; o.L.setColorAt(ct[k], col.setRGB(.86 + g * .42, .92 + g * .22, .84 + g * .06)); ct[k]++; } }
      near.forEach((o, k) => { o.L.count = o.B.count = ct[k]; o.L.instanceMatrix.needsUpdate = o.B.instanceMatrix.needsUpdate = true; o.L.instanceColor.needsUpdate = true; });
    }
  };
}

// Oyuncunun çevresinde dolaşan ot öbekleri
export function buildGrass(scene, D: Dunya, U, N = 15000) {
  const R = 36, g = new T.InstancedBufferGeometry(), p = [], ix = []; for (let b = 0; b < 9; b++) { const a = b * 2.4, q = .02 + b * .014, x = Math.cos(a) * q, z = Math.sin(a) * q, dx = Math.cos(a * 2.1) * .011, dz = Math.sin(a * 2.1) * .011, k = p.length / 3; p.push(x - dx, 0, z - dz, x + dx, 0, z + dz, x * 1.9, .7 + (b * 37 % 10) * .045, z * 1.9); ix.push(k, k + 1, k + 2); }
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); const a = new Float32Array(N * 4), at = new T.InstancedBufferAttribute(a, 4); at.setUsage(T.DynamicDrawUsage); g.setAttribute('a', at); const r = rng(8), ox = new Float32Array(N), oz = new Float32Array(N); for (let i = 0; i < N; i++) { ox[i] = r() * R * 2; oz[i] = r() * R * 2; } let lx = 1e9, lz = 1e9;
  const u = { uT: U.uT, uP: { value: new T.Vector3 }, uL: { value: new T.Color } }, m = new T.Mesh(g, new T.ShaderMaterial({ side: T.DoubleSide, uniforms: u, vertexShader: `attribute vec4 a;uniform float uT;uniform vec3 uP;varying float h,q;void main(){h=position.y;q=fract(a.x*3.7);float d=distance(a.xyz,uP);float s=a.w*(1.-smoothstep(22.,35.,d));vec3 p=a.xyz+vec3(position.x,position.y,position.z)*vec3(1.3,s,1.3);p.x+=sin(uT*2.+a.x+a.z)*.09*h*h*s;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`, fragmentShader: `uniform vec3 uL;varying float h,q;void main(){gl_FragColor=vec4(mix(vec3(.045,.075,.02),mix(vec3(.17,.27,.06),vec3(.32,.33,.12),q),h)*uL,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` })); m.frustumCulled = false; scene.add(m);
  const G = D.G; return { m, u, update(x: number, y: number, z: number, zorla = false) { u.uP.value.set(x, y, z); if (!zorla && Math.hypot(x - lx, z - lz) < 3) return; lx = x; lz = z; for (let i = 0; i < N; i++) { const X = x - R + (((ox[i] - x) % (2 * R)) + 2 * R) % (2 * R), Z = z - R + (((oz[i] - z) % (2 * R)) + 2 * R) % (2 * R), c = D.cover[Math.round((Z - G.z0) / G.step) * G.nx + Math.round((X - G.x0) / G.step)]; let s = c === 0 || c === 4 || c === 1 ? .13 + (ox[i] % 1) * .2 : c === 3 || c === 7 ? (ox[i] % 1 < .5 ? .1 + (oz[i] % 1) * .14 : 0) : 0; if (s) { const q = D.roadIdx.near(X, Z, 7); if (q && q.d < q.ref.r.w / 2 + (q.ref.r.w > 4.9 ? 1.65 : .15)) s = 0; else if (D.bIdx.at(X, Z) || D.meydan?.(X, Z) || D.meydancik?.(X, Z)) s = 0; } a[i * 4] = X; a[i * 4 + 1] = s ? G.at(X, Z) - .02 : -99; a[i * 4 + 2] = Z; a[i * 4 + 3] = s; } at.needsUpdate = true; } };
}
