# Belediye binası (iki yüzü ve yanındaki eş yapı) ile küçük meydanın karşısındaki dokuz dükkânlı uzun sıra; sahibinin fotoğraflarına göre: public/model/merkez.glb
#   blender -b --factory-startup --python araclar/blender/merkez.py [-- --resim <klasör> [--yalniz b1,u1]]   (--yalniz: yalnızca o parçalar, dosya yazılmaz)
# Üst kat boşlukları oyunla ortaktır: src/cadde.json. Camlar, iç eşyalar ve yazılar src/belediye.ts ile src/uzunsira.ts içindedir. İşletme, kişi ve marka adı yoktur.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cephe import *
import json
RESIM = (
    ('b1', ['dk_belsol'], (4.5, 1.7, 12), (4.5, 1.2, 0)), ('b2', ['dk_belsolust1'], (4.5, 1.4, 11), (4.5, 1.5, 0)), ('b3', ['dk_belsag'], (5, 1.7, 11), (5, 1.7, 0)), ('b4', ['dk_belsagust1'], (4, 0, 11), (4.4, 1.4, 0)), ('b5', ['dk_belyan'], (4, 1.7, 13), (7, 1.7, 0)), ('b6', ['dk_belyanust1'], (3, 1, 13), (7, 1.4, 0)), ('b7', ['dk_belek'], (6.8, 1.7, 13), (6.8, 1.6, 0)), ('b8', ['dk_belekust1'], (4, .6, 12), (6.8, 1.4, 0)), ('b9', ['dk_belara'], (2.3, 1.6, 7), (2.3, 1.6, 0)),
    ('u1', ['dk_uzun'], (8, 1.7, 13), (8.5, 1.6, 0)), ('u2', ['dk_uzun'], (24.5, 1.7, 13), (24.5, 1.6, 0)), ('u3', ['dk_uzun'], (41, 1.7, 13), (42, 1.6, 0)), ('u4', ['dk_uzunust1'], (8, 0, 12), (8.5, 1.4, 0)), ('u5', ['dk_uzunust1'], (45, 0, 11), (46, 1.3, 0)), ('u6', ['dk_uzunust2'], (30, 0, 14), (32, 1.3, 0)), ('u7', ['dk_uzunek'], (-9, 3, 16), (4, 1.5, -3)), ('u8', ['dk_manken'], (.8, 1.4, 2.6), (0, .9, 0)))
yaz, bitir = dosya('merkez', RESIM)
BOS = json.load(open(os.path.join(KOK, 'src', 'cadde.json'), encoding='utf8'))
# ================ belediye
BEJ, TUR, KIR = '#cdbfa9', '#b8613a', '#c2262c'
def belsol(y):
    s = Bina(y); kt = s.kt; EN, D0 = 9.1, -.14; kt(0, EN, 2.5, U, D0, 0, BEJ); kt(0, EN, -2.0, .3, D0, .03, KIR, 'd.6')
    [kt(a, b, 0, 2.5, D0, .05, KIR, 'd.5', .01) for a, b in ((0, .75), (8.35, EN))]; [kt(a, b, .3, 2.5, D0, .0, '#e9e7e2', 'd.6') for a, b in ((.75, .95), (3.3, 3.5), (5.8, 6.0), (8.2, 8.35))]
    for a, b in ((.95, 3.3), (3.5, 5.8), (6.0, 8.2)): s.pencere(a, b, .62, 2.5, 1, '#eceae5'); kt(a, b, .3, .62, D0, 0, '#e9e7e2', 'd.6'); s.denizlik(a, b, .59, '#dedbd3')
    kt(0, EN, 2.55, 2.95, 0, .1, KIR, 'd.45', .01); s.tabela(2.3, 6.9, 2.5, 3.3, .22, '#ecebe7', 0, '#c4c7c9'); s.tente(.05, 8.95, 2.62, .95, .3, .2, '#b5303c', '#eeebe6', dalga=True)
    # eğimli rampa ve siyah korkuluk
    V = [(.6, -1.5), (6.6, -.06), (EN, -.06)]
    for (a, u), (b, v) in zip(V, V[1:]): s.o.ekle([(a, u, .03), (b, v, .03), (b, v, 1.2), (a, u, 1.2)], [(3, 2, 1, 0)], '#b9b5ad', 'd.85'); s.o.ekle([(a, -2.2, 1.2), (b, -2.2, 1.2), (b, v, 1.2), (a, u, 1.2)], [(0, 1, 2, 3)], '#d9d6cf', 'd.8')
    kt(EN - .02, EN, -2.2, -.06, 0, 1.2, '#d9d6cf', 'd.8'); yk = lambda x: float(np.interp(x, [p[0] for p in V], [p[1] for p in V])); DK = '#1f2022'
    for h in (.18, .9): s.o.tup([(x, yk(x) + h, 1.14) for x in (.8, 6.6, 9.0)], .018, DK, 'm.5', 6 if y else 4)
    [s.cb((x, yk(x), 1.14), (x, yk(x) + .9, 1.14), .016, DK, 'm.5', 6) for x in np.linspace(.8, 9.0, 7)]
    if y: [s.cb((x, yk(x) + .18, 1.14), (x, yk(x) + .9, 1.14), .007, DK, 'm.5', 5) for x in np.arange(1.0, 9, .16)]
    return s
yaz('dk_belsol', belsol)
def belsolust(f):
    def yap(y):
        s = Bina(y); R = random.Random(200 + f); s.pvc(*BOS['belsol'][f - 1][0], 5, BEJ, R, ustcam=.5, cerceve='#efede8', perde=.45); a, b, u, v = BOS['belsol'][f - 1][0]
        w = (b - a) / 5; [s.kt(a + w * i + .06, a + w * (i + 1) - .06, h, h + .035, -.122, -.112, '#d3d0c8', 'd.7') for i in range(5) if R.random() < .6 for h in np.arange(u + .55 + R.uniform(0, .4), v - .5, .07) if y]
        s.serit(0, .32, 0, U); s.serit(8.74, 9.1, 0, U); f == 1 and s.serit(.32, 8.74, .0, .3); s.doku(.5, 8, R, BEJ, 5); return s
    return yap
for f in (1, 2, 3): yaz(f'dk_belsolust{f}', belsolust(f))
def belara(y):  # çıkmanın girintiye bakan yüzü: eczanenin kapısı
    s = Bina(y); kt = s.kt; EN, D0 = 4.6, -.14; kt(0, EN, 2.5, U, D0, 0, BEJ); kt(0, EN, -.8, .08, D0, .03, '#8d887f'); kt(0, .7, 0, 2.5, D0, .05, KIR, 'd.5', .01); [kt(a, b, 0, 2.5, D0, 0, c) for a, b, c in ((.7, 1.0, KIR), (3.1, EN, BEJ))]
    s.pencere(1.0, 2.0, .08, 2.5, 1, '#eceae5', (2.1,)); s.kol(1.86, .9, 1.4, -.02); s.esik(1.0, 2.0); s.pencere(2.0, 3.1, .08, 2.5, 1, '#eceae5', (2.1,)); s.tente(.75, 3.6, 2.72, .85, .26, .18, '#8b8f92', renkbar='#d9dadb'); kt(3.35, 4.3, .06, 2.15, 0, .05, '#e4e2dc', 'd.5', .01); s.kol(3.5, .95, 1.3, .05); kt(0, .7, 2.55, 2.95, 0, .1, KIR, 'd.45'); return s
yaz('dk_belara', belara)
def belaraust(y): s = Bina(y); s.serit(0, .36, 0, U); s.doku(.6, 4.4, random.Random(7), BEJ, 4); s.boru(4.45, 0, U, .07, .045, '#a49b8e'); return s
yaz('dk_belaraust1', belaraust)
def belsag(y):
    s = Bina(y); kt = s.kt; EN, D0, BY_ = 9.6, -.14, '#e3e1db'; kt(0, EN, 2.5, U, D0, 0, BEJ); kt(0, EN, -.8, .06, D0, .02, '#8d887f'); [kt(a, b, 0, 2.5, D0, 0, BEJ) for a, b in ((0, .2), (3.25, 3.5), (9.3, EN))]
    s.pencere(.2, 1.5, .06, 2.5, 1, '#4a4844', (2.05,)); s.pencere(1.5, 3.25, .06, 2.5, 2, '#4a4844', (2.05,)); s.kol(1.36, .9, 1.4, -.02); s.kol(1.66, .9, 1.4, -.02); s.esik(.2, 3.25)
    s.pencere(3.5, 6.0, .4, 2.5, 2, BY_); kt(3.5, 6.0, .06, .4, D0, 0, BY_, 'd.6'); s.pencere(6.0, 7.2, .06, 2.5, 1, '#33302e', (2.1,)); s.esik(6.0, 7.2); s.pencere(7.2, 9.3, .4, 2.5, 2, BY_); kt(7.2, 9.3, .06, .4, D0, 0, BY_, 'd.6'); s.denizlik(3.5, 6.0, .37); s.denizlik(7.2, 9.3, .37)
    s.sundurma([(2.8, 3.3, 0), (9.6, 3.3, 0), (10.1, 2.5, 2.2), (2.6, 2.5, 2.2)], (2.8, 9.4)); return s
def sundurma(s, P, dir):
    """Kiremit rengi kaplamalı eğik sundurma: P = duvardaki iki, uçtaki iki köşe; ucunda beyaz alınlık"""
    a, b, c, d = (A(*p) for p in P); n = 15 if s.y else 1; m = 12 if s.y else 1; R = random.Random(4); al = A(0, -.3, 0)
    for i in range(n):
        p, q, r, t = [u + (v - u) * k for u, v, k in ((a, d, i / n), (b, c, i / n), (b, c, (i + 1) / n), (a, d, (i + 1) / n))]
        for j in range(m): e, f = j / m, (j + 1) / m; h = A(0, .012 if s.y else 0, 0); s.o.ekle([p + (q - p) * e, t + (r - t) * e + h, t + (r - t) * f + h, p + (q - p) * f, t + (r - t) * e, t + (r - t) * f], [(0, 1, 2, 3), (1, 4, 5, 2)], renk('#7a3a30') * R.uniform(.82, 1.16), 'd.92')
    s.o.ekle([d + al, c + al, c + A(0, .03, 0), d + A(0, .03, 0)], [(0, 1, 2, 3)], '#f0eeea', 'd.5'); s.o.ekle([a + A(0, -.75, 0), b + A(0, -.75, 0), c + al, d + al], [(3, 2, 1, 0)], '#d8d5cd', 'd.8')
    for u, v in ((a, d), (b, c)): s.o.ekle([u, v + A(0, .03, 0), v + al, u + A(0, -.75, 0)], [(0, 1, 2, 3)], '#e4e2dc', 'd.7')
    for x in dir: s.cb((x, -.3, d[2] - .12), (x, d[1] - .25, d[2] - .12), .035, '#e9e7e2', 'm.45', 10)
Bina.sundurma = sundurma; yaz('dk_belsag', belsag)
def belsagust(f):
    def yap(y):
        s = Bina(y); kt = s.kt; R = random.Random(210 + f); P, W = BOS['belsag'][f - 1]; s.boya(0, 3.45, 0, U, (P,), TUR); s.pvc(*P, 3, TUR, R, ustcam=.5, cerceve='#efede8', perde=.7); s.pvc(*W, 4, BEJ, R, ustcam=.5, cerceve='#efede8', perde=.85)
        e = 1.05; kt(0, 3.45, -.38, .22, e - .1, e, TUR, 'd.8', .01); kt(3.35, 3.45, -.38, .22, 0, e, TUR, 'd.8', .01); kt(0, 3.45, -.38, -.0, 0, e - .1, renk(TUR) * .9, 'd.85'); s.rayli(.05, 3.4, e - .05, .22, (.5, .76, 1.0), 5)
        if f == 1: s.klima(.55, .95); s.klima(.55, .3); s.klima(2.9, .25)
        elif f == 2: s.klima(.45, 1.35); s.klima(3.1, 1.2)
        f == 1 and (s.serit(3.45, 9.24, 0, .3)); s.serit(9.24, 9.6, 0, U); s.boru(3.52, 0, U, .08, .045, '#8f867a'); s.doku(3.8, 9, R, BEJ, 4); return s
    return yap
for f in (1, 2, 3): yaz(f'dk_belsagust{f}', belsagust(f))
def beltac(y):  # turuncu bölümün üstündeki taç ve düz çatının koyu harpuştası
    s = Bina(y); s.kt(0, 3.45, -.12, .78, 0, 1.05, TUR, 'd.85', .012); s.kt(-.02, 3.47, .78, .83, -.1, 1.08, '#7a4a35', 'd.6', .008); s.kt(3.45, 9.62, .68, .75, -.16, .05, '#6f5a4b', 'd.6', .008); s.serit(9.24, 9.6, 0, .68); return s
yaz('dk_beltac', beltac)
def belyan(y):
    s = Bina(y); kt = s.kt; EN, D0, BY_ = 14.2, -.14, '#e3e1db'; kt(0, EN, 2.5, U, D0, 0, BEJ); kt(0, EN, -.8, .06, D0, .02, '#8d887f')
    for a, b, c in ((0, .3, BEJ), (3.3, 3.6, BEJ), (5.9, 6.4, BEJ), (8.0, 8.6, KIR), (11.0, 11.5, KIR), (13.8, EN, KIR)): kt(a, b, 0, 2.5, D0, .05 if c == KIR else 0, c, 'd.6', .008)
    s.pencere(.3, 3.3, .4, 2.5, 3, BY_); kt(.3, 3.3, .06, .4, D0, 0, BY_, 'd.6'); s.denizlik(.3, 3.3, .37); s.pencere(3.6, 4.7, .4, 2.5, 1, BY_); kt(3.6, 4.7, .06, .4, D0, 0, BY_, 'd.6'); kt(4.7, 5.9, .06, 2.5, D0, -.02, '#8a6a48', 'd.6', .01); [kt(x - .006, x + .006, .1, 2.46, -.02, -.012, '#5f472f', 'd.7') for x in (5.1, 5.5)]
    s.pencere(6.4, 8.0, .06, 2.5, 2, '#4a4844', (2.05,)); s.esik(6.4, 8.0); s.kol(7.1, .9, 1.35, -.02)
    for a, b in ((8.6, 11.0), (11.5, 13.8)): s.pencere(a, a + .95, .06, 2.5, 1, BY_, (2.05,)); s.pencere(a + .95, b, .35, 2.5, 1, BY_, (2.05,)); kt(a + .95, b, .06, .35, D0, 0, BY_, 'd.6'); s.kol(a + .82, .9, 1.35, -.02); s.esik(a, a + .95); kt(a - .3, b + .25, 2.55, 2.93, 0, .16, KIR, 'd.45', .01); s.tente(a - .25, b + .2, 2.55, .5, .16, .14, '#8e2433')
    s.sundurma([(0, 3.3, 0), (6.2, 3.3, 0), (6.4, 2.5, .5), (-2.2, 2.5, .5)], ()); return s
yaz('dk_belyan', belyan)
def sutunlu(ad, f, tohum, sut, ek):
    def yap(y):
        s = Bina(y); R = random.Random(tohum + f)
        for a, b, u, v in BOS[ad][f - 1]: s.pvc(a, b, u, v, 4 if b - a > 2.5 else 2 if v - u > 1 else 1, BEJ, R, ustcam=.45 if v - u > 1 else 0, cerceve='#d8d1c5' if b - a < 2.5 else '#efede8', perde=.7)
        [s.sutun(x, .34, 0, U, renk(BEJ) * .96) for x in sut]; ek(s, f, R); return s
    return yap
def belyanek(s, f, R):
    s.serit(0, .36, 0, U); s.kt(6.2, 8.0, 0, U, 0, .02, TUR, 'd.88'); s.serit(8.0, 8.4, 0, U); f == 1 and s.serit(.36, 5.9, 0, .3); s.kt(5.9, 6.2, 0, U, 0, .22, renk(BEJ) * .97, 'd.85', .01); s.cb((6.32, 0, .1), (6.32, U, .1), .05, '#8f867a', 'd.5', 10); f == 1 and s.klima(8.95, .08); s.doku(.6, 5.6, R, BEJ, 4)
for f in (1, 2, 3): yaz(f'dk_belyanust{f}', sutunlu('belyan', f, 220, (11.1, 14.02), belyanek))
def belek(y):  # yandaki eş yapının altı: küçük dükkânlar, kırmızı ayaklar
    s = Bina(y); kt = s.kt; EN, D0, BY_ = 13.6, -.14, '#e3e1db'; kt(0, EN, 2.5, U, D0, 0, BEJ); kt(0, EN, -.8, .06, D0, .02, '#8d887f')
    for i in range(4):
        a, b = i * 3.4 + .25, i * 3.4 + 3.15; c = KIR if i < 2 else '#d9d5cc'; kt(a - .25, a, 0, 2.5, D0, .06, c, 'd.55', .01); kt(b, b + .25, 0, 2.5, D0, .06, c, 'd.55', .01)
        if i == 2: kt(a, b, .06, 2.5, D0, -.04, '#b9bcbd', 'd.5'); y and [kt(a, b, h, h + .012, -.04, -.028, '#9b9fa1', 'd.5') for h in np.arange(.15, 2.45, .1)]
        else: s.pencere(a, a + 1.0, .06, 2.5, 1, BY_, (2.05,)); s.kol(a + .87, .9, 1.35, -.02); s.esik(a, a + 1.0); s.pencere(a + 1.0, b, .35, 2.5, 2, BY_, (2.05,)); kt(a + 1.0, b, .06, .35, D0, 0, BY_, 'd.6'); s.denizlik(a + 1.0, b, .32)
        kt(a - .15, b + .15, 2.55, 2.93, 0, .14, (KIR, '#e4e2dc', '#e4e2dc', KIR)[i], 'd.45', .01); s.tente(a - .1, b + .1, 2.55, .9, .28, .16, ('#8e2433', '#8e2433', '#6d7072', '#8e2433')[i])
    return s
yaz('dk_belek', belek)
def belekek(s, f, R):
    s.doku(1, 13, R, BEJ, 5)
    for x, h in ((1.0, .1), (7.9, .12)) if f == 1 else ((11.2, .1),) if f == 2 else (): s.klima(x, h)
for f in (1, 2): yaz(f'dk_belekust{f}', sutunlu('belek', f, 230, (.17, 3.4, 6.8, 10.2, 13.43), belekek))

# ================ dokuz dükkânlı uzun sıra
BYZ, KH, BRD = '#f2f1ed', '#6b3f2b', '#8e2433'
BOL = (0, 4.6, 11.8, 17.9, 24.9, 31.5, 38.0, 44.4, 48.4, 52.7)
def uzun(y):
    s = Bina(y); kt = s.kt; EN, D0, GR, BD = 52.7, -.14, '#6f7376', '#eceae5'; kt(0, EN, 2.5, U, D0, 0, BYZ); kt(0, EN, -.9, .06, D0, .02, '#b3aea4', 'd.85')
    ac = [(.5, 1.8), (1.8, 2.9), (2.9, 4.2), (5.0, 7.9), (7.9, 9.0), (9.35, 11.5), (12.3, 14.1), (14.6, 17.5), (18.3, 21.6), (22.2, 23.5), (23.5, 24.5), (25.3, 27.2), (27.2, 28.2), (28.7, 31.2), (31.9, 34.4), (34.8, 37.7), (38.4, 40.6), (40.6, 41.7), (41.7, 44.0), (44.8, 48.0), (48.8, 49.8), (49.8, 52.3)]
    u = 0
    for a, b in ac: a - u > .02 and kt(u, a, 0, 2.5, D0, .02, BYZ, 'd.8', .008); u = b
    kt(u, EN, 0, 2.5, D0, .02, BYZ, 'd.8', .008)
    def cam(a, b, n, c, y0=.35, yat=()): s.pencere(a, b, y0, 2.5, n, c, yat); kt(a, b, .06, y0, D0, 0, BYZ, 'd.7'); s.denizlik(a, b, y0 - .03, '#dcd9d1')
    def kapi(a, b, c, yat=(2.08,), sag=True): s.pencere(a, b, .06, 2.5, 1, c, yat); s.dogra(a + .08, b - .08, .1, .22, -.1, -.02, c); s.kol(b - .14 if sag else a + .14, .85, 1.4, -.02); s.esik(a, b)
    cam(.5, 1.8, 1, GR, .2); kapi(1.8, 2.9, GR); cam(2.9, 4.2, 1, GR, .2)
    cam(5.0, 7.9, 2, GR, .2); kapi(7.9, 9.0, GR, sag=False); cam(9.35, 11.5, 1, GR, .2)
    for a, b in ((12.3, 14.1), (14.6, 17.5)): kt(a, b, .06, 2.5, D0, -.05, '#efedea', 'd.55'); s.dogra(a, b, 2.42, 2.5, -.08, -.02, BD)
    s.dogra(13.1, 13.16, .06, 2.42, -.06, -.02, '#c9c7c1'); s.kol(13.25, .9, 1.35, -.05); kt(13.35, 13.6, 1.4, 1.65, -.05, -.042, '#fbfaf7', 'd.6'); s.dogra(16.03, 16.07, .06, 2.42, -.06, -.03, '#d5d3cd')
    cam(18.3, 21.6, 2, BD, .75); cam(22.2, 23.5, 1, BD, .75); kapi(23.5, 24.5, BD, sag=False); [kt(a + (b - a) * i / n + .01, a + (b - a) * (i + 1) / n - .01, 2.24, 2.42 - .05 * (i % 2), -.03, -.02, '#efe9db', 'd.9') for a, b, n in ((18.4, 21.5, 24), (22.3, 23.4, 9)) for i in range(n if y else 0)]
    kt(20.95, 22.75, 2.0, 2.12, .02, .16, '#8d7f6c', 'd.8', .008)
    cam(25.3, 27.2, 1, BD); kapi(27.2, 28.2, BD); cam(28.7, 31.2, 2, BD)
    for a, b in ((31.9, 34.4), (34.8, 37.7)):  # kapalı kepenkler
        kt(a, b, .06, 2.5, D0, -.05, '#aeb1b2', 'd.45'); kt(a, b, .06, .16, -.05, -.02, '#4a4d4f', 'd.5'); [kt(a, b, h, h + .045, -.05, -.036, '#bfc2c3', 'd.42') for h in np.arange(.2, 2.46, .085) if y]
    kt(38.4, 38.55, .06, 2.5, D0, .02, '#5b3a2a', 'd.6'); cam(38.55, 40.6, 1, '#5b3a2a', .3); kapi(40.6, 41.7, '#5b3a2a'); cam(41.7, 44.0, 2, '#5b3a2a', .3)
    cam(44.8, 48.0, 2, BD, .3); kapi(48.8, 49.8, BD, sag=False); cam(49.8, 52.3, 1, BD, .14)
    # ahşap görünümlü tabela bandı ve bordo tenteler
    for i, (a, b) in enumerate(zip(BOL, BOL[1:])):
        a, b = a + .22, b - .12; n = 6 if y else 1; [kt(a, b, 2.33 + .5 * k / n + .003, 2.33 + .5 * (k + 1) / n - .003, 0, .16 + .004 * (k % 2), renk('#7d4226') * (.9 + .07 * ((k * 7 + i) % 4)), 'd.5', .006) for k in range(n)]
        s.tente(a - .1, b + .06, 2.32, .95, .28, .14, BRD, renkbar='#d9dadb')
        if 0 < i: x = BOL[i]; y and i in (1, 2, 4, 5, 6, 8) and (s.kt(x - .05, x + .05, 1.86, 2.14, .08, .18, '#25272a', 'm.5', .02), s.kt(x - .035, x + .035, 1.9, 2.08, .175, .19, '#efe3bd', 'd.3'), s.cb((x, 2.1, .02), (x, 2.16, .13), .012, '#25272a', 'm.5', 6))
    for x in (4.66, 17.92, 24.95, 38.02, 44.42): s.boru(x, .06, U, .08, .045, '#e4e2dc')
    for x in (9.18, 14.35, 21.8, 28.45, 34.6): kt(x - .07, x + .07, 1.62, 1.76, .02, .03, '#4d3f7a', 'd.4', .003)
    kt(EN - .42, EN, 2.84, U, 0, .05, KH, 'd.6'); return s
BOL3 = (-9, 17.92, 38.0, 99); yaz('dk_uzun', uzun, bol=BOL3)
class Uzun(Bina):
    def balkon(s, a, b, c=BYZ, e=1.05, cam=None, sus=False, ray=True, ust=.72):
        """Dolu korkuluklu balkon. cam: üstü katlanır camla kapalı"""
        s.kt(a, b, -.1, ust, e - .1, e, c, 'd.82', .012); [s.kt(p, q, -.1, ust, 0, e - .1, renk(c) * .97, 'd.85') for p, q in ((a, a + .1), (b - .1, b))]; s.kt(a, b, -.1, .02, 0, e - .1, '#c9c4b9', 'd.8'); s.kt(a, b, -.14, -.1, 0, e, renk(c) * .96, 'd.88', .006)
        if s.y: s.kt(a - .02, b + .02, ust - .01, ust + .03, e - .12, e + .02, renk(c) * .97, 'd.75', .008)
        if ray and not cam: s.rayli(a + .06, b - .06, e - .05, ust, (ust + .13, ust + .3), 5, '#b9bdc0')
        if cam:
            n = max(3, round((b - a) / .55)); w = (b - a - .1) / n; y1 = 2.62; R = random.Random(int(a * 10)); s.kt(a, b, y1, y1 + .12, 0, e, renk(c) * .95, 'd.8')
            for i in range(n): s.kt(a + .05 + w * i, a + .05 + w * (i + 1), ust, y1, e - .07, e - .055, renk(cam) * R.uniform(.75, 1.25), 'd.06')
            [s.kt(x - .013, x + .013, ust, y1, e - .08, e - .035, '#d3d6d7', 'm.35') for x in np.linspace(a + .05, b - .05, n + 1)]; [s.kt(p, p + .02, ust, y1, .02, e - .08, renk(cam) * .9, 'd.06') for p in (a + .03, b - .05)]; [s.dogra(a, b, h, h + .06, e - .1, e - .02, '#d3d6d7', 'm.4') for h in (ust, y1 - .06)]; s.rayli(a + .06, b - .06, e + .03, ust, (ust + .16, ust + .3), 5, '#d9dcdd', False)
        if sus:  # kahverengi kenarlar, ortada kare süs
            for x in (a, b): s.kt(x - .16, x + .16, -.16, ust, e - .2, e + .03, KH, 'd.7', .01)
            m = (a + b) / 2; s.kt(m - .3, m + .3, .02, .62, e, e + .02, KH, 'd.7', .006)
            if s.y: [s.o.torna([(r, 0), (r, .012), (r + .03, .012), (r + .03, 0)], '#a5795f', 'd.6', 12, 'z', (m + p, .32 + q, e + .02)) for p, q, r in ((-.13, .13, .06), (.13, -.13, .06), (.13, .13, .04), (-.13, -.13, .04), (0, 0, .03))]
    def pen(s, l, R):
        for a, b, u, v in l: s.pvc(a, b, u, v, 4 if b - a > 2.3 else 3 if b - a > 1.6 else 2, BYZ, R, ustcam=.45, cerceve=KH, perde=.9)
    def kaplama(s, a, b, delik, c='#eceae4'):  # yatay beyaz lambri
        h = .15 if s.y else U / 6
        for i in range(round(U / h)):
            y0 = i * h; k = [(p, q) for p, q, u, v in delik if u - .17 < y0 + h * .5 < v + .17]; x = a
            for p, q in k + [(b, b)]: e = p - .17 if p < b else b; e - x > .02 and s.o.ekle([(x, y0 + .004, .034), (e, y0 + .004, .034), (e, y0 + h, .012), (x, y0 + h, .012)], [(0, 1, 2, 3)], renk(c) * (1 - .03 * (i % 2)), 'd.6'); s.y and e - x > .02 and s.o.ekle([(x, y0 - .006, .012), (e, y0 - .006, .012), (e, y0 + .004, .034), (x, y0 + .004, .034)], [(0, 1, 2, 3)], renk(c) * .55, 'd.8'); x = q + .17
    def sol(s, kat):  # emlakçı ile turizmcinin üstü: duvardan duvara balkonlar, aralarında yan duvarlar
        e = 1.1; [s.kt(a, b, -.14, U - .14 if kat < 3 else U, 0, e, BYZ, 'd.85', .01) for a, b in ((0, .16), (4.5, 4.7), (11.66, 11.8))]
        s.balkon(.16, 4.5, e=e, cam='#28323a' if kat == 1 else None); s.balkon(4.7, 11.66, e=e); s.kt(.0, 4.6, -.18, -.08, e, e + .03, KH, 'd.65')
def uzunust(f):
    def yap(y):
        s = Uzun(y); kt = s.kt; R = random.Random(240 + f); G = BOS['uzun'][f - 1]; s.pen(G, R); s.sol(f)
        for a, b in ((13.3, 16.4), (19.6, 23.0), (26.4, 29.7), (39.5, 42.8)): s.balkon(a, b)
        s.kaplama(31.52, 37.98, [g for g in G if 31.5 < g[0] < 38]); s.balkon(33.4, 36.5)
        s.balkon(46.4, 50.3, cam='#6f8791' if f == 1 else None, sus=True)
        if f == 1: s.klima(45.5, .1); kt(45.95, 46.15, -.3, 0, 0, .1, KH, 'd.6')
        else: s.klima(21.25, 2.32)
        if y:  # balkon altındaki yuvarlak lambalar
            for x in (15, 21.3, 28, 35, 41.2, 48.3): s.o.torna([(.0, 0), (.09, .0), (.09, .05), (.0, .09)][::-1], '#e9dfc0', 'd.4', 10, 'y', (x, -.23, .5))
        for x in (4.6, 17.92, 24.95, 31.45, 38.02, 44.42): s.cb((x, 0, .08 if x > 5 else 1.16), (x, U, .08 if x > 5 else 1.16), .045, '#e4e2dc', 'd.45', 10); [s.kt(x - .055, x + .055, h, h + .03, 0 if x > 5 else 1.1, .13 if x > 5 else 1.2, '#a9adb0', 'm.4', .004) for h in (.7, 2.2) if y]
        N = 8 if y else 1; [kt(52.7 - (.42 if i % 2 else .34), 52.72, U * i / N + .01, U * (i + 1) / N - .01, 0, .045, renk(KH) * (1 + .08 * (i % 2)), 'd.7', .01) for i in range(N)]
        kt(11.8, 52.3, -.03, .03, 0, .015, renk(BYZ) * .84, 'd.85') if f == 2 else None; s.doku(12, 52, R, BYZ, 8); return s
    return yap
for f in (1, 2): yaz(f'dk_uzunust{f}', uzunust(f), bol=BOL3)
def uzunek(y):
    """Sıranın sol ucundaki fazladan kat: üç yanı duvar, kendi kırma çatısı"""
    s = Uzun(y); kt = s.kt; R = random.Random(260); DER = -12.6; G = [(1.9, 3.9, .85, 2.3), (5.3, 8.0, .85, 2.3), (8.6, 11.0, .85, 2.3)]; u = .0
    for a, b, v, w in G: kt(u, a, -.1, U, -.12, 0, BYZ); kt(a, b, -.1, v, -.12, 0, BYZ); kt(a, b, w, U, -.12, 0, BYZ); u = b
    kt(u, 11.8, -.1, U, -.12, 0, BYZ); kt(-.005, .1, -.1, U, DER, 0, renk(BYZ) * .97); kt(11.7, 11.8, -.1, U, DER, 0, renk(BYZ) * .97); kt(0, 11.8, -.1, U, DER, DER + .1, renk(BYZ) * .97)
    s.pen(G, R); s.sol(3); s.cb((4.6, 0, 1.16), (4.6, U, 1.16), .045, '#e4e2dc', 'd.45', 10)
    for a, b in ((2, 3.4), (5.4, 6.8), (8.6, 10)): kt(a, b, .9, 2.25, DER - .02, DER, '#eceae5', 'd.5'); [kt(p, q, .97, 2.18, DER - .03, DER - .01, '#2a343c', 'd.08') for p, q in ((a + .07, (a + b) / 2 - .03), ((a + b) / 2 + .03, b - .07))]
    x0, x1, z0, z1, y0 = -.45, 12.0, DER - .45, 1.5, U; kt(x0, x1, y0, y0 + .12, z0, z1, '#efede8', 'd.85'); [kt(*p, '#7d1f2b', 'd.45', .01) for p in ((x0 - .04, x1 + .04, y0 + .04, y0 + .2, z1, z1 + .06), (x0 - .06, x0, y0 + .04, y0 + .2, z0, z1), (x1, x1 + .06, y0 + .04, y0 + .2, z0, z1), (x0, x1, y0 + .04, y0 + .2, z0 - .06, z0))]
    h = y0 + .12; m = (z0 + z1) / 2; w = (x1 - x0) / 2; kiremit(s, ([(x0, h, z1), (x1, h, z1), (x1, h, z0), (x0, h, z0)], [(x0 + w - .1, h + 2.7, m), (x1 - w + .1, h + 2.7, m)]), 16); return s
yaz('dk_uzunek', uzunek)
def uzunsacak(y):  # geniş beyaz saçak, bordo oluk; y = 0: üst katın tavanı
    s = Bina(y); a, b, e = 11.8, 53.15, 1.2; s.kt(a, b, -.2, -.12, 0, e, '#efede8', 'd.85'); n = 40 if y else 1; R = random.Random(12)
    for i in range(n): p, q = a + (b - a) * i / n, a + (b - a) * (i + 1) / n; [s.o.ekle([(p, h0, z0), (p, h1, z1), (q, h1, z1), (q, h0, z0)], [(0, 1, 2, 3)], renk('#a5533a') * R.uniform(.9, 1.1), 'd.9') for z0, h0, z1, h1 in ((.38, .05, .8, -.01), (.8, .02, e + .02, -.06))]
    s.kt(a, b, -.22, -.05, e, e + .07, '#7d1f2b', 'd.45', .012); s.kt(b, b + .05, -.22, .02, .4, e + .07, '#7d1f2b', 'd.45', .01); [s.o.torna([(.0, 0), (.09, .0), (.09, .05), (.0, .09)][::-1], '#e9dfc0', 'd.4', 10, 'y', (x, -.29, .6)) for x in (15, 21.3, 28, 35, 41.2, 48.3) if y]; return s
yaz('dk_uzunsacak', uzunsacak)

# ---- eşyalar
def manken(y):  # vitrindeki başsız manken; giysisi oyunda boyanır
    s = Bina(y); n = 14 if y else 7; o = Orgu(); o.torna([(.0, 1.0), (.15, 1.0), (.165, 1.08), (.14, 1.22), (.17, 1.42), (.16, 1.52), (.06, 1.58), (.0, 1.58)], '#ffffff', 't.85', n, 'y'); s.o.birles(o, np.diag([1.15, 1, .72])); s.cb((0, 1.56, 0), (0, 1.68, 0), .045, '#e3d9cc', 'd.5', 8)
    for k in (-1, 1): s.o.tup([(k * .19, 1.47, 0), (k * .25, 1.22, .01), (k * .24, .98, .05)], [.055, .047, .038], '#ffffff', 't.85', 8 if y else 5); s.o.tup([(k * .08, 1.05, 0), (k * .095, .55, .01), (k * .1, .08, 0)], [.095, .07, .055], '#3a4152', 'd.85', 8 if y else 5); s.kt(k * .1 - .05, k * .1 + .05, .02, .09, -.08, .16, '#2a2523', 'd.5', .015)
    s.kt(-.25, .25, 0, .02, -.18, .2, '#c9c7c2', 'd.4'); return s
yaz('dk_manken', manken)

bitir()
