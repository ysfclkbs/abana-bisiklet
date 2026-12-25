# Eski tip beyaz station wagon ("Toros" hissi; marka ve arma yok). Ön +z, sol +x, yer y=0, z=0 iki aksın ortası.
#   blender -b --factory-startup --python araclar/blender/toros.py [-- --resim <klasör>]
# Parçalar ayrıdır: govde, kapi_{on,arka}_{sol,sag} (menteşesinden döner), teker_{on,arka}_{sol,sag} (göbeğinden), direksiyon; toros_u uzak eş.
# Gövde ve kabin kesitlerden örülür; kemerler, camlar ve kapı aralıkları katıdan kesilir, normaller kesilmemiş yüzeyden alınır.
import bpy, sys, os, math, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
temiz(); sc = bpy.context.scene
MAL = ['boya', 'plastik', 'siyah', 'ic', 'cam', 'krom', 'far', 'kirmizi', 'turuncu', 'lastik', 'plaka', 'tavan']; IX = {k: i for i, k in enumerate(MAL)}
RENK = dict(boya='#e9e8e1', plastik='#4c5257', siyah='#17181a', ic='#3b342d', cam='#26302f', krom='#c3c7c9', far='#eef1ee', kirmizi='#9c1512', turuncu='#e06a12', lastik='#1a1a1b', plaka='#f2f2ee', tavan='#8b8578')
mats = {k: malzeme(k, *v) for k, v in dict(boya=(.3, 0.), plastik=(.68, 0.), siyah=(.5, 0.), ic=(.85, 0.), cam=(.04, 0.), krom=(.24, .9), far=(.08, .35), kirmizi=(.16, 0.), turuncu=(.2, 0.), lastik=(.88, 0.), plaka=(.45, 0.), tavan=(.9, 0.)).items()}
b_ = next(n for n in mats['cam'].node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); b_.inputs['Alpha'].default_value = .4
GRUP = dict(plastik='siyah', ic='siyah', tavan='siyah', lastik='siyah', plaka='boya')  # oyunda az çizim için ortak malzeme
try: mats['cam'].surface_render_method = 'BLENDED'
except AttributeError: pass
ON, ARKA, TR = 1.22, -1.22, .287
yumus = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def ara(k):  # anahtarlardan geçen yumuşak eğri (tekdüze kübik)
    x = np.array([q[0] for q in k], float); y = np.array([q[1] for q in k], float); h = np.diff(x); d = np.diff(y) / h; m = np.r_[d[0], [0 if d[i] * d[i + 1] <= 0 else 2 * d[i] * d[i + 1] / (d[i] + d[i + 1]) for i in range(len(d) - 1)], d[-1]]
    def f(t):
        i = int(np.clip(np.searchsorted(x, t) - 1, 0, len(h) - 1)); s = np.clip((t - x[i]) / h[i], 0, 1); return (2 * s**3 - 3 * s**2 + 1) * y[i] + (s**3 - 2 * s**2 + s) * h[i] * m[i] + (3 * s**2 - 2 * s**3) * y[i + 1] + (s**3 - s**2) * h[i] * m[i + 1]
    return f
EN = ara([(-2.3, .742), (-1.9, .79), (-1.2, .812), (0, .818), (1.2, .806), (1.7, .786), (2.03, .762)])
OMUZ = ara([(-2.3, .905), (-1, .915), (.4, .912), (.95, .893), (1.4, .848), (1.8, .787), (2.03, .748)])
KAPUT = ara([(-2.3, .0), (.6, .02), (1.0, .048), (1.6, .044), (2.03, .02)])
ALT = ara([(-2.3, .33), (-1.7, .27), (-.8, .235), (.8, .235), (1.7, .25), (2.03, .29)])

def yuvarla(p, r, seg=4):  # köşeleri yuvarlatılmış çokgen çizgi; uçlar olduğu gibi
    o = [A(*p[0])]
    for i in range(1, len(p) - 1):
        a, b, c = A(*p[i - 1]), A(*p[i]), A(*p[i + 1]); u, w = birim(a - b), birim(c - b); d = min(r[i], np.linalg.norm(a - b) * .48, np.linalg.norm(c - b) * .48); s, e = b + u * d, b + w * d
        for k in range(seg + 1): t = k / seg; o.append(s * (1 - t)**2 + b * 2 * t * (1 - t) + e * t * t)
    return o + [A(*p[-1])]
def kesit(z, d=0.):  # gövdenin z'deki yarım kesiti, alttan üste
    x, y1, y0 = EN(z) - d, OMUZ(z) - d, ALT(z) + d; ust = KAPUT(z)
    k = yuvarla([(0, y0), (x - .1, y0), (x - .038, y0 + .055), (x, .655), (x - .026, y1), (x - .11, y1 + ust * .35)], [0, .04, .06, .16, .024, 0], 4); s = []
    for a, b in zip(k[:-1], k[1:]): n = max(1, 1); s.append(a)
    # uzun düz bölümler sıklaştırılır (sabit sayı)
    q = [s[0]]; bol = {5: 1, 10: 5, 15: 4}
    for i in range(1, len(s)):
        n = bol.get(i - 1, 1)
        for t in range(1, n + 1): q.append(s[i - 1] + (s[i] - s[i - 1]) * t / n)
    X = x - .11
    for t in np.linspace(1, 0, 9): q.append(A(X * t, y1 + ust * (.35 + .65 * (1 - t * t))))
    return np.array(q)
def ag(halkalar, mat, uc=0):  # halkalardan katı; uçlar ortadan yelpazeyle kapanır
    H = [np.array(h, float) for h in halkalar]
    if uc: a, b = H[0], H[-1]; q = [1 - (i + 1) / (uc + 1) for i in range(uc)]; H = [a.mean(0) + (a - a.mean(0)) * t for t in q[::-1]] + H + [b.mean(0) + (b - b.mean(0)) * t for t in q]
    H = np.array(H); m, n = H.shape[:2]; V = [tuple(p) for h in H for p in h]; F = [(i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k) for i in range(m - 1) for k in range(n)]
    for i, t in ((0, 1), (m - 1, 0)): c = len(V); V.append(tuple(H[i].mean(0))); F += [((i * n + (k + 1) % n, i * n + k, c) if t else (i * n + k, i * n + (k + 1) % n, c)) for k in range(n)]
    hac = sum(np.dot(V[q[0]], np.cross(V[q[i]], V[q[i + 1]])) for q in F for i in range(1, len(q) - 1)); F = F if hac > 0 else [q[::-1] for q in F]
    me = bpy.data.meshes.new('k'); me.from_pydata(V, [], F); [me.materials.append(mats[q]) for q in MAL]; me.polygons.foreach_set('material_index', [IX[mat]] * len(F)); ob = bpy.data.objects.new('k', me); sc.collection.objects.link(ob); return ob
def govde(d=0., mat='boya'):
    Z = [(-2.292 + d, .045), (-2.287 + d, .022), (-2.275 + d, .008), (-2.255 + d, 0)] + [(z, 0) for z in np.linspace(-2.2, 1.96, 118)] + [(1.99 - d, 0), (2.01 - d, .008), (2.022 - d, .022), (2.027 - d, .045)]; H = []
    for z, e in Z:
        k = kesit(z, d + e); sol = [(-x, y, z) for x, y in k[-2:0:-1]]; H.append([(x, y, z) for x, y in k] + sol)
    return ag(H, mat, 5)
ZF, ZR = ara([(.7, 1.17), (.88, .985), (1.12, .7), (1.36, .385), (1.5, .2)]), ara([(.7, -2.3), (.9, -2.262), (1.12, -2.1), (1.36, -1.895), (1.5, -1.78)])
W = ara([(.7, .79), (.88, .772), (1.12, .722), (1.36, .628), (1.5, .57)])
def halka(y, ic, d):  # kabinin y yüksekliğindeki dış çizgisi
    w, f, r = W(y) - ic - d, ZF(y) - ic * 1.4 - d * 1.5, ZR(y) + ic * 1.2 + d * 1.2; p = yuvarla([(0, f), (w, f - .085), (w, r + .03), (0, r)], [0, .1, .08, 0], 7); q = [p[0]]
    for i in range(1, len(p)):
        n = {1: 9, 9: 44, 17: 9}.get(i, 1)
        for t in range(1, n + 1): q.append(p[i - 1] + (p[i] - p[i - 1]) * t / n)
    q = np.array(q); q[:, 1] += np.where(q[:, 1] > f - .1, .035 * (1 - (q[:, 0] / max(w, .01))**2) * (q[:, 1] > f - .1), 0); q[:, 0] *= np.array([min(1, EN(z) / .812) for z in q[:, 1]]); return [(x, z) for x, z in q] + [(-x, z) for x, z in q[-2:0:-1]]
def kabin(d=0., mat='boya', alt=.82):
    H = [[(x, y, z) for x, z in halka(y, 0, d)] for y in np.linspace(alt, 1.345, 15)]
    for y, ic in ((1.366, .004), (1.385, .013), (1.4, .03), (1.411, .055)): H.append([(x, y - d, z) for x, z in halka(y, ic, d)])
    s = np.array(H[-1]); c = s.mean(0)
    for t in (.86, .7, .52, .34, .16): q = c + (s - c) * t; q[:, 1] = 1.411 - d + .034 * (1 - t * t); H.append([tuple(p) for p in q])
    return ag(H, mat)
def prizma(p, eksen, a, b, mat, seg=5, r=.035):  # köşeleri yuvarlak çokgen prizma; eksen 'x': p=(z,y), 'z': p=(x,y), 'y': p=(x,z)
    n = len(p); q = []
    for i in range(n): q += yuvarla([p[i - 1], p[i], p[(i + 1) % n]], [0, r, 0], seg)[1:-1]
    f = {'x': lambda u, v, t: (t, v, u), 'z': lambda u, v, t: (u, v, t), 'y': lambda u, v, t: (u, t, v)}[eksen]; return ag([[f(u, v, t) for u, v in q] for t in (a, b)], mat)
def yol(p, eksen, a, b, mat='siyah', g=.0055):  # çizgi boyunca ince kesici (kapı aralığı)
    p = [A(*q) for q in p]; s, t = [], []
    for i in range(len(p)): d = birim((p[min(i + 1, len(p) - 1)] - p[max(i - 1, 0)])); n = A(-d[1], d[0]) * g / 2; s.append(p[i] + n); t.append(p[i] - n)
    f = {'x': lambda u, v, k: (k, v, u), 'z': lambda u, v, k: (u, v, k), 'y': lambda u, v, k: (u, k, v)}[eksen]; q = s + t[::-1]; return ag([[f(u, v, k) for u, v in q] for k in (a, b)], mat)
def mantik(o, l, tur='DIFFERENCE'):
    for k in (l if isinstance(l, list) else [l]):
        m = o.modifiers.new('b', 'BOOLEAN'); m.operation = tur; m.solver = 'EXACT'; m.object = k; m.material_mode = 'INDEX'
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); o.data = me
    for k in (l if isinstance(l, list) else [l]): bpy.data.objects.remove(k)
    return o
def genislet(p, d):  # çokgeni dışa (d>0) büyütür
    p = [A(*q) for q in p]; n = len(p); al = sum(p[i][0] * p[(i + 1) % n][1] - p[(i + 1) % n][0] * p[i][1] for i in range(n)); o = []
    for i in range(n):
        a, b = birim(p[i] - p[i - 1]), birim(p[(i + 1) % n] - p[i]); s = 1 if al > 0 else -1; na, nb = A(a[1], -a[0]) * s, A(b[1], -b[0]) * s; m = birim(na + nb); o.append(tuple(p[i] + m * d / max(.35, m @ na)))
    return o

# ---------------- gövde
duz_g, duz_k = govde(), kabin(); G, KB = duz_g.copy(), duz_k.copy(); G.data, KB.data = duz_g.data.copy(), duz_k.data.copy(); [sc.collection.objects.link(o) for o in (G, KB)]
kes = []; KEMER = .325
for z in (ON, ARKA):
    for s in (-1, 1): kes.append(prizma([(z + KEMER * 1.02 * math.cos(a), TR + .015 + KEMER * math.sin(a)) for a in np.linspace(-.6, math.pi + .6, 44)], 'x', s * .5, s * 1.05, 'siyah', 1, .001))
oda = prizma([(-.665, -2.02), (.665, -2.02), (.665, .8), (-.665, .8)], 'y', .31, 1.2, 'ic', 3, .06)
mantik(oda, [prizma([(ARKA + .352 * math.cos(a), TR + .015 + .352 * math.sin(a)) for a in np.linspace(-.6, math.pi + .6, 40)], 'x', s * .475, s * 1.05, 'ic', 1, .001) for s in (-1, 1)]); kes.append(oda)
KAPI = dict(on=[(.735, .305), (.775, .36), (.79, .6), (.785, .8), (.77, .945), (.31, 1.354), (-.155, 1.354), (-.155, .305)], arka=[(-.155, .305), (-.155, 1.354), (-.945, 1.354), (-1.0, .96), (-1.005, .86), (-1.0, .76), (-.955, .62), (-.875, .5), (-.835, .4), (-.815, .305)])
YONLER = [('sol', 1), ('sag', -1)]; KICI = .705
ACIK = {k: [(z, max(y, .37)) for z, y in genislet(v, -.05)] for k, v in KAPI.items()}
kapi_g = {}
for k, c in KAPI.items():
    for ad, s in YONLER:
        x = duz_g.copy(); x.data = duz_g.data.copy(); sc.collection.objects.link(x); q = prizma(genislet(c, -.0036), 'x', s * KICI, s * 1.05, 'boya', 2, .006); mantik(x, q, 'INTERSECT'); kapi_g[k + '_' + ad] = x
        kes += [prizma(genislet(c, .0036 if k == 'on' else .003), 'x', s * KICI, s * 1.05, 'boya', 2, .006), prizma(ACIK[k], 'x', s * .6, s * .75, 'boya', 4, .05)]
kes.append(prizma([(-.705, .513), (.705, .513), (.705, .7), (-.705, .7)], 'z', 1.96, 2.3, 'siyah', 3, .016))  # far ve ızgara çukuru
cz = []
for s in (-1, 1): cz += [yol([(s * .655, .98), (s * .672, 1.5), (s * .655, 1.965)], 'y', .6, 1.1), yol([(s * .63, .3), (s * .635, 1.)], 'z', -2.1, -2.5)]
cz += [yol([(-.655, 1.965), (.655, 1.965)], 'y', .7, 1.1), yol([(-.63, .52), (.63, .52)], 'z', -2.1, -2.5)]
for c in cz: x = govde(.009); mantik(c, x); kes.append(c)
mantik(G, kes)

# ---------------- kabin: içi boşaltılır, camlar kesilir
YAN = [[(.715, .95), (.297, 1.318), (-.112, 1.326), (-.112, .95)], [(-.2, .95), (-.2, 1.326), (-.915, 1.324), (-.96, .95)], [(-1.055, .955), (-1.01, 1.322), (-1.71, 1.302), (-1.975, .955)]]
ONC, ARC = [(-.69, .925), (.69, .925), (.575, 1.334), (-.575, 1.334)], [(-.6, .985), (.6, .985), (.505, 1.295), (-.505, 1.295)]
mantik(KB, kabin(.034, 'tavan', .7)); kes, cam = [], []; govde_cam = []
def pencere(p, eksen, a, b, parca='govde'):
    f = prizma(genislet(p, .017), eksen, a, b, 'siyah', 5, .045); kes.append(mantik(f, kabin(.005, 'siyah', .7)))  # lastik çerçeve
    kes.append(prizma(p, eksen, a, b, 'siyah')); c = prizma(genislet(p, .004), eksen, a, b, 'siyah'); mantik(c, kabin(.012, 'cam', .7), 'INTERSECT'); mantik(c, kabin(.016, 'cam', .6)); cam.append((c, parca))
for s in (-1, 1): [pencere(p, 'x', s * .3, s * 1., k) for p, k in zip(YAN, ('kapi_on_' + ('sol' if s > 0 else 'sag'), 'kapi_arka_' + ('sol' if s > 0 else 'sag'), 'govde'))]
pencere(ONC, 'z', .16, 1.3); pencere(ARC, 'z', -1.6, -2.5)
for s in (-1, 1):
    kes.append(mantik(yol([(s * .632, .82), (s * .63, .95), (s * .54, 1.338)], 'z', -1.6, -2.5), kabin(.008, 'siyah', .7)))
kes.append(mantik(yol([(-.545, 1.335), (.545, 1.335)], 'z', -1.6, -2.5), kabin(.008, 'siyah', .7)))
mantik(KB, kes); kapi_k = {}
for k, c in KAPI.items():
    for ad, s in YONLER: x = KB.copy(); x.data = KB.data.copy(); sc.collection.objects.link(x); mantik(x, prizma(genislet(c, -.0036), 'x', s * .3, s * 1.05, 'boya', 2, .006), 'INTERSECT'); kapi_k[k + '_' + ad] = x
mantik(KB, [prizma(genislet(c, .0036 if k == 'on' else .003), 'x', s * .3, s * 1.05, 'boya', 2, .006) for k, c in KAPI.items() for _, s in YONLER])

# ---------------- eklenen parçalar
PAR = {}
def parca(ad, yer=(0, 0, 0)):
    global P
    if ad not in PAR: PAR[ad] = dict(P=Orgu(), top={k: dict(v=[], f=[], n=[], c=[], d=[]) for k in MAL}, yer=yer)
    P = PAR[ad]['P']
MENTESE = dict(on=.785, arka=-.158)
for k, z in MENTESE.items():
    for ad, s in YONLER: parca(f'kapi_{k}_{ad}', (s * (EN(z) - .004), 0, z))
parca('govde'); C = lambda k: RENK[k]
def ek(ad): return dict(c=C(ad), mat=ad)
def supur(yo, kes_, ad, uc=True):  # plan yolundaki (x,z) çizgi boyunca (dışa, y) kesiti süpürür
    yo = np.array(yo, float); t = birim(np.gradient(yo, axis=0)); n = np.stack([t[:, 1], -t[:, 0]], 1); m = len(kes_); V = [(yo[i][0] + n[i][0] * a, y, yo[i][1] + n[i][1] * a) for i in range(len(yo)) for a, y in kes_]
    F = [(i * m + k, i * m + (k + 1) % m, (i + 1) * m + (k + 1) % m, (i + 1) * m + k) for i in range(len(yo) - 1) for k in range(m)] + ([tuple(range(m))[::-1], tuple(range((len(yo) - 1) * m, len(yo) * m))] if uc else [])
    V = np.array(V); hac = sum(np.dot(V[q[0]] - V[0], np.cross(V[q[i]] - V[0], V[q[i + 1]] - V[0])) for q in F for i in range(1, len(q) - 1)); P.ekle(V, F if hac > 0 else [q[::-1] for q in F], C(ad), ad)
yk = lambda a, b, r: [tuple(q) for i in range(4) for q in yuvarla([[(a[0], a[1]), (b[0], a[1]), (b[0], b[1]), (a[0], b[1])][j % 4] for j in (i - 1, i, i + 1)], [0, r, 0], 3)[1:-1]]
def tampon(z0, z1, x1, y0, y1, on):  # kemerden kemere saran plastik tampon
    s = 1 if on else -1; h = [(.8 - .0 * t, z0 + (z1 - .16 * s - z0) * t) for t in np.linspace(0, 1, 8)]; h = [(EN(z) + .004, z) for _, z in h]; k = yuvarla([h[-1], (x1, z1 - .005 * s), (.0, z1 + .028 * s)], [0, .14, 0], 8)
    sag = h[:-1] + [tuple(q) for q in k]; sag = sag[:-1] + [(x, z1 - .005 * s + .033 * s * (1 - (x / x1)**2)) for x in np.linspace(sag[-2][0] * .92, 0, 8)]; yo = sag + [(-x, z) for x, z in sag[-2::-1]]; yo = yo if s > 0 else yo[::-1]
    supur(yo, [(-.03, y0), (.012, y0), (.034, y0 + .03), (.046, y1 - .07), (.046, y1 - .02), (.036, y1), (-.03, y1)], 'plastik'); supur(yo[4:-4], [(.03, y1 - .062), (.051, y1 - .06), (.051, y1 - .03), (.03, y1 - .028)], 'siyah')
tampon(1.585, 2.052, .775, .262, .492, True); tampon(-1.585, -2.318, .765, .3, .53, False)
# ön yüz: siyah ızgara çukuru, çıtalar, çift yuvarlak far
for y in np.linspace(.53, .684, 9): P.kutu((0, y, 1.985), (.69, .0065, .03), '#2b2d30', 'siyah', .0015)
for x in (-.345, 0, .345): P.kutu((x, .6065, 1.985), (.011, .18, .034), '#232527', 'siyah', .002)
for s in (-1, 1):
    P.kutu((s * .5225, .6065, 1.966), (.355, .18, .02), '#2c2f32', 'siyah', .004)
    for x in (.61, .441):
        o = (s * x, .6065, -.052); P.torna([(.081, 2.02), (.0835, 2.05), (.079, 2.055), (.0745, 2.049)], **ek('krom'), n=36, eksen='z', kay=o); P.torna([(.0755, 2.046), (.066, 2.052), (.048, 2.057), (.025, 2.06), (0, 2.061)], **ek('far'), n=36, eksen='z', kay=o)
        for k in np.linspace(-.05, .05, 9): P.kutu((s * x + k, .6065, 2.0015 + .006 * (1 - (k / .07)**2)), (.0012, 2 * math.sqrt(.07**2 - k * k) * .84, .003), '#c4cbc9', 'far', 0)
    P.kutu((s * .59, .40, 2.118), (.17, .06, .02), **ek('turuncu'), r=.008, seg=2, M=don('y', s * .07)); P.kutu((s * .59, .40, 2.112), (.184, .074, .02), **ek('siyah'), r=.006, M=don('y', s * .07))
    # arka lambalar: turuncu, kırmızı, beyaz bölmeler
    P.kutu((s * .688, .70, -2.283), (.112, .285, .026), **ek('siyah'), r=.008)
    for y, h, a in ((.797, .07, 'turuncu'), (.69, .125, 'kirmizi'), (.591, .052, 'far')): P.kutu((s * .688, y, -2.296), (.098, h, .022), **ek(a), r=.006, seg=2)
    # yan çıta, kapı kolu, sinyal, ayna
    yn = 'sol' if s > 0 else 'sag'
    for z0, z1, pr in ((1.55, .80, 'govde'), (.77, -.145, 'kapi_on_' + yn), (-.165, -.985, 'kapi_arka_' + yn), (-1.015, -2.2, 'govde')):
        parca(pr); yo = [(s * (EN(z) - .001), z) for z in np.linspace(z0, z1, 10)]; supur(yo if s < 0 else yo[::-1], [(-.006, .632), (.008, .634), (.014, .642), (.014, .662), (.008, .67), (-.006, .672)], 'siyah')
    for z, pr in ((-.035, 'kapi_on_'), (-.875, 'kapi_arka_')): parca(pr + yn); P.kutu((s * (EN(z) - .009), .812, z), (.02, .032, .15), **ek('siyah'), r=.006, seg=2); P.kutu((s * (EN(z) + .006), .816, z + .006), (.014, .015, .125), '#26282b', 'siyah', .005, None, 2)
    # kapı içi: döşeme, kolçak, çekme kolu, cam kolu, hoparlör
    for k, z0, z1 in (('on', .70, -.13), ('arka', -.18, -.80)):
        parca(f'kapi_{k}_{yn}'); m, u = (z0 + z1) / 2, z0 - z1; x = s * (KICI - .004)
        P.kutu((x, .625, m), (.012, .47, u - .04), '#3a332c', 'ic', .005, None, 2); P.kutu((x - s * .006, .735, m), (.012, .16, u - .1), '#5b4c3c', 'ic', .005, None, 2); P.kutu((s * KICI + s * .012, .905, m), (.05, .02, u - .02), '#26231f', 'ic', .008, None, 2)
        P.kutu((x - s * .03, .635, m - .04), (.06, .045, .3), '#211f1c', 'ic', .016, None, 3); P.cubuk((x - s * .012, .6, m + .14), (x - s * .026, .6, m + .14), .012, **ek('siyah')); P.cubuk((x - s * .026, .6, m + .14), (x - s * .026, .65, m + .2), .006, **ek('siyah')); P.cubuk((x - s * .026, .65, m + .2), (x - s * .05, .65, m + .2), .010, **ek('siyah'))
        P.kutu((x - s * .012, .79, z0 - .13), (.012, .022, .075), **ek('krom'), r=.004, seg=2); P.torna([(.062, -.006), (.062, .004), (.05, .008), (0, .008)][::1] if s < 0 else [(0, -.008), (.05, -.008), (.062, -.004), (.062, .006)], '#1d1c1a', 'ic', 24, 'x', (x - s * .008, .47, z0 - .12)) if k == 'on' else None
    parca('govde')
    # kapı fitilleri ve orta direk
    XF = lambda y: KICI - .012 if y < .9 else W(y) - .046
    for k, c in KAPI.items():
        q = genislet(c, -.02); q = [A(*a) * (1 - t) + A(*b) * t for a, b in zip(q, q[1:] + q[:1]) for t in np.linspace(0, 1, 7)[:-1]]; P.tup([(s * XF(y), y, z) for z, y in q], .0125, '#141415', 'siyah', 8, kapali=True)
    Y_ = np.linspace(.88, 1.375, 8); V_ = [(s * (W(y) - dx - .035 * (1 - yumus(.88, 1.0, y))), y, -.155 + dz) for y in Y_ for dx, dz in ((.037, -.05), (.037, .05), (.075, .035), (.075, -.035))]; F_ = [(i * 4 + a, i * 4 + (a + 1) % 4, i * 4 + 4 + (a + 1) % 4, i * 4 + 4 + a) for i in range(7) for a in range(4)]; P.ekle(V_, F_ if s < 0 else [q[::-1] for q in F_], C('tavan'), 'tavan')
    P.kutu((s * (EN(1.02) + .002), .735, .98), (.008, .022, .062), **ek('siyah'), r=.003)
    parca('kapi_on_' + yn)
    P.cubuk((s * .745, .955, .66), (s * .835, .985, .66), .013, **ek('siyah')); P.kutu((s * .885, 1.0, .665), (.165, .105, .055), **ek('siyah'), r=.022, seg=3, M=don('y', -s * .16)); P.kutu((s * .889, 1.0, .637), (.138, .08, .004), '#dfe5e6', 'krom', .0, don('y', -s * .16)); parca('govde')
    # yağmur oluğu ve kemer ağızları
    ol = [q for q in halka(1.352, -.004, 0) if s * q[0] > 0]; ol = sorted([q for q in ol if -1.78 < q[1] < .2], key=lambda q: -q[1]); P.tup([(q[0], 1.36, q[1]) for q in ol[::2]], .0075, '#d9d8d1', 'boya', 7)
    for z in (ON, ARKA):
        a = np.linspace(.0, math.pi, 60); a = a[TR + .015 + .329 * np.sin(a) > (.5 if z > 0 else .43)]; zz = z + .329 * 1.02 * np.cos(a); yy = TR + .015 + .329 * np.sin(a); xx = [np.interp(y, kesit(q)[:26, 1], kesit(q)[:26, 0]) if y < .9 else .8 for q, y in zip(zz, yy)]; xx = [max(x, EN(q) - .05) for x, q in zip(xx, zz)]; P.tup([(s * (x + .001), y, q) for x, y, q in zip(xx, yy, zz)], .0085, '#dddcd4', 'boya', 8)
P.torna([(.056, -.004), (.056, .008), (.05, .013), (.018, .013), (.015, .02), (0, .02)][::1], **ek('siyah'), n=24, eksen='x', kay=(EN(-1.86) - .008, .80, -1.86))  # depo kapağı
# tavan bagajı
for s in (-1, 1):
    P.tup([(s * .50, 1.432, .19), (s * .505, 1.492, .12), (s * .515, 1.503, .0), (s * .52, 1.505, -.7), (s * .515, 1.5, -1.4), (s * .505, 1.488, -1.52), (s * .49, 1.425, -1.6)], .0105, **ek('krom'), n=10)
    for z in (-.02, -.7, -1.38): P.cubuk((s * .515, 1.40, z), (s * .518, 1.5, z), .008, **ek('krom'), n=8); P.kutu((s * .515, 1.414, z), (.045, .014, .07), **ek('siyah'), r=.004)
for z in (-.02, -.7, -1.38): P.tup([(-.518, 1.5, z), (0, 1.507, z), (.518, 1.5, z)], .0085, **ek('krom'), n=8)
# silecekler, anten, plakalar, egzoz
for x in (-.36, .16): P.tup([(x, .912, 1.012), (x + .1, .925, .992), (x + .24, .99, .893)], .005, **ek('siyah'), n=6); P.cubuk((x + .02, .938, .968), (x + .43, 1.045, .80), .0048, **ek('siyah'), n=6)
P.cubuk((.46, 1.4, .33), (.47, 1.86, .12), .0022, **ek('siyah'), n=6); P.torna([(.014, 0), (.012, .018), (0, .022)], **ek('siyah'), n=12, eksen='y', kay=(.46, 1.402, .33))
P.kutu((0, .385, 2.137), (.52, .112, .006), **ek('plaka'), r=.003); P.kutu((-.243, .385, 2.1405), (.03, .108, .002), '#1c3f94', 'plaka', 0); P.kutu((0, .63, -2.299), (.52, .112, .006), **ek('plaka'), r=.003); P.kutu((.243, .63, -2.3025), (.03, .108, .002), '#1c3f94', 'plaka', 0); P.kutu((0, .705, -2.302), (.3, .024, .03), **ek('siyah'), r=.006)
P.kutu((0, .795, -2.296), (.14, .03, .02), **ek('siyah'), r=.006); P.cubuk((-.42, .27, -2.1), (-.42, .262, -2.36), .021, '#6d6a66', 'krom', 14)
# iç: döşeme, koltuklar, ön panel, direksiyon
P.kutu((0, .318, -.45), (1.32, .018, 2.5), '#211d1a', 'ic', 0); P.kutu((0, .46, -1.62), (.94, .28, .78), '#26221e', 'ic', .02); P.kutu((0, .4, .1), (.24, .16, 1.3), '#211d1a', 'ic', .05, None, 3)
P.kutu((0, .885, .69), (1.33, .13, .34), '#1d1d1d', 'ic', .045, None, 3); P.kutu((0, .77, .70), (1.31, .14, .26), '#2a2826', 'ic', .03, None, 3); P.kutu((.36, .945, .60), (.40, .085, .2), '#191919', 'ic', .035, None, 3)  # ön panel ve gösterge siperi
P.kutu((.36, .93, .497), (.34, .066, .008), '#0b0c0d', 'siyah', .003)
for x in (.27, .45):  # göstergeler
    P.torna([(0, 0), (.028, 0), (.031, .003), (.034, 0)][::-1] and [(.034, .0), (.031, -.003), (.029, -.001), (0, -.001)][::-1], '#2a2d30', 'siyah', 28, 'z', (x, .93, .492)); P.cubuk((x, .93, .489), (x - .014, .95, .489), .0014, '#e0541a', 'boya', 5)
    for k in range(9): a = math.radians(-30 + k * 30); P.kutu((x + .025 * math.cos(a), .93 + .025 * math.sin(a), .4895), (.0055, .0014, .001), '#e9e9e4', 'boya', 0, don('z', a))
for x in (-.58, -.1, .1, .6): P.kutu((x, .885, .518), (.09, .05, .01), **ek('siyah'), r=.004); [P.kutu((x, y, .512), (.08, .003, .006), '#3a3c3e', 'siyah', 0) for y in (.872, .885, .898)]
P.kutu((0, .775, .568), (.2, .055, .012), '#111213', 'siyah', .004); P.kutu((0, .78, .5605), (.09, .02, .002), '#40584a', 'boya', 0); [P.cubuk((x, .775, .565), (x, .775, .55), .011, **ek('krom'), n=16) for x in (-.075, .075)]; P.kutu((-.38, .79, .568), (.4, .09, .006), '#33302d', 'ic', .003); P.kutu((-.38, .815, .562), (.06, .014, .01), **ek('siyah'), r=.003)
P.kutu((0, .60, .55), (.22, .3, .2), '#211f1d', 'ic', .03, None, 3); P.torna([(.06, 0), (.052, .02), (.03, .05), (.014, .075), (0, .08)], '#161616', 'ic', 18, 'y', (0, .475, .25)); P.cubuk((0, .52, .25), (0, .68, .215), .0065, **ek('krom')); P.kure((0, .70, .21), (.021, .027, .021), **ek('siyah'))  # vites
P.cubuk((0, .47, -.12), (0, .56, .08), .012, **ek('krom')); P.cubuk((0, .53, .015), (0, .575, .115), .016, **ek('siyah'))  # el freni
for x, w_ in ((.26, .05), (.36, .055), (.46, .042)): P.kutu((x, .43, .70), (w_, .075, .014), '#1a1a1a', 'ic', .004, don('x', .5)); P.cubuk((x, .45, .71), (x, .68, .76), .006, **ek('siyah'), n=6)
ALCAK = .075  # ön koltuklar: 1,80'lik sürücünün başı ile tavan arasında boşluk kalsın diye alçak
for x in (-.36, .36):  # ön koltuklar
    P.kutu((x, .45 - ALCAK, -.03), (.47, .11, .5), '#5b4c3c', 'ic', .05, don('x', -.1), 3); [P.kutu((x + q, .472 - ALCAK, -.03), (.09, .12, .49), '#4b3f33', 'ic', .043, don('x', -.1), 3) for q in (-.21, .21)]
    P.kutu((x, .76 - ALCAK, -.355), (.44, .6, .11), '#5b4c3c', 'ic', .05, don('x', -.3), 3); [P.kutu((x + q, .75 - ALCAK, -.325), (.085, .52, .13), '#4b3f33', 'ic', .04, don('x', -.3), 3) for q in (-.2, .2)]
    P.kutu((x, 1.135 - ALCAK, -.475), (.25, .15, .075), '#4b3f33', 'ic', .034, don('x', -.24), 3); [P.cubuk((x + q, 1.0 - ALCAK, -.43), (x + q, 1.1 - ALCAK, -.462), .006, **ek('krom'), n=8) for q in (-.06, .06)]
# arka sıra: yolcunun başı tavana, dizleri ön koltuğa değmesin diye alçak ve geride
P.kutu((0, .375, -.73), (1.2, .13, .42), '#5b4c3c', 'ic', .055, None, 3); P.kutu((0, .5, -.99), (.92, .26, .12), '#5b4c3c', 'ic', .05, don('x', -.24), 3); P.kutu((0, .79, -1.07), (1.2, .44, .13), '#5b4c3c', 'ic', .055, don('x', -.24), 3)
for x in (-.36, .36): P.kutu((x, 1.355, .19), (.4, .016, .15), '#9a9487', 'ic', .007, don('x', .22), 2)
P.kutu((0, 1.292, .33), (.2, .055, .02), **ek('siyah'), r=.01); P.kutu((0, 1.292, .3185), (.186, .044, .002), '#dfe5e6', 'krom', 0)
P.cubuk((.36, .83, .56), (.36, .73, .74), .025, **ek('siyah'), n=12)
# direksiyon: göbeğinden, kendi z ekseni çevresinde döner
EGIM = .50; GOBEK = (.36, .895, .36); parca('direksiyon', GOBEK); PAR['direksiyon']['egim'] = EGIM; dk = lambda *v: tuple(don('x', EGIM) @ A(*v) + A(*GOBEK))
t = np.linspace(0, 2 * math.pi, 40, endpoint=False); P.tup([dk(.19 * math.cos(q), .19 * math.sin(q), 0) for q in t], .0125, **ek('siyah'), n=10, kapali=True)
P.kutu(dk(0, -.01, .012), (.17, .1, .035), '#1b1c1d', 'siyah', .014, don('x', EGIM), 3)
for a in (.12, math.pi - .12, -math.pi / 2): P.cubuk(dk(.06 * math.cos(a), .06 * math.sin(a), .016), dk(.185 * math.cos(a), .185 * math.sin(a), .002), .013, '#1b1c1d', 'siyah', 8)
P.cubuk(dk(0, 0, .02), dk(0, 0, .2), .02, **ek('siyah'), n=12); parca('govde')
P.cubuk((.36 + .04, .83, .47), (.36 + .19, .85, .43), .006, **ek('siyah'), n=8); P.cubuk((.36 - .04, .83, .47), (.36 - .19, .85, .43), .006, **ek('siyah'), n=8)
# tekerlekler: lastik, çelik jant, yivli kapak
for z in (ON, ARKA):
    for s in (-1, 1):
        w = Orgu(); w.torna([(.17, .068), (.2, .074), (.25, .078), (.274, .068), (.285, .05), (TR, .03), (TR, -.03), (.285, -.05), (.274, -.068), (.25, -.078), (.2, -.074), (.17, -.068)][::-1], **ek('lastik'), n=48)
        for x in (-.032, 0, .032): w.torna([(TR + .0005, x - .003), (TR - .004, x - .001), (TR - .004, x + .001), (TR + .0005, x + .003)][::1], '#0c0c0d', 'lastik', 48)
        w.torna([(.172, .066), (.176, .058), (.17, .045), (0, .045)], '#55585a', 'krom', 40); w.torna([(.171, .058), (.171, .07), (.163, .077), (.15, .078), (.11, .072), (.1, .078), (.055, .083), (.05, .079), (.034, .079), (.028, .086), (0, .088)], '#b9bdbf', 'krom', 48)
        for k in range(24): a = k / 24 * 2 * math.pi; w.kutu((.0745, .131 * math.cos(a), .131 * math.sin(a)), (.012, .036, .0085), '#1b1c1e', 'siyah', .002, don('x', a))
        parca(f"teker_{'on' if z > 0 else 'arka'}_{'sol' if s > 0 else 'sag'}", (s * .675, TR, z)); P.birles(w, np.diag([s, 1, 1]).astype(float), A(s * .675, TR, z)); P.torna([(0, -.05), (.17, -.05), (.172, .04)][::1] if s > 0 else [(.172, -.04), (.17, .05), (0, .05)], '#1c1b1b', 'siyah', 32, 'x', (s * .675, TR, z))
parca('govde')
P.kutu((0, .265, 0), (1.0, .07, 3.9), '#1a1918', 'siyah', 0); P.cubuk((-.6, TR, ARKA), (.6, TR, ARKA), .035, '#1a1918', 'siyah')

# ---------------- birleştirme: her malzeme ayrı örgü; boya normalleri kesilmemiş yüzeyden
def buk(v):  # burun ve kuyruk önden bakınca hafif kavisli
    v = np.array(v, float); x, y, z = v[:, 0], v[:, 1], v[:, 2]; v[:, 2] = z - .05 * (x / .8)**2 * yumus(1.5, 2.0, z) + .03 * (x / .8)**2 * yumus(1.9, 2.25, -z); return v
def koseler(me): a = np.zeros(len(me.vertices) * 3); me.vertices.foreach_get('co', a); return a.reshape(-1, 3)
def duzgun(me, aci):  # kesilmemiş yüzeyin yumuşak köşe normalleri
    me.vertices.foreach_set('co', buk(koseler(me)).ravel()); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.set_sharp_from_angle(angle=math.radians(aci)); me.update(); me.calc_loop_triangles(); V = koseler(me); T_ = [(t.vertices[:], t.loops[:]) for t in me.loop_triangles]; N = np.array([n.vector[:] for n in me.corner_normals]); return BVHTree.FromPolygons([tuple(v) for v in V], [t[0] for t in T_]), V, T_, N
def normal(k, p):
    agac, V, T_, N = k; q = agac.find_nearest(Vector(p)); vi, li = T_[q[2]]; a, b, c = V[list(vi)]; h = np.array(q[0]); v0, v1, v2 = b - a, c - a, h - a; d00, d01, d11, d20, d21 = v0 @ v0, v0 @ v1, v1 @ v1, v2 @ v0, v2 @ v1; D = d00 * d11 - d01 * d01 or 1e-12; v = (d11 * d20 - d01 * d21) / D; w = (d00 * d21 - d01 * d20) / D
    return birim(N[li[0]] * (1 - v - w) + N[li[1]] * v + N[li[2]] * w), q[3]
SINIR = .425
def dok(o, yuzey, pr='govde', alt=False):
    top = PAR[pr]['top']
    me = o.data
    if yuzey:  # alt kısım gri plastik: gövde önce o yükseklikten bölünür
        import bmesh
        bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, SINIR, 0), plane_no=(0, 1, 0), dist=1e-5); bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 4]); bm.to_mesh(me); bm.free()
    H = koseler(me); V = buk(H); me.vertices.foreach_set('co', V.ravel()); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.set_sharp_from_angle(angle=math.radians(32)); me.update(); L = me.corner_normals; es = {k: {} for k in MAL}
    for p in me.polygons:
        k = MAL[p.material_index]; boya = k == 'boya'
        if boya and yuzey and alt and np.mean([H[i][1] for i in p.vertices]) < SINIR: k = 'plastik'
        t = top[k]; f = []
        for i, l in zip(p.vertices, p.loop_indices):
            n = A(*L[l].vector); dis = 0
            if boya and yuzey:
                m, u = normal(yuzey, V[i])
                if m @ A(*p.normal) > .6: n = m; dis = 1
            a = (i, dis, *np.round(n, 2))
            if a not in es[k]: es[k][a] = len(t['v']); t['v'].append(V[i]); t['c'].append(renk(RENK[k])); t['d'].append(dis)
            f.append(es[k][a]); t['n'].append(n)
        t['f'].append(tuple(f))
yg, yk_ = duzgun(duz_g.data, 34), duzgun(duz_k.data, 34); dok(G, yg, 'govde', True); dok(KB, yk_); [dok(c, None, k) for c, k in cam]; [dok(o, yg, 'kapi_' + k, True) for k, o in kapi_g.items()]; [dok(o, yk_, 'kapi_' + k) for k, o in kapi_k.items()]
for o in (duz_g, duz_k): bpy.data.objects.remove(o)
# plaka yazısı: gerçek bir plaka biçimi değil
for z, y, s in ((2.1412, .385, 1), (-2.3032, .63, -1)):
    cu = bpy.data.curves.new('y', 'FONT'); cu.body = '37 ABANA'; cu.size = .098; cu.align_x = 'CENTER'; cu.align_y = 'CENTER'; cu.resolution_u = 3; o = bpy.data.objects.new('y', cu); sc.collection.objects.link(o); me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); v = koseler(me); P.ekle(np.stack([(v[:, 0] * .98 + .015) * s, v[:, 1] + y, np.full(len(v), z)], 1), [tuple(p.vertices) for p in me.polygons], '#15161a', 'plaka'); bpy.data.objects.remove(o)
obs, camlar = [], []; b = lambda p: (p[0], -p[2], p[1])
def kur(ad, pr, anahtar):
    top, P, y = pr['top'], pr['P'], pr['yer']; Pv, Pc = (buk(np.vstack(P.v)), np.vstack(P.c)) if P.v else (None, None); gr = sorted({GRUP.get(k, k) for k in anahtar}); v, f, c, n, mi, dis = [], [], [], [], [], []
    toz = lambda k, C_, Y: C_ if k not in ('boya', 'plastik') else (lambda g: C_ * (1 - g) + renk('#9b907c') * g)((1 - yumus(.25, .72, Y))[:, None] * .34)
    for k in anahtar:
        t = top[k]
        if t['f']: h = len(v); dis += [i + h for i, q in enumerate(t['d']) if q]; v += list(t['v']); c += list(toz(k, np.array(t['c']), np.array(t['v'])[:, 1])); f += [tuple(i + h for i in q) for q in t['f']]; n += t['n']; mi += [gr.index(GRUP.get(k, k))] * len(t['f'])
    es = {}
    for q, m in zip(P.f, P.m):
        if m not in anahtar: continue
        l = []
        for i in q:
            if (i, m) not in es: es[i, m] = len(v); v.append(Pv[i]); c.append(toz(m, Pc[i:i + 1], Pv[i:i + 1, 1])[0])
            l.append(es[i, m])
        f.append(tuple(l)); mi.append(gr.index(GRUP.get(m, m)))
    if not f: return None
    R = don('x', -pr.get('egim', 0)); y = A(*y); me = bpy.data.meshes.new(ad); me.from_pydata([b(R @ (A(*p) - y)) for p in v], [], f); [me.materials.append(mats[g]) for g in gr]; me.polygons.foreach_set('material_index', mi); me.polygons.foreach_set('use_smooth', [True] * len(f)); me.set_sharp_from_angle(angle=math.radians(38)); me.update()
    N = [tuple(b(q)) for q in n]; N += [cn.vector[:] for cn in me.corner_normals][len(N):]; me.normals_split_custom_set([birim(A(*q)) for q in N])
    at = me.color_attributes.new('Renk', 'FLOAT_COLOR', 'POINT'); at.data.foreach_set('color', np.hstack([np.array(c), np.ones((len(c), 1))]).astype(np.float32).ravel()); ob = bpy.data.objects.new(ad, me); ob.location = b(y); ob.rotation_euler = (pr.get('egim', 0), 0, 0); sc.collection.objects.link(ob); DIS[ad] = (dis, np.array(c)); return ob
DIS = {}
for ad, pr in PAR.items():
    o = kur(ad, pr, [k for k in MAL if k != 'cam']); obs.append(o); g = kur(ad + '_cam', dict(pr), ['cam'])
    if g: g.parent = o; g.location = (0, 0, 0); camlar.append(g)
for o in (G, KB, *[c for c, _ in cam], *kapi_g.values(), *kapi_k.values()): bpy.data.objects.remove(o)
if '--hizli' not in sys.argv: tk = [o for o in obs if o.name.startswith('teker')]; golgele(tk[:1], .12, .7, 18); golgele([o for o in obs if o not in tk], .3, .7, 16); [golgele([o], .12, .7, 18) for o in tk[1:]]
for o in obs:  # dış boyada gölge hafif kalır: kesik kenarlarda uzun üçgenler leke yapmasın
    q, c = DIS[o.name]; k = o.data.color_attributes['Renk'].data
    for i in q: e = k[i].color; k[i].color = (*(np.array(e[:3]) * .12 + c[i] * .88), 1)
# uzak eş: tek örgü, tek malzeme
bpy.context.view_layer.update(); kop = []
for o in obs + camlar: k = o.copy(); k.data = o.data.copy(); k.parent = None; k.matrix_world = o.matrix_world.copy(); sc.collection.objects.link(k); kop.append(k)
with bpy.context.temp_override(active_object=kop[0], object=kop[0], selected_objects=kop, selected_editable_objects=kop): bpy.ops.object.join()
u = kop[0]; u.name = u.data.name = 'toros_u'; m = u.modifiers.new('s', 'DECIMATE'); m.ratio = 9000 / ucgen([u]); me = bpy.data.meshes.new_from_object(u.evaluated_get(bpy.context.evaluated_depsgraph_get())); u.modifiers.clear(); u.data = me; me.validate(); me.materials.clear(); me.materials.append(mats['boya']); me.polygons.foreach_set('material_index', [0] * len(me.polygons)); me.set_sharp_from_angle(angle=math.radians(45))
print({o.name: ucgen([o]) for o in obs + camlar + [u]}); disa('toros', obs + camlar + [u])
if '--resim' in sys.argv:
    d = sys.argv[sys.argv.index('--resim') + 1]; u.hide_render = True
    resim(d + '/t1.png', (4.6, 1.55, 5.0), (0, .62, .1), 1500, 900, 62); resim(d + '/t2.png', (-4.6, 1.5, -5.2), (0, .66, -.2), 1500, 900, 62); resim(d + '/t3.png', (8.2, .95, 0), (0, .7, 0), 1500, 620, 62); resim(d + '/t4.png', (1.0, 1.1, 4.4), (0, .62, 1.6), 1500, 900, 62)
    resim(d + '/t6.png', (.36, 1.2, -.24), (.2, .86, .7), 1300, 900, 20)
    for o in obs:
        if o.name.startswith('kapi'): o.rotation_euler[2] = (-1 if 'sol' in o.name else 1) * 1.1
    resim(d + '/t5.png', (4.4, 1.7, -1.6), (.2, .7, .0), 1500, 900, 55)
    for o in obs + camlar: o.hide_render = True
    u.hide_render = False; resim(d + '/t7.png', (4.6, 1.55, 5.0), (0, .62, .1), 900, 540, 62)
