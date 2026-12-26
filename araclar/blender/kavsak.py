# İnönü Caddesi kavşağının direkleri, yön levhaları ve fidanları: public/model/kavsak.glb
# Eksenler: x = levhaya bakınca sağ, y yukarı (0 = zemin), z = levhanın baktığı yön. Levha yüzleri oyunda (src/kavsak.ts)
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cephe import *
RESIM = (('k1', ['kv_kopru1', 'kv_yonler'], (3, 2.4, 15), (0, 4.4, 0)), ('k2', ['kv_kopru1'], (6, 2, -13), (0, 5, 0)), ('k3', ['kv_kopru3'], (3, 2, 14), (0, 4.6, 0)), ('k4', ['kv_dortlu'], (4, 5, 19), (0, 6, 0)), ('k5', ['kv_ciftli'], (3, 6.5, 8), (0, 7.6, 0)), ('k6', ['kv_kamera'], (1.8, 5.4, 3.4), (0, 6.2, 0)), ('k7', ['kv_agaccik'], (1, 1.8, 5.4), (0, 1.5, 0)), ('k8', ['kv_fidan'], (.8, 1.3, 3.6), (0, .85, 0)), ('k9', ['kv_cali'], (.6, 1, 2.4), (0, .4, 0)), ('k10', ['kv_dur'], (1.3, 1.9, 3.6), (0, 1.4, 0)), ('k11', ['kv_alcak'], (-1.6, 1.7, -4), (0, 1.4, 0)), ('k12', ['kv_inebolu'], (1, 1.9, 3.4), (0, 1.5, 0)))
yaz, bitir = dosya('kavsak', RESIM)
GAL, KOYU, SAC, MAVI, BET = '#a9aeb0', '#8b9092', '#b9bdbe', '#0d4fae', '#a6a198'

def kelepce(s, x, y, r, z=.0):  # boruyu direğe bağlayan bilezik ve cıvataları
    if not s.y: return
    s.cb((x - .05, y, z), (x + .05, y, z), r, KOYU, 'm.45', 12); [s.kt(x - .02, x + .02, y - r - .035, y + r + .035, z + q * r * .9 - .012, z + q * r * .9 + .012, KOYU, 'm.45') for q in (-1, 1)]
def pano(s, x0, x1, y0, y1, z=.13, serit=6):  # köprüye asılı levha: sac gövde, kıvrık kenar, arkada yatay kasetler ve dikey taşıyıcılar
    s.kt(x0, x1, y0, y1, z - .035, z, SAC, 'm.5', .01)
    for a, b, u, v in ((x0, x1, y0, y0 + .03), (x0, x1, y1 - .03, y1), (x0, x0 + .03, y0, y1), (x1 - .03, x1, y0, y1)): s.kt(a, b, u, v, z - .07, z - .03, '#c4c8c8', 'm.5')
    if s.y:
        n = round((y1 - y0) / .3)
        for i in range(1, n): h = y0 + (y1 - y0) * i / n; s.kt(x0 + .03, x1 - .03, h - .018, h + .018, z - .06, z - .034, renk(SAC) * .8, 'm.55')
    for t in (.2, .8): x = x0 + (x1 - x0) * t; s.kt(x - .03, x + .03, y0 - .05, y1 + .05, z - .11, z - .06, GAL, 'm.45', .006)
def taban(s, b=.5, h=.22): s.kt(-b, b, -.3, h, -b, b, BET, 'd.95', .03); s.y and (s.kt(-.24, .24, h, h + .025, -.24, .24, KOYU, 'm.5', .004), [s.cb((x, h, z), (x, h + .09, z), .018, KOYU, 'm.4', 6) for x in (-.19, .19) for z in (-.19, .19)], [s.kt(*((-.012, .012, h, h + .2, *sorted((q * .1, q * .22))) if e else (*sorted((q * .1, q * .22)), h, h + .2, -.012, .012)), GAL, 'm.5') for q in (-1, 1) for e in (0, 1)])
def kopru(H, borular, levhalar):  # tek ayaklı levha köprüsü
    def yap(y):
        s = Yol(y); taban(s); s.o.torna([(.15, .2), (.125, H), (0, H + .02)], GAL, 'm.42', 16 if y else 7, 'y'); a, b = min(l[0] for l in levhalar), max(l[1] for l in levhalar)
        for h in borular: s.cb((a - .12, h, 0), (b + .12, h, 0), .058, GAL, 'm.42', 10); [kelepce(s, x, h, .085) for x in (-.24, .24)]; y and s.cb((0, h - .1, 0), (0, h + .1, 0), .165, KOYU, 'm.45', 16)
        for l in levhalar: pano(s, *l); y and [kelepce(s, l[0] + (l[1] - l[0]) * t + .06, h, .075) for t in (.2, .8) for h in borular]
        for x in (-1.05, 1.05): s.cb((x, borular[0], 0), (x, borular[1], 0), .03, GAL, 'm.45', 8)
        return s
    return yap
yaz('kv_kopru1', kopru(8.1, (5.75, 7.25), ((-4.75, -1.65, 5.45, 7.5), (1.75, 5.35, 5.5, 7.85))))
yaz('kv_kopru2', kopru(7.9, (5.75, 7.0), ((-3.9, -1.3, 5.45, 7.3), (1.5, 4.7, 5.45, 7.3))))
yaz('kv_kopru3', kopru(8.1, (5.75, 7.25), ((-4.0, -1.35, 5.4, 7.45), (1.5, 5.15, 5.35, 7.95))))

def direk(s, x, H, r=.032, z=0): s.cb((x, -.2, z), (x, H, z), r, GAL, 'm.45', 10); s.y and s.kt(x - .12, x + .12, -.2, .03, z - .12, z + .12, BET, 'd.95', .02)
def sac(s, x0, x1, y0, y1, z=.05, c=MAVI): s.kt(x0, x1, y0, y1, z - .02, z, SAC, 'm.5', .004); s.y and [s.kt(x0 + .04, x1 - .04, h - .018, h + .018, z - .04, z - .018, GAL, 'm.5') for h in (y0 + (y1 - y0) * .25, y0 + (y1 - y0) * .75)]
def cokgen(s, x, y, r, n, z=.05, bas=0):  # yuvarlak ya da sekizgen sac
    q = [(x + r * math.cos(bas + k / n * 2 * pi), y + r * math.sin(bas + k / n * 2 * pi)) for k in range(n)]; V = [(a, b, z) for a, b in q] + [(a, b, z - .018) for a, b in q]; s.o.ekle(V, [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1)), *((k, k + n, (k + 1) % n + n, (k + 1) % n) for k in range(n))], '#b4b8b8', 'm.55'); s.y and [s.kt(x - .1, x + .1, y + h - .02, y + h + .02, z - .04, z - .016, GAL, 'm.5') for h in (-r * .45, r * .45)]
def yonler(y):  # iki yön oku, yuvarlak yön levhası ve şevronlu levha
    s = Yol(y); [direk(s, x, 3.2) for x in (-.5, .5)]; sac(s, -.78, .78, 2.62, 3.18); sac(s, -1.05, .95, 1.98, 2.55); direk(s, -.98, 1.95); cokgen(s, -.98, 1.56, .36, 24 if y else 10); sac(s, .2, .8, .92, 1.88); return s
yaz('kv_yonler', yonler)
def alcak(y): s = Yol(y); [direk(s, x, 2.62) for x in (-.62, .62)]; sac(s, -1, 1, 1.5, 2.66); return s
yaz('kv_alcak', alcak)
def inebolu(y): s = Yol(y); direk(s, 0, 2.42); sac(s, -.66, .66, 2.08, 2.42); return s
yaz('kv_inebolu', inebolu)
def dur(y): s = Yol(y); direk(s, 0, 2.55); cokgen(s, 0, 2.2, .4, 8, bas=pi / 8); return s
yaz('kv_dur', dur)

def kafa(s, p, yon, y, L=.62):  # yassı sokak lambası başı: gövde, alttaki cam
    yon = birim(A(*yon)); yan = birim(np.cross(A(0, 1, 0), yon)); u = np.cross(yon, yan); n = 7 if y else 3; m = 10 if y else 6; V = []; t = np.linspace(0, 1, n)
    for a in t:
        w = .045 + .115 * math.sin(pi * min(1, .12 + a * .78)) ** .7; h = .035 + .045 * math.sin(pi * min(1, .15 + a * .75)); V += [A(*p) + yon * L * a + yan * w * math.cos(k / m * 2 * pi) + u * h * math.sin(k / m * 2 * pi) for k in range(m)]
    F = [(i * m + k, i * m + (k + 1) % m, (i + 1) * m + (k + 1) % m, (i + 1) * m + k) for i in range(n - 1) for k in range(m)] + [tuple(range(m))[::-1], tuple(range((n - 1) * m, n * m))]; a, b, c = (A(*V[q]) for q in F[0][:3])
    F = F if np.cross(b - a, c - a) @ ((a + b + c) / 3 - A(*p)) > 0 else [f[::-1] for f in F]; s.o.ekle(np.array(V), F, '#c3c6c5', 'm.45'); q = A(*p) + yon * L * .56 - u * .052
    s.o.kure(tuple(q), (.1, .045, .2), '#e9e6d6', 'd.15', 10 if y else 5, 6 if y else 3, np.stack([yan, u, yon], 1))
def lamba(H, kollar, boy, yuk, r0=.11, r1=.05):
    def yap(y):
        s = Yol(y); s.o.torna([(r0, -.2), (r0 * .8, H * .45), (r0 * .8 - .008, H * .45 + .02), (r1, H), (0, H + .05)], '#c0c4c4', 'm.4', 14 if y else 6, 'y'); s.kt(-.26, .26, -.3, .14, -.26, .26, BET, 'd.95', .02)
        if y: s.kt(-.17, .17, .14, .165, -.17, .17, KOYU, 'm.5', .004); [s.cb((a, .14, b), (a, .22, b), .014, KOYU, 'm.4', 6) for a in (-.13, .13) for b in (-.13, .13)]; s.kt(-.05, .05, .85, 1.25, r0 * .8, r0 * .98, '#adb1b1', 'm.5', .006); s.cb((0, H - .12, 0), (0, H + .08, 0), r1 + .02, KOYU, 'm.45', 12)
        for a in kollar:
            d = A(math.sin(a), 0, math.cos(a)); f = lambda t: d * boy * t + A(0, H - .05 + yuk * (1 - (1 - t) ** 1.5), 0); s.o.tup([f(t) for t in np.linspace(0, 1, 8 if y else 3)], .032, '#c0c4c4', 'm.4', 8 if y else 4); e = f(1); kafa(s, e - (f(1) - f(.93)) * .4, d + A(0, .13, 0), y)
        return s
    return yap
yaz('kv_dortlu', lamba(10.8, [pi / 4 + k * pi / 2 for k in range(4)], 2.1, .75, .14, .06))
yaz('kv_ciftli', lamba(8.6, [pi / 2, -pi / 2], 1.35, .5))
def kamera(y):  # kameralı ince direk (kutusu yazısız)
    s = Yol(y); s.o.torna([(.1, -.2), (.085, 7.9), (0, 7.93)], '#b7bbbc', 'm.42', 14 if y else 6, 'y'); s.kt(-.24, .24, -.3, .1, -.24, .24, BET, 'd.95', .02); s.kt(-.32, .32, 5.95, 6.5, .1, .38, '#e8e8e4', 'd.5', .015); s.kt(-.36, .36, 6.5, 6.53, .06, .44, '#d9d9d5', 'd.5', .006)
    for q in (-1, 1): s.cb((q * .3, 6.34, .24), (q * .62, 6.4, .24), .022, '#8f9394', 'm.45'); s.kt(q * .58 - .09, q * .58 + .09, 6.33, 6.47, .12, .5, '#dfe0dc', 'd.45', .02); s.kt(q * .58 - .12, q * .58 + .12, 6.47, 6.495, .08, .56, '#8f8a80', 'd.6'); s.cb((q * .58, 6.4, .5), (q * .58, 6.4, .515), .05, '#16181a', 'd.15', 12)
    s.cb((-.22, 5.95, .24), (-.22, 5.86, .24), .05, '#e2e2de', 'd.5', 12); s.o.kure((-.22, 5.82, .24), .095, '#e8e8e4', 'd.4', 12 if y else 6, 8 if y else 4); s.o.kure((-.22, 5.785, .255), .075, '#1b1e21', 'd.1', 10 if y else 5, 6 if y else 3); y and [s.kt(-.1, .1, h, h + .03, .06, .11, KOYU, 'm.45') for h in (6.05, 6.38)]; return s
yaz('kv_kamera', kamera)

YES = ('#3f6b2c', '#4e7d34', '#5f8d3f', '#34592a', '#6c9948')
def yaprak(o, P, N, boy, en, renkler, R, egim=.5):  # N'ye yakın bakan baklava yapraklar; dibi koyu
    n = len(P); q = birim(birim(np.asarray(N, float)) + R.normal(0, egim, (n, 3))); t = birim(np.cross(q, R.normal(0, 1, (n, 3)))); u = np.cross(q, t); b = (boy * R.uniform(.75, 1.25, n))[:, None]; e = b * en
    V = np.stack([P - t * b * .5, P + u * e * .5 + q * b * .18, P + t * b * .5, P - u * e * .5 + q * b * .18], 1).reshape(-1, 3); c = np.array([renk(x) for x in renkler])[R.integers(0, len(renkler), n)] * R.uniform(.78, 1.2, (n, 1)); C = np.stack([c * .7, c, c * 1.12, c], 1).reshape(-1, 3)
    F = [f for i in range(0, 4 * n, 4) for f in ((i, i + 1, i + 2), (i, i + 2, i + 3))]; F = F if np.cross(V[1] - V[0], V[2] - V[0]) @ q[0] > 0 else [f[::-1] for f in F]; o.ekle(V, F, C, 'd.75')
def nokta(R, n, alt): y = R.uniform(alt, 1, n); a = R.uniform(0, 2 * pi, n); r = np.sqrt(1 - y * y); return np.stack([np.sin(a) * r, y, np.cos(a) * r], 1)
def agaccik(y):  # tepesi yuvarlak budanmış küçük ağaç
    s = Yol(y); R = np.random.default_rng(41); k = 10 if y else 5; s.o.tup([(0, -.1, 0), (.03, .6, .01), (-.01, 1.2, -.02), (.01, 1.8, 0)], [.05, .04, .036, .03], '#6a5a48', 'd.9', k)
    for i in range(6 if y else 0): a = i * 1.05; s.o.tup([(0, 1.42 + i * .05, 0), (math.sin(a) * .22, 1.72 + i * .04, math.cos(a) * .22), (math.sin(a) * .42, 2.0, math.cos(a) * .42)], [.022, .016, .008], '#6a5a48', 'd.9', 6)
    n = 820 if y else 90; d = nokta(R, n, -.8); yum_ = 1 + .07 * np.sin(d[:, :1] * 5 + 1) * np.cos(d[:, 2:] * 4); yaprak(s.o, d * R.uniform(.82, 1.02, (n, 1)) * yum_ * A(.74, .6, .74) + A(0, 2.14, 0), d + A(0, .2, 0), .15 if y else .42, .55, YES, R); s.o.kure((0, 2.14, 0), (.58, .46, .58), '#2f4a22', 'd.95', 12 if y else 7, 8 if y else 5); return s
yaz('kv_agaccik', agaccik)
def fidan(y):  # refüjün genç fidanı: ince gövde, seyrek yaprak
    s = Yol(y); R = np.random.default_rng(57); s.o.tup([(0, -.1, 0), (.03, .5, 0), (0, 1.0, .02), (.02, 1.45, 0)], [.02, .017, .013, .006], '#75644f', 'd.9', 7 if y else 4); P, N = [], []
    for i in range(9): a = i * 2.4; h = .72 + i * .08; e = A(math.sin(a), .75, math.cos(a)) * (.34 - i * .018); y and s.o.tup([(.01, h, .01), A(.01, h, .01) + e], [.009, .004], '#75644f', 'd.9', 4); m = 15 if y else 4; t = R.uniform(.3, 1.1, (m, 1)); P.append(A(.01, h, .01) + e * t + R.normal(0, .055, (m, 3))); N.append(np.tile(birim(e), (m, 1)) + A(0, .5, 0))
    yaprak(s.o, np.concatenate(P), np.concatenate(N), .11 if y else .23, .55, ('#5d8a38', '#6f9c45', '#7fa94f', '#4c7631'), R, .7); return s
yaz('kv_fidan', fidan)
def cali(y):  # adalardaki dağınık küçük çalı
    s = Yol(y); R = np.random.default_rng(63); y and [s.o.tup([(0, -.03, 0), (math.sin(a) * .13, .3, math.cos(a) * .13), (math.sin(a) * .28, .62, math.cos(a) * .28)], [.013, .009, .004], '#5f5140', 'd.9', 4) for a in np.arange(8) * .8]
    n = 330 if y else 46; d = nokta(R, n, -.35); yaprak(s.o, d * R.uniform(.55, 1.05, (n, 1)) * A(.44, .42, .4) + A(0, .44, 0), d + A(0, .4, 0), .13 if y else .32, .5, YES, R, .6); s.o.kure((0, .4, 0), (.27, .28, .25), '#2c4520', 'd.95', 8 if y else 5, 6 if y else 4); return s
yaz('kv_cali', cali)
bitir()
