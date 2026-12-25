# Hasan Doğan Meydanı ve küçük meydandaki yapılar: public/model/meydan.glb
#   blender -b --factory-startup --python araclar/blender/meydan.py [-- --resim <klasör>]
# Heykel, kaide, top, havuz ve konak maketi 2005 tarihli meydan fotoğraflarındaki oranlara göre kuruldu.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
temiz(); obs = []; pi = math.pi; HIZ = '--hizli' in sys.argv
def yaz(ad, o, golge=.4, u=None, isin=20, **k): obs.append(parca(ad, o, golge, isin=isin, **k)); (obs.append(parca(ad + '_u', u, golge, isin=10, **k)) if u else None)
def halka(o, m, R, r, c, mat, n=24, k=8, eksen='y', a0=0, a1=2 * pi, ez=(1, 1)):
    a = np.linspace(a0, a1, n + 1); kap = abs(a1 - a0 - 2 * pi) < 1e-6; a = a[:-1] if kap else a
    P = [{'y': (math.sin(t) * R * ez[0], 0, math.cos(t) * R * ez[1]), 'x': (0, math.sin(t) * R * ez[1], math.cos(t) * R * ez[0]), 'z': (math.cos(t) * R * ez[0], math.sin(t) * R * ez[1], 0)}[eksen] for t in a]; return o.tup(np.array(P) + A(*m), r, c, mat, k, kapali=kap)
def yer(o, q, p, ry=0, s=1): return o.birles(q, don('y', ry) * s, A(*p))

# ---------------- Atatürk Heykeli: kalpaklı, üniformalı, sağ el göğüs altında, sol el bastonda; z+ yönüne bakar. Tunç
def heykel(h, hedef):
    a = Alan((-.62, -.02, -.5), (.62, 2.42, .5), h); Y = a.Y; k = a.kon; d = None
    def ekle(q, y=.02):
        nonlocal d; d = q if d is None else yum(d, q, y)
    # bacaklar: s=+1 sol (hafif önde), çizme + şişkin külot pantolon
    for s, on in ((1, .07), (-1, -.03)):
        x = s * .125; ekle(k((x * 1.12, .06, on - .02), (x * 1.2, .055, on + .17), .058, .05, ((0, 1, 0), .8)), .03); ekle(k((x * 1.1, .05, on - .05), (x * 1.1, .2, on - .02), .06, .062)); ekle(k((x * 1.1, .2, on - .02), (x * 1.08, .44, on - .015), .066, .086), .03); ekle(k((x * 1.08, .44, on - .015), (x, .64, on), .086, .074), .03)
        ekle(np.minimum(a.elips((x * 1.08, .655, on), (.088, .03, .092)), 9), .012); ekle(a.elips((x * 1.02, .73, on + .025), (.075, .075, .08)), .04)
        ekle(k((x, .74, on + .01), (s * .125, .95, .01), .09, .13), .05); ekle(a.elips((s * .165, .98, 0), (.115, .2, .14)), .06); ekle(k((s * .11, 1.0, 0), (s * .1, 1.2, 0), .14, .15), .05)
        for hy in (.13, .17, .22): d = oyuk(d, a.elips((x * 1.1, hy, on + .06), (.08, .006, .03)), .008)
    # ceket: göğüs, bel, etek
    g = a.elips((0, 1.83, -.005), (.245, .24, .165)); g = yum(g, a.elips((0, 1.58, 0), (.205, .24, .15)), .08); g = yum(g, k((-.19, 1.96, -.01), (.19, 1.96, -.01), .095, .095), .07); et = np.maximum(np.maximum(a.elips((0, 1.14, 0), (.3, .55, .215)), a.duz((0, 1.09, 0), (0, -1, 0))), a.duz((0, 1.5, 0), (0, 1, 0)))
    for ang in np.linspace(0, 2 * pi, 11)[:-1]: et = oyuk(et, k((math.sin(ang) * .33, 1.05, math.cos(ang) * .24), (math.sin(ang) * .22, 1.42, math.cos(ang) * .17), .022, .004), .03)
    et = oyuk(et, a.kutu((0, 1.22, .22), (.004, .16, .06), .002), .012); d = yum(d, et, .012); d = yum(d, g, .02)
    # kumaş kıvrımları, sonra yüzeye oturan kemer, çapraz kayış, cep ve yaka
    d = d + (.0035 * np.sin(Y * 46 + a.X * 14 + 2 * np.sin(a.X * 9)) * np.clip((1.75 - Y) * 5, 0, 1) * np.clip((Y - .66) * 8, 0, 1)).astype(np.float32); t0 = d.copy(); on = np.where(a.Z > .02, -9, 9)
    def bant(m, kal, y=.004): return np.maximum(t0 - kal, m).astype(np.float32)
    kut = lambda x, y, w, h_, q=0: np.maximum(np.maximum(np.abs((a.X - x) * math.cos(q) + (Y - y) * math.sin(q)) - w, np.abs(-(a.X - x) * math.sin(q) + (Y - y) * math.cos(q)) - h_), on)
    d = np.minimum(d, bant(np.abs(Y - 1.455) - .03, .015)); d = np.minimum(d, bant(kut(0, 1.455, .04, .037), .026)); q_ = np.maximum(np.abs((a.X - .015) * .84 - (Y - 1.71) * .54) - .019, np.maximum(1.46 - Y, Y - 2.0)); d = np.minimum(d, bant(np.maximum(q_, on), .013))
    for s in (-1, 1):
        d = np.minimum(d, bant(kut(s * .125, 1.765, .056, .066), .011)); d = np.minimum(d, bant(kut(s * .125, 1.822, .06, .019), .019)); d = np.minimum(d, bant(kut(s * .165, 1.25, .062, .08), .011)); d = np.minimum(d, bant(kut(s * .165, 1.325, .066, .018), .019)); d = np.minimum(d, a.kutu((s * .235, 2.035, -.005), (.055, .009, .036), .006, don('z', s * -.32)))
    for y in (1.53, 1.62, 1.71, 1.8, 1.89, 1.97): d = np.minimum(d, np.maximum(t0 - .014, np.maximum(np.sqrt((a.X - .004) ** 2 + (Y - y) ** 2) - .013, on)).astype(np.float32))
    d = oyuk(d, np.maximum(np.maximum(np.abs(a.X - .024) - .003, np.abs(Y - 1.74) - .25), on).astype(np.float32), .006)
    yk = np.maximum(np.maximum(k((0, 2.0, -.012), (0, 2.14, .0), .098, .083), a.duz((0, 2.125, 0), (0, 1, -.12))), -k((0, 2.0, -.012), (0, 2.3, .004), .078, .068)); d = yum(d, yk, .008)
    for s in (-1, 1): d = np.minimum(d, a.kutu((s * .042, 2.045, .088), (.034, .036, .008), .006, don('y', s * .42) @ don('x', -.32) @ don('z', s * .22)))
    # kollar: sağ kol (x<0) bükülü, el kemerin üstünde; sol kol (x>0) aşağıda, el bastonda
    for p in (((-.255, 1.97, -.01), (-.35, 1.66, -.05), .088, .068), ((-.35, 1.66, -.05), (-.13, 1.6, .2), .068, .048), ((.255, 1.97, -.01), (.355, 1.67, .0), .088, .068), ((.355, 1.67, 0), (.36, 1.36, .13), .068, .046)): ekle(k(*p), .035)
    for m, r in (((-.17, 1.61, .165), .056), ((.36, 1.4, .115), .054)): d = np.minimum(d, a.elips(m, r))
    kolm = np.clip((np.abs(a.X) - .24) * 12, 0, 1) * np.clip((1.93 - Y) * 6, 0, 1) * np.clip((Y - 1.42) * 9, 0, 1); d = d + (.0065 * np.sin(Y * 72 - np.abs(a.X) * 34 + a.Z * 21 + 1.6 * np.sin(a.Z * 24)) * kolm).astype(np.float32)
    for m, r in (((-.158, 1.608, .18), .055), ((.36, 1.375, .125), .053)): d = np.minimum(d, np.maximum(a.elips(m, (r, r * .55, r)), -9))
    ekle(k((-.12, 1.6, .205), (-.05, 1.585, .215), .036, .032, ((0, 0, 1), .7)), .02); [ekle(k((-.06, 1.615 - i * .019, .222), (-.005, 1.608 - i * .02, .208), .0115, .01), .006) for i in range(4)]; ekle(k((-.1, 1.63, .22), (-.055, 1.655, .222), .013, .011), .01)
    ekle(k((.36, 1.35, .135), (.36, 1.27, .17), .034, .036, ((1, 0, 0), .75)), .02); [ekle(k((.385 - i * .004, 1.3 - i * .02, .175), (.34 - i * .002, 1.29 - i * .02, .2), .0125, .0115), .006) for i in range(4)]
    bas = np.minimum(k((.355, 1.28, .19), (.37, .02, .27), .0145, .011), a.elips((.355, 1.305, .185), (.024, .02, .034))); d = np.minimum(d, bas)
    ekle(k((0, 2.03, -.012), (0, 2.13, .0), .062, .058), .01)
    V, F = a.orgu(d); return sadelestir(V, F, hedef, 1)
def tunc(V):
    n = 1 + .10 * np.sin(V[:, 0] * 23 + V[:, 1] * 17) * np.cos(V[:, 2] * 29 + V[:, 1] * 11); return np.outer(n, renk('#a8844f'))
def bas_al():
    """Baş ve boyun: Rocketbox Male_Adult_03 (MIT, kurmaca kişi) kafa ağı, çene altından kesilir; saç kalpağın altında kalır"""
    once = set(bpy.data.objects); bpy.ops.import_scene.fbx(filepath=os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kaynak', 'yaya', 'Male_Adult_03', 'Male_Adult_03.fbx')); y = [o for o in bpy.data.objects if o not in once]; ob = next(o for o in y if o.type == 'MESH'); me = ob.data
    V = np.array([ob.matrix_world @ v.co for v in me.vertices]); V = np.stack([V[:, 0], V[:, 2], -V[:, 1]], 1); mz = [m.name for m in me.materials]; F = [tuple(p.vertices) for p in me.polygons if 'head' in mz[p.material_index]]; T = V[sorted({i for f in F for i in f})]; tep = T[:, 1].max(); F = [f for f in F if min(V[i][1] for i in f) > tep - .32]
    kul = sorted({i for f in F for i in f}); nm = {v: i for i, v in enumerate(kul)}; F = [tuple(nm[i] for i in f) for f in F]; V = V[kul]; [bpy.data.objects.remove(o) for o in y]; print('bas', len(V), len(F), V.min(0), V.max(0)); return V, F
BAS = bas_al()
def heykelo(h, hedef, y):
    o = Orgu(); V, F = heykel(h, hedef); V = V + A(0, .16, 0); o.ekle(V, F, tunc(V), 'm.45')
    V, F = BAS; ust = V[:, 1].max(); on = V[V[:, 1] > ust - .2]; c = (on.min(0) + on.max(0)) / 2; V = (V - A(0, ust, c[2])) * 1.06 + A(0, 2.385 + .16, .004)
    if not y: V, F = sadelestir(V, np.array([t for f in F for t in ([f[:3], (f[0], f[2], f[3])] if len(f) == 4 else [f])]), 260, 1)
    o.ekle(V, F, tunc(V), 'm.42')
    n, m = (72, 22) if y else (14, 3); R = np.random.default_rng(4); Vk, Fk = [], []; pr = [(.1, 0), (.112, .012), (.113, .05), (.108, .1), (.1, .15), (.088, .168), (.05, .176), (0, .178)] if y else [(.108, 0), (.1, .15), (0, .175)]; T = np.array(pr); L = np.r_[0, np.cumsum(np.hypot(*np.diff(T, axis=0).T))]; q = np.linspace(0, L[-1], m)  # kalpak
    for l in q:
        r, h_ = np.interp(l, L, T[:, 0]), np.interp(l, L, T[:, 1])
        for i in range(n): t = i / n * 2 * pi; b = (.0052 * math.sin(t * 22 + 3 * math.sin(l * 60)) * math.sin(l * 150 + 2 * math.sin(t * 7)) + R.uniform(-.002, .002)) if y and l > .01 else 0; z = math.cos(t) * (r + b) * 1.14; Vk.append((math.sin(t) * (r + b) * .97, 2.455 + h_ * 1.02 + (b * .6 if r < .09 else 0) + z * .12, z - .006 - h_ * .1))
    for i in range(m - 1): Fk += [(i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j) for j in range(n)]
    Vk = np.array(Vk); o.ekle(Vk, Fk, tunc(Vk) * .8, 'm.6')
    q = Orgu(); q.kure((0, 0, 0), (.58, .2, .5), '#6d5535', 'm.6', 30 if y else 10, 14 if y else 6); v = q.v[0]; v *= (1 + .1 * np.sin(v[:, [0]] * 13 + v[:, [2]] * 9) * np.cos(v[:, [2]] * 15) + .05 * np.sin(v[:, [0]] * 31)); v[:, 1] = np.clip(v[:, 1], 0, .165); o.birles(q); return o
yaz('heykel', heykelo(.0125 if HIZ else .0085, 26000, True), .14, heykelo(.026, 1800, False), 24, keskin=60)
def kaide(y):  # mermer (oyunda doku verilir): iki basamak, gövde, profilli başlık
    o = Orgu(); r = .025 if y else 0; C = '#ffffff'
    for w, h, y0 in ((3.4, .44, 0), (2.7, .2, .44), (1.72, 1.6, .64), (1.98, .2, 2.24), (1.76, .15, 2.44), (1.56, .15, 2.59)): o.kutu((0, y0 + h / 2, 0), (w, h, w), C, 'd.3', r)
    if y: o.kutu((0, 2.2, 0), (1.84, .08, 1.84), C, 'd.3', .03)
    return o
yaz('kaide', kaide(True), .5, kaide(False), zemin=True)
def top(y):  # makara tekerlekli eski top (fotoğraftaki gibi)
    o = Orgu(); n = 24 if y else 8; K = '#191a1b'; q = Orgu()
    q.torna([(0, -.62), (.06, -.62), (.075, -.57), (.05, -.53), (.13, -.5), (.165, -.44), (.17, -.1), (.182, -.09), (.182, -.04), (.155, -.02), (.135, .62), (.15, .64), (.15, .68), (.128, .7), (.122, .98), (.155, 1.02), (.16, 1.1), (.135, 1.13), (.082, 1.13), (.08, .8), (0, .8)] if y else [(0, -.6), (.15, -.5), (.17, -.05), (.12, .98), (.155, 1.1), (0, 1.12)], K, 'm.55', n, 'z')
    if y: halka(q, (0, 0, 1.125), .115, .012, '#c9c6bd', 'm.3', 20, 6, 'z'); q.cubuk((-.24, -.02, 0), (.24, -.02, 0), .05, K, 'm.55', 12)
    o.birles(q, don('x', -.42), A(0, .98, .1)); o.cubuk((-.56, .62, 0), (.56, .62, 0), .05, K, 'm.6', 10 if y else 4); [o.kutu((s * .2, .8, .02), (.06, .4, .16), K, 'm.6', .01) for s in (-1, 1)]; o.kutu((0, .4, -.62), (.16, .13, 1.4), '#2a2520', 'd.8', .015 if y else 0, don('x', -.33))
    for s in (-1, 1):
        x = s * .47; bo = 9 if y else 1; R = random.Random(5 + s)
        if y:
            for i in range(bo):  # daire biçiminde kesilmiş tahtalar
                a0, a1 = -.62 + 1.24 * i / bo + .004, -.62 + 1.24 * (i + 1) / bo - .004; p = [(math.sqrt(max(0, .62 ** 2 - v * v)), v) for v in np.linspace(a0, a1, 4)]; o.levha(p + [(-z, v) for z, v in p[::-1]], x - .03, x + .03, renk('#3a322a') * R.uniform(.75, 1.2), 'd.85')
            halka(o, (x, .0, 0), .6, .035, '#2c2620', 'd.9', 40, 6, 'x'); o.v[-1] = o.v[-1]
            o.torna([(0, .03), (.26, .03), (.26, .06), (.25, .065), (.09, .065), (.09, .1), (0, .1)] if s > 0 else [(0, -.1), (.09, -.1), (.09, -.065), (.25, -.065), (.26, -.06), (.26, -.03), (0, -.03)], '#241f1b', 'd.8', 8, 'x', (x, 0, 0)); k = bo + 2
            for q_ in range(k): o.v[-1 - q_] = o.v[-1 - q_] + A(0, .62, 0)
        else: o.torna([(0, -.04), (.63, -.04), (.63, .04), (0, .04)], '#332c25', 'd.85', 12, 'x', (x, .62, 0))
    return o
yaz('top', top(True), .3, top(False))
def havuz(y):
    o = Orgu(); n = 64 if y else 24; M, I = '#e4e0d6', '#3fa9c4'
    o.torna([(4.72, -.35), (4.72, .02), (4.62, .05), (4.6, .52), (4.7, .56), (4.71, .62), (4.68, .65), (4.32, .65), (4.28, .62), (4.28, .1)] if y else [(4.66, -.35), (4.6, .55), (4.7, .64), (4.3, .65), (4.28, .1)], M, 'd.45', n, 'y'); C, V = o.c[-1], o.v[-1]; r = np.hypot(V[:, 0], V[:, 2]); C[(r < 4.29) & (V[:, 1] < .2)] = renk(I)
    o.torna([(4.29, .12), (0, .1)], I, 'd.5', n, 'y')
    if y:
        for i in range(32): a = i / 32 * 2 * pi; o.kutu((math.sin(a) * 4.603, .29, math.cos(a) * 4.603), (.012, .46, .02), '#a9a498', 'd.7', 0, don('y', a))
    o.torna([(.55, .1), (.55, .3), (.42, .36), (.26, .4), (.2, .72), (.24, .78), (.55, .84), (.88, .96), (.94, 1.0), (.92, 1.04), (.84, 1.02), (.5, .93), (0, .9)] if y else [(.5, .1), (.2, .6), (.92, 1.0), (0, .92)], M, 'd.4', 32 if y else 10, 'y'); o.torna([(.1, .9), (.08, 1.12), (.14, 1.18), (.1, 1.24), (.03, 1.26)], '#b9a36a', 'm.35', 14 if y else 5, 'y'); return o
yaz('havuz', havuz(True), .4, havuz(False))

# ---------------- mavi konak maketi (fotoğraftaki): katları taşan ahşap kaplama, beyaz söveler, kiremit çatı. Uzun yanı x
def kiremit(o, P0, P1, E0, E1, n, sira, c='#b9523c', r=.045, y=True):
    """P0-P1 saçak, E0-E1 mahya kenarı; oluklu kiremit yüzeyi"""
    P0, P1, E0, E1 = [A(*p) for p in (P0, P1, E0, E1)]; nr = birim(np.cross(P1 - P0, E0 - P0)); nr = nr if nr[1] > 0 else -nr; m = n * 4 if y else 2; s = sira if y else 1; V, C, F = [], [], []; R = random.Random(2)
    ton = {(i, j): R.uniform(.82, 1.14) for i in range(n + 1) for j in range(s + 1)}
    for j in range(s):
        for uc in (0, 1):
            t = (j + uc) / s; a, b = P0 + (E0 - P0) * t, P1 + (E1 - P1) * t
            for i in range(m + 1): u = i / m; V.append(a + (b - a) * u + (nr * (r * (math.cos(u * n * 2 * pi) * .5 + .5) + (.022 if not uc else 0)) if y else 0)); C.append(renk(c) * (ton[(int(min(u * n + .5, n)), j)] if y else 1))
        k = 2 * j * (m + 1)
        for i in range(m): F.append((k + i, k + i + 1, k + m + 2 + i, k + m + 1 + i))
    V = np.array(V); q = np.cross(V[F[0][1]] - V[F[0][0]], V[F[0][3]] - V[F[0][0]]); F = F if q[1] > 0 else [f[::-1] for f in F]; o.ekle(V, F, np.array(C), 'd.85')
def konak(y):
    o = Orgu(); MA, BE = '#5f97ae', '#eef0ec'; R = random.Random(8); kat = [(1.62, 1.18, .1, 1.18), (1.78, 1.32, 1.24, 2.34), (1.78, 1.32, 2.4, 3.46)]; b = .009 if y else 0
    o.kutu((0, .03, 0), (3.5, .2, 2.6), '#d9d6cd', 'd.85', b)
    for w, d, y0, y1 in kat:
        n = round((y1 - y0) / .1) if y else 1; hh = (y1 - y0) / n
        for i in range(n):  # yalı baskısı: her tahta altta biraz dışarıda
            c = renk(MA) * R.uniform(.93, 1.05); a0, a1 = y0 + i * hh, y0 + (i + 1) * hh; e = .014 if y else 0; V = [(s * (w + q), h, z * (d + q)) for h, q in ((a0, e), (a1, 0)) for s, z in ((1, -1), (1, 1), (-1, 1), (-1, -1))]; o.ekle(V, [(k, 4 + k, 4 + (k + 1) % 4, (k + 1) % 4) for k in range(4)] + [(0, 1, 2, 3)], c, 'd.6')
        for h in (y0 - .02, y1): o.kutu((0, h, 0), (w * 2 + .1, .075, d * 2 + .1), BE, 'd.55', b)
        for s in (-1, 1):
            for z in (-1, 1): o.kutu((s * w, (y0 + y1) / 2, z * d), (.085, y1 - y0, .085), BE, 'd.55', b)
        if y0 > 1 and y:
            for x in np.linspace(-w + .1, w - .1, 7): [o.kutu((x, y0 - .09, z * (d - .04)), (.06, .1, .12), BE, 'd.6', 0) for z in (-1, 1)]
            for z in np.linspace(-d + .1, d - .1, 5): [o.kutu((s * (w - .04), y0 - .09, z), (.12, .1, .06), BE, 'd.6', 0) for s in (-1, 1)]
    def pen(x, h, z, ry, w=.27, H=.56, alt=False):
        q = Orgu()
        if not y: q.kutu((0, 0, 0), (w + .08, H + .08, .05), BE, 'd.55', 0); q.kutu((0, 0, .02), (w, H, .03), '#1c2a33', 'd.1', 0); return yer(o, q, (x, h, z), ry)
        q.kutu((0, 0, .01), (w, H, .02), '#15212a', 'd.08', 0)
        for s in (-1, 1): q.kutu((s * (w / 2 + .02), 0, .02), (.045, H + .04, .05), BE, 'd.5', 0)
        q.kutu((0, -H / 2 - .02, .03), (w + .13, .04, .08), BE, 'd.5', .008); q.tup(egri([(-w / 2 - .05, H / 2 + .005, .03), (-w / 4, H / 2 + .045, .03), (0, H / 2 + .06, .03), (w / 4, H / 2 + .045, .03), (w / 2 + .05, H / 2 + .005, .03)], 5), .03, BE, 'd.5', 4)
        q.kutu((0, 0, .025), (.02, H, .016), BE, 'd.5', 0); [q.kutu((0, H * f, .025), (w, .016, .016), BE, 'd.5', 0) for f in (-.25, 0, .25)]
        if alt: q.kutu((0, -H * .27, .035), (w + .01, H * .44, .02), BE, 'd.55', .005); [q.kutu((0, -H * (.12 + i * .06), .047), (w * .9, .006, .004), '#c9ccc8', 'd.7', 0) for i in range(6)]
        yer(o, q, (x, h, z), ry)
    for i, (w, d, y0, y1) in enumerate(kat):
        for s in (-1, 1):
            for x in ((-1.2, -.45, .45, 1.2) if i == 0 else (-1.38, -.98, -.2, .2, .98, 1.38)): pen(x, (y0 + y1) / 2 + .03, s * (d + .012), 0 if s > 0 else pi, .24, .56 if i else .4, i == 1 and abs(x) > 1.2)
            for z in ((-.62, .62) if i == 0 else (-.92, -.5, .5, .92)): pen(s * (w + .012), (y0 + y1) / 2 + .03, z, s * pi / 2, .24, .56 if i else .4, i == 1 and z < -.6)
    # çatı: mahya x boyunca, alınlıklar x uçlarında
    W, D, h0, h1 = 2.02, 1.62, 3.5, 4.36
    for s in (-1, 1): kiremit(o, (-W, h0, s * D), (W, h0, s * D), (-W, h1, 0), (W, h1, 0), 20, 8, y=y, r=.035); o.kutu((0, h0 - .03, s * (D + .01)), (W * 2 + .04, .1, .04), BE, 'd.55', b)
    o.cubuk((-W, h1 + .03, 0), (W, h1 + .03, 0), .05, '#a8452f', 'd.85', 8 if y else 4)
    for s in (-1, 1):
        x = s * 1.78; p = [(-1.5, 3.5), (1.5, 3.5), (0, 4.31)]; o.levha(p, x - .02, x + .02, MA, 'd.6')
        for z in (-1, 1): a = A(s * (W - .02), h0 - .02, z * D); c = A(s * (W - .02), h1 - .02, 0); o.tup([a, c], .05, BE, 'd.55', 4, yassi=(1, .4))
        for z in (-.17, .17): pen(x + s * .022, 3.86, z, s * pi / 2, .16, .36)
        o.kutu((x + s * .04, 3.62, 0), (.12, .05, .9), BE, 'd.55', b)
    o.kutu((.62, 4.36, .42), (.24, .62, .24), '#d9a99a', 'd.8', b); o.kutu((.62, 4.68, .42), (.3, .05, .3), '#cf9686', 'd.8', b); return o
yaz('konak', konak(True), .3, konak(False), 16)
def parmaklik(y):  # 1 m'lik siyah demir çit; oyunda x boyunca uzatılır
    o = Orgu(); K = '#17191b'; [o.kutu((0, h, 0), (1, .028, .02), K, 'm.45', 0) for h in (.14, .84)]
    if y: [(o.cubuk(((i + .5) / 8 - .5, .08, 0), ((i + .5) / 8 - .5, .93, 0), .008, K, 'm.45', 6), o.torna([(.013, .93), (.016, .95), (0, 1.0)], K, 'm.45', 6, 'y', ((i + .5) / 8 - .5, 0, 0))) for i in range(8)]
    else: [o.kutu(((i + .5) / 4 - .5, .5, 0), (.012, .86, .012), K, 'm.45', 0) for i in range(4)]
    o.kutu((-.5, .52, 0), (.05, 1.04, .05), K, 'm.45', .006 if y else 0)
    if y: o.kure((-.5, 1.08, 0), .042, K, 'm.4', 12, 8)
    return o
yaz('parmaklik', parmaklik(True), 0, parmaklik(False))

# ---------------- sütun (3,5 m) ve sütunlu giriş kapısı
def sutun(o, H, q, x=0, y=True, C='#f3f1eb'):
    n = 40 if y else 9; o.kutu((x, .07, 0), (.74 * q, .14, .74 * q), C, 'd.6', .012 if y else 0); pr = [(.35, .14), (.36, .18), (.35, .24), (.3, .27), (.29, .3), (.32, .33), (.31, .38), (.25, .41), (.235, .46)] if y else [(.33, .14), (.25, .42)]
    pr2 = [(.2, H - .42), (.225, H - .4), (.225, H - .37), (.2, H - .35), (.2, H - .3), (.27, H - .22), (.29, H - .17), (.27, H - .14)] if y else [(.2, H - .35), (.28, H - .15)]
    for p in (pr, pr2): o.torna([(r * q, h) for r, h in p], C, 'd.6', n if y else 9, 'y', (x, 0, 0))
    V, F, m = [], [], 7 if y else 2
    for i in range(m):
        t = i / (m - 1); h = pr[-1][1] + (pr2[0][1] - pr[-1][1]) * t; r = (.232 - .034 * t ** 1.6) * q
        for k in range(n): a = k / n * 2 * pi; V.append((x + math.sin(a) * (r - (.013 * q if y and k % 2 else 0)), h, math.cos(a) * (r - (.013 * q if y and k % 2 else 0))))
    for i in range(m - 1):
        for k in range(n): F.append((i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k))
    o.ekle(V, F, C, 'd.6'); o.kutu((x, H - .07, 0), (.68 * q, .14, .68 * q), C, 'd.6', .012 if y else 0)
o, u = Orgu(), Orgu(); sutun(o, 3.5, 1); sutun(u, 3.5, 1, 0, False); yaz('sutun', o, .3, u, keskin=30)
def kapi(y):
    o = Orgu(); W, K, YE = 2.95, '#1a1c1e', '#24523f'; k = 8 if y else 3; [sutun(o, 3.7, 1.25, s * W, y) for s in (-1, 1)]
    for z in (-.14, .14):
        for h in (3.78, 4.12): [o.kutu((s * (W - .1), h, z), (1.9, .055, .055), K, 'm.45', .008 if y else 0) for s in (-1, 1)]
        for R in (1.98, 1.66): halka(o, (0, 3.8, z), R, .032, K, 'm.45', 40 if y else 12, k, 'z', 0, pi, (1, .62))
    for s in (-1, 1):
        for i in range(8 if y else 4): x = s * (W - .1) - .92 + i * (.262 if y else .6); o.cubuk((x, 3.79, -.14), (x + .1, 4.11, .14), .012, K, 'm.45', k - 2 if y else 3); o.cubuk((x + .1, 3.79, -.14), (x, 4.11, .14), .012, K, 'm.45', k - 2 if y else 3)
    for i in range(1, 24 if y else 8):
        a = i / (24 if y else 8) * pi; c0 = [A(math.cos(a) * R, 3.8 + math.sin(a) * R * .62, z) for R, z in ((1.98, .14), (1.66, .14), (1.98, -.14), (1.66, -.14))]; o.cubuk(c0[0], c0[1], .012, K, 'm.45', 5 if y else 3); o.cubuk(c0[2], c0[3], .012, K, 'm.45', 5 if y else 3); o.cubuk(c0[0], c0[2], .012, K, 'm.45', 5 if y else 3)
        if y and i % 2: o.kure((math.cos(a) * 1.82, 3.8 + math.sin(a) * 1.13, .14), .032, '#c8a44e', 'm.25', 8, 6)
    for s in (-1, 1):  # sütun üstünde ferforje çiçek kolları
        X = s * W; o.cubuk((X, 3.7, 0), (X, 5.95, 0), .026, YE, 'm.45', k)
        for dx, h, R in ((-.85, 5.75, .19), (-.45, 6.02, .17), (0, 6.1, .21), (.45, 6.02, .17), (.85, 5.75, .19)):
            if dx: o.tup(egri([(X, 5.35, 0), (X + dx * .45, 5.4 + abs(dx) * .05, 0), (X + dx * .9, h - R - .12, 0), (X + dx, h - R, 0)], 9 if y else 4), .014, YE, 'm.45', 6 if y else 3)
            if y: [halka(o, (X + dx + math.cos(t) * R * .52, h + math.sin(t) * R * .52, 0), R * .46, .011, YE, 'm.45', 12, 5, 'z') for t in np.linspace(0, 2 * pi, 6)[:-1]]; o.kure((X + dx, h, 0), .045, '#c8a44e', 'm.25', 10, 8)
            else: halka(o, (X + dx, h, 0), R, .015, YE, 'm.45', 6, 3, 'z')
    return o
yaz('kapi', kapi(True), .3, kapi(False), 12, keskin=30)

# ---------------- parktaki ahşap heykel: gövdesi kıvrılarak yükselen oyma figür
def ahsap(y):
    o = Orgu(); n = 44 if y else 10; o.torna([(.66, 0), (.66, .06), (.6, .1), (.56, .85), (.6, .92), (.62, 1.0), (0, 1.0)] if y else [(.62, 0), (.57, .95), (0, 1.0)], '#dedacf', 'd.75', 36 if y else 10, 'y')
    P = [(1.0, .3, .27, 0), (1.25, .29, .26, .15), (1.5, .26, .24, .35), (1.8, .29, .25, .6), (2.1, .31, .26, .85), (2.35, .25, .22, 1.1), (2.52, .15, .15, 1.25), (2.62, .12, .13, 1.3), (2.75, .165, .175, 1.35), (2.95, .175, .185, 1.4), (3.12, .13, .14, 1.45), (3.24, .05, .05, 1.5)]
    h = np.linspace(1.0, 3.24, 46 if y else 9); G = np.array(P); V, F, C = [], [], []
    for i, q in enumerate(h):
        a_, b_, d_ = [np.interp(q, G[:, 0], G[:, j]) for j in (1, 2, 3)]
        for k in range(n): t = k / n * 2 * pi; f = 1 + (.06 * math.cos(6 * (t + d_ * 1.3)) + .02 * math.cos(17 * t + q * 9)) * (1 if q < 2.5 else .25) if y else 1; V.append((math.sin(t + d_) * a_ * f, q, math.cos(t + d_) * b_ * f)); C.append(renk('#8a4a26') * (.8 + .35 * (f - .9) * 5 * .5 + .06 * math.sin(q * 40 + k)))
    for i in range(len(h) - 1): F += [(i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k) for k in range(n)]
    o.ekle(V, F, np.array(C), 'd.55')
    for s in (-1, 1): o.tup(egri([(s * .24, 2.3, 0), (s * .33, 2.0, .1), (s * .2, 1.72, .27), (-s * .04, 1.66, .31)], 10 if y else 4), [.075] * 9 + [.05] if y else .065, '#8a4a26', 'd.55', 10 if y else 4)
    return o
yaz('ahsapheykel', ahsap(True), .3, ahsap(False), keskin=50)

# ---------------- gemiciler anıtı: sekizgen taş kaide, üstünde çapa
def gemici(y):
    o = Orgu(); a, p, g, ac = '#c9b795', '#b98d84', '#b8954c', '#d9c9a8'; b = 1 if y else 0; S = lambda pr, c: o.torna(pr, c, 'd.85', 8, 'y')
    S([(2.25, -.3), (2.22, .4), (2.12, .5), (2.0, .5)], p); S([(2.0, .5), (2.0, 1.48), (2.18, 1.52), (2.26, 1.58), (2.26, 1.66), (2.18, 1.7), (1.24, 1.7)], a); S([(1.24, 1.7), (1.2, 1.94), (1.08, 1.98), (1.08, 3.26), (1.2, 3.3)], a); S([(1.2, 3.3), (1.3, 3.36), (1.28, 3.48), (0, 3.52)], p)
    if y:
        for i in range(8):
            t = (i + .5) / 8 * 2 * pi; M = don('y', t); f = 2.0 * math.cos(pi / 8); q = Orgu(); q.kutu((0, 1.0, f + .005), (1.2, .74, .03), ac, 'd.85', .012); q.ekle([(-.42, 1, f + .02), (0, .72, f + .02), (.42, 1, f + .02), (0, 1.28, f + .02), (0, 1, f + .1)], [(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4)], p, 'd.85'); f2 = 1.08 * math.cos(pi / 8); q.kutu((0, 2.62, f2 + .004), (.68, 1.06, .02), ac, 'd.85', .008)
            for e in (-1, 1): [q.ekle([(e * .24 - .06, h, f2 + .014), (e * .24, h - .12, f2 + .014), (e * .24 + .06, h, f2 + .014), (e * .24, h + .12, f2 + .014), (e * .24, h, f2 + .05)], [(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4)], p, 'd.85') for h in (2.27, 2.62, 2.97)]
            o.birles(q, M)
    c = Orgu(); k = 14 if y else 5; c.torna([(0, .02), (.075, .02), (.085, .12), (.055, .5), (.048, 1.85), (.06, 1.95), (0, 1.97)], g, 'm.4', k, 'y'); c.cubuk((-.52, 1.6, 0), (.52, 1.6, 0), .036, g, 'm.4', k); [c.kure((s * .54, 1.6, 0), .062, g, 'm.4', 10, 8) for s in (-1, 1)]; halka(c, (0, 2.1, 0), .14, .03, g, 'm.4', 24 if y else 8, k - 4 if y else 3, 'z')
    kol = egri([(-.8, .72, 0), (-.66, .32, 0), (-.34, .08, 0), (0, .02, 0), (.34, .08, 0), (.66, .32, 0), (.8, .72, 0)], 21 if y else 7); c.tup(kol, .052 + .03 * np.sin(np.linspace(0, pi, len(kol))), g, 'm.4', k)
    for s in (-1, 1): c.ekle([(s * .92, 1.0, 0), (s * .66, .62, .13), (s * .98, .6, .02), (s * .66, .62, -.13), (s * .74, .66, 0)], [(0, 1, 2), (0, 2, 3), (0, 4, 1), (0, 3, 4), (1, 4, 2), (3, 2, 4)] if s > 0 else [(0, 2, 1), (0, 3, 2), (0, 1, 4), (0, 4, 3), (1, 2, 4), (3, 4, 2)], g, 'm.4')
    M = don('y', .5) @ don('z', -.3); o.birles(c, M, A(0, 3.5, 0))
    if y:  # çapaya dolanan zincir
        z = egri([(0, 2.1, .06), (.2, 1.5, .14), (-.12, .9, .12), (.1, .35, .16), (.5, .02, .3), (.75, .03, .1), (.55, .03, -.35)], 34)
        for i in range(33): d_ = birim(z[i + 1] - z[i]); m = (z[i] + z[i + 1]) / 2; q = Orgu(); halka(q, (0, 0, 0), .048, .013, '#8d7440', 'm.45', 10, 5, 'x', ez=(1.45, .8)); o.birles(q, M @ yonelt(d_, (0, 1, .1)) @ don('z', (i % 2) * pi / 2), M @ m + A(0, 3.5, 0))
    return o
yaz('gemici', gemici(True), .5, gemici(False), 16, keskin=28)

# ---------------- çay bahçesi çardağı: 12,6 x 6,4 m, ahşap direkler, kırma kiremit çatı, tezgâh
def cardak(y):
    o = Orgu(); AH, b = '#5a3420', .012 if y else 0; o.kutu((0, -.05, 0), (12.6, .3, 6.6), '#9a958c', 'd.9', b * 2)
    if y: [o.kutu((x, .102, 0), (.012, .006, 6.5), '#77726a', 'd.95', 0) for x in np.arange(-6, 6.1, .6)]; [o.kutu((0, .102, z), (12.5, .006, .012), '#77726a', 'd.95', 0) for z in np.arange(-3, 3.1, .6)]
    for x in (-6, -2, 2, 6):
        for z in (-3, 3):
            o.kutu((x, .22, z), (.3, .28, .3), '#b7b1a4', 'd.9', b); o.kutu((x, 1.55, z), (.17, 2.5, .17), AH, 'd.65', b)
            if y:
                for s in (-1, 1):
                    if abs(x + s * .6) < 6.1: o.cubuk((x, 2.2, z), (x + s * .6, 2.68, z), .045, AH, 'd.65', 6)
                o.cubuk((x, 2.2, z), (x, 2.68, z - math.copysign(.6, z)), .045, AH, 'd.65', 6)
    for z in (-3, 3): o.kutu((0, 2.78, z), (12.9, .2, .16), AH, 'd.65', b)
    for x in ((-6, -4, -2, 0, 2, 4, 6) if y else (-6, 6)): o.kutu((x, 2.8, 0), (.14, .18, 6.5), AH, 'd.65', b)
    # alçak kafes korkuluk (arka ve yanlar)
    for x0, x1, z0, z1 in ((-6, -2, -3, -3), (-2, 2, -3, -3), (2, 6, -3, -3), (-6, -6, -3, 3), (6, 6, -3, 3)):
        a, c = A(x0, 0, z0), A(x1, 0, z1); L = np.linalg.norm(c - a); M = don('y', math.atan2(-(z1 - z0), x1 - x0)); m = (a + c) / 2; [o.kutu(m + A(0, h, 0), (L - .18, .06, .07), AH, 'd.65', b, M) for h in (.32, .95)]
        for i in range(int(L / .16) if y else 0): t = (i + .5) * .16 / L; o.kutu(a + (c - a) * t + A(0, .635, 0), (.05, .58, .025), renk(AH) * 1.15, 'd.7', 0, M)
    # çatı: iç kaplama, kiremit, mahyalar, saçak alnı
    W, D, h0, h1, m = 7.0, 3.95, 2.86, 4.35, 2.6
    for s in (-1, 1): kiremit(o, (-W, h0, s * D), (W, h0, s * D), (-W + m, h1, 0), (W - m, h1, 0), 58, 12, '#b5563b', .05, y); kiremit(o, (s * W, h0, -D), (s * W, h0, D), (s * (W - m), h1, 0), (s * (W - m), h1, 0), 33, 12, '#b5563b', .05, y); o.kutu((0, h0 - .03, s * D), (W * 2, .13, .05), '#4b2b1a', 'd.7', b); o.kutu((s * W, h0 - .03, 0), (.05, .13, D * 2), '#4b2b1a', 'd.7', b)
    alt = [(-W, h0 - .06, -D), (W, h0 - .06, -D), (W, h0 - .06, D), (-W, h0 - .06, D), (-W + m, h1 - .12, 0), (W - m, h1 - .12, 0)]; o.ekle(alt, [(0, 1, 5, 4), (2, 3, 4, 5), (1, 2, 5), (3, 0, 4)], '#6d4429', 'd.75')
    o.tup([(-W + m, h1 + .05, 0), (W - m, h1 + .05, 0)], .085, '#a34a31', 'd.85', 8 if y else 4); [o.tup([(s * W, h0 + .05, z * D), (s * (W - m), h1 + .05, 0)], .08, '#a34a31', 'd.85', 8 if y else 4) for s in (-1, 1) for z in (-1, 1)]
    # çay tezgâhı
    o.kutu((-4.2, .62, -2.25), (3, 1.05, .9), '#6b3a22', 'd.6', b); o.kutu((-4.2, 1.17, -2.25), (3.12, .06, 1.02), '#cfc8b8', 'd.35', b)
    if y:
        [o.kutu((-5.5 + i * .52, .62, -1.79), (.44, .85, .02), '#7d4629', 'd.55', .008) for i in range(6)]
        for x in (-4.9, -4.35): o.torna([(0, 1.2), (.17, 1.2), (.19, 1.24), (.19, 1.55), (.16, 1.6), (.13, 1.62), (.13, 1.66), (.09, 1.7), (.1, 1.82), (.05, 1.86), (0, 1.88)], '#c9ccd0', 'm.2', 20, 'y', (x, 0, -2.3)); o.cubuk((x, 1.32, -2.12), (x, 1.32, -2.04), .015, '#c8a44e', 'm.25', 8)
        for i in range(10): o.torna([(.028, 1.2), (.024, 1.24), (.03, 1.29)], '#a3371a', 'd.1', 10, 'y', (-3.75 + (i % 5) * .11, 0, -2.4 + (i // 5) * .13))
        o.kutu((-4.2, 1.9, -2.92), (2.8, .04, .22), AH, 'd.65', .006); [o.torna([(.0, 1.92), (.04, 1.92), (.045, 2.06), (.0, 2.06)], c_, 'd.4', 10, 'y', (-5.3 + i * .24, 0, -2.92)) for i, c_ in enumerate(['#c0392b', '#e8e4da', '#2f6b3a'] * 3)]
    return o
yaz('cardak', cardak(True), .7, cardak(False), 14)

# ---------------- küçük meydandaki taş anıt: mermer kaide, yontma taş gövde, dört kemerli niş, mazgallı tepe
def tasanit(y):
    o = Orgu(); R = random.Random(65); S = ['#cdc5b3', '#d8d0bf', '#c2baa8', '#d2c9b6', '#bdb4a1']; b = .016 if y else 0
    for w, h, y0, c in ((4.6, .4, -.3, '#d9d8d3'), (4.3, .02, .095, '#4c4d50'), (4.0, .03, .1, '#dfdeda'), (3.2, .02, .118, '#5a5b5e'), (3.0, .03, .122, '#d6d5d0')): o.kutu((0, y0 + h / 2, 0), (w, h, w), c, 'd.4', .008 if y and h > .1 else 0)
    def sira(w, h, yy, n):
        if not y: o.kutu((0, yy + h / 2, 0), (w, h, w), S[1], 'd.95', 0); return
        o.kutu((0, yy + h / 2, 0), (w - .09, h, w - .09), '#8d8574', 'd.95', 0)
        for e in range(4):
            kes = [0] + sorted(R.uniform(i / n - .06, i / n + .06) for i in range(1, n)) + [1]
            for i in range(n): a0, a1 = kes[i] * w - w / 2, kes[i + 1] * w - w / 2; c = renk(R.choice(S)) * R.uniform(.92, 1.06); o.kutu(don('y', e * pi / 2) @ A((a0 + a1) / 2, yy + h / 2, w / 2 - .075 + R.uniform(-.006, .01)), (a1 - a0 - .014, h - .014, .15), c, 'd.95', b, don('y', e * pi / 2) @ don('z', R.uniform(-.006, .006)), seg=1)
    sira(1.72, .52, .14, 2); sira(1.42, .2, .66, 3); [sira(1.14, .24, .86 + i * .24, 3 if i % 2 else 2) for i in range(6)]
    o.kutu((0, 2.35, 0), (1.36, .1, 1.36), '#d9d2c1', 'd.9', b); o.kutu((0, 2.46, 0), (1.26, .12, 1.26), '#c6bda9', 'd.9', b); sira(1.3, .26, 2.52, 3)
    for e in range(4):
        M = don('y', e * pi / 2); q = Orgu()
        p = [(-.22, .99), (.22, .99)] + [(math.cos(t) * .22, 1.7 + math.sin(t) * .22) for t in np.linspace(0, pi, 14 if y else 5)]; q.ekle([(x, h, .578) for x, h in p], [tuple(range(len(p)))], '#5d5647', 'd.97')
        if y:
            for i in range(9): f = i / 8 * pi; q.kutu((math.cos(f) * .285, 1.7 + math.sin(f) * .285, .6), (.125, .11, .08), renk(S[i % 5]), 'd.95', .012, don('z', f))
            for s in (-1, 1): [q.kutu((s * .285, 1.06 + i * .2, .6), (.125, .185, .08), renk(S[(i + 2) % 5]), 'd.95', .012) for i in range(4)]
            q.cubuk((0, 1.3, .57), (0, 1.3, .68), .02, '#a08a4e', 'm.35', 10); q.cubuk((0, 1.3, .67), (0, 1.25, .69), .014, '#a08a4e', 'm.35', 8); q.kutu((0, 1.345, .63), (.07, .014, .014), '#a08a4e', 'm.35', .004)
            V = [(x, h, z) for h, w, d_, in ((.86, .24, .26), (1.0, .32, .34), (1.0, .26, .28), (.93, .2, .2)) for x, z in ((-w, .57), (-w * .8, .57 + d_ * .7), (0, .57 + d_), (w * .8, .57 + d_ * .7), (w, .57))]; q.ekle(V, [(i * 5 + k, i * 5 + k + 1, i * 5 + k + 6, i * 5 + k + 5) for i in range(3) for k in range(4)] + [(15, 16, 17, 18, 19), (4, 3, 2, 1, 0)], '#cbc3b1', 'd.9')
        for x in (-.52, 0, .52): q.kutu((x, 2.9, .55), (.26, .24, .2), renk(R.choice(S)), 'd.95', b, seg=1)
        o.birles(q, M)
    return o
yaz('tasanit', tasanit(True), .35, tasanit(False), 20, keskin=30)

print({o.name: ucgen([o]) for o in obs}); disa('meydan', obs, True)
if '--resim' in sys.argv:
    d = sys.argv[sys.argv.index('--resim') + 1]; g = {o.name: o for o in obs}; sec = [a for a in sys.argv if a.startswith('m:')]
    for ad, l, goz, bak, k in (('m1', ['heykel'], (-2.6, 1.7, 3.6), (0, 1.32, 0), dict(en=800, boy=1100, mercek=58)), ('m1b', ['heykel'], (.9, 2.45, 1.5), (0, 2.3, 0), dict(en=1100, boy=800, mercek=60)), ('m2', ['kaide'], (3.5, 2.2, 5), (0, 1.2, 0), {}), ('m3', ['top'], (1.9, 1.4, 2.6), (0, .65, .1), {}), ('m4', ['havuz'], (4, 4, 10), (0, .2, 0), {}), ('m5', ['konak'], (4.2, 2.8, 7), (0, 2.1, 0), {}), ('m6', ['kapi'], (2, 2.2, 13), (0, 3.2, 0), dict(mercek=50)), ('m7', ['ahsapheykel'], (1.5, 2, 5), (0, 1.6, 0), {}), ('m8', ['gemici'], (3, 3.6, 9), (0, 2.7, 0), {}), ('m9', ['cardak'], (9, 3.6, 13), (0, 1.9, 0), dict(mercek=42)), ('m10', ['tasanit'], (2.4, 2.4, 5.4), (0, 1.4, 0), {}), ('m11', ['konak_u'], (4.2, 2.8, 7), (0, 2.1, 0), {})): goruntu(f'{d}/{ad}.png', [g[n] for n in l], goz, bak, **k)
