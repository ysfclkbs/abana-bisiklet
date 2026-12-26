# Uzun beyaz sıranın arka sokağa bakan yüzü ile ucundaki dört katlı bina; sahibinin fotoğraflarına göre: public/model/arkasira.glb
#   sirt: uzun sıranın arkası (butik, düz duvar, köy ürünleri, kasap, etli ekmek, giyim) | ucyan: dört katlı binanın aynı sokağa bakan yüzü | uc: ilçe girişine bakan kalkan duvarı ve beşik çatısı
#   blender -b --factory-startup --python araclar/blender/arkasira.py [-- --resim <klasör> [--yalniz a1,b1]]   (--yalniz: yalnızca o parçalar, dosya yazılmaz)
# Üst kat boşlukları oyunla ortaktır: src/cadde.json. Camlar, iç eşyalar ve yazılar src/arkasira.ts içindedir. İşletme, parti, marka ve kişi adı, telefon numarası yoktur.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cephe import *
import json
RESIM = (
    ('a1', ['dk_sirta'], (8.5, 1.7, 11), (8.5, 1.4, 0)), ('a2', ['dk_sirtb'], (25.5, 1.7, 11), (25.5, 1.4, 0)), ('a3', ['dk_sirtc'], (42.5, 1.7, 11), (42.5, 1.4, 0)),
    ('a4', ['dk_sirtust1a'], (8.5, .3, 11), (8.5, 1.4, 0)), ('a5', ['dk_sirtust2b'], (25.5, .3, 11), (25.5, 1.4, 0)), ('a6', ['dk_sirtust2c', 'dk_sirtsacak'], (42.5, .3, 11), (42.5, 1.4, 0)),
    ('b1', ['dk_ucyan'], (5.3, 1.7, 9), (5.3, 1.4, 0)), ('b2', ['dk_ucyanust1'], (5.3, .3, 9), (5.3, 1.4, 0)), ('c1', ['dk_uc'], (5.3, 1.7, 9), (5.3, 1.4, 0)), ('c2', ['dk_ucust1'], (5.3, .3, 9), (5.3, 1.4, 0)), ('c3', ['dk_uccati'], (15, 1, 12), (5.3, .8, -3)),
)
yaz, bitir = dosya('arkasira', RESIM); BOS = json.load(open(os.path.join(KOK, 'src', 'cadde.json'), encoding='utf8'))
BYZ, KRM, KHV, BRD, AHS, DMR, ETEK = '#efeeea', '#e6e2d8', '#6b4436', '#7d2233', '#7a4a2c', '#4a4d50', '#b9b4a8'

# ================ uzun sıranın arkası: 8,5 m'lik altı bölüm
E1 = 50.95; BOL = (-9, 17.0, 34.0, 99)
def demirkapi(s, a, b, c='#5b4a40', y1=2.2):  # süslü demir üst camlı apartman kapısı
    s.pencere(a, b, .04, 2.5, 1, c, (y1,)); s.kt(a + .07, b - .07, .1, 1.05, -.1, -.05, c, 'd.5', .01); s.kol(b - .16, .95, 1.35, -.02)
    if s.y: [s.cb((x, 1.05, -.06), (x, y1, -.06), .009, '#1f2023', 'm.5', 5) for x in np.arange(a + .14, b - .1, .13)]; [s.o.torna([(.05, 0), (.062, 0)], '#1f2023', 'm.5', 9, 'z', (x, 1.6, -.05)) for x in np.arange(a + .2, b - .15, .26)]
def tahtakapi(s, a, b, c, y1=2.12):  # dolu kapı, üstü duvar
    s.kt(a, b, .04, y1, -.12, -.07, c, 'd.6'); s.kt(a, b, y1, 2.5, -.14, 0, BYZ, 'd.85'); [s.kt(p, q, u, v, -.07, -.05, renk(c) * 1.12, 'd.6', .01) for p, q in ((a + .1, (a + b) / 2 - .05), ((a + b) / 2 + .05, b - .1)) for u, v in ((.2, 1.0), (1.12, y1 - .12))] if s.y else 0; s.mandal(b - .1, 1.05, -.05); s.esik(a, b)
def sirt(y):
    s = Yol(y); kt = s.kt; R = random.Random(2001)
    # 1) butik
    s.bolge(0, 8.5, [(.5, 2.3), (2.3, 3.3), (3.5, 5.4), (6.0, 7.1)], BYZ); s.cam(.5, 2.3, 2, AHS, .5); s.kapi(2.3, 3.3, AHS); s.cam(3.5, 5.4, 2, AHS, .5); demirkapi(s, 6.0, 7.1); s.kosetas(.0, .4, .1, U, KHV, 9, .04)
    s.tabela(.6, 5.3, 2.52, 2.98, .1, '#efe9dc'); s.tente(.3, 5.7, 2.5, 1.5, .42, .2, '#6d4a35', '#d9c8a6'); s.gaz([(5.75, 2.8, .06), (5.75, .06, .06)], .024, '#eab82a'); gazkutu(s, 5.72, .9, .02); s.gaz([(5.75, 2.8, .06), (8.4, 2.8, .06)], .024, '#eab82a')
    R1 = random.Random(5); s.aski(.6, 2.6, 1.95, .75, [('gomlek', R1.choice(('#c4433f', '#e8b02e', '#2f6fb0', '#efece4', '#3f8a4a', '#d98aa0')), .44, .6, R1.choice((None, '#efece4'))) for _ in range(6)]); s.aski(3.4, 5.5, 1.75, .85, [('sort', R1.choice(('#2f6fb0', '#e8772e', '#3f8a4a', '#c4433f', '#26282c', '#e8c23a')), .36, .42, '#efece4') for _ in range(7)])
    # 2) düz beyaz duvar
    s.bolge(8.5, 17, [(11.2, 12.4), (14.6, 15.6)], BYZ); s.klima(9.4, 1.75); s.klima(13.6, 1.95); demirkapi(s, 11.2, 12.4, '#3b3d40'); tahtakapi(s, 14.6, 15.6, '#e9e7e0'); kt(10.1, 10.75, .75, 1.6, 0, .2, '#8f9496', 'm.55', .012); y and [kt(10.14, 10.71, .8 + .27 * i, .805 + .27 * i, .2, .206, '#6d7173', 'd.6') for i in range(3)]; s.cb((10.42, 1.6, .08), (10.42, U, .08), .02, '#6d7173', 'd.6', 6); s.doku(8.8, 14, R, BYZ, 6); s.boru(8.62, .02, U, .07, .05, '#d8d6d0')
    # 3) yalı baskılı bölüm: köy ürünleri
    s.bolge(17, 25.5, [(17.6, 19.8), (19.8, 20.8), (20.8, 23.0), (23.8, 24.8)], BYZ); [kt(17, 25.5, h, h + .135, 0, .018, renk(BYZ) * (1.02 - .03 * (i % 2)), 'd.8', .004) for i, h in enumerate(np.arange(2.5, 2.92, .14))]; s.cam(17.6, 19.8, 2, '#e9e7e0', .55); s.kapi(19.8, 20.8, '#e9e7e0'); s.cam(20.8, 23.0, 2, '#e9e7e0', .55); demirkapi(s, 23.8, 24.8, '#6b4436')
    kt(17.4, 23.2, 2.5, 3.02, 0, .12, '#2f6d3a', 'd.45', .012); s.tente(17.3, 23.3, 2.5, 1.35, .36, .2, '#8d9294', '#9da2a4')
    for i, (x, c) in enumerate(((17.8, '#c4433f'), (18.45, '#3f8a4a'), (19.1, '#d9692a'), (21.1, '#e8c23a'), (21.75, '#7a3f86'), (22.4, '#6f9247'))):  # sebze kasaları
        kt(x, x + .58, .28, .5, .3, .72, '#c9a36a', 'd.8', .01); kt(x + .02, x + .56, .02, .28, .34, .68, '#b0905c', 'd.85'); [s.o.kure((x + .08 + .105 * (k % 5), .52 + R.uniform(0, .03), .37 + .1 * (k // 5)), .055, renk(c) * R.uniform(.85, 1.15), 'd.6', 7, 5) for k in range(20)] if y else kt(x + .04, x + .54, .5, .56, .33, .69, c, 'd.7')
    [s.saksi(x, .5, R, c, cicek=k) for x, c, k in ((23.45, '#a5583a', '#d85a8a'), (25.05, '#efece4', '#c4433f'))]
    # 4) kasap
    s.bolge(25.5, 34, [(26.1, 28.6), (28.6, 29.7), (32.2, 33.2)], BYZ); s.karo(25.6, 26.1, .05, 2.5, '#eceae6', R, .4, .0); s.karo(29.7, 32.2, .05, 2.5, '#eceae6', R, .4, .0); s.karo(33.2, 33.9, .05, 2.5, '#eceae6', R, .4, .0); s.cam(26.1, 28.6, 2, '#c9ccce', .6, pan='#eceae6'); s.dogra(28.6, 28.67, .05, 2.5, -.11, -.03, '#c9ccce'); s.dogra(29.63, 29.7, .05, 2.5, -.11, -.03, '#c9ccce'); s.dogra(28.6, 29.7, 2.42, 2.5, -.11, -.03, '#c9ccce'); kt(29.6, 29.65, .06, 2.42, -1.05, -.1, '#c9ccce', 'm.4')
    kt(30.4, 31.1, 1.55, 2.15, -.0, .03, '#c9ccce', 'd.4', .006); kt(30.45, 31.05, 1.6, 2.1, .03, .034, '#26313a', 'd.08'); tahtakapi(s, 32.2, 33.2, '#5b3a28'); s.klima(31.6, 1.95); s.tabela(25.8, 31.6, 2.5, 3.04, .14, '#b3202c'); s.boru(33.95, .02, U, .07, .05, '#d8d6d0')
    # 5) etli ekmek salonu
    s.bolge(34, 42.5, [(34.6, 37.2), (37.6, 38.7), (39.0, 41.6)], BYZ); s.cam(34.6, 37.2, 3, AHS, .6); s.kapi(37.6, 38.7, AHS); s.cam(39.0, 41.6, 3, AHS, .6); [s.tente(a, b, 2.92, 1.5, .5, .28, BRD, '#efece6') for a, b in ((34.3, 38.2), (38.35, 42.2))]
    for i, (x, z) in enumerate(((36.0, .3), (36.45, .34), (36.2, .32), (39.3, .3))):  # un çuvalları
        h = .02 if i != 2 else .36; s.o.kutu((x, h + .17, z), (.42, .34, .32), '#eae4d2', 'd.9', .1 if y else 0); y and kt(x - .1, x + .1, h + .1, h + .24, z + .16, z + .166, '#b5463a', 'd.8')
    # 6) giyim
    s.bolge(42.5, E1, [(43.1, 45.6), (45.6, 46.7), (46.7, 48.7), (49.4, 50.4)], '#26282b', m='d.45')
    for a, b in ((42.55, 43.1), (48.7, 49.4), (50.4, 50.9)): s.karo(a, b, .05, 2.5, '#1d1f22', R, .27, .01, (.8, 1.25))
    s.cam(43.1, 45.6, 2, '#1d1f22', .3); s.kapi(45.6, 46.7, '#1d1f22'); s.cam(46.7, 48.7, 1, '#1d1f22', .3); s.kt(46.78, 48.62, .4, 1.7, -.075, -.066, '#cfd6d8', 'd.35'); demirkapi(s, 49.4, 50.4, '#3b3d40'); s.tabela(42.8, 48.9, 2.5, 3.12, .16, '#17181a'); kt(42.8, 48.9, 2.4, 2.5, 0, .17, BRD, 'd.45', .008); kt(48.85, 49.25, 1.25, 1.6, .02, .12, '#c4242c', 'd.45', .01); y and kt(48.92, 49.18, 1.5, 1.52, .12, .124, '#1d1f22', 'd.6'); return s
yaz('dk_sirt', sirt, bol=BOL)

def balkon(s, a, b, tur, c, R, d=1.1):
    """Öne çıkan balkon. tur: dolu, krom, ferforje, branda, yali"""
    kt = s.kt; kt(a, b, -.14, .04, 0, d, renk(c) * .97, 'd.85', .01); kt(a + .06, b - .06, -.145, -.13, .06, d - .06, '#c9c5bb', 'd.9')
    if tur in ('dolu', 'branda', 'yali'):
        kt(a, b, .04, .92, d - .1, d, c, 'd.85'); [kt(p, q, .04, .92, 0, d - .1, c, 'd.85') for p, q in ((a, a + .1), (b - .1, b))]; kt(a - .02, b + .02, .92, .97, d - .13, d + .03, '#d5d0c4', 'd.6', .008)
        if tur == 'yali' and s.y: [kt(a, b, h, h + .125, d, d + .016, renk(c) * (1.02 - .04 * (i % 2)), 'd.75', .004) for i, h in enumerate(np.arange(-.1, .9, .13))]
        s.cb((a + .05, 1.12, d - .05), (b - .05, 1.12, d - .05), .018, KROM, 'm.3', 8); [s.cb((x, .95, d - .05), (x, 1.12, d - .05), .012, KROM, 'm.3', 6) for x in np.linspace(a + .1, b - .1, 4)]
        if tur == 'branda': n = 12 if s.y else 3; kt(a + .02, b - .02, .97, 2.62, d - .07, d - .05, '#c9c2b0', 'd.9'); [kt(a + .02 + (b - a) * i / n, a + .05 + (b - a) * i / n, .97, 2.62, d - .05, d - .035, '#b5ad99', 'd.9') for i in range(n)]
    elif tur == 'krom': [(s.cb((a + .03, h, d - .04), (b - .03, h, d - .04), .02 if h > .95 else .012, KROM, 'm.25', 8), [s.cb((x, h, 0), (x, h, d - .04), .014, KROM, 'm.25', 6) for x in (a + .03, b - .03)]) for h in (.2, .4, .6, .8, 1.0)]; [s.cb((x, 0, d - .04), (x, 1.0, d - .04), .018, KROM, 'm.25', 6) for x in np.linspace(a + .03, b - .03, max(3, round((b - a) / 1.1) + 1))]
    else: s.demir(a + .02, b - .02, .08, .98, d - .03); [s.kt(x - .012, x + .012, .08, .1, 0, d, '#1f2023', 'm.6') for x in (a + .02, b - .02)]
def camasir(s, a, b, z, R, y=1.75, n=6, C=('#efece4', '#c9d6e2', '#8fb0d8', '#d98aa0', '#e3c48f', '#26282c', '#c4433f')):
    s.cb((a, y + .06, z), (b, y + .06, z), .006, '#8d9092', 'd.6', 4); w = (b - a) / n
    for i in range(n): t = R.choice(('gomlek', 'bez', 'bez', 'pant')); s.giysi(a + w * (i + .5), y + .04, z, t, R.choice(C), min(.5, w * .86), R.uniform(.5, .8), None, R)
def yagmur(s, l): [s.boru(x, 0, U, .07, .05, '#d8d6d0') for x in l]
def sirtust(f):
    def yap(y):
        s = Yol(y); kt = s.kt; R = random.Random(2010 + f); G = BOS['sirt'][f - 1]; g = iter(G); W = '#f1f0eb'
        # yalı baskılı üçüncü bölüm
        if y: [s.boya(17.05, 25.45, h, h + .122, [q for q in ((a, b, u, v) for a, b, u, v in G) if 17 < q[0] < 25 and q[2] < h + .1 and q[3] > h + .02], renk(BYZ) * (1.02 - .035 * (i % 2)), .016 + .006 * (i % 2), False) for i, h in enumerate(np.arange(0, 2.93, .13))]
        p = [next(g) for _ in G]
        for i, (a, b, u, v) in enumerate(p):
            kh = a > 42.5; n = max(1, round((b - a) / .72)); s.pvc(a, b, u, v, n, BYZ, R, ustcam=.42 if (i + f) % 3 and not kh else 0, perde=.85, prf=KHV if kh else W)
        balkon(s, .8, 5.5, 'krom', BYZ, R, 1.15); balkon(s, 9.2, 13.2, 'dolu', BYZ, R); balkon(s, 20.3, 24.7, 'yali', BYZ, R); balkon(s, 26.1, 30.3, 'dolu', BYZ, R); balkon(s, 37.1, 41.8, 'ferforje', BYZ, R)
        kt(42.55, 50.9, -.1, .06, 0, .1, '#d5d0c4', 'd.8', .012); [s.demir(a - .05, b + .05, u - .02, u + .42, .1) for a, b, u, v in p if a > 42.5]; kt(50.55, 50.75, .3, 2.6, .02, .1, '#4b2f3a', 'd.9', .02)
        if f == 1:
            camasir(s, 1.1, 3.0, 1.32, R, .92, 5); s.giysi(4.1, 1.02, 1.2, 'bez', '#b79ad0', 1.5, .98, None, R); s.klima(6.62, .4); camasir(s, 26.4, 29.8, .6, R, 1.95, 7); s.canak(24.9, 1.5, .5, .4); [s.saksi(x, .9, R, y=.04, cicek=k) for x, k in ((37.5, '#d85a8a'), (38.2, '#c4433f'), (41.2, '#e8d04a'))]
        else:
            [s.saksi(x, .9, R, c, y=.04, cicek=k) for x, c, k in ((1.2, '#a5583a', '#c4433f'), (1.9, '#efece4', '#d85a8a'), (5.0, '#a5583a', None))]; s.cb((.9, 2.62, .12), (5.4, 2.62, .12), .07, '#b9855a', 'd.9', 10); camasir(s, 21, 24.2, .6, R, 1.95, 6); s.klima(8.05, .25) ; s.canak(16.7, 1.2, .45, .42); camasir(s, 38, 41, .6, R, 1.9, 5); s.klima(33.7 - .1, .3); s.canak(30.7, 1.7, .5, .36)
        # paslı askı demirleri, kablolar
        [s.cb((x, h, 0), (x, h + .02, .5), .012, '#7a4a34', 'd.8', 5) for x in (13.8, 16.6) for h in (2.55,)]; s.cb((13.8, 2.57, .48), (16.6, 2.57, .48), .008, '#7a4a34', 'd.8', 4); yagmur(s, (8.62, 17.0, 25.5, 33.95, 42.5)); f == 1 and s.kosetas(.0, .4, 0, U, KHV, 9, .04); f == 2 and s.kosetas(.0, .4, 0, U, KHV, 9, .04); s.doku(5.8, 8.2, R, BYZ, 2); s.doku(13.4, 16.8, R, BYZ, 3); s.doku(30.6, 33.6, R, BYZ, 3); return s
    return yap
for f in (1, 2): yaz(f'dk_sirtust{f}', sirtust(f), bol=BOL)
def sirtsacak(y):  # y = 0: üst katın tavanı; oluklu saçak ve dere
    s = Yol(y); n = 6
    for i in range(n): a, b = E1 * i / n, E1 * (i + 1) / n; c = ('#c9ccce', '#efeeea')[i % 2]; s.kt(a + .01, b - .01, -.12, .1, .44, .58, c, 'd.5', .015); y and [s.kt(x, x + .06, -.12, .02, .58, .59, renk(c) * .92, 'd.5') for x in np.arange(a + .05, b - .1, .13)]
    s.kt(0, E1, -.14, -.1, 0, .46, '#dcd9d0', 'd.85'); return s
yaz('dk_sirtsacak', sirtsacak)

# ================ uçtaki dört katlı bina, sokağa bakan yüzü: sol yarı balkonlu, sağ yarı kahverengi söveli
E2 = 10.66
def kusak(s, a, b, h=0, z=.05, e=.11): s.kt(a, b, h - .02, h + e, 0, z, KHV, 'd.7', .01)
def sove(s, a, b, u, v, c=KHV, k=.09): [s.kt(*q, 0, .045, c, 'd.7', .006) for q in ((a - k, a, u - k, v + k), (b, b + k, u - k, v + k), (a, b, v, v + k), (a - k - .03, b + k + .03, u - k - .02, u - .01))]
def ucyan(y):
    s = Yol(y); kt = s.kt; R = random.Random(2101); s.bolge(0, E2, [(.8, 1.9), (3.9, 5.0), (6.2, 8.3), (8.3, 9.4)], BYZ); demirkapi(s, .8, 1.9, '#5b4a40'); demirkapi(s, 3.9, 5.0, '#3b3d40'); gazkutu(s, 2.35, .95, .02); s.gaz([(2.35, 2.62, .08), (2.35, 2.8, .06), (5.2, 2.8, .06)], .022, '#eab82a'); s.klima(3.2, 1.9); s.cam(6.2, 8.3, 2, '#6d8794', .3); s.kapi(8.3, 9.4, '#6d8794'); s.kosetas(E2 - .42, E2, .1, U, KHV, 9, .045); kt(-1.35, 0, -.9, U, -.3, -.04, BYZ, 'd.88')
    # bank ve iki sandalye
    kt(6.3, 7.8, .4, .45, .35, .8, '#8a5a34', 'd.7', .01); kt(6.3, 7.8, .5, .85, .33, .37, '#8a5a34', 'd.7', .01); [kt(x, x + .06, .02, .4, .38, .76, '#2b2c2e', 'm.5') for x in (6.45, 7.6)]
    s.doku(.2, 5.8, R, BYZ, 4); return s
yaz('dk_ucyan', ucyan)
def ucyanust(f):
    def yap(y):
        s = Yol(y); kt = s.kt; R = random.Random(2110 + f); G = BOS['ucyan'][f - 1]
        for i, (a, b, u, v) in enumerate(G): s.pvc(a, b, u, v, max(1, round((b - a) / .75)), BYZ, R, ustcam=.4 if i == 0 else 0, perde=.9, prf='#f1f0eb'); i > 1 and sove(s, a, b, u, v)
        balkon(s, .3, 3.5, 'branda' if f == 1 else 'dolu', BYZ, R); f == 2 and camasir(s, .6, 3.2, .6, R, 1.9, 5); f == 3 and s.canak(3.75, 1.3, .5, .38); s.klima(5.95, .5) if f != 2 else None; kusak(s, 5.4, E2); s.kosetas(E2 - .42, E2, .1, U, KHV, 9, .045); s.boru(5.4, 0, U, .07, .05, '#e4e2dc'); kt(-1.35, 0, 0, U, -.3, -.04, BYZ, 'd.88') if f < 3 else None; s.doku(3.6, 5.2, R, BYZ, 2); return s
    return yap
for f in (1, 2, 3): yaz(f'dk_ucyanust{f}', ucyanust(f))

# ================ aynı binanın ilçe girişine bakan ucu: kat kuşakları, sağa yakın iki pencere, altta mavi gri camlı büro
E3 = 10.71
def uc(y):
    s = Yol(y); kt = s.kt; R = random.Random(2201); M_ = '#5f7480'; s.bolge(0, E3, [(.5, 3.4), (3.7, 6.6), (6.9, 9.0), (9.0, 10.2)], '#dfe0de', m='d.7'); s.cam(.5, 3.4, 2, M_, .25, yat=(1.95,)); s.cam(3.7, 6.6, 2, M_, .25, yat=(1.95,)); s.cam(6.9, 9.0, 2, M_, .25, yat=(1.95,)); s.kapi(9.0, 10.2, M_, yat=(1.95,)); s.tabela(1.2, 9.2, 2.5, 3.0, .1, '#e9edf0', 0, '#5f7480'); kt(-.02, E3 + .02, -.9, .1, 0, .05, '#a7a49b', 'd.85', .01); s.kosetas(0, .42, .1, 2.45, KHV, 8, .045); return s
yaz('dk_uc', uc)
def ucust(f):
    def yap(y):
        s = Yol(y); kt = s.kt; R = random.Random(2210 + f); kusak(s, -.03, E3 + .03, 0, .06, .13); G = BOS['uc'][f - 1]
        for a, b, u, v in G: s.pvc(a, b, u, v, 2, BYZ, R, ustcam=0, perde=1, prf=KHV); sove(s, a, b, u, v, KHV, .11)
        a = G[0][1] + .28; s.cb((a, 1.62, 0), (a, 1.62, .16), .02, '#2b2c2e', 'd.6', 6); s.o.torna([(.0, 0), (.05, 0), (.06, .16), (.0, .16)], '#3a3c3f', 'd.5', 10 if y else 5, 'x', (a - .02, 1.62, .18)); s.doku(.5, 4.6, R, BYZ, 2); return s
    return yap
for f in (1, 2, 3): yaz(f'dk_ucust{f}', ucust(f))
def uccati(y):  # y = 0: dördüncü katın tavanı. Mahya uç duvara diktir; saçak altı ahşap
    s = Yol(y); kt = s.kt; R = random.Random(2221); H, x0, x1, z1, z0 = 2.7, -.62, E3 + .62, .75, -11.7; xm = E3 / 2; eg = H / (xm - x0); AHC = '#b98a56'; T = ['#b5654a', '#a85a42', '#c07055', '#9d5540']
    for k, X in ((-1, x0), (1, x1)):  # iki eğim: kiremit sıraları
        n = 22 if y else 1; m = 28 if y else 1
        for i in range(n):
            u, v = i / n, (i + 1) / n; xa, xb = X + (xm - X) * u, X + (xm - X) * v; ya, yb = H * u, H * v
            for j in range(m):
                za, zb = z1 + (z0 - z1) * j / m, z1 + (z0 - z1) * (j + 1) / m; h = .04 if y else 0; Q = [(xa, ya + h, za), (xa, ya + h, zb), (xb, yb, zb), (xb, yb, za), (xa, ya, za), (xa, ya, zb)]; F = [(0, 1, 2, 3), (4, 5, 1, 0)] if k > 0 else [(3, 2, 1, 0), (0, 1, 5, 4)]; s.o.ekle(Q, F, renk(R.choice(T)) * R.uniform(.88, 1.12), 'd.9')
        s.o.ekle([(X, -.13, z1), (X, -.13, z0), (xm, H - .13, z0), (xm, H - .13, z1)], [(3, 2, 1, 0)] if k > 0 else [(0, 1, 2, 3)], AHC, 'd.8')
        d = .1; s.o.ekle([(X, .06, z1 + .02), (xm, H + .06, z1 + .02), (xm, H - .2, z1 + .02), (X, -.2, z1 + .02)], [(0, 3, 2, 1)] if k < 0 else [(0, 1, 2, 3)], AHC, 'd.7'); s.kt(min(X, X - k * .06), max(X, X - k * .06), -.2, .06, z0, z1, AHC, 'd.7', .01); s.cb((X + k * .07, -.04, z0), (X + k * .07, -.04, z1), .075, '#d8d6d0', 'd.5', 8)
        y and [s.cb((X + (xm - X) * t, H * t - .16, 0), (X + (xm - X) * t, H * t - .16, z1 - .02), .045, '#8a6238', 'd.8', 4) for t in (.12, .4, .7)]
    s.cb((xm, H + .03, z0), (xm, H + .03, z1), .1, '#a85a42', 'd.9', 8)
    for z, F in ((.0, (0, 1, 2)), (-10.75, (2, 1, 0))): s.o.ekle([(-.0, -.02, z), (E3, -.02, z), (E3, .62 * eg - .1, z), (xm, H - .12, z), (0, .62 * eg - .1, z)], [(0, 1, 2, 3, 4) if z == 0 else (4, 3, 2, 1, 0)], BYZ, 'd.88')
    kusak(s, -.03, E3 + .03, 0, .06, .13); s.pencere(xm - .35, xm + .35, .9, 1.6, 1, KHV, z=.03); kt(xm - .35, xm + .35, .9, 1.6, .0, .02, '#26313a', 'd.1'); kt(3.2, 3.9, 1.2, 3.4, -7.5, -6.8, '#b06a4e', 'd.9'); kt(3.1, 4.0, 3.4, 3.5, -7.6, -6.7, '#c4beb2', 'd.85'); return s
yaz('dk_uccati', uccati)
bitir()
