# Hırdavat binasının önündeki üçgen arsa: oltacı, uzun kabin, çilingir kulübesi, levhalar, korkuluk ve arsaya bakan sağır duvar; sahibinin fotoğraflarına göre: public/model/arsa.glb
#   blender -b --factory-startup --python araclar/blender/arsa.py [-- --resim <klasör> [--yalniz a1,b1]]   (--yalniz: yalnızca o parçalar, dosya yazılmaz)
# Yapıların önü +z'dir ve z = 0'da başlar; yazılar ve öndeki camlar src/arsa.ts içindedir. İşletme, marka ve kişi adı, telefon numarası yoktur.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cephe import *
import json
RESIM = (('a1', ['dk_oltaci'], (6.5, 2.2, 6), (2.1, 1.7, -2.4)), ('a2', ['dk_oltaci'], (-5, 3, 2), (2.1, 1.7, -2.4)), ('b1', ['dk_kabin'], (-7, 2.4, 1), (1, 1.3, -4.5)), ('b2', ['dk_kabin'], (6, 2.2, 6), (1.4, 1.4, -2)), ('c1', ['dk_cilingir'], (3.6, 1.9, 4), (.9, 1.1, -.8)), ('d1', ['dk_yonlevha'], (3, 1.7, 9), (0, 3, 0)), ('d2', ['dk_tekyon', 'dk_rampademir'], (1.6, 1.6, 4), (0, 1.3, 0)), ('e1', ['dk_sagir'], (5.3, 1.7, 10), (5.3, 1.4, 0)), ('e2', ['dk_sagirust1'], (5.3, .3, 10), (5.3, 1.4, 0)))
yaz, bitir = dosya('arsa', RESIM); BOS = json.load(open(os.path.join(KOK, 'src', 'cadde.json'), encoding='utf8'))
BYZ, MAVI, KIR, AHS, ALU, CAMR = '#efeeea', '#2c62a6', '#a8402f', '#8a5d38', '#c4c7c8', '#27323a'

def oluk(s, x0, x1, z0, y0, z1, y1, c, adim=.13, yon='z', m='d.5'):
    """Eğimli oluklu saç: (z0, y0) kenarından (z1, y1) kenarına; yon='x' ise eğim x boyuncadır ve x0..x1 yerine z aralığı verilir"""
    n = max(2, int((x1 - x0) / adim) * 2) if s.y else 2; X = np.linspace(x0, x1, n + 1); P = lambda a, b, h: (a, h, b) if yon == 'z' else (b, h, a); V, F = [], []
    for d in (0, -.03):
        for i, x in enumerate(X): e = (.026 * (i % 2) if s.y else .012) + d; V += [P(x, z0, y0 + e), P(x, z1, y1 + e)]
    k = 2 * (n + 1)
    for i in range(n): a = i * 2; F += [(a, a + 1, a + 3, a + 2), (k + a, k + a + 2, k + a + 3, k + a + 1)]
    F += [(1, k + 1, k + 2 * n + 1, 2 * n + 1), (0, 2 * n, k + 2 * n, k)]
    s.o.ekle(V, F + [f[::-1] for f in F[:2 * n:1]], c, m)
def yancam(s, x, z0, z1, y0, y1, c, n=1, dis=1, cam=CAMR, perde=None):
    """x düzleminde duran pencere; dis: +1 sağa, -1 sola bakar"""
    s.kt(x - .02, x + .02, y0, y1, z0, z1, cam, 'd.08'); a, b = sorted((x + dis * .02, x + dis * .055)); f = lambda u0, u1, v0, v1: s.kt(a, b, v0, v1, u0, u1, c, 'd.45', .006)
    f(z0, z1, y0, y0 + .06); f(z0, z1, y1 - .06, y1); [f(max(z0, u - .03), min(z1, u + .03), y0, y1) for u in np.linspace(z0, z1, n + 1)]
    if perde: s.kt(*sorted((x + dis * .021, x + dis * .026)), y1 - (y1 - y0) * perde, y1 - .06, z0 + .05, z1 - .05, '#d9d5c8', 'd.9')
def oncam(s, x0, x1, y0, y1, z, c, n=1, cam=CAMR, dis=1):
    s.kt(x0, x1, y0, y1, z - .02, z + .02, cam, 'd.08'); a, b = sorted((z + dis * .02, z + dis * .055)); [s.kt(max(x0, u - .03), min(x1, u + .03), y0, y1, a, b, c, 'd.45', .006) for u in np.linspace(x0, x1, n + 1)]; [s.kt(x0, x1, v, v + .06, a, b, c, 'd.45', .006) for v in (y0, y1 - .06)]
def tahta(s, a, b, en, kal, c): # iki nokta arasında tahta
    a, b = A(*a), A(*b); u = birim(b - a); w = birim(np.cross(u, A(0, 0, 1)) if abs(u[2]) < .9 else A(1, 0, 0)); v = np.cross(w, u); s.o.kutu((a + b) / 2, (en, np.linalg.norm(b - a), kal), c, 'd.85', .004 if s.y else 0, M=np.stack([w, u, v], 1))

def oltaci(y):
    s = Yol(y); kt = s.kt; W, Z1, Z2 = 4.2, -2.0, -5.0; kt(-.1, W + .1, -.7, .08, Z2 - .05, .06, '#a9a59b', 'd.92', .02)
    # öndeki camlı uzatma: altı açık renk panel, üstü katlanır cam (öndeki camlar oyunda)
    for x in np.linspace(.02, W - .02, 7): s.dogra(x - .025, x + .025, .08, 2.2, -.05, .0, ALU, 'm.4')
    for x in (.02, W - .02):
        for z in (-.02, -1.0, -1.98): kt(x - .025, x + .025, .08, 2.25 + (-z) * .16, z - .025, z + .025, ALU, 'm.4')
        d = -1 if x < 1 else 1; kt(x - .012, x + .012, .08, .43, Z1, -.03, '#e7e5de', 'd.6'); s.kt(x - .01, x + .01, .46, 2.15, Z1 + .04, -1.03, '#3a464d', 'd.08'); s.kt(x - .01, x + .01, .46, 2.15, -.97, -.06, '#46525a', 'd.08'); kt(x - .03, x + .03, .42, .47, Z1, 0, ALU, 'm.4')
    kt(0, W, .08, .43, -.04, -.015, '#e7e5de', 'd.6'); kt(0, W, .42, .48, -.05, .005, ALU, 'm.4', .004); kt(0, W, 2.12, 2.24, -.06, .02, ALU, 'm.4', .006); y and [s.cb((x - .3, 1.15, .012), (x - .3, 1.3, .012), .012, '#4a4d50', 'd.5', 6) for x in np.linspace(.7, W, 6)]
    oluk(s, -.12, W + .12, Z1 - .02, 2.62, .32, 2.22, KIR); [s.cb((x, 2.55, Z1), (x, 2.2, .22), .025, '#8d9092', 'm.5', 6) for x in (.1, 1.45, 2.8, W - .1)]
    # arkadaki prefabrik kabin
    kt(0, W, .08, 2.6, Z2, Z2 + .08, BYZ, 'd.6'); kt(0, .08, .08, 2.6, Z2, Z1, BYZ, 'd.6'); kt(W - .08, W, .08, 2.6, Z2, Z1, BYZ, 'd.6'); kt(0, W, 2.55, 2.66, Z2, Z1, '#dcdad3', 'd.7'); kt(0, 1.1, .08, 2.55, Z1 - .08, Z1, BYZ, 'd.6'); kt(2.2, W, .08, .95, Z1 - .08, Z1, BYZ, 'd.6'); kt(1.1, W, 2.1, 2.55, Z1 - .08, Z1, BYZ, 'd.6')
    [kt(x - .05, x + .05, .02, 2.68, z - .05, z + .05, MAVI, 'd.45', .008) for x in (0, W) for z in (Z1, Z2)]; [kt(-.05, W + .05, h, h + .1, z - .05, z + .05, MAVI, 'd.45', .008) for h in (.04, 2.6) for z in (Z1, Z2)]; [kt(x - .05, x + .05, h, h + .1, Z2, Z1, MAVI, 'd.45', .008) for h in (.04, 2.6) for x in (0, W)]
    yancam(s, W, -4.2, -2.9, 1.0, 2.1, BYZ, 2, 1, perde=.4); yancam(s, 0, -4.4, -2.7, 1.0, 2.1, BYZ, 2, -1, perde=.6); kt(.1, W - .1, .08, .1, Z2 + .1, -.06, '#b9b1a2', 'd.8')
    # çatı: direkler, makaslar, beşik örtü
    for z in (Z2 + .1, -3.5, Z1 - .1): [kt(x - .05, x + .05, 2.66, 3.5 + (.0 if abs(x - W / 2) > 1 else .55), z - .05, z + .05, AHS, 'd.8') for x in (.05, W / 2, W - .05)]; tahta(s, (-.55, 3.38, z), (W / 2, 4.02, z), .1, .06, AHS); tahta(s, (W + .75, 3.36, z), (W / 2, 4.02, z), .1, .06, AHS)
    [s.cb((x, 3.36 + .3 * (1 - abs(x - W / 2) / 2.7) * 2, Z2 - .5), (x, 3.36 + .3 * (1 - abs(x - W / 2) / 2.7) * 2, Z1 + .7), .03, AHS, 'd.8', 6) for x in (-.4, .8, W - .8, W + .5)] if y else 0
    oluk(s, Z2 - .6, Z1 + .8, -.7, 3.42, W / 2 + .03, 4.12, '#9aa0a0', yon='x'); oluk(s, Z2 - .6, Z1 + .8, W + .9, 3.4, W / 2 - .03, 4.12, '#a5563f', yon='x'); s.cb((W / 2, 4.13, Z2 - .6), (W / 2, 4.13, Z1 + .8), .06, '#8d9292', 'd.5', 8)
    # tabela kasası, içerideki masa ve kutular, yana dayalı tahtalar
    kt(.15, 3.35, 2.68, 3.33, Z1 + .02, Z1 + .1, '#d6d8d8', 'd.5', .008); [s.cb((x, 2.62, Z1 + .05), (x, 3.3, Z1 + .02), .02, '#8d9092', 'm.5', 6) for x in (.5, 3.0)]
    kt(.6, 2.5, .8, .84, -1.35, -.5, '#f1f0ec', 'd.8', .01); kt(.58, 2.52, .35, .8, -.5, -.48, '#eceae4', 'd.9'); [kt(x, x + .05, .08, .8, z, z + .05, '#6d7072', 'd.6') for x in (.65, 2.4) for z in (-1.3, -.6)]; kt(2.85, 3.4, .1, .42, -.75, -.35, '#2a5fae', 'd.5', .015); kt(2.9, 3.35, .42, .44, -.71, -.39, '#1d437c', 'd.6'); [kt(x, x + .42, h, h + .3, z, z + .36, '#b48a58', 'd.9', .01) for x, h, z in ((3.55, .1, -1.5), (3.6, .4, -1.48), (.15, .1, -1.8), (3.5, .1, -.95))]
    R = random.Random(41); [tahta(s, (W + .45 + R.uniform(-.05, .1), .02, z), (W + .1, R.uniform(1.7, 2.3), z + R.uniform(-.1, .1)), .14, .03, renk(AHS) * R.uniform(.7, 1.25)) for z in np.arange(-4.7, -4.3 + (.6 if y else .2), .2)]; return s
yaz('dk_oltaci', oltaci)

KB, KE = 9.5, 2.7
def kabin(y):  # x = 0: arsaya bakan yüz, x = KE: dar sokağa bakan yüz
    s = Yol(y); kt = s.kt; kt(-.12, KE + .12, -1.0, .12, -KB - .1, .12, '#a9a59b', 'd.92', .02); [kt(*q, 'd.55') for q in ((0, KE, .12, 2.6, -KB, 0, BYZ),)]
    if y: [kt(-.006, KE + .006, .2, 2.5, z, z + .012, '#cfcec8', 'd.6') for z in np.arange(-KB + .5, -.1, .5)]; [kt(x, x + .012, .2, 2.5, -KB - .006, .006, '#cfcec8', 'd.6') for x in np.arange(.45, KE, .45)]
    for x in (0, KE): [kt(x - .05, x + .05, .1, 2.68, z - .05, z + .05, MAVI, 'd.45', .008) for z in (0, -KB / 3, -2 * KB / 3, -KB)]; [kt(x - .05, x + .05, h, h + .11, -KB, 0, MAVI, 'd.45', .008) for h in (.1, 2.58)]
    for z in (0, -KB): [kt(0, KE, h, h + .11, z - .05, z + .05, MAVI, 'd.45', .008) for h in (.1, 2.58)]
    kt(-.12, KE + .12, 2.69, 2.75, -KB - .12, .12, '#c9cbc9', 'd.6', .008)
    # arsaya bakan yüz: ahşap direkli camlar, stor, kapı, kırmızı tente
    for a, b, p in ((-9.1, -7.3, .55), (-7.1, -5.3, .7), (-4.1, -2.3, .45), (-2.1, -.4, .8)): yancam(s, 0, a, b, .75, 2.35, AHS, 2, -1, perde=p); kt(-.1, 0, .69, .75, a - .04, b + .04, '#7a5030', 'd.7', .006)
    kt(-.05, .01, .14, 2.3, -5.15, -4.25, '#e3e2dd', 'd.5', .008); yancam(s, -.04, -5.0, -4.4, 1.1, 2.15, BYZ, 1, -1); s.cb((-.1, 1.0, -4.38), (-.1, 1.25, -4.38), .012, '#8d9092', 'm.4', 6); kt(-.55, 0, -.6, .02, -5.3, -4.1, '#b3afa5', 'd.9', .02)
    oluk(s, -KB + .1, -2.2, 0, 2.66, -1.75, 2.24, KIR, yon='x'); [(s.cb((0, 2.6, z), (-1.68, 2.2, z), .024, '#8d9092', 'm.5', 6), s.cb((0, 1.95, z), (-1.0, 2.36, z), .018, '#8d9092', 'm.5', 6)) for z in (-9.2, -6.9, -4.6, -2.4)]; s.cb((-1.66, 2.2, -KB + .1), (-1.66, 2.2, -2.2), .022, '#8d9092', 'm.5', 6)
    # sokak yüzü: iki yüksek pencere, kablo borusu
    for a, b in ((-7.9, -6.6), (-3.4, -2.1)): yancam(s, KE, a, b, 1.3, 2.2, BYZ, 2, 1, perde=.6)
    s.cb((KE + .05, 2.4, -KB + .2), (KE + .05, 2.4, -.2), .016, '#4a4d50', 'd.6', 6)
    # uç yüz: tabela kasası, klima, sarkan kablolar, pencere
    kt(-.15, KE + .25, 2.72, 3.78, -.02, .1, '#d6d8d8', 'd.5', .01); [s.cb((x, 2.7, -.6), (x, 3.6, -.02), .02, '#8d9092', 'm.5', 6) for x in (.3, KE - .3)]; oncam(s, .35, 1.35, 1.0, 2.1, .01, BYZ, 2); s.klima(2.05, 1.55); s.cb((2.05, 1.5, .1), (2.05, .15, .06), .016, '#d8d6d0', 'd.6', 6)
    R = random.Random(8); [s.o.tup([(x, 2.62, .06), (x + R.uniform(-.06, .06), 1.9, .08), (x + R.uniform(-.1, .1), R.uniform(.7, 1.4), .07), (x + .12, R.uniform(1.4, 1.7), .06)], .009, '#1f2023', 'd.7', 5) for x in (1.5, 1.56, 1.62)] if y else 0
    s.canak(.6, 3.15, -7.6, .42); s.cb((.6, 2.74, -7.9), (.6, 3.15, -7.7), .02, '#8d9092', 'm.5', 6); return s
yaz('dk_kabin', kabin)

ALTIN = '#d8a32a'
def cilingir(y):
    s = Yol(y); kt = s.kt; W, D_, H = 2.4, 1.6, 2.3; kt(-.05, W + .05, -.6, .06, -D_ - .05, .1, '#a9a59b', 'd.92', .015); kt(0, W, .06, H, -D_, 0, BYZ, 'd.55'); [kt(x - .035, x + .035, .06, H + .02, -.03, .03, '#c9ccce', 'm.45', .006) for x in (0, W)]; oluk(s, -.15, W + .15, -D_ - .1, H + .28, .4, H + .06, '#c4c7c8'); kt(0, W, H, H + .1, -.04, 0, '#dcdad3', 'd.7')
    oncam(s, .15, 1.4, .95, 1.95, 0, ALU, 2); kt(.1, 1.45, .88, .95, -.02, .16, '#d5d0c4', 'd.6', .008); kt(1.55, 2.28, .08, 2.0, -.01, .025, '#e3e2dd', 'd.5', .006); oncam(s, 1.66, 2.17, 1.1, 1.88, .02, ALU, 1); s.cb((1.62, .95, .06), (1.62, 1.15, .06), .012, '#8d9092', 'm.4', 6)
    n = 18 if y else 8
    for x in (.45, 1.08):  # camdaki iki altın anahtar
        s.o.tup([(x + .1 * math.cos(q), 1.68 + .1 * math.sin(q), .045) for q in np.linspace(0, 2 * pi, n, endpoint=False)], .024, ALTIN, 'm.35', 6, kapali=True); kt(x - .02, x + .02, 1.12, 1.6, .03, .06, ALTIN, 'm.35', .004); [kt(x + .02, x + .11, h, h + .05, .03, .06, ALTIN, 'm.35', .003) for h in (1.14, 1.24, 1.32)]
    kt(.08, W - .08, 2.02, 2.28, 0, .03, '#17181a', 'd.5', .004); kt(.15, 1.4, .5, .82, 0, .02, '#1f7a43', 'd.5', .004)
    # solundaki küçük sundurma: raflar ve tabureler
    oluk(s, -1.75, -.1, -D_, 2.15, .15, 1.95, '#6b4a34'); [kt(x - .03, x + .03, 0, 1.98 + (.18 if z < -1 else 0), z - .03, z + .03, AHS, 'd.8') for x in (-1.65, -.2) for z in (-D_ + .05, .05)]; [kt(-1.62, -.22, h, h + .03, -D_ + .06, -D_ + .42, AHS, 'd.8') for h in (.45, .9, 1.35)]
    R = random.Random(12); [kt(x, x + R.uniform(.09, .16), h + .03, h + R.uniform(.14, .3), -D_ + .1, -D_ + .36, R.choice(('#b0402f', '#2f5f9a', '#8d9092', '#c9a23a', '#4a4d50', '#e7e4da')), 'd.7', .004) for h in (.45, .9, 1.35) for x in np.arange(-1.55, -.4, .19 if y else .4)]
    for x, z, c in ((-1.1, .75, '#efece4'), (-.35, .95, '#7a4a2c'), (.5, 1.0, '#efece4')): kt(x - .17, x + .17, .42, .46, z - .17, z + .17, c, 'd.7', .012); [tahta(s, (x + a * .16, 0, z + b * .16), (x + a * .12, .43, z + b * .12), .03, .03, c) for a in (-1, 1) for b in (-1, 1)]
    return s
yaz('dk_cilingir', cilingir)

def yonlevha(y):  # iki direkli büyük mavi yön levhasının gövdesi; yüzü oyunda
    s = Yol(y); s.cb((0, -.3, -.12), (0, 5.4, -.12), .11, '#a7adb0', 'm.45', 16); s.cb((0, 0, -.12), (0, .06, -.12), .2, '#8d9396', 'm.5', 14); s.kt(-1.45, 1.45, 2.35, 6.0, 0, .03, '#1a55b8', 'd.45', .015); [s.kt(-1.4, 1.4, h, h + .07, -.045, 0, '#a7adb0', 'm.5') for h in (2.75, 3.8, 5.0)]; s.kt(-.1, .1, 2.7, 5.1, -.06, -.01, '#a7adb0', 'm.5'); return s
yaz('dk_yonlevha', yonlevha)
def tekyon(y): s = Yol(y); s.cb((0, -.2, 0), (0, 2.75, 0), .03, '#9ba1a5', 'm.4', 10); s.kt(-.5, .5, 2.3, 2.62, .032, .05, '#1a55b8', 'd.45', .008); s.kt(-.04, .04, 2.3, 2.62, .0, .034, '#8d9396', 'm.5'); return s
yaz('dk_tekyon', tekyon)
def rampademir(y):  # 1,25 m'lik siyah demir korkuluk; z boyunca uzar
    s = Yol(y); [s.cb((0, h, -.63), (0, h, .63), r, '#1f2023', 'd.55', 8) for h, r in ((.95, .022), (.14, .014))]; [s.cb((0, .14, z), (0, .95, z), .008, '#1f2023', 'd.55', 5) for z in np.arange(-.5, .55, .125 if y else .25)]; s.cb((0, -.05, -.62), (0, 1.0, -.62), .024, '#1f2023', 'd.55', 8); return s
yaz('dk_rampademir', rampademir)

def beltabela(y):  # ilçe girişindeki çok satırlı yön tabelası; yazılar oyunda
    s = Yol(y); [s.kt(x - .03, x + .03, -.25, 2.55, -.05, .0, '#9ba1a5', 'm.45', .008) for x in (-.55, .55)]; s.kt(-.55, .55, 2.24, 2.8, 0, .028, '#f1f1ed', 'd.5', .01); V = [(-.55, 2.8), (.55, 2.8), (.36, 2.95), (.16, 3.0), (-.16, 3.0), (-.36, 2.95)]; s.o.ekle([(a, b, .028) for a, b in V] + [(a, b, 0) for a, b in V], [tuple(range(6)), tuple(range(11, 5, -1))] + [(i, i + 6, (i + 1) % 6 + 6, (i + 1) % 6) for i in range(6)], '#f1f1ed', 'd.5'); h = 2.36 / 1100
    for i in range(9): t = 2.8 - (245 + i * 95 + 6) * h; s.kt(-.55, .55, t - 78 * h, t, 0, .03, '#f1f1ed', 'd.5', .004)
    return s
yaz('dk_beltabela', beltabela)
def dolap(y): s = Yol(y); s.kt(-.3, .3, -.2, .1, -.22, .22, '#a9a59b', 'd.9', .01); s.kt(-.27, .27, .1, 1.35, -.18, .18, '#eceae4', 'd.5', .015); s.kt(-.31, .31, 1.35, 1.41, -.22, .22, '#dcdad3', 'd.5', .012); s.kt(-.005, .005, .16, 1.3, .18, .186, '#8d8f8c', 'd.6'); s.kt(.04, .07, .7, .84, .18, .2, '#4a4d50', 'd.5', .004); return s
yaz('dk_dolap', dolap)
def mazgal(y):  # yolu enine kesen yağmur ızgarasının 1 m'si; x boyunca dizilir
    s = Yol(y); s.kt(-.5, .5, -.05, .002, -.2, .2, '#23262a', 'd.9'); [s.kt(-.5, .5, -.03, .014, *z, '#c9ccc9', 'm.5') for z in ((-.24, -.18), (.18, .24))]; n = 14 if y else 5; [s.kt(x - (.022 if y else .05), x + (.022 if y else .05), -.02, .012, -.19, .19, '#d3d5d2', 'm.5') for x in (np.arange(n) + .5) / n - .5]; s.kt(-.5, .5, -.02, .011, -.02, .02, '#d3d5d2', 'm.5'); return s
yaz('dk_mazgal', mazgal, 0)
def eskiduvar(y):  # yamaçta kalmış kırık taş istinat duvarı
    s = Yol(y); R = random.Random(33)
    for h in range(4):
        x = -2.3 + R.uniform(0, .4) + (h == 3) * .9
        while x < 2.3 - h * .25: w = R.uniform(.35, .8); s.o.kutu((x + w / 2, .16 + h * .32, R.uniform(-.05, .05) - h * .05), (w - .02, .31, .5), renk('#c9c5ba') * R.uniform(.78, 1.08), 'd.95', .04 if y else 0); x += w
    return s
yaz('dk_eskiduvar', eskiduvar)

E = 10.74; SIVA = '#dedcd5'
def leke(s, R, n, a=.1, b=E - .1):  # üstten inen solgun yağmur izleri ve iki geniş tamir yeri
    for _ in range(n if s.y else 0): x = R.uniform(a, b); h = R.uniform(.9, 2.3); w = R.uniform(.05, .3); s.o.ekle([(x, 2.95, .003), (x + w, 2.95, .003), (x + w * .7, h, .003), (x + w * .3, h, .003)], [(3, 2, 1, 0)], renk(SIVA) * R.uniform(.9, .97), 'd.95')
    for _ in range(2 if s.y else 0): x, w, h, t = R.uniform(a, b - 1.8), R.uniform(.7, 1.6), R.uniform(.2, 1.7), R.uniform(.4, .9); V = [(x + w / 2 + w / 2 * math.cos(q) * R.uniform(.75, 1.1), h + t / 2 + t / 2 * math.sin(q) * R.uniform(.75, 1.1), .002) for q in np.linspace(0, 2 * pi, 11, endpoint=False)]; s.o.ekle(V, [tuple(range(11))], renk(SIVA) * R.uniform(.93, 1.04), 'd.95')
def sagir(y):
    s = Yol(y); kt = s.kt; R = random.Random(71); kt(0, E, .0, U, -.1, 0, SIVA, 'd.92'); kt(-.02, E + .02, -1.6, .12, 0, .06, '#a7a49b', 'd.92', .01); leke(s, R, 9); s.doku(.3, E - .4, R, SIVA, 7); kt(8.6, 9.1, 1.7, 2.15, -.02, .02, '#26313a', 'd.1'); [kt(*q, .02, .04, '#8d9092', 'd.6') for q in ((8.56, 9.14, 1.66, 1.7), (8.56, 9.14, 2.15, 2.19))]; s.boru(E - .2, .02, U, .07, .05, '#d8d6d0'); return s
yaz('dk_sagir', sagir)
def sagirust(f):
    def yap(y):
        s = Yol(y); R = random.Random(80 + f); G = BOS['sagir'][f - 1]
        for i, (a, b, u, v) in enumerate(G): s.pvc(a, b, u, v, 2 if i == 0 else 1, SIVA, R, ustcam=0, perde=.8, prf='#f1f0eb')
        leke(s, R, 8, 1.8); s.doku(2, E - .4, R, SIVA, 6); s.kt(-.01, E + .01, -.05, .05, -.004, .008, renk(SIVA) * .9, 'd.95'); s.boru(E - .2, 0, U, .07, .05, '#d8d6d0'); return s
    return yap
for f in (1, 2): yaz(f'dk_sagirust{f}', sagirust(f))
bitir()
