# Meydan bitkileri ve ot: public/model/doga.glb. Yapraklar saydam doku değil gerçek ağdır (iki üçgen).
#   blender -b --factory-startup --python araclar/blender/doga.py [-- --resim <klasör>]
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
temiz(); obs = []; pi = math.pi
def yaz(ad, o, u=None, golge=.5, isin=14, **k): obs.append(parca(ad, o, golge, isin=isin, **k)); (obs.append(parca(ad + '_u', u, golge, isin=10, **k)) if u else None)
def yapraklar(o, P, N, boy, en, renkler, R, egim=.5, kod='d.75', kat=.18, uc=1.12):
    """P noktalarında, N'ye yakın bakan baklava yapraklar; ucu açık, dibi koyu"""
    n = len(P); P, N = np.asarray(P, float), np.asarray(N, float); N = N / np.linalg.norm(N, axis=1, keepdims=True); q = N + R.normal(0, egim, (n, 3)); q /= np.linalg.norm(q, axis=1, keepdims=True)
    t = np.cross(q, R.normal(0, 1, (n, 3))); t /= np.linalg.norm(t, axis=1, keepdims=True); s = np.cross(q, t); b = (np.asarray(boy) * R.uniform(.75, 1.25, n))[:, None]; e = b * en
    V = np.stack([P - t * b * .5, P + s * e * .5 + q * b * kat, P + t * b * .5, P - s * e * .5 + q * b * kat], 1).reshape(-1, 3); c = np.array([renk(x) for x in renkler])[R.integers(0, len(renkler), n)] * R.uniform(.78, 1.2, (n, 1)); C = np.stack([c * .7, c, c * uc, c], 1).reshape(-1, 3)
    F = [f for i in range(0, 4 * n, 4) for f in ((i, i + 1, i + 2), (i, i + 2, i + 3))]; a = np.cross(V[1] - V[0], V[2] - V[0]); F = F if a @ q[0] > 0 else [f[::-1] for f in F]; o.ekle(V, F, C, kod)
def kure_nokta(R, n, alt=-.35):
    y = R.uniform(alt, 1, n); a = R.uniform(0, 2 * pi, n); r = np.sqrt(1 - y * y); return np.stack([np.sin(a) * r, y, np.cos(a) * r], 1)
def cicek(o, p, n, r, R, y=True):
    """gül: içe kıvrık üç halka taç yaprağı; rengi oyunda verilir ('t')"""
    q = Orgu(); k = 5
    for j, (rr, h, ac) in enumerate(((1, .05, .75), (.72, .22, .35), (.4, .34, .05)) if y else ((1, .1, .4),)):
        for i in range(k):
            a = (i + j * .5) / k * 2 * pi; d = A(math.sin(a), 0, math.cos(a)); s = A(math.cos(a), 0, -math.sin(a)); V = [d * .12 * rr, d * rr * .75 + s * rr * .52 + A(0, h + .3 * rr, 0), d * rr * (.85 + ac * .3) + A(0, h + .42 * rr, 0), d * rr * .75 - s * rr * .52 + A(0, h + .3 * rr, 0)]; w = A(1, 1, 1) * (.72 + j * .12) * R.uniform(.9, 1.06); q.ekle(np.array(V) * r, [(0, 1, 2), (0, 2, 3)], np.array([w * .55, w, w * 1.05, w]), 't.7')
    n = birim(A(*n)); o.birles(q, yonelt(n, (0.13, .2, 1)) @ don('x', pi / 2), A(*p))
def gulcali(R_, H, ny, nc, cr, yb, y, tohum, YES=('#2f5a24', '#3f6f2c', '#4c7d33', '#5b8a3c', '#4a7a30', '#38682a', '#54853a', '#6b4a2c')):
    o = Orgu(); R = np.random.default_rng(tohum); d = kure_nokta(R, ny, -.55); r = R.uniform(.62, 1, (ny, 1)) ** .5; P = d * r * A(R_, H * .5, R_) + A(0, H * .52, 0); P[:, 1] = np.maximum(P[:, 1], .02); yapraklar(o, P, d * A(1, 1, 1) + A(0, .35, 0), yb, .62, YES, R, .55)
    for i in range(9 if y else 3): a = i * 2.4 + R.uniform(-.3, .3); s = R.uniform(.45, .85); e = A(math.sin(a) * R_ * s, H * R.uniform(.55, .8), math.cos(a) * R_ * s); o.tup(egri([(math.sin(a) * .03, -.03, math.cos(a) * .03), e * A(.4, .5, .4), e], 5 if y else 3), np.linspace(.012, .005, 5 if y else 3) * (1 + R_), '#4d4a2c', 'd.9', 4 if y else 3)
    d = kure_nokta(R, nc, -.05)
    for i in range(nc): p = d[i] * A(R_, H * .5, R_) * R.uniform(.98, 1.1) + A(0, H * .53, 0); cicek(o, p, d[i] + A(0, .5, 0), cr * R.uniform(.8, 1.25), R, y)
    return o
yaz('gul', gulcali(.42, .72, 470, 22, .052, .085, True, 3), gulcali(.42, .72, 60, 9, .075, .2, False, 3))
yaz('gul1', gulcali(.4, .62, 420, 25, .046, .08, True, 9), gulcali(.4, .62, 56, 10, .07, .19, False, 9))
yaz('zakkum', gulcali(1.12, 1.9, 1300, 62, .075, .2, True, 5, ('#3b6032', '#486f39', '#5a7f45', '#2f5329')), gulcali(1.12, 1.9, 150, 26, .13, .46, False, 5, ('#3b6032', '#486f39', '#5a7f45', '#2f5329')))
def cicek_kucuk(y):  # ada içi mevsimlik çiçek öbeği
    o = Orgu(); R = np.random.default_rng(2); n = 26 if y else 6; d = kure_nokta(R, n, 0); yapraklar(o, d * A(.12, .08, .12) + A(0, .05, 0), d + A(0, .5, 0), .08 if y else .15, .5, ('#3c6a2c', '#4d7c36'), R)
    for i in range(7 if y else 3): a = i * 2.4; r = .035 * math.sqrt(i) * 1.1; cicek(o, (math.sin(a) * r * 1.2, .15 + R.uniform(-.02, .03), math.cos(a) * r * 1.2), (math.sin(a) * .5, 1, math.cos(a) * .5), .03 if y else .05, R, False)
    return o
yaz('cicek', cicek_kucuk(True), cicek_kucuk(False))

def servi(y):  # 2,3 m'lik sütun servi: yukarı bakan pul demetleri
    o = Orgu(); R = np.random.default_rng(6); n = 1500 if y else 130; t = R.uniform(0, 1, n) ** 1.15; a = R.uniform(0, 2 * pi, n); g = np.interp(t, [0, .08, .3, .6, .85, 1], [.2, .36, .42, .32, .16, .02]) * (1 + .1 * np.sin(a * 5 + t * 9)); r = g * R.uniform(.72, 1.04, n); d = np.stack([np.sin(a), 0 * a, np.cos(a)], 1); P = d * r[:, None]; P[:, 1] = .16 + t * 2.12
    b = np.linalg.norm(P, axis=1) * 0 + (.17 if y else .5); T = d * .32 + A(0, 1, 0) + R.normal(0, .13, (n, 3)); T /= np.linalg.norm(T, axis=1, keepdims=True); S = np.cross(T, d + R.normal(0, .35, (n, 3))); S /= np.linalg.norm(S, axis=1, keepdims=True); b = (b * R.uniform(.7, 1.2, n) * (1 - t * .35))[:, None]; e = b * .34
    V = np.stack([P - T * b * .5, P + S * e * .5 + d * b * .1, P + T * b * .5, P - S * e * .5 + d * b * .1], 1).reshape(-1, 3); c = np.array([renk(x) for x in ('#2c5226', '#35602c', '#437237', '#274a22')])[R.integers(0, 4, n)] * R.uniform(.8, 1.2, (n, 1)); C = np.stack([c * .55, c * .9, c * 1.25, c * .9], 1).reshape(-1, 3); F = []
    for i in range(n): k = 4 * i; f = (k, k + 1, k + 2) if np.cross(V[k + 1] - V[k], V[k + 2] - V[k]) @ d[i] > 0 else (k, k + 2, k + 1); F += [f, (k, k + 2, k + 3) if f[1] == k + 1 else (k, k + 3, k + 2)]
    o.ekle(V, F, C, 'd.85'); o.torna([(.0, .15), (.24, .2), (.32, .7), (.2, 1.5), (0, 2.1)], '#1d3618', 'd.95', 10 if y else 6, 'y'); o.cubuk((0, -.1, 0), (0, .3, 0), .06, '#5b4a38', 'd.95', 8 if y else 4); return o
yaz('servi', servi(True), servi(False))

def palmiye(y):  # kısa yelpaze değil tüysü yapraklı palmiye
    o = Orgu(); R = np.random.default_rng(12); K = 12 if y else 6
    if y:
        for i in range(9):  # gövdede eski yaprak dipleri
            for j in range(9): a = (j + i * .5) / 9 * 2 * pi; h = .04 + i * .145; r = .205 - i * .004; d = A(math.sin(a), 0, math.cos(a)); s = A(math.cos(a), 0, -math.sin(a)); c = renk('#6f5a42') * R.uniform(.75, 1.15); o.ekle([d * r + s * .07 + A(0, h, 0), d * r - s * .07 + A(0, h, 0), d * (r + .075) + A(0, h + .15, 0), d * (r - .06) + A(0, h + .16, 0)], [(1, 0, 2), (0, 3, 2), (3, 1, 2)], c, 'd.95')
    o.torna([(.0, -.1), (.23, -.1), (.2, .1), (.17, 1.2), (.09, 1.42), (0, 1.45)], '#4e3f2f', 'd.95', K, 'y')
    n = 26 if y else 12; m = 19 if y else 5
    for i in range(n):
        a = i * 2.39996; f = i / n; kal = 1.2 - f * 1.35 + R.uniform(-.1, .1); L = 1.55 + .35 * math.sin(f * pi); d = A(math.sin(a), 0, math.cos(a)); P = [A(0, 1.32, 0) + d * .05]; e = kal
        for j in range(8 if y else 4): P.append(P[-1] + (d * math.cos(e) + A(0, math.sin(e), 0)) * L / (8 if y else 4)); e -= .2 if y else .42
        P = np.array(P); o.tup(P, np.linspace(.022, .004, len(P)), '#8a9a4e', 'd.7', 4 if y else 3); s = np.cross(d, A(0, 1, 0)); V, F, C = [], [], []; c = renk(R.choice(['#5f8a3a', '#6f9a42', '#507a33'])) * R.uniform(.85, 1.15)
        for j in range(m):
            t = .12 + .88 * j / (m - 1); x = t * (len(P) - 1); k = min(int(x), len(P) - 2); p = P[k] + (P[k + 1] - P[k]) * (x - k); u = birim(P[k + 1] - P[k]); up = np.cross(s, u); up = up if up[1] > 0 else -up; l = (.42 * math.sin(min(1, t * 1.5 + .25) * pi * .62 + .2) * (1 - t * .45)) * 1.15; w = .02 if y else .085
            for z in (-1, 1): v = birim(s * z * .9 + u * (.55 + t * .5) + up * .28); i0 = len(V); V += [p - u * w, p + u * w, p + v * l - A(0, l * .28, 0)]; F.append((i0, i0 + 1, i0 + 2) if (np.cross(V[i0 + 1] - V[i0], V[i0 + 2] - V[i0]) @ up) > 0 else (i0, i0 + 2, i0 + 1)); C += [c * .8, c * .8, c * 1.15]
        o.ekle(V, F, np.array(C), 'd.6')
    return o
yaz('palmiye', palmiye(True), palmiye(False), .35)

ALA = ('#5d7a34', '#7f9440', '#c9c97a', '#dcd993', '#6c8639', '#a3ad58')
def cit(y):  # yarım metrelik budanmış alacalı çit parçası, z boyunca; en ,72 boy ,82
    o = Orgu(); R = np.random.default_rng(31); n = 620 if y else 70; w, h, l = .36, .82, .27; al = R.uniform(0, 1, n) * (2 * h + 2 * w); P, N = [], []
    for q in al:
        z = R.uniform(-l, l); e = R.uniform(-.035, .012)
        if q < h: P.append((-w - e, q, z)); N.append((-1, .25, 0))
        elif q < h + 2 * w: P.append((q - h - w, h + e, z)); N.append((0, 1, 0))
        else: P.append((w + e, q - h - 2 * w, z)); N.append((1, .25, 0))
    yapraklar(o, P, N, .062 if y else .2, .62, ALA, R, .5); o.kutu((0, h / 2 - .02, 0), (w * 2 - .05, h - .02, .5), '#4a5a28', 'd.95', 0); return o
yaz('cit', cit(True), cit(False), .35)
def topak(y):  # yarıçapı 1, ortası y=.8
    o = Orgu(); R = np.random.default_rng(17); n = 900 if y else 90; d = kure_nokta(R, n, -.75); yapraklar(o, d * R.uniform(.9, 1.02, (n, 1)) * A(1, .9, 1) + A(0, .82, 0), d, .17 if y else .5, .62, ALA[:2] + ALA[4:], R, .45); o.kure((0, .82, 0), (.9, .81, .9), '#46582a', 'd.95', 12 if y else 7, 8 if y else 5); return o
yaz('topak', topak(True), topak(False), .3)

def yapraksiz(y):  # 6,5 m; kışın çıplak kalan meydan ağacı
    o = Orgu(); r = random.Random(2207); Y = A(0, 1, 0); KB = ['#82736a', '#7a6c61', '#74675c', '#6d6258', '#6a5f55', '#655a50']
    def dal(a, d, L, R_, k):
        ns = (6 if k > 3 else 4 if k > 1 else 3) if y else 2; P = [a]; e = d; sap = A(r.uniform(-1, 1), r.uniform(-.2, .7), r.uniform(-1, 1)) * .16
        for i in range(ns): e = birim(e + sap / ns * (1 + r.uniform(-.8, .8)) + (A(r.uniform(-1, 1), 0, r.uniform(-1, 1)) * .07 if y else 0)); P.append(P[-1] + e * L / ns)
        q = np.linspace(R_, R_ * .66, len(P)); 
        if k == 5: q[0] *= 1.75; q[1] *= 1.08
        if y or k > 1: o.tup(np.array(P), q, KB[k], 'd.95', (10 if k > 4 else 7 if k > 3 else 5 if k > 1 else 3) if y else (5 if k > 3 else 3))
        elif k == 1: o.tup(np.array([P[0], P[-1] + e * L * .5]), [R_ * 1.3, R_ * .4], KB[k], 'd.95', 3)
        if not k: return
        n = 4 if k == 5 else 3 if k > 2 else 2 + (r.random() < .45); f0 = r.random() * 6.28
        for i in range(n):
            f = f0 + i / n * 6.28 + (r.random() - .5) * .8; ac = (.5 if k == 5 else .42) + r.random() * .32; u = A(math.cos(f), 0, math.sin(f)); u = birim(u - e * (u @ e)); v = e * math.cos(ac) + u * math.sin(ac); v[1] += .16; dal(P[-1] - e * R_ * .3, birim(v), L * (.62 + r.random() * .2) * (.72 if k == 5 else 1), R_ * .62, k - 1)
        if y and k in (3, 4): f = r.random() * 6.28; u = A(math.cos(f), .5, math.sin(f)); dal(P[ns // 2], birim(u + e * .5), L * .4, R_ * .3, 1)
    dal(A(0, -.12, 0), birim(A(.03, 1, -.02)), 2.5, .125, 5); return o
yaz('ciplak', yapraksiz(True), yapraksiz(False), .25)

def ot():  # rüzgârda sallanan ot tutamı: kök koyu, uç açık renk oyunda; boy 1
    o = Orgu(); R = random.Random(4); V, F = [], []
    for b in range(5):
        a = b * 2.4; q = .02 + b * .022; p = A(math.cos(a) * q, 0, math.sin(a) * q); d = A(math.cos(a + .5), 0, math.sin(a + .5)); s = A(-d[2], 0, d[0]); h = .72 + (b * 37 % 10) * .045; w = .013; e = .1 + (b % 3) * .09; k = len(V); V += [p - s * w, p + s * w, p + d * e * .3 + A(0, h * .55, 0) - s * w * .75, p + d * e * .3 + A(0, h * .55, 0) + s * w * .75, p + d * e + A(0, h, 0)]; F += [(k, k + 1, k + 3), (k, k + 3, k + 2), (k + 2, k + 3, k + 4)]
    o.ekle(V, F, '#ffffff', 'd.9'); return o
obs.append(parca('ot', ot(), 0))
def cimtutam(y):  # adaların içindeki kısa çim
    o = Orgu(); R = np.random.default_rng(8); V, F, C = [], [], []
    for b in range(26 if y else 7): a, q = R.uniform(0, 6.28), math.sqrt(R.random()) * .17; p = A(math.cos(a) * q, 0, math.sin(a) * q); d = A(math.cos(a), 0, math.sin(a)); f = R.uniform(0, 6.28); s = A(math.cos(f), 0, math.sin(f)) * (.007 if y else .02); h = R.uniform(.06, .13); k = len(V); V += [p - s, p + s, p + d * h * .4 + A(0, h, 0)]; F.append((k, k + 1, k + 2)); c = renk(R.choice(['#5d7f33', '#6f9040', '#4f722c', '#8a9a4e'])) * R.uniform(.85, 1.15); C += [c * .5, c * .5, c * 1.1]
    o.ekle(V, F, np.array(C), 'd.9'); return o
obs += [parca('cimtutam', cimtutam(True), 0), parca('cimtutam_u', cimtutam(False), 0)]
for ek, p in (('', .012), ('_u', 0)): o = Orgu(); o.kutu((0, 0, 0), (.225, .24, .12), '#ffffff', 't.9', p); obs.append(parca('tugla' + ek, o, 0))

print({o.name: ucgen([o]) for o in obs}); disa('doga', obs, True)
if '--resim' in sys.argv:
    d = sys.argv[sys.argv.index('--resim') + 1]; g = {o.name: o for o in obs}
    for ad, l, goz, bak, k in (('d1', ['gul'], (.8, .9, 1.6), (0, .38, 0), {}), ('d2', ['zakkum'], (2, 1.7, 4), (0, 1, 0), {}), ('d3', ['servi'], (1.5, 1.5, 4), (0, 1.15, 0), {}), ('d4', ['palmiye'], (3, 1.6, 5.5), (0, 1.5, 0), {}), ('d5', ['cit'], (1, 1.2, 1.7), (0, .4, 0), {}), ('d6', ['topak'], (2, 1.8, 4), (0, .8, 0), {}), ('d7', ['ciplak'], (4, 2, 12), (0, 3.2, 0), {}), ('d8', ['ot'], (.8, .7, 2), (0, .5, 0), {}), ('d9', ['cicek'], (.3, .35, .5), (0, .1, 0), {}), ('d10', ['zakkum_u'], (2, 1.7, 4), (0, 1, 0), {}), ('d11', ['servi_u'], (1.5, 1.5, 4), (0, 1.15, 0), {}), ('d12', ['ciplak_u'], (4, 2, 12), (0, 3.2, 0), {})): goruntu(f'{d}/{ad}.png', [g[n] for n in l], goz, bak, **k)
