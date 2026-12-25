# Özel dükkân cepheleri: public/model/dukkan.glb
#   blender -b --factory-startup --python araclar/blender/dukkan.py [-- --resim <klasör>]
# Eksenler: x = caddeden bakınca sağ, y yukarı (0 = dükkân zemini), z = caddeye doğru. Saydam camlar, içerideki eşyalar ve değiştirilebilen yazılar oyundadır (src/{celikbas,kahve,carsi}.ts).
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ortak import *
temiz(); obs = []; pi = math.pi; U, BY, KREM = 2.95, '#eceae4', '#e4d9c0'
def yaz(ad, f, golge=.35):
    for y in (True, False): obs.append(parca(ad + ('' if y else '_u'), f(y).o, golge, .65, 18 if y else 9, keskin=35))
class Cep:
    """Cephe kurucu; y: yakın (ayrıntılı) sürüm"""
    def __init__(s, y): s.o, s.y = Orgu(), y
    def kt(s, x0, x1, y0, y1, z0, z1, c, m='d.85', r=0): s.o.kutu(((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), (x1 - x0, y1 - y0, z1 - z0), c, m, r if s.y else 0); return s
    def cb(s, a, b, r, c, m='d.5', n=8): s.o.cubuk(a, b, r, c, m, n if s.y else 4); return s
    def dogra(s, x0, x1, y0, y1, z0, z1, c, m='d.45'):  # doğrama çubuğu: gövde + öndeki ince çıta
        s.kt(x0, x1, y0, y1, z0, z1, c, m, .007)
        if s.y:
            a, b = (x1 - x0), (y1 - y0); k = min(a, b) * .28
            if min(a, b) > .035: s.kt(x0 + (k if a < b else 0), x1 - (k if a < b else 0), y0 + (k if b <= a else 0), y1 - (k if b <= a else 0), z1 - .004, z1 + .009, renk(c) * 1.06, m, .004)
    def pencere(s, x0, x1, y0, y1, n, c=BY, yat=(), z=-.07, fit=True):
        w = (x1 - x0) / n
        for i in range(n + 1): x = x0 + w * i; a = 0 if i == 0 else -.06 if i == n else -.03; s.dogra(x + a, x + a + .06, y0, y1, z - .04, z + .04, c)
        for t in (y0, y1 - .06, *yat): s.dogra(x0, x1, t, t + (.035 if t in yat else .06), z - .038, z + .038, c)
        if s.y and fit:  # cam çıtası (fitil)
            for i in range(n):
                a, b = x0 + w * i + (.06 if i == 0 else .03), x0 + w * (i + 1) - (.06 if i == n - 1 else .03)
                for p, q, u, v in ((a, a + .008, y0 + .06, y1 - .06), (b - .008, b, y0 + .06, y1 - .06), (a, b, y0 + .06, y0 + .068), (a, b, y1 - .068, y1 - .06)): s.kt(p, q, u, v, z - .01, z + .012, '#2a2c2e', 'd.7')
    def denizlik(s, x0, x1, y, c='#d9d0bd', e=.07): s.kt(x0, x1, y, y + .055, -.14, e, c, 'd.7', .012); s.y and s.kt(x0 + .02, x1 - .02, y - .015, y, e - .035, e - .015, renk(c) * .8, 'd.8')
    def kol(s, x, y0, y1, z=.0, c='#c9ccd0'):  # çekme kol
        s.cb((x, y0, z + .055), (x, y1, z + .055), .013, c, 'm.25', 10); [s.cb((x, h, z), (x, h, z + .055), .009, c, 'm.25', 6) for h in (y0 + .04, y1 - .04)] if s.y else 0
    def mandal(s, x, y, z, yon=1, c='#aeb2b5'):  # aynalı kapı kolu
        s.kt(x - .02, x + .02, y - .11, y + .11, z, z + .008, c, 'm.35', .004); s.cb((x, y + .03, z), (x, y + .03, z + .045), .009, c, 'm.3'); s.cb((x, y + .03, z + .045), (x + yon * .11, y + .03, z + .045), .009, c, 'm.3'); s.y and s.cb((x, y - .06, z), (x, y - .06, z + .012), .008, '#3a3a3a', 'd.5')
    def mentese(s, x, ys, z, c='#8f9396'): [s.cb((x, h - .05, z), (x, h + .05, z), .012, c, 'm.4', 8) for h in ys] if s.y else 0
    def boru(s, x, y0, y1, z, r=.05, c='#eeeae0'):  # yağmur borusu: ekler, kelepçeler, dirsek
        s.cb((x, y0 + .12, z), (x, y1, z), r, c, 'd.45', 14); s.o.tup([(x, y0 + .13, z), (x, y0 + .07, z + .015), (x, y0 + .02, z + .09)], r * 1.04, c, 'd.45', 12 if s.y else 4)
        for h in np.arange(y0 + .55, y1 - .1, 1.1): s.o.torna([(r, h - .025), (r + .009, h - .02), (r + .009, h + .02), (r, h + .025)], '#9aa0a3', 'm.4', 14 if s.y else 5, 'y', (x, 0, z)); s.kt(x - .012, x + .012, h - .012, h + .012, 0, z, '#9aa0a3', 'm.4')
    def tente(s, x0, x1, y, e, dus, etek, c, c2=None, kol=True, dalga=False, renkbar='#c4c7c9'):
        """Eğik kumaş tente: kasnak borusu, hafif sarkan dilimli bez, ön bar, katlanır kollar, kıvrımlı etek"""
        n = max(1, round((x1 - x0) / .3)); K = [renk(c), renk(c2 or c)]; Z = np.linspace(.02, e, 7 if s.y else 2); g = (x1 - x0) / n; ky = lambda z, x: y - dus * z / e - (.028 * math.sin(pi * z / e) * (1 + .35 * math.sin(x * 2.1)) if s.y else 0)
        for i in range(n):
            a, b = x0 + g * i, x0 + g * (i + 1); k = K[i % 2] * (1 if c2 else (.985 if i % 2 else 1.0)); s.o.ekle([(x, ky(z, x), z) for z in Z for x in (a, b)], [(j * 2, j * 2 + 2, j * 2 + 3, j * 2 + 1) for j in range(len(Z) - 1)], k, 'd.92'); m = 6 if s.y else 1; P = []
            for j in range(m + 1):
                x = a + g * j / m; d = etek - (.035 * (1 - abs(math.sin((x - x0) / .3 * pi))) if dalga and s.y else 0); zz = e + (.006 * math.sin(x * 23) if s.y and etek > .1 else 0); P += [(x, y - dus, e), (x, y - dus - d * .5, zz + .003), (x, y - dus - d, zz + .006)]
            s.o.ekle(P, [(j * 3 + q, j * 3 + q + 1, j * 3 + q + 4, j * 3 + q + 3) for j in range(m) for q in (0, 1)], k * .86, 'd.92')
        for x in (x0, x1): s.o.ekle([(x, y, .02), (x, y - dus - .02, .02), (x, y - dus - .02, e), (x, y - dus, e)], [(0, 1, 2, 3)], K[0] * .8, 'd.92') if etek > .1 else 0
        s.cb((x0, y + .012, .055), (x1, y + .012, .055), .042, renkbar, 'm.45', 12); s.cb((x0, y - dus - .008, e - .022), (x1, y - dus - .008, e - .022), .02, renkbar, 'm.4', 8)
        if kol:
            for i in range(max(2, round((x1 - x0) / 2.6) + 1)):
                x = x0 + .18 + (x1 - x0 - .36) * i / max(1, round((x1 - x0) / 2.6)) if i else x0 + .18; dx = .22 if x < (x0 + x1) / 2 else -.22; A0, B0, C0 = (x, y - .1, .05), (x + dx, y - dus * .5 - .085, e * .52), (x, y - dus - .03, e - .03); s.cb(A0, B0, .016, renkbar, 'm.4'); s.cb(B0, C0, .014, renkbar, 'm.4')
                if s.y: s.o.kure(B0, .024, renkbar, 'm.45', 8, 6); s.kt(x - .035, x + .035, y - .16, y - .04, 0, .06, renkbar, 'm.45', .008)
        return y - dus
    def tabela(s, x0, x1, y0, y1, d, c='#d8d5cd', lamba=0, alt='#b9bcbe'):  # ışıklı tabela kasası: alüminyum çerçeve; yüzü oyunda
        s.kt(x0, x1, y0, y1, 0, d - .012, c, 'd.5', .01)
        for p, q, u, v in ((x0 - .012, x1 + .012, y1 - .03, y1 + .012), (x0 - .012, x1 + .012, y0 - .012, y0 + .03), (x0 - .012, x0 + .03, y0, y1), (x1 - .03, x1 + .012, y0, y1)): s.kt(p, q, u, v, d - .05, d + .012, alt, 'm.35', .005)
        for i in range(lamba):  # öne uzanan armatürler
            x = x0 + (x1 - x0) * (i + .5) / lamba; s.o.tup(egri([(x, y1 - .02, .03), (x, y1 + .14, .1), (x, y1 + .2, d + .16), (x, y1 + .14, d + .3)], 9 if s.y else 3), .011, '#2b2d2f', 'm.5', 6 if s.y else 3); s.o.torna([(.0, .0), (.03, .0), (.045, .03), (.075, .1), (.07, .1), (.0, .05)][::-1], '#2b2d2f', 'd.5', 12 if s.y else 5, 'z', (0, 0, 0)) if False else s.o.birles(Orgu().torna([(.02, -.02), (.03, .0), (.045, .03), (.08, .11), (.068, .11), (.0, .06)], '#2f3235', 'm.5', 12 if s.y else 5, 'z'), yonelt((0, -.75, -.66), (0, 0, 1)), A(x, y1 + .15, d + .3))
    def klima(s, x, y):
        c = '#e6e4dd'; s.kt(x - .42, x + .42, y, y + .58, .06, .36, c, 'd.5', .025); s.o.torna([(.215, 0), (.215, .012), (.2, .018), (.2, .004), (0, .004)], '#5d6062', 'd.6', 20 if s.y else 8, 'z', (x - .1, y + .29, .358)); [s.kt(x + e - .03, x + e + .03, y - .06, y, .02, .34, '#8b8f91', 'm.5') for e in (-.3, .3)]
        if s.y:
            [s.o.torna([(r - .004, .012), (r, .02), (r + .004, .012)], '#d5d4ce', 'd.5', 20, 'z', (x - .1, y + .29, .36)) for r in (.05, .09, .13, .17, .2)]; [s.o.kutu((x - .1, y + .29, .376), (.4, .008, .006), '#d5d4ce', 'd.5', 0, don('z', k * pi / 4)) for k in range(4)]; [s.kt(x + .16, x + .38, y + .1 + i * .055, y + .125 + i * .055, .355, .364, '#cfcec7', 'd.6') for i in range(8)]; s.o.tup(egri([(x + .4, y + .1, .14), (x + .5, y + .04, .1), (x + .5, y - .25, .03), (x + .5, y - .5, .015)], 8), .016, '#eceae2', 'd.6', 6)
    def esik(s, x0, x1, c='#b9b4a8'): s.kt(x0, x1, -.02, .02, -.16, .02, c, 'd.6', .008)

# ---------------- Çelikbaş: apartman kapısı, dükkân girişi, geniş vitrin, mavi tente
def celikbas(y):
    s = Cep(y); kt = s.kt; SOL, SAG, K, BR = 3.15 - 8, 3.15, '#ddd5c6', '#7d5a26'; D0 = -.14
    kt(SOL, SAG, 2.25, U, D0, 0, K); kt(SOL, -4.4, 0, 2.25, D0, 0, K); kt(-3, -2.5, 0, 2.25, D0, 0, K); kt(2.5, SAG, 0, 2.25, D0, 0, K); kt(-1, -.66, 0, 2.25, D0, .0, '#cbc3b4'); kt(-.66, 2.5, 0, .38, D0, .002, '#bdb5a6')
    # seramik kaplama: tek tek plakalar, aralarında derz
    R = random.Random(5); n = 8 if y else 1
    for j in range(2 if y else 1):
        for i in range(n): a = -.66 + 3.16 / n * i; h0, h1 = ((.004, .186), (.194, .376))[j] if y else (.004, .376); kt(a + .003, a + 3.16 / n - .003, h0, h1, 0, .022, renk('#e6e0d4') * R.uniform(.95, 1.03), 'd.25', .003)
    for i, (a, b) in enumerate(((0, .74), (.748, 1.5), (1.508, 2.25))): kt(-.997, -.663, a + .003, b - .003, 0, .017, renk('#e4ddcf') * R.uniform(.96, 1.02), 'd.25', .003)
    kt(-.72, 2.56, .36, .415, D0, .075, '#efeae0', 'd.35', .014)
    # apartmanın demir kapısı: kasa, iki kanat, camların önünde ferforje
    M, KY = '#6a3d22', '#33251f'; kt(-4.4, -3, 0, 2.25, -.42, -.38, M); [kt(a, a + .06, 0, 2.25, -.4, .01, M, 'd.5', .008) for a in (-4.44, -3.02)]; kt(-4.4, -3, 2.0, 2.06, -.4, -.3, M, 'd.5', .008)
    for a, b, yon in ((-4.36, -3.71, 1), (-3.69, -3.04, -1)):
        kt(a, b, .02, 1.98, -.37, -.33, KY, 'd.45', .006); m = (a + b) / 2; kt(m - .2, m + .2, .98, 1.82, -.33, -.325, '#1a2024', 'd.1'); [kt(m - .24, m + .24, u, v, -.335, -.305, '#5a4032', 'd.45', .008) for u, v in ((.94, .985), (1.815, 1.86))]; [kt(m + e - .02, m + e + .02, .94, 1.86, -.335, -.305, '#5a4032', 'd.45', .008) for e in (-.22, .22)]
        if y:
            for e in (-.11, 0, .11): s.cb((m + e, .98, -.31), (m + e, 1.82, -.31), .008, '#1c1715', 'm.55', 6)
            for h in (1.2, 1.4, 1.6): s.o.tup([(m + math.sin(t) * .085, h + math.cos(t) * .085, -.305) for t in np.arange(16) / 16 * 2 * pi], .006, '#1c1715', 'm.55', 5, kapali=True)
            for u, v in ((.16, .5), (.56, .86)): kt(m - .22, m + .22, u, v, -.335, -.315, '#4a342a', 'd.45', .012); kt(m - .16, m + .16, u + .06, v - .06, -.318, -.306, '#573d30', 'd.45', .008)
    s.kol(-3.77, .85, 1.25, -.33, '#c8a44e'); s.mentese(-4.37, (.3, 1.0, 1.75), -.325); kt(-2.93, -2.79, 1.28, 1.52, 0, .025, '#c9ccce', 'm.35', .006); y and [kt(-2.9 + (i % 2) * .05, -2.87 + (i % 2) * .05, 1.42 - (i // 2) * .035, 1.44 - (i // 2) * .035, .025, .031, '#f2f0e8', 'd.4') for i in range(6)]
    # bronz doğramalar
    def F(x0, x1, y0, y1, z=-.07): s.dogra(x0, x1, y0, y1, z - .04, z + .04, BR, 'm.45')
    for q in ((-2.5, -1, 2.16, 2.25), (-2.5, -2.43, 0, 2.25), (-1.56, -1.48, 0, 2.25), (-1.06, -1, 0, 2.25), (-1.5, -1, 0, .1), (-1.5, -1, .78, .84), (-2.5, -1, 1.98, 2.04), (-.66, 2.5, 2.18, 2.25), (-.66, 2.5, .41, .49), (-.66, -.59, .4, 2.25), (2.43, 2.5, .4, 2.25), (.86, .95, .4, 2.25), (-.66, 2.5, 1.98, 2.02)): F(*q)
    s.esik(-2.5, -1); kt(SOL, -.95, -1.2, -.02, 0, .5, '#d8d3c8', 'd.9'); kt(SOL, -.95, -.045, .0, .0, .535, '#a9a49a', 'd.5', .012); kt(-.95, SAG, -1.2, -.12, 0, .06, '#cfc8bb', 'd.9')
    # içeri açık dükkân kapısı
    q = Cep(y); k = '#2a221d'; [q.dogra(*p, -.02, .02, k, 'm.5') for p in ((0, .07, 0, 1.98), (.83, .9, 0, 1.98), (.07, .83, 0, .1), (.07, .83, .44, .5), (.07, .83, 1.91, 1.98))]; q.kt(.07, .83, .1, .44, -.01, .01, '#2c2520', 'd.5'); q.kt(.42, .62, .62, .8, .007, .009, '#f7f7f4'); q.kol(.78, .85, 1.25, .02); s.o.birles(q.o, don('y', 1.15), A(-2.42, 0, -.1))
    # tabela kasası ve yan dikey levhalar (yazılı yüzler oyunda)
    q = Cep(y); q.kt(-2.025, 2.025, -.54, .54, -.1, .085, '#1b1b1d', 'd.4', .015); [q.kt(*p, .05, .105, '#3b3c3f', 'm.35', .006) for p in ((-2.04, 2.04, .515, .555), (-2.04, 2.04, -.555, -.515), (-2.04, -2.0, -.54, .54), (2.0, 2.04, -.54, .54))]; s.o.birles(q.o, don('x', .05), A(-.12, 3.42, .22))
    for x in (-1.42, 1.38): kt(x - .03, x + .03, 2.86, 3.0, .0, .22, '#1b1b1d', 'm.5'); s.cb((x, 3.9, .02), (x, 3.94, .3), .012, '#1b1b1d', 'm.5')
    for x in (-2.69, 2.69): kt(x - .165, x + .165, .355, 2.405, 0, .068, '#1d3f98', 'd.45', .01)
    # mavi tente
    T0, T1, C = -3.3, 3.08, '#2c55b4'; s.tente(T0, T1, 2.86, 1.16, .36, .385, C, renkbar='#eceae4'); kt(T0, T1, 2.84, 2.93, .02, .12, '#e4e2dc', 'd.4', .01); kt(.02, .14, 2.72, 2.86, .0, .07, '#dfe0de', 'd.5', .01)
    return s
yaz('dk_celikbas', celikbas)

# ---------------- çakıl kaplı ayak
def cakil(s, a, b, h=2.3, tohum=405):
    s.kt(a, b, 0, h, -.18, .012, '#8b877e', 'd.95')
    if not s.y: return
    R = random.Random(tohum + int(a * 10)); g = .068; V, F, C = [], [], []
    for j in range(int(h / (g * .86))):
        for i in range(int((b - a) / g) + 1):
            x = a + g * (i + (.5 if j % 2 else 0)) + R.uniform(-.012, .012); yy = g * .5 + j * g * .86 + R.uniform(-.01, .01); rx, ry, e = R.uniform(.026, .038), R.uniform(.022, .03), R.uniform(0, pi)
            if x - rx < a or x + rx > b or yy + ry > h: continue
            k = len(V); V += [(x + math.cos(t + e) * rx, yy + math.sin(t + e) * ry, .008) for t in np.arange(6) / 6 * 2 * pi] + [(x + math.cos(t + e) * rx * .62, yy + math.sin(t + e) * ry * .62, .026) for t in np.arange(6) / 6 * 2 * pi] + [(x, yy, .033)]; F += [(k + q, k + (q + 1) % 6, k + 6 + (q + 1) % 6, k + 6 + q) for q in range(6)] + [(k + 6 + q, k + 6 + (q + 1) % 6, k + 12) for q in range(6)]; C += [renk(R.choice(['#d8d4c8', '#c2bcae', '#b3a996', '#e3dfd4', '#a59d8f', '#cdbfa6'])) * R.uniform(.85, 1.08)] * 13
    s.o.ekle(V, F, C, 'd.55')
def yuvtente(s, x0, x1, y0, e, sol, sag, YE='#1c7a4e', BEY='#efefe6', KR='#d9bf8e'):
    """Çeyrek yuvarlak kesitli, çizgili tente; dalgalı krem etek ve boru iskelet"""
    N = 14 if s.y else 5; K = [(.02, y0)] + [(e * .42 + math.cos(a) * e * .58, y0 - .74 + math.sin(a) * .7) for a in np.linspace(pi / 2, 0, N)]; n = round((x1 - x0) / .17); w = (x1 - x0) / n; az, ay = K[-1]
    for i in range(n):
        a, m = x0 + i * w, 3 if s.y else 1; V = [(a + w * j / m, h - (.012 * math.sin(pi * k_ / N) * abs(math.sin((a + w * j / m - x0) / 1.45 * pi)) if s.y else 0), z) for k_, (z, h) in enumerate(K) for j in range(m + 1)]; s.o.ekle(V, [(k * (m + 1) + j, (k + 1) * (m + 1) + j, (k + 1) * (m + 1) + j + 1, k * (m + 1) + j + 1) for k in range(len(K) - 1) for j in range(m)], BEY if i % 2 else YE, 'd.9')
        m = 4 if s.y else 1; P = []
        for j in range(m + 1): x = a + w * j / m; d = .27 + .045 * abs(math.sin((x - x0) / .34 * pi)); zz = az + .012 + .008 * math.sin(x * 18); P += [(x, ay, az + .004), (x, ay - d * .5, zz), (x, ay - d + .018, zz), (x, ay - d, zz)]
        s.o.ekle(P, [(j * 4 + q, j * 4 + q + 1, j * 4 + q + 5, j * 4 + q + 4) for j in range(m) for q in range(3)], np.array([renk(KR) * f for _ in range(m + 1) for f in (1, .9, .84, .6)]), 'd.9')
    for x, var in ((x0, sol), (x1, sag)):
        if not var: continue
        H = np.linspace(ay, y0, 11); Z = lambda h: next((K[j][0] + (K[j - 1][0] - K[j][0]) * (h - K[j][1]) / ((K[j - 1][1] - K[j][1]) or 1) for j in range(len(K) - 1, 0, -1) if h <= K[j - 1][1]), .02)
        for j in range(10): s.o.ekle([(x, H[j], .02), (x, H[j], Z(H[j])), (x, H[j + 1], Z(H[j + 1])), (x, H[j + 1], .02)], [(0, 1, 2, 3)], BEY if j % 2 else YE, 'd.9')
        s.o.ekle([(x, ay, .02), (x, ay - .27, .02), (x, ay - .27, az), (x, ay, az)], [(0, 1, 2, 3)], renk(KR) * .92, 'd.9')
    bo = '#8f9496'
    for j in (3, 7, N): j = min(j, N); s.cb((x0, K[j][1] - .016, K[j][0] - .012), (x1, K[j][1] - .016, K[j][0] - .012), .014, bo, 'm.4', 6)
    for i in range(int((x1 - x0) / 2.1) + 2):  # eğri kaburgalar ve gergiler
        x = min(x0 + .06 + i * (x1 - x0 - .12) / (int((x1 - x0) / 2.1) + 1), x1 - .06); s.o.tup([(x, h - .02, z - .01) for z, h in K[:: (1 if s.y else 2)]], .013, bo, 'm.4', 6 if s.y else 3); s.cb((x, ay + .02, .02), (x, ay + .02, az - .02), .013, bo, 'm.4', 6)

# ---------------- kıraathane, ana cadde yüzü
def kahve(y):
    s = Cep(y); kt = s.kt; EN, BO, AH, D0 = 12.6, '#874c45', '#5a3a22', -.16; K0, K1 = 6.02, 7.02; kt(0, EN, 2.3, U, D0, 0, KREM)
    kt(0, EN, 2.28, 2.36, D0, .03, '#d9cdb0', 'd.8', .01)
    for a, b, n in ((.85, 3.75, 3), (4.2, 5.95, 2), (7.5, 11.3, 4)):
        kt(a, b, 0, .86, D0, 0, BO); s.denizlik(a - .04, b + .04, .872); m = round((b - a) / .62)  # bordo eteğe çıtalı tablalar
        if y: [(kt(a + (b - a) * i / m + .05, a + (b - a) * (i + 1) / m - .05, .16, .76, 0, .014, renk(BO) * 1.1, 'd.55', .01), kt(a + (b - a) * i / m + .1, a + (b - a) * (i + 1) / m - .1, .21, .71, .01, .02, renk(BO) * .92, 'd.55', .006)) for i in range(m)]
        kt(a, b, 0, .1, 0, .02, renk(BO) * .75, 'd.6', .005); w = (b - a) / n
        for i in range(n + 1): s.dogra(a + w * i - (.04 if i else 0), a + w * i + (.04 if i < n else 0), .93, 2.3, -.12, -.03, AH, 'd.55')
        for h in (.93, 1.88, 2.23): s.dogra(a, b, h, h + .07, -.115, -.032, AH, 'd.55')
        if y: [kt(p, q, 1.0, 1.88, -.08, -.066, '#2b2119', 'd.7') for i in range(n) for p, q in ((a + w * i + .04, a + w * i + .05), (a + w * (i + 1) - .05, a + w * (i + 1) - .04))]; [s.cb((a + w * (i + .5) - .05, 1.86, -.02), (a + w * (i + .5) + .05, 1.86, -.02), .009, '#b9bcbe', 'm.35') for i in range(n)]
    # kapı: kasa, tablalı alt, camlı üst
    s.dogra(K0, K0 + .08, 0, 2.3, -.12, .01, AH, 'd.55'); s.dogra(K1 - .08, K1, 0, 2.3, -.12, .01, AH, 'd.55'); s.dogra(K0, K1, 2.2, 2.3, -.12, .01, AH, 'd.55'); kt(K0 + .08, K1 - .08, .05, 1.0, -.1, -.055, '#c9a45c', 'd.5'); s.dogra(K0 + .08, K1 - .08, 1.0, 1.09, -.1, -.03, '#a98443', 'd.5'); s.dogra(K0 + .08, K0 + .17, .03, 2.2, -.1, -.035, '#8a6636', 'd.5'); s.dogra(K1 - .17, K1 - .08, .03, 2.2, -.1, -.035, '#8a6636', 'd.5'); s.dogra(K0 + .17, K1 - .17, 2.1, 2.2, -.1, -.035, '#8a6636', 'd.5'); s.dogra(K0 + .17, K1 - .17, .03, .2, -.1, -.035, '#8a6636', 'd.5')
    if y: [(kt(a, b, .27, .93, -.056, -.04, '#b8924c', 'd.5', .012), kt(a + .05, b - .05, .32, .88, -.044, -.032, '#cda95f', 'd.5', .008)) for a, b in ((K0 + .2, K0 + .48), (K0 + .52, K1 - .2))]
    s.mandal(K1 - .125, 1.12, -.026, -1, '#c8a44e'); s.mentese(K0 + .09, (.3, 1.1, 1.95), -.02); kt(5.95, K0, 0, 2.3, D0, 0, AH, 'd.6'); s.esik(K0, K1)
    kt(11.3, EN, 0, 2.3, D0, 0, KREM); kt(11.3, EN, 0, .86, -.02, .012, BO, 'd.6', .004); s.boru(11.75, -.05, 2.95, .09)
    kt(K0 - .25, K1 + .25, -.9, -.05, 0, .32, '#c6c1b6', 'd.9'); kt(K0 - .28, K1 + .28, -.055, -.005, 0, .355, '#aca79b', 'd.6', .012); [kt(a, b, -1.1, .02, -.05, .014, '#77423c', 'd.7') for a, b in ((0, K0 - .25), (K1 + .25, EN))]
    for a, b in ((0, .85), (3.75, 4.2), (7.02, 7.5)): cakil(s, a, b)
    yuvtente(s, -.2, 9.3, 3.12, 1.95, True, True); yuvtente(s, 9.32, EN - .05, 3.02, 1.75, False, True); return s
yaz('dk_kahve', kahve)

# ---------------- kıraathane, yan sokak (x = 0 köşe, sola doğru eksi)
def kahveyan(y):
    s = Cep(y); kt = s.kt; S0, D0, BO = -10.2, -.16, '#874c45'; kt(-7.5, 0, 2.3, U, D0, 0, KREM); kt(S0, -7.5, 2.6, U, D0, 0, KREM); kt(-7.5, 0, 2.28, 2.35, D0, .025, '#d9cdb0', 'd.8', .01); kt(-7.5, 0, -1.1, .1, D0, .012, BO, 'd.6'); kt(-7.5, -6.25, .1, 2.3, D0, 0, '#ded8ca'); kt(S0, -10.05, -1.1, 2.6, D0, 0, '#c99a55')
    F = lambda *q: s.dogra(*q, -.12, -.02, '#ecebe6')
    for a, b in ((-2.95, -.85), (-5.95, -3.2)): [F(*q) for q in ((a, b, .1, .2), (a, b, 2.2, 2.3), (a, b, 1.88, 1.95), (a, a + .07, .1, 2.3), (b - .07, b, .1, 2.3))]
    [F(*q) for q in ((-1.95, -1.86, .1, 2.3), (-4.03, -3.94, .1, 2.3), (-4.98, -4.9, .1, 2.3), (-3.95, -3.2, .72, .8))]
    kt(-3.94, -3.27, .2, .72, -.09, -.05, '#e3e1da', 'd.45', .01); y and kt(-3.86, -3.35, .28, .64, -.055, -.04, '#efede6', 'd.45', .012); s.mandal(-3.89, 1.05, -.018, 1); s.mentese(-3.23, (.4, 1.2, 1.7), -.015)
    kt(-4.05, -3.15, -.9, -.06, 0, .28, '#c6c1b6', 'd.9'); kt(-4.08, -3.12, -.065, -.02, 0, .315, '#aca79b', 'd.6', .012); s.denizlik(-6, -.82, .055, e=.06)
    # geçit ve içindeki yangın dolabı
    kt(-10.1, -7.45, -.35, -.3, -2.4, 0, '#a8a197'); kt(-10.05, -7.5, .55, 2.6, -2.42, -2.4, '#e9e4da'); kt(-10.05, -7.5, -.3, .55, -2.42, -2.39, '#d8a79c'); kt(-10.05, -7.5, .53, .57, -2.41, -2.37, '#b9857a', 'd.7'); kt(-7.52, -7.5, -.3, 2.6, -2.4, -.01, '#e2dcd0'); kt(-10.05, -10.03, -.3, 2.6, -2.4, -.01, '#e2dcd0'); kt(-10.05, -7.5, 2.58, 2.6, -2.4, 0, '#cfc9bc'); kt(S0, -7.5, -1.2, -.35, D0, 0, '#a8a197')
    kt(-9.5, -8.85, 1.35, 1.8, -2.4, -2.3, '#b3201f', 'd.4', .012); y and (kt(-9.44, -8.91, 1.41, 1.74, -2.302, -2.29, '#c42a28', 'd.4', .008), s.kol(-8.97, 1.5, 1.66, -2.292), kt(-9.28, -9.1, 1.52, 1.64, -2.29, -2.286, '#f2efe8'))
    for a, b in ((-.85, 0), (-3.2, -2.95), (-6.25, -5.95)): cakil(s, a, b)
    s.tente(-6.3, -.45, 2.77, 1.0, .3, .165, '#4a3a2c', dalga=True, renkbar='#eceae4'); kt(-6.3, -.45, 2.72, 2.82, 0, .09, '#3a2f26', 'd.5', .01)
    n = 78 if y else 20; X = np.linspace(-6.3, -.45, n * (4 if y else 1) + 1); s.o.ekle([(x, h, 1.012 + .006 * math.sin(x * 21) * (h < 2.4)) for x in X for h in (2.46, 2.30 - .04 * abs(math.sin((x + 6.3) / .3 * pi)))], [(i * 2, i * 2 + 1, i * 2 + 3, i * 2 + 2) for i in range(len(X) - 1)], '#174d36', 'd.9')
    # sayaç kutuları ve doğalgaz borusu
    kt(-6.8, -6.42, 1.15, 1.75, 0, .22, '#e3b21c', 'd.45', .015); kt(-7.35, -7.08, 1.45, 1.9, 0, .16, '#a8a598', 'd.5', .012)
    if y: kt(-6.77, -6.45, 1.18, 1.72, .215, .228, '#ebbd2c', 'd.45', .008); [kt(-6.7, -6.52, 1.6 + i * .025, 1.612 + i * .025, .226, .231, '#8f6f12', 'd.6') for i in range(4)]; s.cb((-6.49, 1.45, .22), (-6.49, 1.45, .24), .014, '#3a3a3a', 'm.5'); kt(-7.32, -7.11, 1.48, 1.87, .155, .166, '#b3b0a4', 'd.5', .006); kt(-7.27, -7.16, 1.68, 1.78, .165, .169, '#2b3136', 'd.15')
    P = '#e3b21c'; s.o.tup(egri([(-6.36, -.3, .06), (-6.36, 1.0, .06), (-6.36, 2.1, .06), (-6.42, 2.18, .06), (-6.9, 2.18, .06), (-7.45, 2.18, .06)], 24 if y else 7), .025, P, 'd.4', 10 if y else 4); s.cb((-6.6, 1.75, .08), (-6.6, 2.18, .06), .02, P, 'd.4'); s.cb((-7.2, .2, .05), (-7.2, 1.45, .05), .03, '#8f9496', 'm.45', 10); y and [kt(-6.395, -6.325, h - .015, h + .015, 0, .09, '#8f9496', 'm.4', .004) for h in (.3, 1.1, 1.9)]
    return s
yaz('dk_kahveyan', kahveyan)

# ---------------- çarşı binası: eczane, manav, kafe
def carsi(y):
    s = Cep(y); kt = s.kt; EN, GRI, KIR, D0 = 21.2, '#8f9194', '#c8372a', -.16; kt(0, EN, 2.62, U, D0, 0, '#d9d7cf'); kt(0, EN, -1, -.005, -.1, .03, '#77706a')
    def ayak(a, b, c=GRI):  # taş kaplı ayak: plaka derzleri, süpürgelik
        kt(a, b, 0, 2.62, D0, .008, renk(c) * .8, 'd.7'); m = 4 if y else 1; [kt(a + .002, b - .002, 2.62 * i / m + .003, 2.62 * (i + 1) / m - .003, 0, .024, renk(c) * (1 + .03 * ((i * 7 + int(a * 10)) % 3 - 1)), 'd.35', .003) for i in range(m)]; kt(a - .004, b + .004, 0, .09, 0, .032, renk(c) * .7, 'd.4', .004)
    for a, b in ((0, .4), (3.3, 3.75), (4.95, 5.3), (8, 8.45), (13.75, 14.2), (17.45, 17.8), (EN - .35, EN)): ayak(a, b)
    s.pencere(.4, 3.3, .12, 2.62, 3); s.pencere(3.75, 4.95, 0, 2.62, 2, BY, (2.05,)); s.pencere(5.3, 8, .12, 2.62, 3); [kt(a, b, -.05, .12, D0, .035, '#d9502c', 'd.4', .008) for a, b in ((.4, 3.3), (5.3, 8))]; s.kol(4.29, .9, 1.35, -.03); s.kol(4.41, .9, 1.35, -.03); s.esik(3.75, 4.95)
    s.tabela(.25, 8.25, 2.66, 3.62, .2, '#efede8', 3); [kt(a, b, 2.72, 3.56, .185, .215, KIR, 'd.35', .008) for a, b in ((.28, 2.85), (6.05, 8.22))]
    if y:  # eczane E'si yerine sade haç: kırmızı kanatlarda beyaz kabartma
        for x in (1.0, 7.5): kt(x - .3, x + .3, 3.07, 3.21, .21, .23, '#f3f0ea', 'd.4', .006); kt(x - .07, x + .07, 2.84, 3.44, .21, .23, '#f3f0ea', 'd.4', .006)
    [s.tente(a, b, 2.66, .75, .16, .27, KIR) for a, b in ((.3, 4.2), (4.4, 8.2))]
    s.dogra(11.2, 11.27, 0, 2.62, -.1, -.02, '#5d6164', 'm.45'); s.pencere(11.27, 13.75, 0, 2.62, 3, '#5d6164', (2.05,)); s.tabela(8.5, 14.1, 2.66, 3.6, .16, '#c9c5bb', 2); s.tente(8.55, 14.05, 2.64, 1.75, .3, .2, '#8b8f94', dalga=True); kt(8.45, 11.2, 2.45, 2.62, -.1, .04, '#a9adb0', 'm.4', .02); y and [kt(8.47, 11.18, 2.452 + i * .04, 2.456 + i * .04, .04, .044, '#6d7174', 'm.5') for i in range(5)]
    s.pencere(14.2, 17.45, .1, 2.62, 4, BY, (2.0,)); s.pencere(17.8, 19, 0, 2.62, 2, BY, (2.05,)); s.pencere(19, EN - .35, .1, 2.62, 3, BY, (2.0,)); [kt(a, b, -.05, .1, D0, .025, '#a9a49a', 'd.6', .006) for a, b in ((14.2, 17.45), (19, EN - .35))]; s.kol(18.34, .9, 1.35, -.03); s.kol(18.46, .9, 1.35, -.03); s.esik(17.8, 19); s.tente(14.35, EN - .1, 2.78, 1.15, .28, .24, '#3b3431'); return s
yaz('dk_carsi', carsi)

# ---------------- çarşı binasının üst katları: kat başına bir parça (y = 0 kat döşemesi, kat yüksekliği 2,95)
def carsiust(f):
    def yap(y):
        s = Cep(y); kt = s.kt; KO, EN, LA = '#565a60', 21.2, '#efeeea'; R = random.Random(400 + f)
        for cx, w, tip in ((1.9, 2.7, 1), (5.6, 2.3, 1), (9.35, 2.0, 0), (12.5, 2.9, 2), (16, 1.55, 0), (19.2, 1.75, 0)):
            a, b = cx - w / 2, cx + w / 2; z = .2 if tip == 2 else 0; y0, y1 = (.58 if tip == 2 and f > 1 else .78), 2.32
            if tip == 2:  # çıkmalı geniş pencere
                kt(a - .16, b + .16, y1 + .1, y1 + .48, 0, z + .1, KO, 'd.6', .015); kt(a - .16, b + .16, y0 - (.42 if f > 1 else .08), y0 - (.1 if f > 1 else 0), 0, z + .1, KO, 'd.6', .015); kt(a - .1, b + .1, y0 - .1 if f > 1 else y0, y1 + .1, 0, z, '#dcdad2', 'd.85', 0)
            else:
                for p, q, u, v in ((a - .16, a, y0 - .16, y1 + .16), (b, b + .16, y0 - .16, y1 + .16), (a, b, y1, y1 + .16), (a, b, y0 - .16, y0)): kt(p, q, u, v, 0, .07, KO, 'd.65', .012)
                kt(a - .2, b + .2, y0 - .2, y0 - .15, 0, .11, '#d5d2c9', 'd.6', .01)
            if R.random() < (.72 if tip == 1 else .12):  # inik panjur
                n = 34 if y else 1; h = (y1 - y0) / n; [s.o.levha([(z + .012, y0 + h * i), (z + .034, y0 + h * i + h * .15), (z + .034, y0 + h * i + h * .8), (z + .012, y0 + h * (i + 1))], a, b, renk(LA) * (.98 + .03 * (i % 2)), 'd.5') for i in range(n)]; [kt(p, p + .04, y0, y1, z, z + .05, '#d8d6cf', 'd.5', .004) for p in (a, b - .04)]; kt(a, b, y0, y0 + .05, z, z + .046, '#cfcdc6', 'd.5', .006); continue
            kt(a, b, y0, y1, z, z + .008, '#1d272e', 'd.08'); n = 4 if tip == 2 else 2
            for i in range(n + 1): x = a + (b - .06 - a) * i / n; s.dogra(x, x + .06, y0, y1, z, z + .05, '#f2f1ec')
            for v in (y0, y1 - .06): s.dogra(a, b, v, v + .06, z, z + .048, '#f2f1ec')
            if tip == 2: [s.dogra(a, b, v, v + .032, z, z + .045, '#f2f1ec') for v in (y0 + (y1 - y0) * .5, y0 + (y1 - y0) * .76)]
            if R.random() < .75:  # tül perde: kıvrımlı
                for p, q in ((a + .08, a + w * .27), (b - w * .27, b - .08)): X = np.linspace(p, q, 22 if y else 2); s.o.ekle([(x, h, z + .014 + .008 * math.sin(i * 1.9)) for i, x in enumerate(X) for h in (y0 + .06, y1 - .06)], [(i * 2, i * 2 + 2, i * 2 + 3, i * 2 + 1) for i in range(len(X) - 1)], '#d9d3c4', 'd.9')
            elif tip != 1 and y: s.kol(a + w / 2 + .05, y0 + .55, y0 + .75, z + .05, '#e2e1dc')
        kt(0, EN, 2.88, 2.97, 0, .045, '#cfcdc5', 'd.8', .012); s.boru(14.55, -.1, 2.95, .08, .055, '#dedcd4') if False else (s.cb((14.55, 0, .08), (14.55, 2.95, .08), .055, '#dedcd4', 'd.45', 14), [s.kt(14.48, 14.62, h - .015, h + .015, 0, .145, '#a9adb0', 'm.4', .004) for h in (.6, 2.1)])
        s.klima(7.75 if f % 2 else 3.85, 1.75 if f % 2 else 1.7); f < 3 and s.klima(14.6 + f * 3.0 - (.0 if f == 2 else .0), .12 + f * .35 - .1)
        if f % 2:  # baklava biçimli süs
            for i, (e, c) in enumerate(((.42, KO), (.3, '#dcdad2'), (.16, KO))): s.o.kutu((3.72 + (0 if f % 4 == 1 else 3.6), 1.5, .014 + i * .016), (e * 1.35, e * 1.35, .034), c, 'd.65', .008 if y else 0, don('z', pi / 4))
        return s
    return yap
for f in (1, 2, 3): yaz(f'dk_carsiust{f}', carsiust(f))

# ---------------- alçak sıra: kuaför, kırmızı dükkân, terzi, mor tenteli kafe
def kes(P, x0, x1, y0, y1):  # çokgeni dikdörtgene kırpar
    for e, k, yon in ((0, x0, 1), (0, x1, -1), (1, y0, 1), (1, y1, -1)):
        q = []
        for i, a in enumerate(P):
            b = P[i - 1]; da, db = (a[e] - k) * yon, (b[e] - k) * yon
            if (da >= 0) != (db >= 0): t = db / (db - da); q.append((b[0] + (a[0] - b[0]) * t, b[1] + (a[1] - b[1]) * t))
            if da >= 0: q.append(a)
        P = q
        if len(P) < 3: return []
    return P
def captas(s, x0, x1, y0, y1, z=.04):
    """Çapraz dizilmiş taş kaplama"""
    s.kt(x0, x1, y0, y1, -.16, z - .018, '#6f7174', 'd.95'); R = random.Random(int(x0 * 10)); c, d = math.cos(.62), math.sin(.62)
    if not s.y: s.kt(x0, x1, y0, y1, 0, z, '#a3a5a8', 'd.9'); return
    for j in range(-80, 80):
        for i in range(-24, 24):
            a, b = i * .48 + (.24 if j % 2 else 0), j * .152; P = [((x0 + x1) / 2 + u * c - v * d, 1.4 + u * d + v * c) for u, v in ((a + .005, b + .005), (a + .475, b + .005), (a + .475, b + .147), (a + .005, b + .147))]
            if max(p[0] for p in P) < x0 or min(p[0] for p in P) > x1 or max(p[1] for p in P) < y0 or min(p[1] for p in P) > y1: continue
            Q = kes(P, x0, x1, y0, y1)
            if len(Q) < 3: continue
            n = len(Q); h = z + R.uniform(-.004, .01); s.o.ekle([(u, v, h) for u, v in Q] + [(u, v, z - .02) for u, v in Q], [tuple(range(n))] + [(i_, n + i_, n + (i_ + 1) % n, (i_ + 1) % n) for i_ in range(n)], renk('#a3a5a9') * R.uniform(.78, 1.12), 'd.85')
def morkubbe(s, cx, a, y0, h, e, C='#5b2a62'):
    N, M = (32, 10) if s.y else (12, 4); K = renk(C); V, c, F = [], [], []
    for i in range(N + 1):
        t = i / N * pi; kr = .8 if i % 4 == 0 else 1; g = 1 - (.018 * abs(math.sin(i / 4 * pi)) if s.y else 0)
        for j in range(M + 1): f = j / M * pi / 2; V.append((cx + math.cos(t) * a, y0 + math.sin(t) * math.cos(f) * h * g, .03 + math.sin(t) * math.sin(f) * e * g)); c.append(K * kr)
        for d in (.0, .09, .17 + .035 * abs(math.sin(i * pi / 2 + .5))): V.append((cx + math.cos(t) * a, y0 - d, .03 + math.sin(t) * e + d * .03)); c.append(K * .82)
    n = M + 4; F = [(i * n + j, i * n + j + 1, (i + 1) * n + j + 1, (i + 1) * n + j) for i in range(N) for j in range(n - 1) if j != M]; s.o.ekle(V, F, c, 'd.85')
    if s.y: s.o.tup([(cx + math.cos(t) * a * .95, y0 - .02, .03 + math.sin(t) * e * .95) for t in np.linspace(0, pi, 20)], .011, '#b9bcbe', 'm.4', 6); [s.o.tup([(cx + math.cos(t) * a * .95, y0 + math.sin(t) * math.cos(f) * h * .93, .03 + math.sin(t) * math.sin(f) * e * .93) for t in np.linspace(0, pi, 16)], .009, '#b9bcbe', 'm.4', 5) for f in (.5, 1.0)]
def sira(y):
    s = Cep(y); kt = s.kt; EN, G, D0, P = 18, '#a3a5a8', -.16, '#f4f3ef'; kt(0, 11.35, 2.5, U, D0, 0, G); kt(0, EN, -1, .02, -.1, .02, '#7b7873')
    # kuaför
    kt(0, .35, 0, 2.5, D0, 0, G); kt(.35, 2.85, 0, .42, D0, 0, G); kt(2.85, 3.05, 0, 2.5, D0, 0, G); kt(3.95, 4.15, 0, 2.5, D0, 0, G); s.denizlik(.3, 2.9, .425, '#d9d7d0'); s.pencere(.35, 2.85, .48, 2.5, 4, P, (2.02,)); s.pencere(3.05, 3.95, .04, 2.5, 1, P, (2.05,)); kt(3.11, 3.89, .1, 1.0, -.09, -.05, P, 'd.45', .006); y and [kt(3.18, 3.82, u, v, -.052, -.036, '#fbfaf6', 'd.45', .012) for u, v in ((.17, .5), (.58, .92))]; s.mandal(3.83, 1.12, -.028, -1); s.mentese(3.08, (.4, 1.2, 1.9), -.02); s.esik(3.05, 3.95)
    # berber direği
    if y:
        for i in range(24): t = i / 24; s.o.tup([(.17 + math.sin(t * 2 * pi + k / 12 * 2 * pi * 2) * .052, 1.35 + k / 12 * .62, .1 + math.cos(t * 2 * pi + k / 12 * 2 * pi * 2) * .052) for k in range(13)], .0075, ('#c5241f', '#f4f3ef', '#1c3f86', '#f4f3ef')[i // 3 % 4], 'd.3', 4)
    s.cb((.17, 1.35, .1), (.17, 1.97, .1), .05, '#f4f3ef', 'd.3', 12); [s.o.torna([(.0, h - .04), (.062, h - .035), (.062, h + .035), (.0, h + .05)], '#c9ccd0', 'm.25', 14 if y else 6, 'y', (.17, 0, .1)) for h in (1.33, 2.0)]; kt(.155, .185, 1.31, 1.34, 0, .1, '#8f9396', 'm.4')
    # kırmızı dükkân
    KZ = '#c5241f'; [kt(a, b, 0, 2.5, D0, .08, KZ, 'd.35', .012) for a, b in ((4.15, 4.6), (7.2, 7.65))]; kt(4.15, 7.65, 2.5, 2.62, D0, .08, KZ, 'd.35', .01); y and [kt(a, b, h, h + .012, .078, .084, '#8e1814', 'd.5') for a, b in ((4.15, 4.6), (7.2, 7.65)) for h in (.62, 1.24, 1.86)]; s.pencere(4.6, 6.1, .1, 2.5, 1, '#d7d5ce'); s.pencere(6.1, 7.2, .02, 2.5, 1, '#d7d5ce', (2.05,)); kt(4.6, 6.1, -.02, .1, D0, .02, KZ, 'd.4', .006); s.kol(6.24, .9, 1.4, -.028); s.tabela(4.1, 7.7, 2.18, 2.84, .14, '#8e1814', 0, '#d9d4ca')
    # terzi
    W = '#dcdad3'; kt(7.65, 7.9, 0, 2.5, D0, 0, W); kt(11, 11.35, 0, 2.5, D0, 0, W); kt(7.9, 9.85, 0, .46, D0, 0, '#e9e7e1'); s.denizlik(7.86, 9.88, .45, '#d9d7d0'); s.pencere(7.9, 9.85, .5, 2.5, 2, P, (2.0,)); s.pencere(9.85, 11, .03, 2.5, 1, P, (2.05,)); kt(9.91, 10.94, .1, .75, -.09, -.05, P, 'd.45', .006); y and kt(10.0, 10.85, .18, .67, -.052, -.036, '#fbfaf6', 'd.45', .012); s.mandal(9.96, 1.12, -.028, 1); s.mentese(10.97, (.4, 1.2, 1.9), -.02); s.esik(9.85, 11); s.tabela(8.55, 10.75, 2.2, 2.68, .022, '#1f3f92')
    # mor tenteli kafe
    for q in ((11.35, 11.9, 0, 2.94), (15.3, 16.1, 0, 2.94), (17.75, EN, 0, 2.94), (11.9, 15.3, 2.3, 2.94), (16.1, 17.75, 2.3, 2.94)): captas(s, *q)
    s.pencere(11.9, 15.3, .06, 2.3, 7, P, (.62, 1.18, 1.74), -.04); s.pencere(16.1, 17.75, .06, 2.3, 4, P, (.62, 1.18, 1.74), -.04); s.kol(16.9, .95, 1.35, .0); s.esik(16.1, 17.75); [morkubbe(s, x, a, 2.06, .72, .85) for x, a in ((12.72, .9), (14.55, .9), (16.92, .92))]; s.o.birles((lambda k: (k.klima(0, 0), k.o)[1])(Cep(y)), np.eye(3) * .72, A(3.6, 2.5, 0))
    return s
yaz('dk_sira', sira)

# ---------------- kafenin devamı, yorgancı, köşe dükkân
def yorganci(y):
    s = Cep(y); kt = s.kt; EN, G, KY, D0 = 15.2, '#c9c6bd', '#3b4043', -.16; kt(0, EN, 2.6, U, D0, 0, '#dcdad2'); kt(0, EN, -1, -.005, -.1, .02, '#77706a')
    for a, b in ((0, .3), (3.1, 3.45), (6.15, 6.6), (10.2, 10.7), (14.7, EN)): kt(a, b, 0, 2.6, D0, .01, G); kt(a - .004, b + .004, 0, .12, 0, .028, '#8f8b82', 'd.5', .005); kt(a - .01, b + .01, 2.5, 2.6, 0, .035, '#d8d5cc', 'd.7', .008)
    s.pencere(.3, 3.1, .1, 2.6, 4, KY, (2.0,)); s.pencere(3.45, 6.15, .1, 2.6, 3, KY, (2.0,)); s.pencere(6.6, 9, .12, 2.6, 2, BY); s.pencere(9, 10.2, .02, 2.6, 1, BY, (2.05,)); s.pencere(10.7, 11.9, .02, 2.6, 1, BY, (2.05,)); s.pencere(11.9, 14.7, .3, 2.6, 3, BY)
    kt(.3, 3.1, -.03, .1, D0, .015, '#a9a49a', 'd.6', .006); kt(3.45, 6.15, -.03, .1, D0, .015, '#a9a49a', 'd.6', .006); kt(6.6, 9, -.03, .12, D0, .015, G, 'd.6', .006); kt(11.9, 14.7, -.03, .27, D0, .01, G); s.denizlik(11.88, 14.72, .26, '#d9d7d0')
    s.kol(9.14, .9, 1.4, -.028); s.kol(10.84, .9, 1.4, -.028); s.mentese(10.17, (.4, 1.2, 1.9), -.02); s.mentese(11.87, (.4, 1.2, 1.9), -.02); s.esik(9, 10.2); s.esik(10.7, 11.9); s.kol(1.7, .9, 1.3, -.028)
    s.tente(.15, 6.3, 2.78, 1.1, .26, .22, '#3b3431', dalga=True); s.tente(10.6, 14.9, 2.6, 1, .24, .18, '#7d2b28', '#e6dfd0', dalga=True); s.tabela(6.55, 10.25, 2.66, 3.42, .14, '#dcd9cf', 2); s.tabela(10.65, 14.85, 2.66, 3.3, .12, '#5b2320', 2); return s
yaz('dk_yorganci', yorganci)

print({o.name: ucgen([o]) for o in obs}); disa('dukkan', obs, True)
if '--resim' in sys.argv:
    d = sys.argv[sys.argv.index('--resim') + 1]; g = {o.name: o for o in obs}
    for ad, l, goz, bak in (('d1', ['dk_celikbas'], (-1.5, 1.9, 8), (-.8, 1.7, 0)), ('d2', ['dk_kahve'], (4, 1.9, 12), (6.2, 1.5, 0)), ('d3', ['dk_kahveyan'], (-7, 1.9, 9), (-5, 1.3, 0)), ('d4', ['dk_carsi'], (6, 1.9, 13), (9, 1.8, 0)), ('d5', ['dk_carsiust1'], (8, 1.9, 13), (9.5, 1.5, 0)), ('d6', ['dk_sira'], (7, 1.9, 13), (9, 1.4, 0)), ('d7', ['dk_yorganci'], (6, 1.9, 11), (7.6, 1.5, 0)), ('d1u', ['dk_celikbas_u'], (-1.5, 1.9, 8), (-.8, 1.7, 0)), ('d6b', ['dk_sira'], (15.6, 1.7, 5), (15, 1.5, 0))): goruntu(os.path.join(d, ad + '.png'), [g[k] for k in l], goz, bak, en=1200, boy=640, mercek=30)
