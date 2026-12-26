# Kavşağın yanındaki markasız akaryakıt istasyonu: sundurma, pompa adası, fiyat kulesi, market, ahşap kafe, camlı kulübe, çit, duba, yön levhası ve sedir; sahibinin fotoğrafına göre: public/model/benzin.glb
#   blender -b --factory-startup --python araclar/blender/benzin.py [-- --resim <klasör> [--yalniz a1,b1]]   (--yalniz: yalnızca o parçalar, dosya yazılmaz)
# Yazılar ve öndeki camlar src/benzin.ts içindedir. Firma adı, logo ve marka yoktur. Yer: src/benzin-yer.ts
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cephe import *
RESIM = (('a1', ['bz_sundurma', 'bz_ada'], (11, 2.2, 15), (0, 2.6, 0)), ('a2', ['bz_ada'], (3, 1.7, 3.6), (0, .9, 0)), ('b1', ['bz_kule'], (5, 2, 12), (0, 3.8, 0)), ('c1', ['bz_market'], (5, 2, 10), (0, 1.8, 0)), ('d1', ['bz_kafe'], (6, 2.4, 8), (0, 1.5, -1.5)), ('d2', ['bz_kulube'], (3, 1.8, 5), (0, 1.1, -.6)), ('e1', ['bz_cit', 'bz_duba', 'bz_ok'], (3, 1.5, 1.2), (0, .5, 0)), ('f1', ['bz_sedir'], (12, 4, 17), (0, 6, 0)), ('f2', ['bz_sedir_u'], (12, 4, 17), (0, 6, 0)))
yaz, bitir = dosya('benzin', RESIM)
KRM, BYZ, KOYUG, ALU, AHS, CAMR = '#c4161f', '#f2f1ed', '#2b2e31', '#c4c7c8', '#6d4a30', '#27323a'
SX, SZ, H0, H1 = 7.5, 5.0, 4.55, 5.45

def sundurma(y):
    s = Yol(y); kt = s.kt; kt(-SX + .05, SX - .05, H0 + .06, H1 - .1, -SZ + .05, SZ - .05, '#e3e2dd', 'd.6'); kt(-SX + .04, SX - .04, H0, H0 + .06, -SZ + .04, SZ - .04, '#f4f3ef', 'd.4'); kt(-SX, SX, H1 - .1, H1, -SZ, SZ, '#dcdbd6', 'd.6')
    # alın: kırmızı bant, altında beyaz şerit, üstünde alüminyum kapak
    for a, b, c, d in ((-SX - .06, SX + .06, SZ - .02, SZ + .06), (-SX - .06, SX + .06, -SZ - .06, -SZ + .02), (-SX - .06, -SX + .02, -SZ, SZ), (SX - .02, SX + .06, -SZ, SZ)):
        kt(a, b, H0 + .2, H1, c, d, KRM, 'd.35', .01); kt(a, b, H0 - .02, H0 + .2, c, d, BYZ, 'd.4', .01); kt(a - .02, b + .02, H1, H1 + .06, c - .02, d + .02, ALU, 'm.4', .008)
    # alında yükselen beyaz kavis (iki uzun yüz ve iki kısa yüz)
    n = 14 if y else 4
    def yuz(V): a, b, c = map(np.array, (V[0], V[2], V[3])); m = np.cross(b - a, c - a); return m[0] * a[0] * (abs(a[0]) > SX) + m[2] * a[2] * (abs(a[2]) > SZ and abs(a[0]) <= SX) > 0
    def kavis(P, L, yon):
        V, F = [], []
        for i in range(n + 1): t = i / n; e = H0 + .2 + .62 * t * t; k = .1 + .26 * math.sin(pi * min(1, t * .9 + .05)); V += [P(yon * (L - 4.6 * (1 - t)), e), P(yon * (L - 4.6 * (1 - t)), min(H1, e + k))]
        F = [(i * 2, i * 2 + 2, i * 2 + 3, i * 2 + 1) for i in range(n)]; s.o.ekle(V, F if yuz(V) else [f[::-1] for f in F], BYZ, 'd.4')
    for z in (-1, 1): kavis(lambda u, h: (u, h, z * (SZ + .066)), SX, z)
    for x in (-1, 1): kavis(lambda u, h: (x * (SX + .066), h, u), SZ, -x)
    for x in (-5, -1.7, 1.7, 5):  # tavandaki gömme ışıklar
        for z in (-3.6, 0, 3.6): kt(x - .32, x + .32, H0 - .025, H0 + .01, z - .32, z + .32, ALU, 'm.4', .006); kt(x - .27, x + .27, H0 - .035, H0 - .02, z - .27, z + .27, '#ffffff', 'd.2')
    for x in (-3.6, 3.6):
        for z in (-2.5, 2.5):
            kt(x - .2, x + .2, 0, H0, z - .15, z + .15, '#e6e5e0', 'd.5', .012); kt(x - .5, x + .5, 2.05, 3.5, z - .24, z + .24, KRM, 'd.35', .03); kt(x - .5, x + .5, 3.5, 3.58, z - .24, z + .24, BYZ, 'd.4', .01); kt(x - .44, x + .44, .15, 2.05, z - .2, z + .2, '#efeeea', 'd.45', .015)
    kt(SX - 1.2, SX - .9, H0 - .3, H0, -SZ + .1, -SZ + .3, KOYUG, 'd.6'); return s
yaz('bz_sundurma', sundurma, golge=.5)

def ada(y):  # x boyunca 3,8 m; ortasındaki kolon sundurmanındır; iki yanında birer pompa, uçlarda koruma demiri
    s = Yol(y); kt = s.kt; kt(-1.9, 1.9, -.4, .15, -.55, .55, '#b9b6ad', 'd.9', .03); kt(-1.92, 1.92, .0, .11, -.57, .57, '#e6c02a', 'd.7', .02)
    for u in (-1, 1):
        x = u * 1.02; kt(x - .42, x + .42, .15, 1.75, -.27, .27, BYZ, 'd.4', .03); kt(x - .43, x + .43, 1.42, 1.78, -.28, .28, KRM, 'd.35', .03); kt(x - .43, x + .43, .15, .3, -.28, .28, KOYUG, 'd.6', .01)
        for z in (-1, 1):
            a, b = sorted((z * .27, z * .285)); kt(x - .3, x + .3, 1.02, 1.36, a, b, '#1c2a24', 'd.1'); [kt(x - .22, x + .1, h, h + .05, *sorted((z * .285, z * .289)), '#9fe0b0', 'd.3') for h in (1.08, 1.17, 1.26)] if y else 0; kt(x - .3, x + .3, .42, .72, a, b, '#e9e8e4', 'd.5')
            for k in range(3):  # tabancalar ve sarkan hortumlar
                X = x + (.43 + .03) * u; Z = z * (.06 + .085 * k); c = (KRM, '#1d7a3c', '#26282b')[k]; kt(X - .03, X + .03, .92, 1.12, Z - .025, Z + .025, c, 'd.5', .008); s.o.tup(egri([(X, .93, Z), (X + u * .13, .5, Z), (X + u * .16, .32, Z + z * .02), (X + u * .04, .5, Z + z * .03), (X - u * .03, 1.35, Z)], 12 if y else 4), .016, '#17181a', 'd.6', 6 if y else 3)
        s.o.tup(egri([(u * 1.8, .1, -.42), (u * 1.8, .75, -.42), (u * 1.8, .88, -.3), (u * 1.8, .88, .3), (u * 1.8, .75, .42), (u * 1.8, .1, .42)], 16 if y else 6), .04, KRM, 'd.4', 8 if y else 4)
    kt(-.12, .12, .15, .75, .28, .5, KRM, 'd.4', .01); s.cb((.32, .15, .38), (.32, .6, .38), .07, '#b3131b', 'd.35', 10); s.cb((.32, .6, .38), (.32, .68, .38), .025, KOYUG, 'd.5', 6); return s
yaz('bz_ada', ada)

def kule(y):  # yüzleri oyunda; 1,9 x 7,6 m
    s = Yol(y); kt = s.kt; kt(-1.1, 1.1, -.4, .22, -.42, .42, '#b9b6ad', 'd.9', .03); kt(-.95, .95, .22, 7.6, -.17, .17, KRM, 'd.4', .02); [kt(*q, .2, 7.63, -.19, .19, ALU, 'm.4', .008) for q in ((-.99, -.93), (.93, .99))]; kt(-.99, .99, 7.6, 7.66, -.19, .19, ALU, 'm.4', .008); return s
yaz('bz_kule', kule)

MW, MD, MH = 7.4, 7.0, 3.7
def market(y):  # önü +z, z = 0; x ortalı
    s = Yol(y); kt = s.kt; w = MW / 2; kt(-w - .1, w + .1, -1.2, .06, -MD - .1, .5, '#b1ada2', 'd.92', .02); kt(-w, w, .06, MH, -MD, -MD + .15, BYZ, 'd.7'); [kt(a, b, .06, MH, -MD, 0, BYZ, 'd.7') for a, b in ((-w, -w + .15), (w - .15, w))]; kt(-w, w, MH - .1, MH, -MD, 0, '#cfcdc6', 'd.85'); kt(-w, w, .06, .08, -MD, 0, '#c9c4b6', 'd.6')
    if y: [kt(x, x + .012, .1, MH - .1, -MD - .005, .0, '#d9d8d2', 'd.7') for x in (-w - .004, w - .008)]; [kt(a, b, h, h + .012, -MD, 0, '#d5d4ce', 'd.7') for a, b in ((-w - .005, -w), (w, w + .005)) for h in (1.0, 1.9, 2.8)]
    kt(-w, w, 2.55, MH + .35, -.05, .12, KRM, 'd.35', .015); kt(-w, w, 2.45, 2.55, -.05, .13, BYZ, 'd.4', .008); [kt(a, b, MH, MH + .3, -MD, 0, BYZ, 'd.6', .01) for a, b in ((-w, -w + .12), (w - .12, w))]; kt(-w, w, MH, MH + .3, -MD, -MD + .12, BYZ, 'd.6', .01)
    [s.dogra(x - .03, x + .03, .08, 2.45, -.05, .03, ALU, 'm.4') for x in (-w + .18, -1.95, -.75, .75, 2.1, w - .18)]; [s.dogra(-w + .15, w - .15, h, h + .06, -.05, .03, ALU, 'm.4') for h in (.08, 2.08, 2.4)]; kt(-w + .15, -.75, .1, .5, -.04, .0, '#e4e3de', 'd.6'); kt(.75, w - .15, .1, .5, -.04, .0, '#e4e3de', 'd.6'); [s.cb((x, .9, .06), (x, 1.3, .06), .014, ALU, 'm.3', 6) for x in (-.08, .08)]
    kt(-w + .3, -1.2, .1, 1.0, -3.0, -2.4, KRM, 'd.5', .01); kt(-w + .28, -1.18, 1.0, 1.05, -3.05, -2.35, '#e9e8e4', 'd.4'); R = random.Random(4)
    for z in (-4.2, -5.6, -6.6):  # raflar
        kt(-3.2, 3.2, .1, .14, z - .25, z + .25, '#d9d8d2', 'd.6'); kt(-3.2, 3.2, .1, 1.9, z - .02, z + .02, '#d9d8d2', 'd.6')
        for h in (.16, .6, 1.05, 1.5): kt(-3.2, 3.2, h + .3, h + .32, z, z + .25, '#d9d8d2', 'd.6'); [kt(x, x + R.uniform(.12, .22), h, h + R.uniform(.16, .28), z + .04, z + .22, R.choice(('#c4433f', '#e8b02e', '#2f6fb0', '#3f8a4a', '#efece4', '#d9692a')), 'd.6') for x in np.arange(-3.1, 3, .24 if y else .8)]
    for x in (-2.7, 2.6): kt(x - .35, x + .35, .06, 1.85, .16, .5, '#2f6fb0' if x < 0 else '#e4e3de', 'd.4', .02); kt(x - .28, x + .28, .5, 1.6, .5, .51, '#20303a', 'd.1')  # dışarıdaki dolap ve buzluk
    s.klima(w - 1.0, MH + .32); kt(-w - .04, -w, 1.2, 2.0, -4.6, -3.4, CAMR, 'd.08'); [kt(-w - .06, -w, h, h + .06, -4.66, -3.34, ALU, 'm.4') for h in (1.14, 2.0)]; kt(w, w + .03, .08, 2.1, -5.6, -4.7, '#8d9092', 'd.5', .006); return s
yaz('bz_market', market)

def egim(s, x0, x1, z0, h0, z1, h1, c, kal=.05, adim=.24):  # kiremit/ahşap sıralı eğik örtü
    n = max(1, int(abs(z1 - z0) / adim)) if s.y else 1; R = random.Random(3)
    for i in range(n):
        a, b = i / n, (i + 1) / n; za, zb, ha, hb = z0 + (z1 - z0) * a, z0 + (z1 - z0) * b, h0 + (h1 - h0) * a, h0 + (h1 - h0) * b; e = .025 if s.y else 0; V = [(x0, ha + kal + e, za), (x1, ha + kal + e, za), (x1, hb + kal, zb), (x0, hb + kal, zb), (x0, ha, za), (x1, ha, za), (x1, hb, zb), (x0, hb, zb)]; F = [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (0, 3, 7, 4), (1, 5, 6, 2), (3, 2, 6, 7)]
        if (z1 - z0) > 0: F = [f[::-1] for f in F]
        s.o.ekle(V, F, renk(c) * R.uniform(.85, 1.15), 'd.9')
def kafe(y):  # ahşap kafe: 5,6 x 4,4 m; önü +z açık veranda
    s = Yol(y); kt = s.kt; w = 2.8; R = random.Random(5); kt(-w, w, -1.4, .14, -4.4, 0, '#a59f92', 'd.92', .02); kt(-w + .02, w - .02, .14, .17, -4.38, -.02, '#8a6238', 'd.8')
    n = 22 if y else 1
    for i in range(n): a, b = -w + 2 * w * i / n, -w + 2 * w * (i + 1) / n; kt(a + .004, b - .004, .17, 2.5, -4.4, -4.32, renk(AHS) * R.uniform(.8, 1.2), 'd.85')
    for x in (-w, w - .08): [kt(x, x + .08, h, h + (.2 if y else 2.3), -4.4, -2.0, renk(AHS) * R.uniform(.8, 1.2), 'd.85') for h in (np.arange(.17, 2.4, .205) if y else (.17,))]
    kt(-w, w, .17, 1.05, -2.05, -1.97, AHS, 'd.85'); kt(-w, w, 2.1, 2.5, -2.05, -1.97, AHS, 'd.85'); [kt(x - .06, x + .06, .17, 2.5, -2.08, -1.94, '#553824', 'd.8') for x in (-w + .06, -.9, .1, w - .06)]; kt(-w, w, 1.05, 1.1, -2.15, -1.75, '#8a6238', 'd.7', .008); kt(-w + .1, w - .1, 1.1, 2.1, -2.03, -2.0, '#3a3128', 'd.6')
    [kt(x - .06, x + .06, .17, 2.45, -.12, 0, '#553824', 'd.8', .008) for x in (-w + .06, -.95, .95, w - .06)]; kt(-w, w, 2.35, 2.48, -.13, .01, '#553824', 'd.8')
    for a, b in ((-w + .1, -.95), (.95, w - .1)): kt(a, b, .95, 1.02, -.1, -.03, '#8a6238', 'd.8'); [kt(x, x + .05, .17, .95, -.09, -.05, AHS, 'd.85') for x in np.arange(a + .08, b - .05, .16 if y else .5)]
    for x in (-w, w): s.o.levha([(-4.4, 2.5), (0, 2.5), (-2.2, 3.5)], x - .04 if x > 0 else x, x if x > 0 else x + .04, AHS, 'd.85')
    egim(s, -w - .3, w + .3, .45, 2.3, -2.2, 3.52, '#5f4636'); egim(s, -w - .3, w + .3, -4.85, 2.3, -2.2, 3.52, '#5f4636'); kt(-w - .3, w + .3, 3.52, 3.62, -2.3, -2.1, '#4a3528', 'd.85'); kt(-1.2, 1.2, 2.5, 2.95, .02, .08, '#3a281b', 'd.7', .01)
    for x in (-1.75, 1.75):
        kt(x - .4, x + .4, .86, .9, -1.35, -.65, '#8a6238', 'd.7', .008); kt(x - .05, x + .05, .17, .86, -1.05, -.95, KOYUG, 'd.6')
        for u in (-1, 1): X = x + u * .68; kt(X - .19, X + .19, .58, .62, -1.19, -.81, '#c9b48e', 'd.7', .01); [kt(X + a * .15 - .015, X + a * .15 + .015, .17, .58, z - .015, z + .015, KOYUG, 'd.6') for a in (-1, 1) for z in (-1.15, -.85)]; kt(X + u * .16, X + u * .19, .62, 1.0, -1.19, -.81, '#c9b48e', 'd.7', .01)
    return s
yaz('bz_kafe', kafe)
def kulube(y):  # camlı küçük kulübe (durak gibi); önü +z
    s = Yol(y); kt = s.kt; w = 1.9; kt(-w - .05, w + .05, -1.4, .08, -1.55, .05, '#b1ada2', 'd.92', .015); [kt(x - .04, x + .04, .08, 2.35, z - .04, z + .04, ALU, 'm.4', .006) for x in (-w + .04, -.65, .65, w - .04) for z in (-1.46, -.04) if z < -1 or abs(x) > 1]; kt(-w - .15, w + .15, 2.35, 2.5, -1.7, .3, BYZ, 'd.5', .02); kt(-w - .16, w + .16, 2.38, 2.44, .29, .31, KRM, 'd.4')
    kt(-w + .08, w - .08, .5, 2.2, -1.47, -1.45, '#7f959d', 'd.08'); [kt(a, b, .5, 2.2, -1.4, -.1, '#7f959d', 'd.08') for a, b in ((-w + .03, -w + .05), (w - .05, w - .03))]; [kt(-w, w, h, h + .05, -1.49, -1.43, ALU, 'm.4') for h in (.45, 1.3, 2.2)]; kt(-1.5, 1.5, .48, .52, -1.25, -.85, '#8a5d38', 'd.7', .01); [kt(x, x + .05, .08, .48, -1.15, -.95, '#4a4d50', 'm.5') for x in (-1.3, 0, 1.25)]; return s
yaz('bz_kulube', kulube)

def cit(y):  # kırmızı demir çit: z boyunca 2 m
    s = Yol(y); s.o.tup(egri([(0, -.05, -.97), (0, .85, -.97), (0, .98, -.84), (0, .98, .84), (0, .85, .97), (0, -.05, .97)], 18 if y else 6), .026, KRM, 'd.45', 8 if y else 4); s.cb((0, .14, -.96), (0, .14, .96), .018, KRM, 'd.45', 6)
    for z in np.arange(-.84, .86, .12 if y else .42): s.cb((0, .14, z), (0, .97, z), .007 if y else .012, '#b01019', 'd.5', 5)
    y and [s.cb((0, h, -.96), (0, h, .96), .007, '#b01019', 'd.5', 5) for h in (.35, .56, .77)]; return s
yaz('bz_cit', cit)
def duba(y): s = Yol(y); n = 14 if y else 7; s.o.torna([(.0, 0), (.13, 0), (.12, .04), (.05, .06)][::-1] if False else [(.13, 0), (.12, .04), (.045, .06)], '#26282b', 'd.7', n, 'y'); [s.o.torna([(.042, a), (.042, b)], c, 'd.5', n, 'y') for a, b, c in ((.05, .24, KRM), (.24, .36, BYZ), (.36, .54, KRM), (.54, .66, BYZ), (.66, .8, KRM))]; s.o.torna([(.042, .8), (.0, .83)], KRM, 'd.5', n, 'y'); return s
yaz('bz_duba', duba)
def okl(y):  # kırmızı yön levhası; oku iki yüzünde, +x'i gösterir
    s = Yol(y); s.kt(-.24, .24, -.2, 1.15, -.06, .06, '#a5121a', 'd.4', .015); s.kt(-.34, .34, .62, 1.18, -.075, .075, KRM, 'd.4', .02)
    for z in (-1, 1): F = [(0, 1, 2, 3), (4, 5, 6)]; V = [(-.22, .86, z * .078), (.04, .86, z * .078), (.04, .94, z * .078), (-.22, .94, z * .078), (.02, .76, z * .078), (.24, .9, z * .078), (.02, 1.04, z * .078)]; s.o.ekle(V, F if z > 0 else [f[::-1] for f in F], '#ffffff', 'd.4')
    return s
yaz('bz_ok', okl)

def sedir(y):  # yayvan katlı, ucu sarkık iğneli büyük sedir; 14 m
    s = Yol(y); R = np.random.default_rng(31); H = 14.0; g = '#6f5a48'
    s.o.tup(egri([(0, -.4, 0), (.05, 2, .03), (-.05, 6, .06), (.05, 10, 0), (0, H - .4, 0)], 12 if y else 5), np.interp(np.linspace(0, 1, 12 if y else 5), [0, .06, .5, 1], [.46, .34, .22, .03]), g, 'd.95', 12 if y else 5)
    P, T, N, B = [], [], [], []; kat = 30 if y else 15; YES = [renk(c) for c in ('#5c7f42', '#6c8f4c', '#7c9c58', '#53763d', '#8aa566')]
    for k in range(kat):
        t = k / (kat - 1); h = 3.9 + (H - 4.4) * t; L = np.interp(t, [0, .15, .5, .85, 1], [4.2, 4.9, 4.1, 2.3, .7]); m = 6 if t < .75 else 4
        for j in range(m):
            a = k * 2.4 + j * 2 * pi / m + R.uniform(-.25, .25); l = L * R.uniform(.72, 1.12); d = A(math.sin(a), 0, math.cos(a)); yan = A(math.cos(a), 0, -math.sin(a)); q = lambda u: d * l * u + A(0, h + l * (.16 * u - .34 * u * u), 0)
            if y or k % 2 == 0: s.o.tup([q(u) for u in ((0, .35, .7, .95) if y else (0, .8))], (.065, .045, .025, .008) if y else (.06, .015), g, 'd.95', 5 if y else 3)
            for i in range(int((13 if y else 3) * (.45 + l / 4.4) + 1)):
                u = R.uniform(.22, 1.02) ** .8; v = R.uniform(-1, 1); en = l * .3 * (1.15 - u) + .12; p = q(u) + yan * v * en + A(0, R.uniform(-.12, .06), 0); P.append(p); T.append(d * .55 + yan * v * .8 + A(0, R.uniform(-.75, -.15), 0)); N.append(A(R.normal(0, .35), 1, R.normal(0, .35)))
    P, T, N = map(np.array, (P, T, N)); D = P.copy(); D[:, 1] = 0; ic = np.linalg.norm(D, axis=1)
    kac = 5 if y else 1; V, F, C = [], [], []
    for p, t, nn, r in zip(P, T, N, ic):  # her demet: aşağı sarkan sivri iğne öbekleri
        c0 = YES[R.integers(5)] * R.uniform(.8, 1.2) * (.62 + .38 * min(1, r / 3))
        for _ in range(kac):
            w = birim(t + R.normal(0, .42, 3)); b = R.uniform(.42, .72) * (1 if y else 2.5); e = birim(np.cross(w, nn + R.normal(0, .3, 3))) * b * (.13 if y else .3); o0 = p + R.normal(0, .1, 3); k0 = len(V); V += [o0, o0 + w * b * .45 + e, o0 + w * b, o0 + w * b * .45 - e]; C += [c0 * .55, c0, c0 * 1.3, c0 * .9]; F += [(k0, k0 + 1, k0 + 2), (k0, k0 + 2, k0 + 3)]
    s.o.ekle(V, F, np.array(C), 'd.9'); return s
yaz('bz_sedir', sedir, golge=.6)
bitir()
