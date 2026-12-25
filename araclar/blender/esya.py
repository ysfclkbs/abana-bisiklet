# Sokak, sahil ve meydan eşyaları (public/model/esya.glb). Her eşyanın yakın hâli ve sade uzak eşi (_u) vardır.
#   blender -b --factory-startup --python araclar/blender/esya.py [-- --resim <klasör>]
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
temiz(); obs = []; pi = math.pi
def yaz(ad, f, golge=.3, **k):
    """f(y): y=True yakın, False uzak hâli kurar"""
    obs.append(parca(ad, f(True), golge, **k)); obs.append(parca(ad + '_u', f(False), golge, isin=12, **{q: v for q, v in k.items() if q != 'isin'}))
def halka(o, m, R, r, c, mat, n=20, k=8, eksen='y', a0=0, a1=2 * pi):
    a = np.linspace(a0, a1, n + 1); kap = abs(a1 - a0 - 2 * pi) < 1e-6; a = a[:-1] if kap else a
    P = [{'y': (math.sin(t) * R, 0, math.cos(t) * R), 'x': (0, math.sin(t) * R, math.cos(t) * R), 'z': (math.cos(t) * R, math.sin(t) * R, 0)}[eksen] for t in a]; return o.tup(np.array(P) + A(*m), r, c, mat, k, kapali=kap)
GALV, GRI, DEMIR = '#9aa3a6', '#7d868a', '#1d1f22'

# ---------------- sokak
def lamba(y):
    o = Orgu(); n = 12 if y else 5
    o.torna([(0, -.05), (.2, -.05), (.2, .02), (.13, .05), (.1, .1), (.1, 1.05), (.086, 1.12), (.078, 1.12), (.05, 6.2), (.04, 6.2)] if y else [(.13, -.05), (.1, 1.1), (.05, 6.2)], GALV, 'm.45', n, 'y')
    o.tup(egri([(0, 6.0, 0), (0, 6.55, 0), (.22, 6.92, 0), (.75, 7.06, 0), (1.32, 7.1, 0)], 11 if y else 4), .036, GALV, 'm.45', 8 if y else 4)
    if y:
        for a in range(4): o.cubuk((math.cos(a * pi / 2 + .78) * .15, .0, math.sin(a * pi / 2 + .78) * .15), (math.cos(a * pi / 2 + .78) * .15, .06, math.sin(a * pi / 2 + .78) * .15), .014, GRI, 'm.5', 6)
        o.kutu((0, .72, .1), (.1, .34, .012), '#878f93', 'm.5', .004); o.kutu((.0, .72, .108), (.02, .02, .01), '#444444', 'm.5', .002)
        g = Orgu(); g.kure((0, 0, 0), (.36, .1, .15), '#a9b0b2', 'm.4', 18, 10); V = g.v[0]; V[:, 1] = np.maximum(V[:, 1], -.03); o.birles(g, kay=A(1.62, 7.1, 0)); o.kutu((1.66, 7.065, 0), (.44, .03, .2), '#f7f0d6', 'd.15', .012); o.kutu((1.29, 7.1, 0), (.12, .09, .1), GRI, 'm.5', .02)
    else: o.kutu((1.6, 7.09, 0), (.68, .12, .25), '#a9b0b2', 'm.4', 0)
    return o
yaz('lamba', lamba)
def tabela(y):
    o = Orgu(); o.cubuk((0, -.05, 0), (0, 2.86, 0), .03, GALV, 'm.4', 12 if y else 4)
    if y: o.kure((0, 2.86, 0), .032, GALV, 'm.4', 12, 6); o.torna([(0, 0), (.075, 0), (.07, .03), (.031, .06)], GRI, 'm.5', 14, 'y'); [halka(o, (0, h, 0), .031, .007, '#6d7579', 'm.5', 12, 6) for h in (2.59, 2.71)]
    return o
yaz('tabela', tabela)
def bank(ahsap, boya):
    def f(y):
        o = Orgu(); r = .012 if y else 0; R = random.Random(3)
        ton = lambda: renk(ahsap) * R.uniform(.82, 1.12)
        for z in ((-.19, -.07, .05, .17) if y else (-.02,)): o.kutu((0, .455, z), (1.72, .034, .1 if y else .44), ton(), 'd.62', r)
        for h, z in (((.6, -.282), (.73, -.312), (.86, -.345)) if y else ((.73, -.31),)): o.kutu((0, h, z), (1.72, .1 if y else .34, .03), ton(), 'd.62', r, don('x', -.24))
        for s in (-1, 1):
            if y:
                x = s * .72; b = lambda p, w, c=8: o.tup(egri([(x, *q) for q in p], c), w, boya, 'm.45', 8, yassi=(1, .72))
                b([(0, .26), (.2, .2), (.42, .2)], .021); b([(0, -.36), (.2, -.27), (.42, -.235), (.68, -.29), (.95, -.362)], .021, 10); b([(.43, .22), (.425, 0), (.43, -.24)], .02, 5)
                b([(.42, .2), (.56, .235), (.655, .2), (.66, .02), (.64, -.27)], .016, 10); b([(.2, .2), (.27, 0), (.2, -.27)], .013, 7); halka(o, (x, .34, -.02), .055, .009, boya, 'm.45', 14, 6, 'x')
                for z in (.26, -.36): o.kutu((x, .008, z), (.07, .016, .1), boya, 'm.5', .004)
                for z in (-.19, -.07, .05, .17): o.kure((x, .474, z), (.011, .005, .011), '#8d9093', 'm.4', 6, 4)
            else: o.kutu((s * .72, .22, -.02), (.05, .44, .44), boya, 'm.5', 0); o.kutu((s * .72, .68, -.3), (.05, .5, .05), boya, 'm.5', 0, don('x', -.24))
        return o
    return f
yaz('bank', bank('#8a5b34', '#2b2f31')); yaz('bankmey', bank('#7f3d22', '#17191b')); yaz('bankkoy', bank('#7b3f28', '#1c1e20'))
def direk(y):  # 9 m; oyunda boya göre y'de uzatılır
    o = Orgu(); o.torna([(0, 0), (.16, 0), (.16, .03), (.1, .06), (.085, .1), (.078, 1.2), (.045, 8.9), (.02, 8.93)] if y else [(.085, 0), (.045, 8.93)], '#e2e4e4', 'm.35', 14 if y else 5, 'y')
    if y: o.kure((0, 8.98, 0), .075, '#d9b34a', 'm.25', 14, 9); o.cubuk((.07, 1.0, .03), (.055, 8.85, .02), .006, '#f0efe8', 'd.8', 5); o.kutu((.09, 1.05, .02), (.03, .14, .03), GRI, 'm.4', .006); o.kutu((0, 8.8, 0), (.13, .05, .05), GRI, 'm.4', .01)
    return o
yaz('direk', direk)

# ---------------- sahil
def tente_koni(o, R, y0, h, n, c, mat, sark=.1, gobek=.12, alt=True, kat=5, sacak=0, c2=None):
    """Dilimleri kaburgalar arasında sarkan şemsiye kumaşı; c2: bir atlayan dilim rengi"""
    for i in range(n):
        V, F = [], []; m = 4
        for k in range(kat + 1):
            t = k / kat; r = R * t + .02
            for j in range(m + 1):
                a = (i + j / m) / n * 2 * pi; ic = math.sin(j / m * pi); V.append((math.sin(a) * r * (1 - .035 * ic * t), y0 + h * (1 - t) + gobek * math.sin(t * pi) * h - sark * ic * t * t * h, math.cos(a) * r * (1 - .035 * ic * t)))
        if sacak:
            for j in range(m + 1): q = V[kat * (m + 1) + j]; V.append((q[0] * 1.005, q[1] - sacak * (1 - .25 * abs(math.sin(j / m * pi * 2))), q[2] * 1.005))
        T = kat + (1 if sacak else 0)
        for k in range(T):
            for j in range(m): p = k * (m + 1) + j; F.append((p, p + m + 1, p + m + 2, p + 1))
        q = c2 if c2 is not None and i % 2 else c; o.ekle(V, F, q, mat)
        if alt: o.ekle(np.array(V) * A(.988, 1, .988) - A(0, .012, 0), [f[::-1] for f in F], renk(q) * .72 if isinstance(q, str) else A(*q) * .72, mat)
def psemsiye(y):
    o = Orgu(); o.cubuk((0, -.1, 0), (0, 2.42, 0), .021, '#eceae4', 'm.3', 10 if y else 4); tente_koni(o, 1.45, 1.92, .52, 10 if y else 8, '#ffffff', 't.85', .22, .16, True, 5 if y else 2, .1 if y else 0, None if not y else (.86, .85, .82))
    if y:
        o.kure((0, 2.5, 0), (.035, .05, .035), '#f4f2ec', 'd.4', 10, 6)
        for i in range(10): a = i / 10 * 2 * pi; u = A(math.sin(a), 0, math.cos(a)); o.tup([u * .03 + A(0, 2.4, 0), u * .75 + A(0, 2.21, 0), u * 1.42 + A(0, 1.895, 0)], .006, '#c9ccce', 'm.4', 5)
        o.torna([(0, 0), (.13, 0), (.13, .06), (.05, .1), (.024, .1)], '#dcdad2', 'd.8', 16, 'y')
    return o
yaz('psemsiye', psemsiye)
def sezlong(y):
    o = Orgu(); B0, B1 = '#f3f1ea', '#dcd9cf'; sirt = don('x', .62)
    n, m = (9, 6) if y else (1, 1)
    for i in range(n): z = -.28 + (i + .5) * 1.22 / n; o.kutu((0, .33, z), (.56, .022, 1.22 / n - (.02 if y else 0)), B0, 'd.5', .006 if y else 0)
    for i in range(m): u = (i + .5) * .74 / m; p = A(0, .33, -.29) + sirt @ A(0, 0, -u); o.kutu(p, (.56, .022, .74 / m - (.02 if y else 0)), B0, 'd.5', .006 if y else 0, sirt)
    for s in (-1, 1):
        x = s * .3; e = A(x, .33, -.29) + sirt @ A(0, 0, -.76)
        if y: o.tup(egri([(x, .3, .98), (x, .335, .9), (x, .335, .3), (x, .335, -.29)], 8), .02, B0, 'd.45', 8); o.tup([(x, .335, -.29), e], .02, B0, 'd.45', 8); o.tup(egri([(x, .33, .78), (x * 1.06, .2, .84), (x * 1.1, 0, .86)], 5), [.02, .02, .022, .024, .026], B1, 'd.45', 8); o.tup(egri([(x, .33, -.12), (x * 1.06, .2, -.2), (x * 1.1, 0, -.24)], 5), [.02, .02, .022, .024, .026], B1, 'd.45', 8); o.tup(egri([(x, .335, .35), (x * 1.12, .5, .28), (x * 1.12, .53, .05), (x * 1.05, .5, -.36)], 9), .017, B0, 'd.45', 8)
        else: o.kutu((x, .17, .8), (.04, .34, .04), B1, 'd.5', 0); o.kutu((x, .17, -.18), (.04, .34, .04), B1, 'd.5', 0)
    return o
yaz('sezlong', sezlong, .2)

# ---------------- meydan
def saksi(y):  # altıgen, ağzı geniş beton
    o = Orgu(); C = '#e6e3da'; pr = [(.34, 0), (.4, .02), (.43, .06), (.585, .44), (.62, .455), (.62, .56), (.6, .575), (.53, .575), (.52, .5)] if y else [(.4, 0), (.6, .57), (.53, .57)]
    for (r0, h0), (r1, h1) in zip(pr, pr[1:]): V = [(math.sin(k * pi / 3) * r, h, math.cos(k * pi / 3) * r) for r, h in ((r0, h0), (r1, h1)) for k in range(6)]; o.ekle(V, [(k, (k + 1) % 6, 6 + (k + 1) % 6, 6 + k) for k in range(6)], C, 'd.85')
    o.ekle([(math.sin(k * pi / 3) * .53, .515, math.cos(k * pi / 3) * .53) for k in range(6)], [tuple(range(6))], '#4a382a', 'd.95'); return o
yaz('saksi', saksi, .35, keskin=25)
def kurelamba(y):  # beyaz direk, beyaz küre
    o = Orgu(); n = 14 if y else 5; o.torna([(0, 0), (.15, 0), (.15, .03), (.085, .06), (.07, .12), (.062, .7), (.05, .74), (.042, 3.25), (.06, 3.27), (.08, 3.33), (.1, 3.36), (.1, 3.4)] if y else [(.08, 0), (.045, 3.3), (.1, 3.38)], '#e9e9e6', 'd.4', n, 'y'); o.kure((0, 3.62, 0), .265, '#fbfaf2', 'd.18', 22 if y else 7, 14 if y else 5)
    if y: halka(o, (0, 3.39, 0), .1, .014, '#2a2c2e', 'm.4', 18, 6); [o.kutu((math.cos(a) * .12, .035, math.sin(a) * .12), (.02, .02, .02), GRI, 'm.4', .003) for a in (0, pi / 2, pi, -pi / 2)]
    return o
yaz('kurelamba', kurelamba)
def uclamba(y):
    o = Orgu(); o.torna([(0, 0), (.22, 0), (.22, .03), (.13, .05), (.125, 1.0), (.1, 1.06), (.06, 8.1), (.085, 8.12), (.085, 8.25), (0, 8.3)] if y else [(.13, 0), (.06, 8.25)], GALV, 'm.45', 14 if y else 5, 'y')
    for i in range(3):
        a = i * 2 * pi / 3; u = A(math.sin(a), 0, math.cos(a)); o.tup(egri([u * .04 + A(0, 8.18, 0), u * .5 + A(0, 8.22, 0), u * 1.05 + A(0, 8.48, 0), u * 1.3 + A(0, 8.62, 0)], 8 if y else 3), .028, GALV, 'm.45', 8 if y else 4); M = yonelt(u * .92 + A(0, -.42, 0))
        if y: o.kutu(u * 1.42 + A(0, 8.62, 0), (.34, .26, .13), '#6f777b', 'm.45', .03, M); o.kutu(u * 1.42 + A(0, 8.62, 0) + M @ A(0, 0, .068), (.29, .21, .012), '#f2f3ee', 'd.1', .004, M); [o.kutu(u * 1.42 + A(0, 8.62, 0) + M @ A(k * .06, 0, -.075), (.008, .2, .03), '#5d6468', 'm.5', 0, M) for k in range(-2, 3)]
        else: o.kutu(u * 1.42 + A(0, 8.62, 0), (.34, .26, .13), '#a0a6a8', 'm.45', 0, M)
    return o
yaz('uclamba', uclamba)
def masa(y):  # yuvarlak plastik masa
    o = Orgu(); n = 28 if y else 10; o.torna([(0, .7), (.42, .7), (.445, .69), (.455, .7), (.455, .735), (.44, .75), (.425, .745), (0, .745)] if y else [(0, .7), (.45, .7), (.45, .745), (0, .745)], '#f1efe8', 'd.4', n, 'y')
    for i in range(4):
        a = i * pi / 2 + pi / 4; u = A(math.sin(a), 0, math.cos(a))
        if y: o.tup(egri([u * .3 + A(0, .705, 0), u * .33 + A(0, .4, 0), u * .4 + A(0, 0, 0)], 6), [.034, .03, .028, .026, .026, .03], '#eceae3', 'd.45', 8, yassi=(1, .55))
        else: o.cubuk(u * .3 + A(0, .7, 0), u * .4, .025, '#eceae3', 'd.45', 4)
    if y: o.torna([(.033, .69), (.04, .69), (.04, .75), (.0, .75)], '#d5d2c9', 'd.5', 12, 'y')
    return o
yaz('masa', masa, .25)
def sandalye(y):  # tek parça plastik koltuk; ön z+
    o = Orgu(); C, K = '#2a63b6', '#245596'
    if not y: o.kutu((0, .44, 0), (.46, .04, .44), C, 'd.4', 0); o.kutu((0, .66, -.23), (.44, .42, .035), C, 'd.4', 0, don('x', -.16)); [o.kutu((a * .21, .22, b * .19), (.04, .44, .04), K, 'd.45', 0) for a in (-1, 1) for b in (-1, 1)]; return o
    # oturak + sırt tek kabuk: z boyunca kesitler
    yol = egri([(.435, .25), (.45, .2), (.435, .05), (.425, -.1), (.45, -.19), (.56, -.235), (.72, -.27), (.88, -.31), (.915, -.325)], 17); V, F = [], []; m = 8
    for i, (h, z) in enumerate(yol):
        t = i / 16; g = .235 - .02 * max(0, t - .55) - (.07 * max(0, t - .86) / .14 if t > .86 else 0)
        for j in range(m + 1): s = j / m * 2 - 1; cuk = (.018 * (1 - s * s) if t < .45 else 0); ark = .035 * s * s if t > .5 else 0; V.append((s * g, h - cuk + (.014 * s * s if t < .45 else 0) - (.02 * s * s if t > .9 else 0), z + ark))
    for i in range(16):
        for j in range(m):
            if 9 <= i <= 13 and j in (2, 4, 5) and False: continue
            a = i * (m + 1) + j; F.append((a, a + 1, a + m + 2, a + m + 1))
    V = np.array(V); o.ekle(V, F, C, 'd.38'); Nn = np.array([(0, .014, 0) if i < 9 else (0, .004, .014) for i in range(17) for _ in range(m + 1)]); o.ekle(V - Nn, [f[::-1] for f in F], renk(C) * .8, 'd.45')
    for s in (-1, 1):
        o.tup(egri([(s * .225, .44, .2), (s * .235, .24, .215), (s * .255, 0, .24)], 5), [.026, .024, .022, .021, .024], K, 'd.42', 8, yassi=(1, .7)); o.tup(egri([(s * .215, .46, -.2), (s * .225, .24, -.235), (s * .245, 0, -.29)], 5), [.026, .024, .022, .021, .024], K, 'd.42', 8, yassi=(1, .7))
        o.tup(egri([(s * .228, .44, .2), (s * .262, .6, .2), (s * .268, .655, .13), (s * .262, .66, -.08), (s * .23, .69, -.25)], 11), .019, C, 'd.38', 8, yassi=(.6, 1.35), yukari=(0, 1, .001))
    return o
yaz('sandalye', sandalye, .22)
def bsemsiye(y):
    o = Orgu(); o.cubuk((0, 0, 0), (0, 2.72, 0), .026, '#e4e2dc', 'm.4', 10 if y else 4); tente_koni(o, 1.75, 2.18, .56, 8, '#f3f1ea', 'd.88', .13, .05, True, 5 if y else 2, .16 if y else 0)
    if y:
        o.torna([(0, 0), (.27, 0), (.28, .03), (.27, .09), (.06, .13), (.045, .32), (.03, .33)], '#d9d6cc', 'd.8', 18, 'y'); o.kure((0, 2.77, 0), .035, '#d9d6cc', 'd.5', 10, 6); o.torna([(.027, 1.95), (.05, 1.96), (.05, 2.02), (.027, 2.03)], '#c9c6bd', 'd.5', 10, 'y')
        for i in range(8): a = i / 8 * 2 * pi; u = A(math.sin(a), 0, math.cos(a)); o.tup([u * .03 + A(0, 2.69, 0), u * .9 + A(0, 2.44, 0), u * 1.72 + A(0, 2.165, 0)], .009, '#b98a58', 'd.6', 5); o.cubuk(u * .045 + A(0, 1.99, 0), u * .85 + A(0, 2.43, 0), .008, '#b98a58', 'd.6', 5)
    return o
yaz('bsemsiye', bsemsiye)
def bordur(y):
    o = Orgu(); o.kutu((0, 0, 0), (.17, .34, .885), '#ffffff', 't.7', .022 if y else 0, seg=2 if y else 1); return o
yaz('bordur', bordur, 0)

# ---------------- küçük meydan
def kova(y):
    o = Orgu(); n = 14 if y else 7
    for i in range(n): f = i / n * 2 * pi; o.kutu((math.sin(f) * .215, .48, math.cos(f) * .215), (.086 if y else .2, .56, .022), renk('#7a4129' if i % 2 else '#8d5034') * (.9 + .2 * (i * 7 % 5) / 5), 'd.65', .005 if y else 0, don('y', f))
    for h in (.24, .74): halka(o, (0, h, 0), .232, .012, DEMIR, 'm.45', 24 if y else 7, 6 if y else 3)
    o.torna([(0, .22), (.19, .22), (.2, .73), (.17, .74), (.165, .3), (0, .28)] if y else [(0, .22), (.2, .22), (.2, .7), (0, .6)], '#2a2c2e', 'm.5', 16 if y else 7, 'y')
    for s in (-1, 1): o.kutu((s * .262, .5, 0), (.034, 1.0, .034), DEMIR, 'm.45', .006 if y else 0)
    o.kutu((0, 1.0, 0), (.56, .034, .034), DEMIR, 'm.45', .006 if y else 0)
    if y: [o.kutu((s * .262, .008, 0), (.09, .016, .12), DEMIR, 'm.5', .004) for s in (-1, 1)]; [o.cubuk((s * .25, .56, 0), (s * .215, .56, 0), .014, '#555a5e', 'm.4', 8) for s in (-1, 1)]
    return o
yaz('kova', kova)
def koylamba(y):  # açık sarı gövde, tepesi tabak biçimli
    o = Orgu(); n = 18 if y else 6; K = '#2c3036'
    o.torna([(0, 0), (.15, 0), (.15, .04), (.135, .3), (.11, .33), (.1, .34), (.086, 2.66), (.1, 2.68), (.1, 2.76), (.066, 2.8), (.055, 3.68), (.1, 3.7), (.16, 3.76), (.1, 3.79), (0, 3.8)] if y else [(.14, 0), (.09, 2.7), (.055, 3.7), (.1, 3.78)], '#d8c08a', 'd.5', n, 'y')
    C = o.c[0]; h = o.v[0][:, 1]; C[h < .335] = renk('#5b6a7c'); C[h > 2.67] = renk('#55647a'); C[h > 3.69] = renk(K)
    o.torna([(.48, 4.46), (.62, 4.47), (.66, 4.5), (.64, 4.53), (.2, 4.6), (.05, 4.64), (0, 4.65)] if y else [(.6, 4.47), (.6, 4.53), (0, 4.62)], K, 'm.4', 30 if y else 9, 'y'); o.torna([(0, 4.42), (.3, 4.42), (.34, 4.44), (.48, 4.47)][:: 1], '#f3efdc', 'd.15', 24 if y else 8, 'y')
    if y: halka(o, (0, 4.42, 0), .62, .022, K, 'm.4', 36, 8)
    for i in range(4): f = i * pi / 2 + .5; u = A(math.sin(f), 0, math.cos(f)); o.tup(egri([u * .08 + A(0, 3.76, 0), u * .38 + A(0, 3.86, 0), u * .58 + A(0, 4.1, 0), u * .62 + A(0, 4.44, 0)], 9 if y else 3), .018, K, 'm.4', 7 if y else 3)
    return o
yaz('koylamba', koylamba)
def duba(y):
    o = Orgu(); n = 18 if y else 6; o.torna([(0, 0), (.15, 0), (.155, .02), (.14, .045), (.075, .07), (.06, .1), (.055, .33), (.058, .335), (.056, .41), (.053, .415), (.051, .52), (.054, .525), (.052, .6), (.048, .605), (.046, .72), (.036, .75), (0, .76)] if y else [(.14, 0), (.055, .1), (.045, .74), (0, .76)], '#e2521c', 'd.45', n, 'y')
    C, h = o.c[0], o.v[0][:, 1]
    if y: C[((h > .333) & (h < .412)) | ((h > .523) & (h < .602))] = renk('#f1efe8')
    return o
yaz('duba', duba)
def isaretdirek(y):
    o = Orgu(); o.cubuk((0, -.05, 0), (0, 3.05, 0), .034, '#a9adaf', 'm.4', 12 if y else 4)
    if y: o.kure((0, 3.05, 0), .036, '#a9adaf', 'm.4', 12, 6); o.torna([(0, 0), (.09, 0), (.08, .03), (.036, .07)], GRI, 'm.5', 14, 'y')
    # arkası gri, önü beyaz çerçeveli mavi yuvarlak levha
    if y: o.torna([(0, .036), (.3, .036), (.305, .042), (.3, .05), (0, .05)], '#8d9396', 'm.5', 28, 'z', (0, 2.7, 0)); o.torna([(0, .053), (.292, .053), (.292, .05)][::-1], '#f3f3ef', 'd.35', 28, 'z', (0, 2.7, 0)); o.torna([(.262, .054), (0, .055)], '#1d4fa3', 'd.35', 28, 'z', (0, 2.7, 0)); o.levha([(0, .16), (.11, .04), (.035, .04), (.035, -.15), (-.035, -.15), (-.035, .04), (-.11, .04)], 0, .003, '#f3f3ef', 'd.35'); V = o.v[-1]; o.v[-1] = np.column_stack([V[:, 2], V[:, 1] + 2.7, .056 + V[:, 0]]); o.f[-9:] = [f[::-1] for f in o.f[-9:]]
    else: o.torna([(0, .04), (.3, .04), (.3, .055), (0, .055)], '#2a58a3', 'd.4', 10, 'z', (0, 2.7, 0))
    return o
yaz('isaretdirek', isaretdirek)

# ---------------- dalgakıran kayaları: düzlemlerle yontulmuş
def kaya(t):
    def f(y):
        import bmesh; R = random.Random(70 + t); bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=3 if y else 1, radius=1)
        yn = [(birim(A(R.gauss(0, 1), R.gauss(0, 1), R.gauss(0, 1))), R.uniform(.5, .8)) for _ in range(11 + t)]; V = []
        for v in bm.verts:
            p = A(*v.co)
            for n, d in yn:
                k = p @ n
                if k > d: p = p - n * (k - d)
            q = p * A(1.02, .78, .92); V.append(q + (birim(p) * (0.012 * math.sin(p[0] * 13 + p[1] * 9 + t) * math.cos(p[2] * 11 - p[1] * 7)) if y else 0))
        F = [tuple(v.index for v in p.verts) for p in bm.faces]; bm.free(); V = np.array(V)
        if y: V, F = sadelestir(V, F, 190)
        c = np.array([np.clip(.92 + .22 * v[1] + .1 * math.sin(v[0] * 5 + v[2] * 7), .6, 1.15) for v in V])[:, None] * A(1, 1, 1); return Orgu().ekle(V, F, c, 't.95')
    return f
for t in range(3): yaz(f'kaya{t}', kaya(t), 0, keskin=14)

# ---------------- mendirek feneri: kırmızı beyaz kuşaklı kule
def fener(y):
    o = Orgu(); n = 28 if y else 10; K, W = '#c3222c', '#f1efe8'
    o.torna([(0, -1), (1.9, -1), (1.86, .9), (1.8, 1.0), (1.62, 1.04)] if y else [(1.9, -1), (1.8, 1.0), (1.2, 1.04)], '#cfcbc0', 'd.9', n, 'y')
    kat = [(1.18, 1.04), (1.02, 2.6), (.9, 4.0), (.79, 5.3), (.72, 6.15)]
    for i, (a, b) in enumerate(zip(kat, kat[1:])): o.torna([a, b], W if i % 2 else K, 'd.55', n, 'y')
    o.torna([(.72, 6.15), (.8, 6.2), (1.1, 6.32), (1.12, 6.36), (1.12, 6.44), (.55, 6.46)] if y else [(.72, 6.15), (1.12, 6.4), (.5, 6.46)], W, 'd.6', n, 'y')
    o.torna([(.5, 6.45), (.5, 6.75)], K, 'd.5', n, 'y'); o.torna([(.46, 6.75), (.46, 7.45)], '#cfe0dc', 'd.05', 16 if y else 8, 'y'); o.torna([(.47, 7.44), (.62, 7.46), (.62, 7.52), (.4, 7.8), (.12, 7.95), (.1, 8.05), (0, 8.06)] if y else [(.6, 7.45), (0, 8.0)], K, 'd.45', n, 'y')
    if y:
        for i in range(16): a = i / 16 * 2 * pi; u = A(math.sin(a), 0, math.cos(a)); o.cubuk(u * 1.05 + A(0, 6.42, 0), u * 1.05 + A(0, 7.18, 0), .014, W, 'm.4', 6)
        for h in (6.72, 6.95, 7.18): halka(o, (0, h, 0), 1.05, .016, W, 'm.4', 40, 6)
        for i in range(8): a = i / 8 * 2 * pi; u = A(math.sin(a), 0, math.cos(a)); o.cubuk(u * .475 + A(0, 6.75, 0), u * .475 + A(0, 7.45, 0), .016, K, 'm.4', 6)
        o.kure((0, 7.08, 0), (.17, .24, .17), '#fff2c0', 'd.1', 14, 10); o.cubuk((0, 8.0, 0), (0, 8.7, 0), .015, GRI, 'm.4', 6)
        o.kutu((0, 1.98, 1.03), (.78, 1.94, .34), '#d9d5c9', 'd.8', .03); o.kutu((0, 1.93, 1.18), (.62, 1.7, .08), '#2f4d6b', 'd.5', .015); o.kutu((.22, 1.9, 1.23), (.03, .12, .03), '#c9ccce', 'm.3', .005); [o.kutu((0, .2 + .27 * i, 2.32 - .27 * i), (1.0, .27, .27 + .02), '#c9c5ba', 'd.9', .01) for i in range(4)]; o.kutu((0, .5, 1.6), (1.0, 1.08, .55), '#c9c5ba', 'd.9', .01)
        for h, a, r in ((3.3, .0, .965), (4.75, pi / 2, .84), (4.75, -pi / 2, .84)): u = A(math.sin(a), 0, math.cos(a)); M = don('y', a); o.kutu(u * (r - .02) + A(0, h, 0), (.42, .62, .1), '#e9e6dc', 'd.7', .02, M); o.kutu(u * (r + .012) + A(0, h, 0), (.3, .5, .07), '#20303a', 'd.1', .01, M)
    return o
yaz('fener', fener, .6)
print({o.name: ucgen([o]) for o in obs}); disa('esya', obs, True)
if '--resim' in sys.argv:
    d = sys.argv[sys.argv.index('--resim') + 1]; yk = [o for o in obs if not o.name.endswith('_u')]; g = {o.name: o for o in yk}
    def diz(ad, l, ara, goz, bak, **k):
        for i, n in enumerate(l): g[n].location.x = (i - (len(l) - 1) / 2) * ara
        goruntu(f'{d}/{ad}.png', [g[n] for n in l], goz, bak, **k)
    diz('e1', ['bank', 'bankmey', 'sezlong', 'masa', 'sandalye', 'kova', 'saksi', 'duba'], 1.75, (3, 3.2, 10), (0, .35, 0), en=1500, boy=560, mercek=48)
    diz('e2', ['sandalye', 'masa', 'bank'], 1.4, (1.6, 1.5, 3.4), (0, .45, 0), en=1400, boy=800, mercek=52)
    diz('e3', ['lamba', 'uclamba', 'direk', 'fener'], 4, (4, 5, 22), (0, 4.4, 0), en=1300, boy=900, mercek=48)
    diz('e4', ['psemsiye', 'bsemsiye', 'kurelamba', 'koylamba', 'isaretdirek', 'tabela'], 2.9, (2, 2.6, 13), (0, 2, 0), en=1500, boy=600, mercek=36)
    diz('e5', ['kaya0', 'kaya1', 'kaya2'], 2.2, (1, 2.2, 6), (0, .1, 0), en=1200, boy=600, mercek=50)
