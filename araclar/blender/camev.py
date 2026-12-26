# Simge çamın yanındaki iki katlı eski ev, yeşil örgü çit, çöp konteynerleri ve eski traktör; sahibinin fotoğraflarına göre: public/model/camev.glb
#   camev: caddeye bakan yüz (balkonlu) | camyan: çama bakan yüz | camcati: geniş ahşap saçaklı eski kiremit çatı
#   blender -b --factory-startup --python araclar/blender/camev.py [-- --resim <klasör> [--yalniz a1,b1]]
# Üst kat boşlukları oyunla ortaktır: src/cadde.json. Belediye, marka, model ve kişi adı, telefon numarası yoktur.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cephe import *
import json
RESIM = (('a1', ['dk_camev'], (5.6, 1.7, 10), (5.6, 1.3, 0)), ('a2', ['dk_camevust1'], (3.6, .4, 9), (5.0, 1.4, 0)), ('a3', ['dk_camyan'], (5.4, 1.7, 10), (5.4, 1.3, 0)), ('a4', ['dk_camyanust1'], (5.4, .4, 9), (5.4, 1.4, 0)), ('b1', ['dk_camcati'], (17, 2.5, 12), (5.6, .4, -4)), ('b2', ['dk_camcati'], (9, -4.5, 9), (6, 0, 0)),
    ('c1', ['dk_konteyner'], (1.8, 1.6, 2.6), (0, .7, 0)), ('c2', ['dk_konteynera'], (1.8, 1.8, 2.8), (0, .9, 0)), ('c3', ['dk_yesilcit'], (.7, 1.1, 1.8), (0, .55, 0)), ('c4', ['dk_traktor'], (3, 1.9, 3.4), (0, .7, 0)))
yaz, bitir = dosya('camev', RESIM); BOS = json.load(open(os.path.join(KOK, 'src', 'cadde.json'), encoding='utf8'))
SIVA, KIR, AH, GAH, E1, E2 = '#dcd8cc', '#8f887a', '#3d2e26', '#8b877c', 11.25, 10.8

def kirli(s, EN, y0, y1, G, R, z=.012, is_=None):  # dökülmüş, yağmur izli sıva: renk ince bir ızgaranın köşelerine işlenir; is_: kurum izi (x, y alt, y üst)
    k = .15 if s.y else .7; ara = lambda p, q, l: sorted({p, q, *l, *(x for x in np.arange(p + k, q - k * .4, k) if min((abs(x - e) for e in l), default=9) > k * .35)}); X, Y = ara(0, EN, {q for g in G for q in g[:2]}), ara(y0, y1, {q for g in G for q in g[2:] if y0 < q < y1}); n = len(X)
    B = [(R.uniform(0, EN), R.uniform(y0, y1), R.uniform(.12, .6), R.uniform(.2, 1.1), R.uniform(.25, .8), renk(R.choice((KIR, '#a39a86', '#7d7a70', '#b7ad98', '#c9b99c')))) for _ in range(34)] + [(R.uniform(a, b), u - .35, R.uniform(.05, .13), R.uniform(.3, .6), .6, renk(KIR)) for a, b, u, v in G for _ in range(3)] + ([(is_[0], (is_[1] + is_[2]) / 2, .16, (is_[2] - is_[1]) / 2, 1.5, renk('#3b342e'))] if is_ else []); C = []
    for h in Y:
        for x in X:
            c = renk(SIVA) * R.uniform(.95, 1.03)
            for p, q, w, b, g, r in B: d = ((x - p) / w) ** 2 + ((h - q) / b) ** 2; c = c + (r - c) * min(.95, g * math.exp(-d * 1.4)) if d < 4 else c
            C.append(c * (1 - .3 * math.exp(-max(0, h - .06) / .28) * (y0 > 0)))
    F = [(b * n + a, b * n + a + 1, (b + 1) * n + a + 1, (b + 1) * n + a) for b in range(len(Y) - 1) for a in range(n - 1) if not any(p < (X[a] + X[a + 1]) / 2 < q and u < (Y[b] + Y[b + 1]) / 2 < v for p, q, u, v in G)]; s.o.ekle([(x, h, z) for h in Y for x in X], F, np.array(C), 'd.9')
def dip(s, a, b): s.kt(a, b, -1.1, .06, -.14, .03, '#a29b8c', 'd.92')
def pen(s, a, b, u, v, n, R, c, perde=.7, denizlik=True): s.pvc(a, b, u, v, n, SIVA, R, ustcam=.42 if n > 1 else 0, perde=perde, prf=c); s.kt(a - .1, b + .1, u - .09, u - .02, 0, .07, '#b9b2a2', 'd.85', .01)
def camev(y):
    s = Yol(y); kt = s.kt; R = random.Random(3101); G = [(.8, 2.2, 1.0, 2.05), (3.05, 4.0, .04, 2.2), (6.3, 9.1, .85, 2.15)]; dolu(s, E1, G, .14, SIVA); dip(s, 0, E1)
    pen(s, *G[0], 2, R, GAH); pen(s, *G[2], 4, R, AH, .55); kirli(s, E1, .06, U, G, R)
    kt(3.05, 4.0, .04, 2.2, -.16, -.1, '#54453a', 'd.75'); [kt(p, q, .12, 2.12, -.1, -.075, '#665244', 'd.7', .008) for p, q in ((3.1, 3.5), (3.54, 3.95))]; [kt(p, q, 1.15, 1.95, -.075, -.066, '#333b3d', 'd.2') for p, q in ((3.17, 3.44), (3.61, 3.88))]; [kt(p, q, .04, 2.24, -.14, .02, '#6e6456', 'd.8', .008) for p, q in ((2.98, 3.06), (3.99, 4.07))]; kt(2.98, 4.07, 2.18, 2.26, -.14, .02, '#6e6456', 'd.8', .008); s.mandal(3.58, 1.05, -.07)
    kt(2.8, 4.25, -.6, .0, 0, .55, '#a8a294', 'd.9', .02); kt(2.7, 4.35, -.9, -.17, 0, .9, '#9d9789', 'd.9', .02); kt(4.35, 4.6, 1.5, 1.72, 0, .08, '#5f4a3a', 'd.8', .01)
    if y: c, h = 7.75, 2.56; s.o.ekle([(c - .26, h, .022), (c, h - .3, .022), (c + .26, h, .022), (c, h + .3, .022)], [(0, 1, 2, 3)], '#93a198', 'd.85')
    return s
yaz('dk_camev', camev)
def camevust(y):
    s = Yol(y); kt = s.kt; R = random.Random(3111); G = [tuple(g) for g in BOS['camev'][0]]; kirli(s, E1, 0, U, G, R)
    pen(s, *G[0], 2, R, GAH); pen(s, *G[1], 1, R, GAH, 1); pen(s, *G[2], 3, R, AH, .3)
    a, b, d = .7, 5.0, 1.05; kt(a, b, -.16, .0, 0, d, '#b3ab9b', 'd.9', .015); kt(a + .05, b - .05, -.2, -.155, .05, d - .05, '#6f6a5e', 'd.95')  # oluklu sac korkuluklu balkon
    PB = '#c9aea8'; s.seri(a, b, -.1, .95, d + .03, PB, .11, 'd.6'); s.cb((a, .97, d), (b, .97, d), .022, '#7d6a62', 'd.7', 7)
    for x in (a, b): s.o.ekle([(x, -.1, 0), (x, -.1, d), (x, .95, d), (x, .95, 0)], [(0, 1, 2, 3)], renk(PB) * .9, 'd.6'); s.cb((x, .97, 0), (x, .97, d), .02, '#7d6a62', 'd.7', 6)
    if y:  # pas akıntıları
        for x in np.arange(a + .15, b, .31): w = R.uniform(.03, .09); h = R.uniform(.2, .7); s.o.ekle([(x - w, .93, d + .048), (x + w, .93, d + .048), (x, .93 - h, d + .048)], [(0, 2, 1)], np.array([renk('#8f6a58'), renk('#9a7566'), renk(PB)]), 'd.7')
    n = 26 if y else 2; p, q, y0, y1, e = 2.2, 5.35, 2.52, 2.2, 1.35  # paslı sundurma
    for i in range(n): x0, x1 = p + (q - p) * i / n, p + (q - p) * (i + 1) / n; k = .025 * (i % 2) * y; c = renk(R.choice(('#7b5d42', '#6a4c38', '#8d6b48', '#5c4a3e'))); s.o.ekle([(x0, y0 + k, 0), (x1, y0 + .025 * y - k, 0), (x1, y1 + .025 * y - k, e), (x0, y1 + k, e)], [(0, 3, 2, 1)], c * R.uniform(.85, 1.15), 'd.8')
    kt(p, q, y1 - .05, y1, e - .05, e - .01, '#54402f', 'd.8'); [s.cb((x, 1.85, .0), (x, y1 - .02, e - .1), .016, '#4b3a30', 'd.7', 6) for x in (p + .15, q - .15)]; [s.cb((x, y0, .01), (x, y1 - .02, e - .05), .014, '#4b3a30', 'd.7', 5) for x in (p + .15, 3.8, q - .15)]
    s.canak(5.65, .62, .62, .46, '#d9d8d2', (-.25, .3, .9), (-.05, -.25, -.6)); s.cb((4.4, 2.9, .9), (4.35, 1.05, 1.0), .006, '#2a2b2c', 'd.7', 4); s.cb((5.9, 2.95, .03), (5.7, .4, .03), .007, '#2a2b2c', 'd.7', 4)
    kt(10.98, 11.25, 0, U, 0, .03, '#cfcabc', 'd.9', .01); return s
yaz('dk_camevust1', camevust)
def camyan(y):
    s = Yol(y); kt = s.kt; R = random.Random(3121); G = [(1.9, 4.3, .85, 2.25), (5.9, 6.6, 1.1, 2.1), (8.1, 9.8, .9, 2.2)]; dolu(s, E2, G, .14, SIVA); dip(s, 0, E2); kirli(s, E2, .06, U, G, R, is_=(7.05, .2, 2.0))
    pen(s, *G[0], 4, R, '#a5a196', .8); pen(s, *G[2], 3, R, GAH, .6); kt(5.9, 6.6, 1.1, 2.1, -.12, -.05, '#6b5d4e', 'd.9'); y and [kt(5.92, 6.58, 1.12 + .2 * i, 1.29 + .2 * i, -.05, -.02, renk('#7d6c5a') * R.uniform(.8, 1.15), 'd.9', .006) for i in range(5)]
    return s
yaz('dk_camyan', camyan)
def camyanust(y):
    s = Yol(y); R = random.Random(3131); G = [tuple(g) for g in BOS['camyan'][0]]; kirli(s, E2, 0, U, G, R, is_=(7.0, -.4, .5)); pen(s, *G[0], 4, R, GAH, .8); pen(s, *G[1], 1, R, AH, 1); pen(s, *G[2], 3, R, GAH, .8); s.kt(0, .27, 0, U, 0, .03, '#cfcabc', 'd.9', .01); s.boru(10.6, 0, U, .07, .05, '#8d8a80'); return s
yaz('dk_camyanust1', camyanust)
def camcati(y):  # y = 0: ikinci katın tavanı
    s = Yol(y); kt = s.kt; R = random.Random(3141); T_ = 1.1; x0, x1, z1, z0 = -T_, E1 + T_, T_, -E2 - T_; e, H = -.04, 2.35; D_ = [(x0, e, z1), (x1, e, z1), (x1, e, z0), (x0, e, z0)]; M = [(5.0, H, -5.4), (6.25, H, -5.4)]
    k = Yol(y)
    for a, b, p, q in ((D_[0], D_[1], M[0], M[1]), (D_[1], D_[2], M[1], M[1]), (D_[2], D_[3], M[1], M[0]), (D_[3], D_[0], M[0], M[0])): alaturka(k, a, b, p, q, R, .3, .42)
    for a, b in ((M[0], M[1]), (D_[0], M[0]), (D_[1], M[1]), (D_[2], M[1]), (D_[3], M[0])):
        a, b = A(*a), A(*b); n = max(1, round(np.linalg.norm(b - a) / .4)) if y else 1; [k.o.cubuk(tuple(a + (b - a) * i / n + A(0, .05, 0)), tuple(a + (b - a) * min(1, (i + 1.08) / n) + A(0, .035, 0)), .1, renk('#a8715a') * R.uniform(.85, 1.15), 'd.92', 8 if y else 4) for i in range(n)]
    for q in k.o.c: L = q.mean(1, keepdims=True); g = R.uniform(.42, .68); q[:] = (q * .62 + L * .38 * np.array([1.0, .93, .82])) * g  # yıllanmış, yosunlu kiremit
    s.o.birles(k.o)
    TH = ('#77745f', '#6a6a57', '#83806a', '#5d5c4c', '#8a7f68'); n, m = (7, 5) if y else (1, 1)  # saçak altı: aralıklı eski tahtalar
    for i in range(n):
        t0, t1 = T_ * i / n, T_ * (i + 1) / n - (.012 if y else 0); h = -.12
        for j in range(m):
            c = lambda: renk(R.choice(TH)) * R.uniform(.7, 1.1); a, b = (x0 + (x1 - x0) * j / m, x0 + (x1 - x0) * (j + 1) / m); kt(a, b, h, h + .025, t0, t1, c(), 'd.93'); kt(a, b, h, h + .025, -E2 - t1, -E2 - t0, c(), 'd.93'); a, b = (z0 + T_ + E2 * j / m, z0 + T_ + E2 * (j + 1) / m); kt(-t1, -t0, h, h + .025, a, b, c(), 'd.93'); kt(E1 + t0, E1 + t1, h, h + .025, a, b, c(), 'd.93')
    if y: [kt(x - .035, x + .035, -.19, -.12, 0, T_ - .04, '#575443', 'd.93') for x in np.arange(.1, E1, .72)]; [kt(E1, E1 + T_ - .04, -.19, -.12, z - .035, z + .035, '#575443', 'd.93') for z in np.arange(-E2 + .1, 0, .72)]
    for a, b, u, v in ((x0, x1, z1 - .03, z1 + .01), (x0, x1, z0 - .01, z0 + .03), (x0 - .01, x0 + .03, z0, z1), (x1 - .03, x1 + .01, z0, z1)):
        uz = b - a > 1; r = 9 if y else 1
        for i in range(r): p, q = (a + (b - a) * i / r, a + (b - a) * (i + 1) / r) if uz else (u + (v - u) * i / r, u + (v - u) * (i + 1) / r); w = R.uniform(-.17, -.13); c = renk(R.choice(TH)) * R.uniform(.7, 1.05); kt(p, q, w, .0, u, v, c, 'd.93') if uz else kt(a, b, w, .0, p, q, c, 'd.93')
    kt(-.02, E1 + .02, -.12, -.02, -E2, .02, '#a29b8c', 'd.9'); kt(7.6, 8.3, .9, 2.7, -7.6, -7.0, '#8a7566', 'd.93', .02); kt(7.5, 8.4, 2.7, 2.8, -7.7, -6.9, '#77726a', 'd.93', .02); return s
yaz('dk_camcati', camcati)

# ================ çit, konteyner, traktör
def yesilcit(y):  # 1 m'lik parça: tel örgüye bağlanmış yapma çim
    s = Yol(y); R = random.Random(3201); C = ('#1f5a3a', '#2a6b46', '#17442d', '#367a52', '#225f3c'); n, m = (7, 8) if y else (2, 2); Q = [(-.5 + i / n, .03 + 1.03 * j / m, k * .025) for k in (1, -1) for j in range(m + 1) for i in range(n + 1)]; w = n + 1; o = (m + 1) * w
    s.o.ekle(Q, [f if not k else f[::-1] for k in (0, 1) for j in range(m) for i in range(n) for a in (k * o + j * w + i,) for f in ((a, a + 1, a + w + 1, a + w),)], np.array([renk(R.choice(C)) * (R.uniform(.45, 1.0) if 0 < i % w < n else .72) for i in range(2 * o)]), 'd.9')
    for i in range(430 if y else 14):
        x, h, k = R.uniform(-.5, .5), R.uniform(.03, 1.09), R.choice((-1, 1)); g = (.04 if y else .09) * R.uniform(.7, 1.3); P = A(x, h, k * R.uniform(.03, .055)); u = A(math.cos(q := R.uniform(0, 6.283)), math.sin(q), R.uniform(-.5, .5)) * g; v = A(-math.sin(q), math.cos(q), R.uniform(-.5, .5)) * g * .45; s.o.ekle([P - u, P - v, P + u, P + v], [(0, 1, 2, 3)], renk(R.choice(C)) * R.uniform(.75, 1.3), 'd.8')
    return s
yaz('dk_yesilcit', yesilcit)
def citdirek(y): s = Yol(y); s.cb((0, -.3, 0), (0, 1.5, 0), .045, '#5a3c2c', 'd.8', 9); s.cb((0, 1.5, 0), (0, 1.52, 0), .05, '#4a3226', 'd.8', 9); return s
yaz('dk_citdirek', citdirek)
def konteyner(acik):
    def yap(y):  # galvanizli dört tekerlekli konteyner; önü +z
        s = Yol(y); GV, KY = '#a7b0b8', '#8c969e'; y0, y1 = .3, 1.2; a, b = A(.58, y0, .42), A(.68, y1, .5)
        V = [(sx * q[0], q[1], sz * q[2]) for q in (a, b) for sx, sz in ((-1, 1), (1, 1), (1, -1), (-1, -1))]; Vi = [(v[0] * .95, v[1] + (.04 if i < 4 else 0), v[2] * .94) for i, v in enumerate(V)]
        s.o.ekle(V, [(i, (i + 1) % 4, 4 + (i + 1) % 4, 4 + i) for i in range(4)] + [(3, 2, 1, 0)], np.array([renk(GV) * (.82 if i < 4 else 1) for i in range(8)]), 'm.45'); s.o.ekle(Vi, [(4 + i, 4 + (i + 1) % 4, (i + 1) % 4, i) for i in range(4)] + [(0, 1, 2, 3)], '#3f464b' if acik else KY, 'd.8')
        for sz in (1, -1): s.kt(-.71, .71, y1 - .05, y1 + .015, sz * .5 - .03, sz * .5 + .03, KY, 'm.45', .01)
        for sx in (1, -1): s.kt(sx * .68 - .03, sx * .68 + .03, y1 - .05, y1 + .015, -.5, .5, KY, 'm.45', .01); s.cb((sx * .66, 1.0, 0), (sx * .82, 1.0, 0), .03, '#5e676e', 'm.4', 10); s.kt(sx * .665 - .02, sx * .665 + .02, .78, 1.12, -.1, .1, KY, 'm.45', .01)
        ort = lambda t: a + (b - a) * t
        if y:
            for x in (-.45, .45):  # köşe çıtaları ve kabartma çerçeve
                for t0, t1 in ((.06, .94),): p, q = ort(t0), ort(t1); s.o.cubuk((x * p[0] / .58, p[1], p[2] + .004), (x * q[0] / .58, q[1], q[2] + .004), .016, KY, 'm.45', 6)
            for t in (.1, .52, .92): p = ort(t); s.o.cubuk((-p[0] * .97, p[1], p[2] + .004), (p[0] * .97, p[1], p[2] + .004), .013, KY, 'm.45', 6); [s.o.cubuk((sx * (p[0] + .004), p[1], -p[2] * .95), (sx * (p[0] + .004), p[1], p[2] * .95), .013, KY, 'm.45', 6) for sx in (1, -1)]
            [s.o.tup(egri([(sx * .68, .9, .3), (sx * .75, .88, .3), (sx * .75, .88, .1), (sx * .68, .9, .1)], 8), .011, '#c3cad0', 'm.35', 6) for sx in (1, -1)]
        for sx in (1, -1):
            for sz in (1, -1): x, z = sx * .47, sz * .32; s.kt(x - .05, x + .05, .2, .31, z - .05, z + .05, '#5e676e', 'm.5', .008); s.o.torna([(.0, -.028), (.09, -.028), (.1, -.015), (.1, .015), (.09, .028), (.0, .028)], '#26282b', 'd.85', 16 if y else 8, 'x', (x, .1, z + .02)); s.kt(x - .045, x - .035, .08, .24, z - .02, z + .04, '#8c969e', 'm.45'); s.kt(x + .035, x + .045, .08, .24, z - .02, z + .04, '#8c969e', 'm.45')
        o = Orgu(); n = 9 if y else 4; KP = '#6b757d' if acik else '#98a2ab'; Q = [(k * .72, .02 + .1 * math.sin(pi * i / n), .54 - 1.08 * i / n) for i in range(n + 1) for k in (-1, 1)]; o.ekle(Q, [(i * 2, i * 2 + 1, i * 2 + 3, i * 2 + 2) for i in range(n)], KP, 'm.5'); o.ekle([(q[0], q[1] - .018, q[2]) for q in Q], [(i * 2 + 2, i * 2 + 3, i * 2 + 1, i * 2) for i in range(n)], renk(KP) * .55, 'd.8')
        for k in (0, 1): o.ekle([Q[i * 2 + k] for i in range(n + 1)] + [(Q[k][0], -.02, .54), (Q[k][0], -.02, -.54)], [tuple(range(n + 1)) + (n + 2, n + 1)], renk(KP) * .9, 'm.5')
        o.kutu((0, .0, .545), (1.44, .05, .02), KY, 'm.45', .005); o.cubuk((-.3, .0, .575), (.3, .0, .575), .012, '#c3cad0', 'm.35', 6)
        if y: [o.kutu((x, .075, 0), (.035, .1, .8), renk(KP) * .92, 'm.5', .01) for x in (-.4, 0, .4)] if acik else None
        if acik: s.o.birles(o, don('x', -1.72), A(0, y1 + .07, -.55) + np.asarray(don('x', -1.72)) @ A(0, 0, .54))
        else: s.o.birles(o, np.eye(3), A(0, y1 + .02, 0))
        return s
    return yap
yaz('dk_konteyner', konteyner(False)); yaz('dk_konteynera', konteyner(True))
def traktor(y):  # eski kırmızı traktör, markasız; önü +z
    s = Yol(y); kt = s.kt; K, G_, L = '#b3251f', '#3a3c3e', '#1f2022'; n = 26 if y else 10
    def teker(x, h, z, r, w, jr, c):
        s.o.torna([(jr, -w / 2), (r * .93, -w / 2), (r, -w * .32), (r, w * .32), (r * .93, w / 2), (jr, w / 2)], L, 'd.92', n, 'x', (x, h, z), True); s.o.torna([(.0, -w * .16), (jr * .55, -w * .2), (jr, -w * .4), (jr, w * .4), (jr * .55, w * .2), (.0, w * .16)], c, 'd.55', n, 'x', (x, h, z))
        if y and r > .5: [s.o.kutu((x + e * w * .24, h + math.cos(q) * (r + .012), z + math.sin(q) * (r + .012)), (w * .5, .05, .06), L, 'd.92', .01, don('x', q) @ don('y', e * .5)) for k in range(18) for e in (-1, 1) for q in (6.283 * (k + (e > 0) * .5) / 18,)]
    for sx in (-1, 1): teker(sx * .72, .66, -.75, .66, .34, .36, '#d9d2c0'); teker(sx * .62, .36, 1.15, .36, .18, .2, '#d9d2c0')
    s.cb((-.7, .66, -.75), (.7, .66, -.75), .11, G_, 'd.6', 10); s.cb((-.6, .36, 1.15), (.6, .36, 1.15), .05, G_, 'd.6', 8); kt(-.2, .2, .45, .85, -1.0, .35, G_, 'd.6', .04); kt(-.16, .16, .45, .8, .3, 1.35, G_, 'd.6', .03)
    kt(-.27, .27, .82, 1.22, .15, 1.42, K, 'd.4', .07); kt(-.24, .24, .55, 1.18, 1.36, 1.46, '#c9c6bd', 'd.5', .03); y and [kt(-.21, .21, h, h + .018, 1.455, 1.468, '#3a3c3e', 'd.6') for h in np.arange(.62, 1.12, .055)]
    for sx in (-1, 1):  # çamurluk, far
        q = np.linspace(-.5, 1.9, 9 if y else 5); V = [(sx * x, .66 + .75 * math.sin(t), -.75 + .75 * math.cos(t)) for t in q for x in (.42, .94)]; s.o.ekle(V, [(i * 2, i * 2 + 1, i * 2 + 3, i * 2 + 2) for i in range(len(q) - 1)], K, 'd.4'); s.o.ekle([(sx * .42, .66 + .75 * math.sin(t), -.75 + .75 * math.cos(t)) for t in q] + [(sx * .42, .75, -.75)], [tuple(range(len(q) + 1))], renk(K) * .85, 'd.5'); s.o.torna([(.0, -.05), (.07, -.05), (.1, .04), (.09, .05), (.0, .05)], '#d8d6ce', 'd.3', 12 if y else 6, 'z', (sx * .38, 1.0, 1.3))
    kt(-.24, .24, 1.0, 1.08, -.95, -.5, '#2b2b2c', 'd.8', .03); kt(-.24, .24, 1.05, 1.4, -1.0, -.93, '#2b2b2c', 'd.8', .03); s.cb((0, .9, -.9), (0, 1.02, -.75), .05, G_, 'd.6', 6); s.cb((0, 1.0, .15), (0, 1.42, -.2), .02, G_, 'm.5', 6); o = Orgu(); o.torna([(.2 + .018 * math.cos(t), .018 * math.sin(t)) for t in np.linspace(0, 6.283, 7)[:-1]], '#1d1e1f', 'd.7', 18 if y else 8, 'z', (0, 0, 0), True); [o.cubuk((0, 0, 0), (.2 * math.sin(t), .2 * math.cos(t), 0), .01, '#1d1e1f', 'd.7', 5) for t in (0, 2.09, 4.19)]; s.o.birles(o, don('x', -.7), A(0, 1.44, -.22)); s.cb((.14, 1.2, .95), (.14, 1.85, .95), .03, '#4b4440', 'm.7', 8); s.cb((.14, 1.35, .95), (.14, 1.62, .95), .055, '#4b4440', 'm.7', 8)
    kt(-.42, -.2, .55, .59, -.35, .15, G_, 'd.7'); kt(.2, .42, .55, .59, -.35, .15, G_, 'd.7'); return s
yaz('dk_traktor', traktor)
bitir()
