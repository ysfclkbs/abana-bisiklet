# Ağaçlar: dal iskeleti, yaprak kümesi kartları (public/model/agac.glb) ve kümelerin dokusu (kaynak/ara/yaprak_{renk,nr}.png)
#   blender -b --factory-startup --python araclar/blender/agac.py [-- --resim <klasör>]
# Türler: 0 geniş yapraklı (ıhlamur/çınar), 1 sahil çamı, 2 kavak, 3 meyve ağacı. Yaprak uv'si kümenin 2 çeşidinden birine düşer.
# Örgüler: yaprak_k, dal_k (yakın) ve yaprak_k_u, dal_k_u (orta uzaklık). Normaller taç merkezinden dışa bakar.
import bpy, sys, os, math, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
temiz(); BURA = os.path.dirname(os.path.abspath(__file__)); A3 = lambda *a: np.array(a, float); bir = lambda v: v / (np.linalg.norm(v) + 1e-9)
def srgb(h): return np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)])

# ---------------- yaprak kümesi dokusu: gerçek yaprak örgüsü yukarıdan taranır (z-tamponu), 2 kat büyük çizilip küçültülür
N, SS = 512, 2
class Tuval:
    def __init__(s): n = N * SS; s.n = n; s.z = np.full((n, n), -1e9); s.c = np.zeros((n, n, 3)); s.nm = np.zeros((n, n, 3)); s.a = np.zeros((n, n))
    def ucgen(s, P, C, Nm, desen=None, uv=None):  # P: 3x3 (x,y 0-1, z derinlik)
        q = P[:, :2] * s.n; x0, y0 = np.floor(q.min(0)).astype(int); x1, y1 = np.ceil(q.max(0)).astype(int); x0, y0, x1, y1 = max(x0, 0), max(y0, 0), min(x1, s.n), min(y1, s.n)
        if x0 >= x1 or y0 >= y1: return
        X, Y = np.meshgrid(np.arange(x0, x1) + .5, np.arange(y0, y1) + .5); d = (q[1, 0] - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (q[1, 1] - q[0, 1])
        if abs(d) < 1e-9: return
        b1 = ((X - q[0, 0]) * (q[2, 1] - q[0, 1]) - (q[2, 0] - q[0, 0]) * (Y - q[0, 1])) / d; b2 = ((q[1, 0] - q[0, 0]) * (Y - q[0, 1]) - (X - q[0, 0]) * (q[1, 1] - q[0, 1])) / d; b0 = 1 - b1 - b2; B = np.stack([b0, b1, b2], -1)
        z = B @ P[:, 2]; m = (b0 >= 0) & (b1 >= 0) & (b2 >= 0) & (z > s.z[y0:y1, x0:x1])
        if not m.any(): return
        c = B[m] @ C
        if desen: c = c * desen(B[m] @ uv)[:, None]
        s.z[y0:y1, x0:x1][m] = z[m]; s.c[y0:y1, x0:x1][m] = c; s.nm[y0:y1, x0:x1][m] = B[m] @ Nm; s.a[y0:y1, x0:x1][m] = 1
    def serit(s, a, b, w0, w1, c, z):  # ince dal
        d = bir(b - a); n = A3(-d[1], d[0]); V = [(*(a + n * w0), z), (*(a - n * w0), z), (*(b - n * w1), z), (*(b + n * w1), z)]; V = np.array(V); C = np.array([c * .8, c * 1.15, c * 1.15, c * .8]); M = np.array([(n[0] * .7, n[1] * .7, .7), (-n[0] * .7, -n[1] * .7, .7), (-n[0] * .7, -n[1] * .7, .7), (n[0] * .7, n[1] * .7, .7)])
        for t in ((0, 1, 2), (0, 2, 3)): s.ucgen(V[list(t)], C[list(t)], M[list(t)])
    def son(s, zemin):
        k = lambda a: a.reshape(N, SS, N, SS, -1).mean((1, 3)); a = k(s.a[..., None]); c = k(s.c * s.a[..., None]) / np.maximum(a, 1e-6); nm = k(s.nm * s.a[..., None]) / np.maximum(a, 1e-6); L = np.linalg.norm(nm, axis=2, keepdims=True); nm = np.where(L > .05, nm / np.maximum(L, 1e-6), A3(0, 0, 1))
        # saydam yerlere komşu yaprağın rengi yayılır (uzakta kenarda koyu halka olmasın)
        c, w = c * (a > .02), (a > .02).astype(float)
        for _ in range(40):
            y = sum(np.roll(c * w, d, (0, 1)) for d in ((1, 0), (-1, 0), (0, 1), (0, -1))); yw = sum(np.roll(w, d, (0, 1)) for d in ((1, 0), (-1, 0), (0, 1), (0, -1))); yeni = (w == 0) & (yw > 0); yeni = yeni[..., 0]; c[yeni] = y[yeni] / yw[yeni]; w[yeni] = 1
        c = np.where(w > 0, c, zemin); return np.clip(c, 0, 1), np.dstack([nm[..., 0] * .5 + .5, nm[..., 1] * .5 + .5, a[..., 0]])
def yaprak(T_, R, kok, yon, boy, en, renk_, z, uc=.55, kat=.5, kiv=.25, dal=9):
    """Ortadan hafif kıvrık, damarlı yaprak. yon: açı"""
    n = 8; t = np.linspace(0, 1, n); g = np.sin(math.pi * t ** uc) ** .85 * en / 2; g[0] = en * .02; d = A3(math.cos(yon), math.sin(yon)); q = A3(-d[1], d[0]); eg = R.uniform(-.35, .35); by = boy * R.uniform(.75, 1)
    kv = R.uniform(-kiv, kiv); O = kok + np.outer(t * by, d) + np.outer(kv * by * t * t * .5, q); yk = z + np.sin(t * math.pi * .8) * boy * .22 - t * t * boy * .1; k0 = renk_
    def sira(s, h): return np.column_stack([O + np.outer(g * s, q), yk + abs(s) * g * h + s * g * eg])
    L_, M_, R_ = sira(-1, kat), sira(0, 0), sira(1, kat); nm = lambda s: np.tile(bir(A3(*(q * (-s * kat - eg)), 1.)), (n, 1)) + np.outer(-np.cos(t * math.pi * .8) * .35, A3(*d, 0))
    des = lambda uv: 1 - .22 * np.exp(-(np.abs(uv[:, 1]) / .05) ** 2) * -1 - .10 * (np.abs(np.sin((uv[:, 0] * dal - np.abs(uv[:, 1]) * 1.6) * math.pi)) > .93) * -1 - .12 * np.abs(uv[:, 1]) ** 3
    C0 = np.outer(.86 + .2 * t, k0)
    for A_, B_, s in ((L_, M_, -1), (M_, R_, 1)):
        Na = nm(s); u0, u1 = (-1, 0) if s < 0 else (0, 1)
        for i in range(n - 1):
            for tr in (((A_, i, u0), (B_, i, u1), (B_, i + 1, u1)), ((A_, i, u0), (B_, i + 1, u1), (A_, i + 1, u0))): T_.ucgen(np.array([a[j] for a, j, _ in tr]), np.array([C0[j] for _, j, _ in tr]), np.array([Na[j] for _, j, _ in tr]), des, np.array([(t[j], u) for _, j, u in tr]))
def kume(tur, tohum):
    R = np.random.default_rng(tohum); T_ = Tuval(); kab = srgb('#6b5a41')
    def rk(a, b): q = R.random(); return (srgb(a) * (1 - q) + srgb(b) * q) * R.uniform(.86, 1.12)
    if tur == 1:  # çam: dalcık uçlarında iğne püskülleri
        kol = [(A3(.5, .02), A3(.5, .55))]; [kol.append((A3(.5, .1 + .13 * i), A3(.5 + s * R.uniform(.24, .36), .32 + .15 * i + R.uniform(-.03, .05)))) for i in range(4) for s in (-1, 1)]; kol.append((A3(.5, .5), A3(.5 + R.uniform(-.05, .05), .8)))
        for a, b in kol:
            T_.serit(a, b, .006, .003, kab * .9, 0); L = np.linalg.norm(b - a); d = math.atan2(b[1] - a[1], b[0] - a[0])
            for u in np.arange(.35, 1.02, .05 / L):
                p = a + (b - a) * min(u, 1); son = u > .9
                for _ in range(30 if son else 15):
                    e = d + R.normal(0, .95 if not son else .75); l = R.uniform(.085, .155); z = R.uniform(-.05, .1); q = p + l * A3(math.cos(e), math.sin(e)); w = .0021; m = A3(-math.sin(e), math.cos(e)) * w; c = rk('#3f6330', '#6f8f45') * (1.12 if z > .03 else .82); nn = np.array([(*(A3(math.cos(e), math.sin(e)) * .5), .85)] * 3); T_.ucgen(np.array([(*(p - m), z), (*(p + m), z), (*q, z + .03)]), np.array([c * .8, c * .8, c * 1.1]), nn)
        return T_.son(srgb('#4c6e36'))
    boy, en, say, a, b, uc = {0: (.135, .105, 120, '#4f7a2a', '#7ea33f', .62), 2: (.105, .1, 130, '#5d8a35', '#93b250', .42), 3: (.12, .066, 120, '#577a35', '#8aa453', .7)}[tur]
    kol = [(A3(.5, .02), A3(.5 + R.uniform(-.04, .04), .84))]; sa = 7
    for i in range(sa): s = 1 if i % 2 else -1; y0 = .1 + .68 * i / sa; kol.append((A3(.5, y0), A3(.5 + s * R.uniform(.24, .35) * (1 - .35 * i / sa), y0 + R.uniform(.1, .24))))
    for p, q in kol: T_.serit(p, q, .006, .0025, kab, -.05)
    for i in range(say):
        p, q = kol[R.integers(len(kol))] if i > 24 else kol[i % len(kol)]; u = R.uniform(.2, 1.02); k = p + (q - p) * u; d = math.atan2(*(q - p)[::-1]) + R.choice([-1, 1]) * R.uniform(.25, 1.25); z = R.uniform(-.12, .14); by = boy * R.uniform(.75, 1.15); uçk = k + by * A3(math.cos(d), math.sin(d))
        if min(k.min(), uçk.min()) < .03 or max(k.max(), uçk.max()) > .97: continue
        yaprak(T_, R, k, d, by, by * en / boy, rk(a, b) * (.72 + .28 * (z + .12) / .26 + .1), z, uc)
    return T_.son(srgb(a))
def yaz(ad, a): h, w = a.shape[:2]; i = bpy.data.images.new(ad, w, h, alpha=False); i.colorspace_settings.name = 'Non-Color'; i.pixels.foreach_set(np.dstack([np.clip(a, 0, 1), np.ones((h, w))]).astype(np.float32).ravel()); i.filepath_raw = os.path.join(BURA, 'kaynak', 'ara', ad + '.png'); i.file_format = 'PNG'; i.save()
if '--dokusuz' not in sys.argv:
    K = [[kume(t, 10 + t * 3 + v) for v in range(2)] for t in range(4)]  # satır: tür (alttan üste), sütun: çeşit
    for j, ad in enumerate(('yaprak_renk', 'yaprak_nr')): yaz(ad, np.vstack([np.hstack([k[j] for k in s]) for s in K]))

# ---------------- iskelet
class Agac:
    def __init__(s, tur): s.R = np.random.default_rng(40 + tur); s.dal, s.yer = [], []  # dal: (noktalar, yarıçaplar, düzey); yer: (yer, yön, boy)
    def egri(s, p, d, L, r0, r1, duz, n=5, yuk=0., kiv=.12):  # yuk: ucun yukarı (+) ya da aşağı (-) kıvrılması
        P, d = [p], bir(d)
        for i in range(n - 1): d = bir(d + s.R.normal(0, kiv, 3) + A3(0, yuk / n, 0)); P.append(P[-1] + d * L / (n - 1))
        s.dal.append((np.array(P), np.linspace(r0, r1, n), duz)); return np.array(P), d
def yanal(R, d, a, f):  # d'den a açısı kadar ayrılan, çevresinde f kadar dönmüş yön
    d = bir(d); u = bir(np.cross(d, A3(0, 0, 1) if abs(d[2]) < .9 else A3(1, 0, 0))); v = np.cross(d, u); return bir(d * math.cos(a) + (u * math.cos(f) + v * math.sin(f)) * math.sin(a))
def genis(tur, H, W, tac, r0, kolS, bol):
    g = Agac(tur); R = g.R; P, d = g.egri(A3(0, -.5, 0), A3(0, 1, 0), tac + .5, r0, r0 * .74, 0, 6, .3, .045); tepe = P[-1]; m = A3(0, (tac + H) / 2 * 1.0, 0); ax = A3(W / 2, (H - tac) / 2 + .25, W / 2)
    def ic(p): return np.linalg.norm((p - m) / ax)
    def buyut(p, d, L, r, duz):
        k = np.linalg.norm((p + d * L - m) / ax); L = L * max(.3, min(1, 1.02 / k) ** 2) if k > 1.02 else L
        P, e = g.egri(p, d, L, r, r * (.6 if duz < 3 else .25), duz, 5 if duz < 3 else 4, .22 if duz < 3 else -.1, .13)
        if duz >= 3:
            for u in (np.linspace(.35, 1, bol[2])): q = P[0] + (P[-1] - P[0]) * u; g.yer.append((q, bir(e + R.normal(0, .55, 3) + bir(q - m) * .5), 1. if ic(q) < 1 else .85))
            return
        for i in range(bol[duz - 1]): u = .42 + .58 * (i + R.uniform(.2, 1)) / bol[duz - 1]; k = min(int(u * 4), 3); q = P[k] + (P[k + 1] - P[k]) * (u * 4 - k); y = yanal(R, e, R.uniform(.5, 1.0), i * 2.4 + R.uniform(0, 1.2)); y = bir(y + bir(q - m) * .35 + A3(0, .1, 0)); buyut(q, y, L * R.uniform(.58, .75), r * .52, duz + 1)
        buyut(P[-1], bir(e + R.normal(0, .2, 3)), L * .62, r * .6, duz + 1)
    for i in range(kolS): f = i * 2 * math.pi / kolS + R.uniform(-.35, .35); eg = R.uniform(.55, 1.05) if i < kolS - 1 else .12; buyut(P[-1] - A3(0, R.uniform(0, .2) * tac if i else 0, 0), A3(math.cos(f) * math.sin(eg), math.cos(eg), math.sin(f) * math.sin(eg)), ax[0] * R.uniform(.78, .98), r0 * .5, 1)
    return g, m, ax
def cam(tur, H, W):
    g = Agac(tur); R = g.R; P, d = g.egri(A3(0, -.5, 0), A3(.02, 1, .01), H - .3, .24, .035, 0, 12, .2, .02); m = A3(0, 8.6, 0); ax = A3(W / 2, 6, W / 2); yk = 4.6; k = 0
    gov = lambda y: A3(np.interp(y, P[:, 1], P[:, 0]), y, np.interp(y, P[:, 1], P[:, 2]))
    for i in range(7): f = R.uniform(0, 6.28); y = R.uniform(2.2, 4.8); g.egri(gov(y), A3(math.cos(f), -.05, math.sin(f)), R.uniform(.3, .8), .025, .008, 1, 3)  # kuru dal kalıntısı
    while yk < H - .9:
        t = (yk - 4.6) / (H - 5.5); n = 5 if t < .8 else 4; k += 1
        for i in range(n):
            f = i * 6.283 / n + k * .9 + R.uniform(-.3, .3); L = (W / 2 - .25) * (min(1, .72 + t * 1.6) * (1 - t ** 2.4) + .1) * R.uniform(.72, 1.05); Q, e = g.egri(gov(yk + R.uniform(-.15, .15)), A3(math.cos(f), .08 + .5 * t, math.sin(f)), L, .06 * (1 - .6 * t) + .012, .012, 1, 5, .55, .07)
            for u in np.arange(.38, 1.01, .5 / max(L, .5)):
                j = min(int(u * 4), 3); q = Q[j] + (Q[j + 1] - Q[j]) * (u * 4 - j); yn = [bir(e + A3(0, .3, 0))] if u > .9 else [bir(e * .8 + s * np.cross(e, A3(0, 1, 0)) * .9 + A3(0, .25, 0)) for s in (-1, 1)]
                for y in yn: g.yer.append((q, y, 1.)); g.egri(q, y, .4, .012, .006, 2, 2)
        yk += .92 - .28 * t
    [g.yer.append((gov(H - 1.1 + i * .25), bir(A3(R.normal(0, .5), 1, R.normal(0, .5))), .9)) for i in range(5)]; return g, m, ax
def kavak(tur, H, W):
    g = Agac(tur); R = g.R; P, d = g.egri(A3(0, -.5, 0), A3(0, 1, 0), H - .4, .22, .02, 0, 10, .2, .015); m = A3(0, 7.4, 0); ax = A3(W / 2 * .62, 7.6, W / 2 * .62); n = 40
    for i in range(n):
        t = i / n; y = 1.3 + t * (H - 3.2); f = i * 2.4 + R.uniform(-.3, .3); L = (2.9 - 1.6 * t) * R.uniform(.8, 1.1); q0 = A3(np.interp(y, P[:, 1], P[:, 0]), y, np.interp(y, P[:, 1], P[:, 2])); Q, e = g.egri(q0, A3(math.cos(f) * .52, .85, math.sin(f) * .52), L, .045 * (1 - .6 * t) + .008, .008, 1, 5, .9, .05)
        for u in np.linspace(.3, 1, 5): j = min(int(u * 4), 3); g.yer.append((Q[j] + (Q[j + 1] - Q[j]) * (u * 4 - j), bir(e + R.normal(0, .35, 3) + A3(math.cos(f), 0, math.sin(f)) * .35), .8 + .2 * min(1, 3 * (1 - t))))
    g.yer.append((P[-1], A3(0, 1, 0), .8)); return g, m, ax

# ---------------- örgü
def boru(D_, kenar, u_boy):  # dallar: uv.x çevre, uv.y uzunluk (metre / u_boy)
    V, Nn, UV, F = [], [], [], []
    for P, r, duz in D_:
        n = kenar[min(duz, len(kenar) - 1)]
        if not n: continue
        if duz >= 2 and len(P) > 3: P, r = P[[0, 2, -1]] if len(P) > 4 else P[[0, -1]], r[[0, 2, -1]] if len(r) > 4 else r[[0, -1]]
        k0 = len(V); s = 0; m = len(P); tek = max(1, round(r[0] * 2 * math.pi / u_boy)); u = None
        for i in range(m):
            d = bir(P[min(i + 1, m - 1)] - P[max(i - 1, 0)]); u = bir(np.cross(d, A3(0, 0, 1) if abs(d[2]) < .9 else A3(1, 0, 0))) if u is None else bir(u - d * (u @ d)); w = np.cross(d, u); s += np.linalg.norm(P[i] - P[i - 1]) if i else 0
            for j in range(n + 1):
                a = j / n * 2 * math.pi; q = u * math.cos(a) + w * math.sin(a); rr = r[i] * (1.55 + .25 * math.sin(a * 3) if duz == 0 and i == 0 else 1); V.append(P[i] + q * rr); Nn.append(q); UV.append((j / n * tek, s / u_boy))
        for i in range(m - 1):
            for j in range(n): a = k0 + i * (n + 1) + j; F.append((a, a + 1, a + n + 2, a + n + 1))
    return np.array(V), np.array(Nn), np.array(UV), F
def kart(yer, m, ax, boy, R, tur, bukuk, oran=1., buyu=1.):
    """Küme kartı: sapı dalda, ucu yöne bakan, ortadan bükük dörtgen. Renk = kapalılık (taç içinde koyu)"""
    V, Nn, UV, C, F = [], [], [], [], []; sec = [y for i, y in enumerate(yer) if oran >= 1 or (i * oran) % 1 < oran]
    for q, y, k in sec:
        b = boy * k * buyu * R.uniform(.82, 1.15); y = bir(y); yan = bir(np.cross(y, bir(R.normal(0, 1, 3) + A3(0, 1.2, 0)))); on = np.cross(yan, y); c = R.integers(2); a0 = q - y * b * .12; k0 = len(V); f = R.random() < .5
        for t in ((0, .5, 1) if bukuk else (0, 1)):
            for s in ((-1, 0, 1) if bukuk else (-1, 1)):
                p = a0 + y * b * t + yan * b * .5 * s + on * b * (.16 * (1 - abs(s)) + .12 * math.sin(t * math.pi)) * (1 if bukuk else 0); V.append(p); n = bir((p - m) / ax ** 1.5 + A3(0, .22, 0)); Nn.append(bir(n + on * .25 * np.sign(on @ n))); ic = min(1.1, np.linalg.norm((p - m) / ax)); C.append((.5 + .5 * min(1, max(0, (ic - .25) / .7))) * (.86 + .14 * np.clip((p - m)[1] / ax[1] + .4, 0, 1))); UV.append(((c + .5 + (s if f else -s) * .495) / 2, (tur + .005 + t * .99) / 4))
        if bukuk: F += [(k0 + i * 3 + j, k0 + i * 3 + j + 1, k0 + i * 3 + j + 4, k0 + i * 3 + j + 3) for i in range(2) for j in range(2)]
        else: F.append((k0, k0 + 1, k0 + 3, k0 + 2))
    return np.array(V), np.array(Nn), np.array(UV), F, np.array(C)
mats = {'mat': malzeme('mat', .9)}; obs = []
def koy(ad, V, Nn, UV, F, C=None):
    me = bpy.data.meshes.new(ad); b = lambda a: [(p[0], -p[2], p[1]) for p in a]; me.from_pydata(b(V), [], F); me.materials.append(mats['mat']); me.polygons.foreach_set('use_smooth', [True] * len(F)); l = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', l)
    uv = me.uv_layers.new(name='UV'); uv.data.foreach_set('uv', UV[l].astype(np.float32).ravel()); a = me.color_attributes.new('Renk', 'FLOAT_COLOR', 'POINT'); c = np.ones(len(V)) if C is None else C; a.data.foreach_set('color', np.column_stack([c, c, c, np.ones(len(V))]).astype(np.float32).ravel()); me.normals_split_custom_set_from_vertices(b(Nn))
    ob = bpy.data.objects.new(ad, me); bpy.context.scene.collection.objects.link(ob); obs.append(ob)
AG = [genis(0, 9, 7.8, 2.7, .23, 6, (3, 2, 5)), cam(1, 14, 8.4), kavak(2, 15, 4.4), genis(3, 4.6, 4.2, 1.15, .11, 6, (2, 2, 5))]
for k, (g, m, ax) in enumerate(AG):
    boy = (1.25, 1.25, 1.1, .68)[k]; ub = (.55, .7, .5, .35)[k]; R = np.random.default_rng(90 + k); koy(f'yaprak_{k}', *kart(g.yer, m, ax, boy, R, k, True)); koy(f'dal_{k}', *boru(g.dal, (10, 4, 0) if k == 1 else (10, 4, 3) if k == 2 else (10, 6, 4, 3), ub))
    koy(f'yaprak_{k}_u', *kart(g.yer, m, ax, boy, np.random.default_rng(90 + k), k, False, .5, 1.36)); koy(f'dal_{k}_u', *boru(g.dal, (6, 3, 0, 0) if k in (0, 3) else (6, 0, 0), ub))
    P = np.vstack([y[0] for y in g.yer]); print('AGAC', k, 'kart', len(g.yer), {o.name: ucgen([o]) for o in obs[-4:]}, 'kutu', P.min(0).round(1), P.max(0).round(1))
disa('agac', obs, **dict(export_texcoords=True, export_normals=True))
