# Küçük meydanın arkasındaki sokak; sahibinin fotoğraflarına göre: public/model/sokak.glb
#   Balıkçı binasının üç yüzü (kafe, tüpçü, lokanta, balıkçı | pahlı köşe | çay ocağı, nakliyat, emlak), karşı kaldırımdaki üç eski ev (beyaz müze binası, eski ahşap ev, kızıl ahşap ev), caminin şadırvanı ile revakı.
#   blender -b --factory-startup --python araclar/blender/sokak.py [-- --resim <klasör> [--yalniz k1,m1]]   (--yalniz: yalnızca o parçalar, dosya yazılmaz)
# Üst kat boşlukları oyunla ortaktır: src/cadde.json. Camlar, iç eşyalar ve yazılar src/balikci.ts ile src/eskievler.ts içindedir. İşletme, kurum, parti, kişi ve marka adı yoktur.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cephe import *
import json
RESIM = (
    ('k1', ['dk_balik'], (5, 1.7, 9), (5, 1.3, 0)), ('k2', ['dk_balik'], (11.5, 1.7, 7), (11.5, 1.3, 0)), ('k3', ['dk_balikkose'], (2.6, 1.7, 5), (1.4, 1.3, 0)), ('k6', ['dk_balikyana'], (3, 1.7, 8), (4.5, 1.3, 0)), ('k7', ['dk_balikyana', 'dk_balikyanb'], (11.5, 1.7, 8), (11.5, 1.3, 0)), ('k8', ['dk_balikyanb'], (19.5, 1.7, 9), (20.5, 1.3, 0)), ('k9', ['dk_pano'], (1, 1.4, 2.4), (0, .5, 0)), ('k0', ['dk_kasalar'], (1, 1.2, 2), (0, .3, 0)), ('kt', ['dk_torbalar'], (.8, 1.2, 2), (0, .3, 0)), ('k4', ['dk_duba'], (.8, 1, 2), (0, .35, 0)), ('k5', ['dk_parkyasak'], (.6, 2, 3), (0, 1.9, 0)),
    ('m1', ['dk_muze'], (8, 1.7, 14), (8, 1.4, 0)), ('m2', ['dk_muzeust1'], (8, .5, 13), (8, 1.4, 0)), ('m3', ['dk_muzeust2'], (7, .2, 13), (8, 1.4, 0)), ('m4', ['dk_muzecati'], (28, 2, 12), (10, 1, -5)), ('m5', ['dk_muzeyanust2'], (8, 1, 14), (8, 1.4, 0)),
    ('e1', ['dk_eski'], (6, 1.7, 11), (6, 1.4, 0)), ('e2', ['dk_eskiust1'], (6, .5, 9), (6, 1.4, 0)), ('e3', ['dk_eskiust2'], (6, .5, 9), (6, 1.4, 0)), ('z1', ['dk_kizil'], (6, 1.7, 11), (6, 1.3, 0)), ('z2', ['dk_kizilust2'], (5, .5, 9), (6, 1.4, 0)), ('c1', ['dk_sadirvan'], (4, 2.2, 7), (0, 1.6, 0)), ('c2', ['dk_revak'], (2.2, 1.9, 10), (3.2, 1.7, 0)), ('c3', ['dk_revak'], (-3.5, 2.6, 6), (2, 1.6, 0)), ('c4', ['dk_revak'], (3, 1.9, 5), (3.2, 1.8, 0)),
    ('a1', ['dk_alcak'], (5.7, 1.7, 11), (5.7, 1.4, 0)), ('a2', ['dk_alcakust2'], (5, .5, 9), (5.7, 1.4, 0)), ('a3', ['dk_kose'], (5.8, 1.7, 11), (5.8, 1.4, 0)), ('a4', ['dk_koseust1'], (5.8, .8, 10), (5.8, 1.4, 0)), ('t1', ['dk_taksi'], (3, 1.8, 6), (.8, 1.2, 0)), ('t2', ['dk_yangin'], (.8, 1, 2), (0, .4, 0)),
)
yaz, bitir = dosya('sokak', RESIM); BOS = json.load(open(os.path.join(KOK, 'src', 'cadde.json'), encoding='utf8'))

# ================ küçük meydanın arkasındaki tek katlı dörtlü: kafe, tüpçü, lokanta, balıkçı ve balıkçının pahlı köşesi
KRM, ALTIN, MAVI = '#ddd2bd', '#a8894a', '#2c62a8'
def tugla(s, a, b, y0, y1, R, z=.03):  # tuğla örgü: derz zemini üstünde şaşırtmalı sıralar
    s.kt(a, b, y0, y1, -.14, z, '#a08a78' if s.y else '#94492f', 'd.92'); h, w = .075, .23
    for i in range(int((y1 - y0) / h) if s.y else 0):
        x = a - (w / 2 if i % 2 else 0)
        while x < b: p, q = max(a, x + .006), min(b, x + w - .006); q - p > .03 and s.o.ekle([(p, y0 + i * h + .006, z + .009), (q, y0 + i * h + .006, z + .009), (q, y0 + (i + 1) * h - .006, z + .009), (p, y0 + (i + 1) * h - .006, z + .009)], [(0, 1, 2, 3)], renk('#96452c') * R.uniform(.8, 1.18), 'd.9'); x += w
def sacakoluk(s, a, b, z=.47):  # parçalı beyaz oluk, ek yerleri belli
    n = max(1, round((b - a) / .95)) if s.y else 1; R = random.Random(int(b * 10))
    for i in range(n): p, q = a + (b - a) * i / n, a + (b - a) * (i + 1) / n; s.kt(p + .006 * (i > 0), q - .006 * (i < n - 1), 2.79, 2.965, z, z + .15, renk('#e4e1d8') * R.uniform(.9, 1.03), 'd.6', .012)
def sacakalti(s, a, b, c, z=.46):  # saçak altındaki ahşap kaplama
    n = 5 if s.y else 1; R = random.Random(int(a * 7 + 90)); [s.kt(a, b, 2.745, 2.77, .005 + z * i / n, z * (i + 1) / n - .006, renk(c) * R.uniform(.86, 1.12), 'd.85') for i in range(n)]
def balik(y):
    s = Bina(y); kt = s.kt; EN, D0 = 15.1, -.14; R = random.Random(31); kt(0, EN, 2.62, U, D0, 0, KRM); kt(0, EN, -1.1, .02, D0, .03, '#8f8a80', 'd.88'); sacakoluk(s, -.4, EN + .33)
    # kafe: tuğla ayaklar, siyah dört kanat, koyu yeşil yuvarlak tente
    for a, b in ((0, .45), (3.25, 3.7)): tugla(s, a, b, -.5, 2.95, R)
    kt(.45, 3.25, 2.42, 2.95, D0, .02, '#7a4a30', 'd.8'); y and [kt(.45, 3.25, h, h + .012, .02, .028, '#5e3623', 'd.8') for h in (2.5, 2.62, 2.74)]
    for i in range(4): a, b = .45 + .7 * i, 1.15 + .7 * i; s.pencere(a, b, .04, 2.42, 1, '#1f2224', (1.9,)); kt(a + .05, b - .05, .1, .62, -.1, -.05, '#24282a', 'd.5', .008); y and kt(a + .12, b - .12, .17, .55, -.05, -.035, '#2e3335', 'd.5', .012)
    s.kol(1.76, .9, 1.4, -.02, '#b9a46a'); s.kol(1.94, .9, 1.4, -.02, '#b9a46a'); kt(.35, 3.35, -.17, .0, 0, .38, '#a7a195', 'd.85', .012)
    YE, n = '#1f4a37', 26 if y else 4; X = np.linspace(-.12, 3.12, n + 1); T = np.linspace(0, pi / 2, 7 if y else 3); prof = [(2.74 - .42 * (1 - math.cos(q)), .02 + .78 * math.sin(q)) for q in T]
    for i, (p, q) in enumerate(zip(X, X[1:])):
        et = lambda x: 2.06 - (.03 * abs(math.sin((x + .12) * 9.7)) if y else 0); g = prof + [(None, .806)]
        for (h, z), (h1, z1) in zip(g, g[1:]): s.o.ekle([(p, h, z), (q, h, z), (q, et(q) if h1 is None else h1, z1), (p, et(p) if h1 is None else h1, z1)], [(3, 2, 1, 0)], renk(YE) * (.88 if h1 is None else 1.0 + .05 * (i % 2)), 'd.93')
    for x in (-.12, 3.12): s.o.ekle([(x, h, z) for h, z in prof] + [(x, 2.1, .8), (x, 2.1, .02)], [tuple(range(len(prof) + 2))], renk(YE) * .8, 'd.93')
    # yana sarkan kumaş
    for x in (-.1, 3.1):
        m = 9 if y else 2; Q = [(x + .02 * math.sin(k * 2.2), .06 + .72 * k / m) for k in range(m + 1)]; s.o.ekle([v for a, z in Q for v in ((a, 2.14, z), (a, 1.72 - .34 * math.sin(pi * z / .8), z))], [(k * 2, k * 2 + 1, k * 2 + 3, k * 2 + 2) for k in range(m)], renk(YE) * .74, 'd.93')
    s.cb((-.12, 2.31, .8), (3.12, 2.31, .8), .016, '#c4c7c9', 'm.4')
    # tüpçü: beyaz doğrama, mavi tabela, bej tente, yuvarlak çıkma levha
    kt(3.7, 3.95, -.4, 2.62, D0, .02, '#e6e3da', 'd.75', .008); s.pencere(3.95, 6.1, .12, 2.62, 1, '#eceae4', (.62, 2.2)); s.denizlik(3.95, 6.1, .09, '#dcd9d1'); kt(6.1, 6.3, -.4, 2.62, D0, .02, '#e6e3da', 'd.75', .008); s.pencere(6.3, 6.95, .02, 2.62, 1, '#eceae4', (2.05,)); s.kol(6.42, .85, 1.35, -.02); kt(6.25, 7.0, -.16, .0, 0, .34, '#aaa498', 'd.85', .012); kt(6.95, 7.12, -.4, 2.62, D0, .04, '#d5cfc0', 'd.8', .008)
    s.tabela(3.66, 7.0, 2.08, 2.78, .16, '#2a63ad', 0, '#d6d9db'); s.tente(3.5, 6.3, 2.06, .98, .36, .16, '#cfc6b2', '#cbc2ad', renkbar='#d9dadb')
    s.cb((6.72, 1.98, .1), (6.72, 1.98, .92), .014, '#33363a', 'm.5', 6); s.o.torna([(.0, -.05), (.3, -.05), (.32, -.03), (.32, .03), (.3, .05), (.0, .05)], '#e9ebee', 'd.4', 28 if y else 12, 'x', (6.72, 1.98, .62))
    # lokanta: krem duvar, altın rengi doğrama, ahşap ayaklar
    kt(7.12, 7.36, -.5, 2.62, D0, .02, KRM, 'd.85'); s.pencere(7.36, 9.6, .5, 2.62, 2, ALTIN, (1.98,)); kt(7.36, 9.6, .02, .5, D0, -.04, ALTIN, 'd.5'); [kt(a, b, .07, .45, -.04, -.025, renk('#c2a563'), 'd.45', .01) for a, b in ((7.43, 8.42), (8.54, 9.53))]; kt(7.3, 9.64, -.02, .03, D0, .05, '#8f8468', 'd.7', .008)
    for a, b in ((9.6, 9.93), (10.76, 11.1)): kt(a, b, -.45, 2.62, D0, .05, '#6d5240', 'd.75', .008); y and [kt(a + .02, b - .02, h, h + .43, .05, .06, renk('#7b5e49') * R.uniform(.85, 1.15), 'd.7', .004) for h in np.arange(-.4, 2.2, .46)]
    s.pencere(9.93, 10.76, 2.05, 2.62, 1, ALTIN); [s.dogra(a, a + .06, .0, 2.08, -.11, -.03, ALTIN) for a in (9.93, 10.7)]; kt(9.99, 10.03, .02, 2.05, -.9, -.1, '#5a4636', 'd.6'); kt(9.9, 10.8, -.18, .0, 0, .36, '#a7a195', 'd.85', .012); s.tabela(7.5, 10.45, 2.1, 2.76, .1, '#efeade', 0, '#a4835a')
    s.sayac(10.95, 1.5, .05, '#d8d3c6'); s.boru(11.12, -.4, 2.86, .1, .045, '#e2e0d9')
    # balıkçı: mavi kenarlar, önü açık, paslanmaz tezgâh
    kt(11.2, 11.34, -.55, 2.62, D0, .06, MAVI, 'd.5', .008); kt(14.36, 14.46, -.55, 2.62, D0, .06, MAVI, 'd.5', .008); kt(11.34, 14.36, 2.02, 2.62, D0, .0, '#c9ccce', 'd.6'); s.dogra(11.34, 14.36, 1.93, 2.02, -.1, .0, MAVI)
    kt(14.46, EN, -.55, 2.62, D0, .03, '#dfe3e2', 'd.35', .006); y and [kt(14.46, EN, h, h + .008, .03, .034, '#b4bab9', 'd.6') for h in np.arange(-.4, 2.6, .3)]; y and kt(14.775, 14.783, -.5, 2.6, .03, .034, '#b4bab9', 'd.6')
    s.tabela(11.2, 14.62, 2.1, 2.78, .3, '#a9cfe0', 0, '#c4c7c9'); s.tente(11.02, 14.62, 2.08, .92, .2, .2, '#6b2430', renkbar='#b9bcbe')
    CE = '#b9bfc2'; kt(11.45, 14.3, -.34, .52, -.42, .3, CE, 'm.35', .02); kt(11.4, 14.35, .52, .6, -.5, .38, '#cdd2d4', 'm.28', .015); [kt(x - .04, x + .04, -.6, -.32, z - .04, z + .04, '#7c8286', 'm.4') for x in (11.6, 12.87, 14.15) for z in (-.3, .2)]
    for a, b in ((11.5, 12.37), (12.42, 13.32), (13.37, 14.25)):
        kt(a, b, -.28, .46, .3, .312, '#c6cbcd', 'm.3', .012); m = (a + b) / 2
        if y: s.o.ekle([(m - .17, .09, .318), (m, -.1, .318), (m + .17, .09, .318), (m, .28, .318)], [(0, 1, 2, 3)], '#98a0a4', 'm.25'); s.o.ekle([(m - .11, .09, .322), (m, -.03, .322), (m + .11, .09, .322), (m, .21, .322)], [(0, 1, 2, 3)], '#d5dadc', 'm.25')
    # buz yatağı ve balıklar
    kt(11.48, 14.27, .6, .64, -.44, .33, '#dfe9ee', 'd.5'); by = [('#8f9ca6', .3), ('#6f7f8c', .26), ('#c08a78', .22), ('#a7b2b8', .2)]
    def balikcik(x, h, z, L, c, a):
        o = Orgu(); m = 9 if y else 5; o.tup([(-.5 * L, 0, 0), (-.38 * L, 0, 0), (-.12 * L, 0, 0), (.16 * L, 0, 0), (.36 * L, 0, 0)], [.02 * L, .085 * L, .13 * L, .09 * L, .025 * L], c, 'd.22', m); o.ekle([(.34 * L, 0, .0), (.5 * L, 0, -.11 * L), (.46 * L, 0, 0), (.5 * L, 0, .11 * L)], [(0, 1, 2), (0, 2, 3)], A(*c) * .7, 'd.4'); s.o.birles(o, don('y', a) @ np.diag([1, .55, 1]), A(x, h, z))
    for k, (a, b) in enumerate(((11.55, 12.35), (12.45, 13.3), (13.4, 14.2))):
        for i in range(8 if y else 3):
            for j in range(2): c, L = by[(k + j) % 4]; balikcik(a + (b - a) * (i + .5) / (8 if y else 3), .665, -.24 + .37 * j + R.uniform(-.02, .02), L * R.uniform(.9, 1.1), renk(c) * R.uniform(.85, 1.15), pi / 2 + R.uniform(-.15, .15))
    for a, b, z in ((11.95, 12.75, -.72), (12.8, 13.55, -.76), (13.6, 14.25, -.72)):  # arkadaki kırmızı kasalar
        for k in range(2): h = .52 + .19 * k; kt(a, b, h, h + .17, z - .24, z + .2, renk('#c0202a') * (1 - .1 * k), 'd.45', .015); y and kt(a - .015, b + .015, h + .14, h + .175, z - .255, z + .215, '#d8323a', 'd.4', .008)
    # tentenin altındaki ampuller ve sarmaşık
    s.o.tup(egri([(11.4, 1.86, .1), (12.2, 1.76, .16), (13.0, 1.83, .1), (13.7, 1.75, .16), (14.3, 1.86, .1)], 17 if y else 5), .008, '#2a2c2e', 'd.7', 5 if y else 3)
    for x in (11.85, 12.15, 13.5, 13.95, 14.12): s.cb((x, 1.8, .13), (x, 1.68, .13), .02, '#2b2d30', 'd.5', 6); s.o.kure((x, 1.6, .13), .06, '#fdf6e2', 'd.15', 10 if y else 6, 8 if y else 4)
    for i in range(70 if y else 12): x = 12.35 + R.random() * .95; h = 1.82 - R.random() * .28; q = R.uniform(.03, .055) * (1 if y else 2); s.o.ekle([(x - q, h, .13 + R.uniform(-.05, .08)), (x, h - q, .15), (x + q, h, .13 + R.uniform(-.05, .08)), (x, h + q * .7, .14)], [(0, 1, 2, 3)], renk('#4c7a36') * R.uniform(.7, 1.25), 'd.8')
    s.boru(3.72, -.35, 2.86, .1, .04, '#e2e0d9'); sacakalti(s, -.38, EN + .24, '#7a6048'); s.doku(7.13, 7.35, R, KRM, 1); return s
yaz('dk_balik', balik)
def balikkose(y):  # pahlı köşe: fayans duvar, mavi demir parmaklıklı kapı, üstte ikinci tabela
    s = Bina(y); kt = s.kt; EN, D0 = 2.82, -.14; FY = '#dfe3e2'; kt(0, EN, 2.45, U, D0, 0, FY, 'd.5'); kt(0, EN, -1.1, .02, D0, .03, '#8f8a80', 'd.88'); sacakoluk(s, -.33, EN + .34)
    for a, b in ((0, .72), (1.9, EN)): kt(a, b, -.55, 2.45, D0, .03, FY, 'd.35', .006); y and [kt(a, b, h, h + .008, .03, .034, '#b4bab9', 'd.6') for h in np.arange(-.4, 2.45, .3)]; y and [kt(x, x + .008, -.5, 2.45, .03, .034, '#b4bab9', 'd.6') for x in np.arange(a + .3, b - .1, .3)]
    s.pencere(.8, 1.82, .04, 2.45, 1, '#eceae4', (1.05, 1.95)); kt(.86, 1.76, .1, 1.05, -.1, -.06, '#e6e4dd', 'd.5', .008); [kt(a, b, -.05, 2.45, D0, .08, MAVI, 'd.5', .008) for a, b in ((.72, .8), (1.82, 1.9))]; kt(.72, 1.9, 2.37, 2.45, .0, .08, MAVI, 'd.5', .008); kt(.6, 2.0, -.17, .0, 0, .38, '#a7a195', 'd.85', .012); kt(.5, 2.1, -.4, -.17, 0, .66, '#a29c90', 'd.85', .012)
    DM = '#dfe6ec'  # baklava örgülü demir
    [s.cb((x, .06, .06), (x, 2.37, .06), .012, DM, 'm.5', 6) for x in (.83, 1.79)]; [s.cb((.8, h, .06), (1.82, h, .06), .012, DM, 'm.5', 6) for h in (.08, 1.05, 2.34)]
    nx, ny = (6, 15) if y else (3, 6); w, h = .96 / nx, 2.26 / ny
    for i in range(nx):
        for j in range(ny): m, k = .83 + w * (i + .5), .08 + h * (j + .5); s.o.tup([(m - w / 2, k, .06), (m, k + h / 2, .06), (m + w / 2, k, .06), (m, k - h / 2, .06)], .007, DM, 'm.5', 4 if y else 3, True)
    s.mandal(.92, 1.05, .07); s.tabela(.04, EN - .04, 2.02, 2.78, .3, '#a9cfe0', 0, '#c4c7c9')
    sacakalti(s, -.24, EN + .25, '#7a6048'); return s
yaz('dk_balikkose', balikkose)
def tasduvar(s, a, b, y0, y1, z, c, dz, R):  # düzensiz taş kaplama
    s.kt(a, b, y0, y1, -.14, z, dz, 'd.9'); n = max(1, round((b - a) / .34)); m = max(1, round((y1 - y0) / .26)); w, h = (b - a) / n, (y1 - y0) / m
    P = lambda i, j: (a + w * i + (0 if i in (0, n) else random.Random(i * 31 + j * 7 + int(a * 9)).uniform(-.36, .36) * w), y0 + h * j + (0 if j in (0, m) else random.Random(i * 17 + j * 29 + int(a * 5)).uniform(-.34, .34) * h))
    for i in range(n if s.y else 0):
        for j in range(m): Q = [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)]; ox, oy = sum(q[0] for q in Q) / 4, sum(q[1] for q in Q) / 4; s.o.ekle([(ox + (x - ox) * .87, oy + (v - oy) * .85, z + .012) for x, v in Q], [(0, 1, 2, 3)], renk(c) * R.uniform(.82, 1.14), 'd.85')
def balikyan(y):
    """Yan sokağa bakan uzun yüz: posterli balıkçı camı, sarı kapı, çay ocağı, nakliyat, emlak, boş duran eski dükkân"""
    s = Bina(y); kt = s.kt; EN, D0 = 27.6, -.14; R = random.Random(37); BZ, KH_, SR = '#e4e0d6', '#7d4a2c', '#d9b04a'; kt(0, EN, -1.0, .02, D0, .02, '#a8a297', 'd.88'); sacakoluk(s, -.33, 19.1); s.kt(19.1, EN + .5, 2.79, 2.965, .46, .55, '#8d9294', 'd.6'); sacakalti(s, -.24, 10.9, '#7a6048'); sacakalti(s, 10.9, 15.4, '#3f6fae'); sacakalti(s, 15.4, 23.0, '#9db39a'); sacakalti(s, 23.0, EN + .4, '#dfe4e0')
    def pen(a, b, y0, y1, n, c, yat=(), ust=2.62): s.pencere(a, b, y0, y1, n, c, yat); s.denizlik(a, b, y0 - .03, '#d5d0c4', .05)
    def duvar(a, b, y0, y1, c, z=.02, m='d.86'): kt(a, b, y0, y1, D0, z, c, m)
    # balıkçının yan yüzü
    duvar(0, .42, -.3, U, '#dfe3e2', .03, 'd.35'); y and [kt(0, .42, h, h + .008, .03, .034, '#b4bab9', 'd.6') for h in np.arange(-.1, 2.9, .3)]; duvar(.42, 1.45, -.3, U, BZ); duvar(5.7, 6.05, -.3, U, BZ); duvar(1.45, 5.7, 2.12, U, BZ); tasduvar(s, 1.45, 5.7, -.3, .42, .05, '#b98f80', '#c9bfb0', R); pen(1.5, 5.65, .45, 2.12, 4, '#8a5230'); kt(1.4, 1.5, .42, 2.12, D0, .05, MAVI, 'd.5'); kt(5.65, 5.72, .42, 2.12, D0, .05, MAVI, 'd.5')
    kt(1.3, 5.9, 2.12, 2.36, 0, .3, '#23549c', 'd.55', .03); kt(1.3, 5.9, 2.08, 2.13, .0, .33, '#1d4684', 'd.6', .01); y and [kt(x, x + .01, 2.12, 2.36, .3, .304, '#1d4684', 'd.6') for x in np.arange(1.9, 5.8, .75)]
    kt(3.1, 4.0, 2.42, 2.74, -.1, .025, '#4f3322', 'd.7'); kt(3.16, 3.94, 2.47, 2.69, .02, .03, '#171b1e', 'd.12'); [s.dogra(x, x + .04, 2.44, 2.72, .0, .045, '#5b3a26') for x in (3.1, 3.53, 3.96)]
    kt(.66, 1.12, 1.42, 1.98, .02, .2, MAVI, 'd.45', .02); kt(.7, 1.08, 1.47, 1.93, .2, .205, '#c7ccd0', 'm.4'); kt(.74, .84, 1.52, 1.88, .205, .235, '#1f2225', 'd.4', .01); y and [kt(.9 + .05 * i, .935 + .05 * i, 1.55 + .055 * j, 1.59 + .055 * j, .205, .212, '#eceef0', 'd.4') for i in range(3) for j in range(4)]; y and s.o.tup(egri([(.79, 1.52, .23), (.78, 1.34, .26), (.92, 1.3, .2), (1.0, 1.44, .12)], 9), .009, '#1f2225', 'd.5', 5)
    kt(.52, 1.3, 1.06, 1.33, .02, .045, '#1f4590', 'd.45', .01); kt(.55, 1.27, 1.09, 1.3, .045, .049, '#e9edf4', 'd.5'); kt(.565, 1.255, 1.105, 1.285, .049, .053, '#1f4590', 'd.45')
    if y: [s.o.tup(egri([(.5 + .02 * i, .3, .04), (.47 + .03 * i, 1.6, .04), (.52 + .02 * i, 2.5, .04), (2.2, 2.62 + .03 * i, .04), (5.6, 2.6 + .035 * i, .04)], 13), .008, '#2a2b2d', 'd.7', 4) for i in range(3)]
    # sarı çerçeveli ahşap kapı, kahverengi pencere, sarı taş duvar
    [duvar(a, b, -.3, 2.75, SR, .05) for a, b in ((6.05, 6.2), (6.95, 7.15))]; duvar(6.05, 10.7, 2.6, U, BZ); duvar(6.2, 6.95, 2.5, 2.6, SR); s.pencere(6.2, 6.95, .04, 2.5, 1, '#a5663a', (2.05,)); kt(6.26, 6.89, .1, .95, -.1, -.045, '#a5663a', 'd.55', .01); y and kt(6.34, 6.81, .2, .85, -.045, -.03, '#8c532d', 'd.55', .012); s.mandal(6.84, 1.1, -.045, -1)
    tasduvar(s, 7.15, 10.4, -.3, .72, .03, '#e2c46a', '#5f4a2c', R); pen(7.2, 10.35, .75, 2.28, 4, KH_, (1.86,)); duvar(7.15, 10.4, 2.28, 2.6, BZ); duvar(7.15, 7.2, .72, 2.28, BZ); duvar(10.35, 10.4, .72, 2.28, BZ); duvar(10.4, 10.7, -.3, 2.6, BZ); s.boru(10.55, .0, 2.4, .1, .045, '#dcd3c0'); s.o.tup([(10.55, 2.38, .1), (10.75, 2.6, .28), (10.95, 2.78, .5)], .045, '#dcd3c0', 'd.5', 10 if y else 5)
    # çay ocağı: tuğla ayaklar, kahverengi doğrama, mavi kiriş, çıkma tabela
    tugla(s, 10.7, 11.1, -.3, 2.4, R); tugla(s, 14.95, 15.4, -.3, 2.4, R); tugla(s, 12.35, 14.95, -.3, .5, R); duvar(10.7, 15.4, 2.6, U, '#3f6fae'); kt(10.7, 15.4, 2.36, 2.6, D0, .07, '#5b3a2a', 'd.7', .01); s.pencere(11.1, 12.1, .04, 2.36, 1, KH_, (2.0,)); s.kol(11.96, .9, 1.35, -.02); kt(12.1, 12.35, -.3, 2.36, D0, .03, '#6d5240', 'd.75'); pen(12.35, 14.95, .53, 2.36, 3, KH_, (1.95,)); s.tabela(11.0, 14.0, 2.2, 2.74, .34, '#c5222b', 0, '#c4c7c9')
    # nakliyat
    duvar(15.4, 19.0, 2.55, U, BZ); [duvar(a, b, -.3, 2.55, BZ) for a, b in ((15.4, 15.75), (16.55, 16.85), (18.75, 19.0))]; s.pencere(15.75, 16.55, .04, 2.55, 1, '#eceae4', (2.05,)); kt(15.81, 16.49, .1, .9, -.1, -.05, '#e6e4dd', 'd.5', .008); s.mandal(16.42, 1.1, -.045, -1); pen(16.85, 18.75, .62, 2.55, 3, '#eceae4', (2.02,)); duvar(16.85, 18.75, -.3, .6, BZ); [kt(a, a + .56, .14, .46, .02, .03, '#7c4436', 'd.6', .005) for a in (16.92, 17.52, 18.12)]
    s.tabela(16.6, 18.7, 2.1, 2.72, .3, '#eceae6', 0, '#c4c7c9'); s.boru(19.0, .0, 2.4, .1, .045, '#e6e3da'); s.o.tup([(19.0, 2.38, .1), (18.8, 2.6, .3), (18.6, 2.78, .5)], .045, '#e6e3da', 'd.5', 10 if y else 5)
    # emlak
    duvar(19.0, 23.0, 2.35, U, '#ebe7dd'); [duvar(a, b, -.3, 2.35, '#ebe7dd') for a, b in ((19.0, 19.4), (20.2, 20.55), (22.7, 23.0))]; kt(19.5, 20.1, 2.45, 2.72, .0, .03, '#5f6a5a', 'd.6'); kt(19.54, 20.06, 2.49, 2.68, .03, .036, '#1a1f22', 'd.12'); s.dogra(19.78, 19.82, 2.46, 2.71, .01, .045, '#8b8f86'); s.pencere(19.4, 20.2, .04, 2.35, 1, '#eceae4', (1.98,)); kt(19.46, 20.14, .1, 1.0, -.1, -.05, '#e6e4dd', 'd.5', .008); s.mandal(19.52, 1.1, -.045); pen(20.55, 22.7, .52, 2.35, 2, '#eceae4', (1.98,)); duvar(20.55, 22.7, -.3, .5, '#efece4'); [kt(a, b, .12, .38, .02, .03, '#7c4436', 'd.6', .005) for a, b in ((20.62, 20.95), (21.02, 22.2), (22.28, 22.63))]
    for a, b in ((15.4, 15.72), (16.58, 16.82), (19.08, 19.37), (20.23, 20.52), (22.73, 23.02)): kt(a, b, -.3, .95, .02, .04, '#4a4340', 'd.25', .006); y and [kt(a, b, h, h + .007, .04, .043, '#8b8078', 'd.6') for h in (.02, .33, .64)]
    kt(20.3, 20.52, 1.68, 1.92, .02, .12, '#c9b184', 'd.6', .01)
    # eski dükkân: üstü küf yeşili, altı soluk pembe, tozlu camlar
    YS, PB, ES = '#b4b698', '#dccfc8', '#a39a7c'; duvar(23.0, EN, 2.2, U, YS); duvar(23.0, 24.0, -.3, 2.2, PB); duvar(27.0, EN, -.3, 2.2, PB); kt(23.95, 27.05, -.3, .1, D0, .0, ES, 'd.8')
    for a, b in ((24.0, 24.98), (25.02, 25.98), (26.02, 27.0)): kt(a, b, .1, .32, D0, -.03, renk(ES) * .92, 'd.8', .006); kt(a, b, .3, 1.68, -.11, -.08, renk('#a9aca3') * R.uniform(.92, 1.06), 'd.4'); kt(a, b, 1.72, 2.2, -.11, -.08, '#c3bdb4' if a < 24.5 else '#23272a', 'd.3')
    [s.dogra(x - .04, x + .04, .1, 2.2, -.12, .02, ES) for x in (24.02, 25.0, 26.0, 26.98)]; [s.dogra(23.98, 27.02, h, h + .07, -.12, .03, ES) for h in (.28, 1.67, 2.16)]; y and [kt(23.0, EN, h, h + .006, .02, .023, renk(YS) * .85, 'd.9') for h in (2.42, 2.66)]
    s.doku(23.1, 23.9, R, PB, 4); s.doku(27.05, 27.5, R, PB, 2); s.doku(7.2, 10.3, R, SR, 0); return s
yaz('dk_balikyan', balikyan, bol=(-9, 10.7, 99))
def pano(y):  # beton kaide üstünde gri elektrik dolabı
    s = Bina(y); kt = s.kt; kt(-.48, .48, -.25, .42, -.28, .3, '#b3a898', 'd.92', .03); kt(-.4, .4, .42, 1.18, -.22, .24, '#a7acae', 'm.55', .012); s.o.ekle([(-.44, 1.18, .28), (.44, 1.18, .28), (.44, 1.27, -.25), (-.44, 1.27, -.25)], [(0, 1, 2, 3)], '#bcc1c3', 'm.5'); s.o.ekle([(-.44, 1.18, .28), (-.44, 1.27, -.25), (-.44, 1.18, -.25)], [(0, 1, 2)], '#a7acae', 'm.5'); s.o.ekle([(.44, 1.18, .28), (.44, 1.18, -.25), (.44, 1.27, -.25)], [(0, 1, 2)], '#a7acae', 'm.5'); kt(-.44, .44, 1.15, 1.18, -.25, .28, '#a7acae', 'm.5')
    kt(-.36, .36, .47, 1.12, .24, .252, '#b4b9bb', 'm.5', .006); kt(-.01, .01, .47, 1.12, .252, .258, '#80868a', 'm.5'); s.mandal(.06, .8, .252); s.o.ekle([(-.27, .84, .256), (-.11, .84, .256), (-.19, .98, .256)], [(0, 1, 2)], '#e8c022', 'd.5'); return s
yaz('dk_pano', pano)
def kasalar(y):  # üst üste siyah plastik kasalar, köpük kutu
    s = Bina(y); R = random.Random(8); DK = '#25282b'
    for x, h, z, a in ((-.3, 0, 0, .1), (-.28, .2, .02, -.12), (-.32, .4, 0, .2), (.32, 0, .05, -.15), (.3, .2, .03, .12)):
        o = Orgu(); q = lambda x0, x1, y0, y1, z0, z1, c=DK: o.kutu(((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), (x1 - x0, y1 - y0, z1 - z0), c, 'd.55', 0); q(-.29, .29, 0, .015, -.19, .19)
        for u in ((.0, .05), (.085, .11), (.15, .185)) if y else ((0, .18),): q(-.3, .3, *u, .185, .2); q(-.3, .3, *u, -.2, -.185); q(-.3, -.285, *u, -.2, .2); q(.285, .3, *u, -.2, .2)
        y and [q(e - .012, e + .012, 0, .185, k * .192 - .008, k * .192 + .008) for e in (-.29, -.15, 0, .15, .29) for k in (-1, 1)]; s.o.birles(o, don('y', a), A(x, h, z))
    s.kt(.08, .56, .4, .62, -.16, .2, '#efefec', 'd.8', .02); return s
yaz('dk_kasalar', kasalar)
def torbalar(y):  # valiz ve çöp torbaları
    s = Bina(y); n, m = (12, 9) if y else (7, 5)
    for x, h, z, r, c, e in ((-.42, .16, .1, .3, '#b3222c', .55), (.32, .26, .12, .3, '#2b2d31', .85), (0, .5, -.02, .3, '#2f3b5e', .6), (.05, .2, -.18, .32, '#33363b', .7), (.36, .62, -.06, .22, '#303237', .7)):
        o = Orgu(); o.kure((0, 0, 0), r, c, 'd.4', n, m); V = np.vstack(o.v); V = V * (1 + .07 * np.sin(V[:, :1] * 31 + V[:, 1:2] * 23) + .05 * np.sin(V[:, 2:3] * 41)); o.v = [V]; s.o.birles(o, np.diag([1.15, e, .85]), A(x, h, z))
    return s
yaz('dk_torbalar', torbalar)
def duba(y):  # turuncu beyaz trafik konisi
    s = Bina(y); s.kt(-.19, .19, 0, .035, -.19, .19, '#e2512a', 'd.7', .012); r = lambda h: .135 - .115 * h / .72; H = [(0.03, .2, '#e2512a'), (.2, .33, '#f3f2ee'), (.33, .47, '#e2512a'), (.47, .58, '#f3f2ee'), (.58, .72, '#e2512a')]
    [s.o.torna([(r(a), a), (r(b), b)], c, 'd.6', 18 if y else 8, 'y') for a, b, c in H]; s.o.torna([(.02, .72), (.0, .725)], '#e2512a', 'd.6', 18 if y else 8, 'y'); return s
yaz('dk_duba', duba)
def parkyasak(y):  # direkte park yasağı levhası
    s = Bina(y); n = 28 if y else 12; s.cb((0, 0, 0), (0, 2.95, 0), .035, '#9ba1a5', 'm.4', 12); s.o.torna([(.0, .05), (.3, .05), (.3, .062), (.0, .062)], '#8e9498', 'm.4', n, 'z', (0, 2.6, -.01))
    disk = lambda r, z, c: s.o.torna([(.0, z), (r, z), (r, z + .004), (.0, z + .004)], c, 'd.4', n, 'z', (0, 2.6, 0)); disk(.3, .056, '#c9202a'); disk(.235, .062, '#1f4fa0'); s.o.kutu((0, 2.6, .069), (.06, .49, .006), '#c9202a', 'd.4', 0, don('z', pi / 4)); return s
yaz('dk_parkyasak', parkyasak)

# ================ karşı kaldırımdaki üç eski ev
class Ev(Bina):
    def tahta(s, a, b, y0, y1, delik, c, R, h=.2, oyna=.14, z=.03, kes=None):
        """Yatay ahşap kaplama. kes(y): o yükseklikte (sol, sağ) sınırlar; delik: açık bırakılan pencereler"""
        n = max(1, round((y1 - y0) / (h if s.y else h * 4))); h = (y1 - y0) / n
        for i in range(n):
            u = y0 + h * i; A0, B0 = kes(u) if kes else (a, b); A1, B1 = kes(u + h) if kes else (a, b); D = [(p, q) for p, q, v, w in delik if v < u + h * .55 and w > u + h * .45]; x = A0
            for k, (p, q) in enumerate(D + [(B0, B0)]):
                P = [x]
                while s.y and p - P[-1] > 4.4: P.append(P[-1] + R.uniform(1.8, 3.6))
                for e, f in zip(P, P[1:] + [p]):
                    if f - e < .02: continue
                    e1, f1 = (max(e, A1) if e == A0 else e), (min(f, B1) if p == B0 and f == p else f); g = renk(c) * R.uniform(1 - oyna, 1 + oyna); s.o.ekle([(e, u + .003, z + .014), (f, u + .003, z + .014), (max(f1, e1), u + h, z), (e1, u + h, z)], [(0, 1, 2, 3)], g, 'd.88'); s.y and s.o.ekle([(e, u - .006, z - .01), (f, u - .006, z - .01), (f, u + .003, z + .014), (e, u + .003, z + .014)], [(0, 1, 2, 3)], g * .45, 'd.95')
                x = q
    def pen(s, a, b, u, v, nx, ny, duvar, c, cam='#1d2830', sove=None, d=.13, z=.0):
        """Küçük camlı ahşap pencere; sove: çevre pervazının rengi"""
        s.kenar(a, b, u, v, d, duvar); z > 0 and [s.kt(*k, 0, z, renk(duvar) * .8, 'd.9') for k in ((a - .004, a, u, v), (b, b + .004, u, v))]; s.kt(a, b, u, v, -d - .02, -d + .01, cam, 'd.08'); [s.dogra(*k, -d + .01, -d + .06, c) for k in ((a, a + .055, u, v), (b - .055, b, u, v), (a, b, u, u + .06), (a, b, v - .055, v))]
        [s.kt(x - .017, x + .017, u, v, -d + .01, -d + .045, c, 'd.6') for x in np.linspace(a, b, nx + 1)[1:-1]]; [s.kt(a, b, h - .014, h + .014, -d + .01, -d + .04, c, 'd.6') for h in np.linspace(u, v, ny + 1)[1:-1]]
        if nx % 2 == 0: m = (a + b) / 2; s.kt(m - .035, m + .035, u, v, -d + .01, -d + .055, c, 'd.6')
        if sove: [s.kt(*k, .0, z + .035, sove, 'd.8', .005) for k in ((a - .1, a, u - .06, v + .1), (b, b + .1, u - .06, v + .1), (a, b, v, v + .1), (a - .14, b + .14, u - .11, u - .0))]
    def kemer(s, a, b, v, r, z0, z1, c):  # dikdörtgen boşluğun üstünü yuvarlak kemere çevirir
        m, w = (a + b) / 2, (b - a) / 2; n = 8 if s.y else 3; P = [(m - w * math.cos(pi * i / n), v - r + r * math.sin(pi * i / n)) for i in range(n + 1)]
        for (x, y), (x1, y1) in zip(P, P[1:]): s.o.ekle([(x, y, z1), (x1, y1, z1), (x1, v, z1), (x, v, z1)], [(0, 1, 2, 3)], c, 'd.9'); s.o.ekle([(x, y, z0), (x1, y1, z0), (x1, y1, z1), (x, y, z1)], [(3, 2, 1, 0)], renk(c) * .7, 'd.9')
        if s.y: s.o.tup([(x, y, z1 + .01) for x, y in P], .03, renk(c) * 1.35, 'd.85', 5)
    def olukk(s, a, b, z, y0=2.8, c='#e4e1d8'):
        R = random.Random(int(b * 7)); n = max(1, round((b - a) / 1.1)) if s.y else 1; [s.kt(a + (b - a) * i / n + .004, a + (b - a) * (i + 1) / n - .004, y0, y0 + .15, z, z + .13, renk(c) * R.uniform(.92, 1.03), 'd.6', .012) for i in range(n)]
KAH, MOR, BYM = '#3a2219', '#4a2320', '#f1efea'
def muze(y):  # zemin: iki büyük ahşap vitrin, ortada çift kanatlı kapı
    s = Ev(y); kt = s.kt; EN, D0 = 15.95, -.14; R = random.Random(51); kt(0, EN, 2.55, U, D0, .02, BYM, 'd.9'); kt(0, EN, -1.4, .02, D0, .035, '#e6e2d9', 'd.92'); u = 0
    for a, b in ((1.2, 5.2), (6.0, 7.9), (8.7, 13.5)): kt(u, a, 0, 2.55, D0, .02, BYM, 'd.9'); u = b
    kt(u, EN, 0, 2.55, D0, .02, BYM, 'd.9')
    for a, b, n in ((1.2, 5.2, 3), (8.7, 13.5, 3)): kt(a, b, .02, .5, D0, -.03, KAH, 'd.6'); [kt(x + .01, x + .16, .06, .46, -.03, -.02, renk(KAH) * R.uniform(1.0, 1.35), 'd.6') for x in np.arange(a + .03, b - .17, .18) if y]; s.pencere(a, b, .5, 2.55, n, KAH, (2.22,)); y and [s.dogra(x - .02, x + .02, 2.24, 2.55, -.1, -.03, KAH) for x in (a + (b - a) * .25, a + (b - a) * .75)]
    s.pencere(6.0, 7.9, .04, 2.55, 2, KAH, (2.12,)); [kt(a, a + .8, .1, .5, -.1, -.045, '#4a2c20', 'd.55', .012) for a in (6.08, 7.02)]; [s.kol(x, .95, 1.35, -.02, '#c9b27a') for x in (6.87, 7.03)]; kt(5.8, 8.1, -.16, .0, 0, .5, '#b7b1a5', 'd.85', .015); kt(5.6, 8.3, -.34, -.16, 0, .85, '#aaa498', 'd.85', .015)
    s.tabela(5.95, 7.95, 2.18, 2.94, .1, '#141516', 0, '#8a7443'); kt(14.25, 14.95, 1.25, 1.95, .02, .045, '#8f7a45', 'm.4', .008); kt(14.2, 15.0, 2.05, 2.5, .02, .045, '#1a1b1c', 'd.4', .006); s.boru(.12, -.6, U, .1, .045, '#e6e3da'); s.doku(.2, 1.0, R, BYM, 3); return s
yaz('dk_muze', muze)
def muzeust(f):
    def yap(y):
        s = Ev(y); kt = s.kt; EN = 15.95; R = random.Random(52 + f); G = BOS['muze'][f - 1]
        if f == 1:
            for k, (a, b, u, v) in enumerate(G): s.pen(a, b, u, v, 4 if k == 2 else 2, 3, BYM, KAH); kt(a - .1, b + .1, u - .07, u, -.05, .07, '#f5f3ee', 'd.8', .01)
            for h, e in ((-.05, .05), (.03, .075), (.1, .045)): kt(0, EN, h, h + .07, 0, e, '#f5f3ee', 'd.85', .008)
            s.cb((.12, 0, .1), (.12, U, .1), .045, '#e6e3da', 'd.45', 10); s.doku(.4, 15.4, R, BYM, 4)
            for h, e in ((2.62, .35), (2.72, .7), (2.82, 1.12)): kt(-.12, EN + .12, h, h + .11, 0, e, '#f4f2ed', 'd.85', .012)
            return s
        # ahşap balkon: arka duvar kaplama, oymalı direkler, ince demir korkuluk
        kt(-.12, EN + .12, -.03, .06, 0, 1.16, '#efece5', 'd.85', .01); s.tahta(0, EN, .06, U, G, '#5a3024', R, .16, .16)
        for k, (a, b, u, v) in enumerate(G): s.pen(a, b, u, v, 2 if b - a < 1.2 else 4, 4 if u > .3 else 5, MOR, KAH, '#24406e' if k != 2 else '#1d2830', '#3f221a', z=.03)
        for x in (.1, 4.1, 7.4, 12.3, 15.85):
            kt(x - .09, x + .09, .06, 2.35, .84, 1.02, MOR, 'd.65', .012); kt(x - .14, x + .14, .06, .2, .79, 1.07, '#3f1d1b', 'd.65', .012); kt(x - .15, x + .15, 2.35, 2.48, .78, 1.08, '#3f1d1b', 'd.65', .015)
            for k in (-1, 1):
                if (x < .2 and k < 0) or (x > 15.7 and k > 0): continue
                Q = [(x + k * .09, 2.35), (x + k * .2, 2.42), (x + k * .34, 2.46), (x + k * .52, 2.62), (x + k * .52, 2.74), (x + k * .09, 2.74)]; s.o.ekle([(p, h, .99) for p, h in Q] + [(p, h, .87) for p, h in Q], [tuple(range(6)), tuple(range(11, 5, -1))] + [(i, (i + 1) % 6, (i + 1) % 6 + 6, i + 6) for i in range(6)], MOR, 'd.65')
        kt(-.02, EN + .02, 2.72, U, .82, 1.04, '#3f1d1b', 'd.65', .01); kt(0, EN, 2.86, U, .02, .84, '#4b281f', 'd.85'); [kt(x - .03, x + .03, 2.8, 2.86, .03, .84, '#3a1f18', 'd.8') for x in np.arange(.6, EN, 1.1) if y]
        DM = '#1d1c1e'; [s.cb((a, h, .94), (b, h, .94), .013, DM, 'm.5', 6) for a, b in ((.1, 4.1), (4.1, 7.4), (7.4, 12.3), (12.3, 15.85)) for h in (.2, .92)]
        if y: [(s.o.tup(egri([(x - .1, .2, .94), (x - .1, .72, .94), (x, .86, .94), (x + .1, .72, .94), (x + .1, .2, .94)], 9), .007, DM, 'm.5', 4)) for x in np.arange(.35, 15.75, .27)]
        [s.cb((x, .92, .0), (x, .92, .94), .013, DM, 'm.5', 6) for x in (.1, 15.85)]; [s.cb((x, .2, z), (x, .92, z), .007, DM, 'm.5', 4) for x in (.1, 15.85) for z in (np.arange(.12, .9, .14) if y else (.4,))]
        for x in (2.1, 5.7, 9.8, 14.0): s.o.torna([(.0, .0), (.13, .02), (.15, .08), (.0, .1)][::-1], '#f1ede2', 'd.3', 14 if y else 6, 'y', (x, 2.72, .5))
        s.kt(EN - .03, EN, 0, U, 0, .02, MOR, 'd.8'); return s
    return yap
for f in (1, 2): yaz(f'dk_muzeust{f}', muzeust(f))
def catili(s, x0, x1, z0, z1, H, y0, R, c='#8f4a38', sac='#3a1f1b'):
    """Birbirini dik kesen iki beşik çatı: dört yanı da üçgen alınlı"""
    xm, zm = (x0 + x1) / 2, (z0 + z1) / 2; n = 20 if s.y else 1
    def yuz(a, b, t0, t1):  # a: saçağın iki ucu, b: mahyanın iki ucu
        a0, a1, b0, b1 = (A(*q) for q in (*a, *b))
        for i in range(n): u, v = i / n, (i + 1) / n; h = A(0, .03 if s.y else 0, 0); p, q, r, t = a0 + (b0 - a0) * u, a1 + (b1 - a1) * u, a1 + (b1 - a1) * v, a0 + (b0 - a0) * v; s.o.ekle([p + h, q + h, r, t, p, q], [(0, 1, 2, 3), (4, 5, 1, 0)], renk(c) * R.uniform(.84, 1.12), 'd.9')
        k = A(0, -.1, 0); s.o.ekle([a0 + k, a1 + k, b1 + k, b0 + k], [(3, 2, 1, 0)], sac, 'd.85')
        for p, q in ((a0, b0), (a1, b1)):  # alın tahtası
            d = birim(A(*(a1 - a0))) * (.03 if p is a1 else -.03); s.o.ekle([p + d + A(0, .05, 0), q + d + A(0, .05, 0), q + d - A(0, .2, 0), p + d - A(0, .2, 0)], [(0, 1, 2, 3)], sac, 'd.7'); s.o.ekle([p + d + A(0, .05, 0), q + d + A(0, .05, 0), q - d + A(0, .05, 0), p - d + A(0, .05, 0)], [(3, 2, 1, 0)], sac, 'd.7')
    yuz(((x0, y0, z1), (x0, y0, z0)), ((xm, y0 + H, z1), (xm, y0 + H, z0)), 0, 1); yuz(((x1, y0, z0), (x1, y0, z1)), ((xm, y0 + H, z0), (xm, y0 + H, z1)), 0, 1); yuz(((x1, y0, z1), (x0, y0, z1)), ((x1, y0 + H, zm), (x0, y0 + H, zm)), 0, 1); yuz(((x0, y0, z0), (x1, y0, z0)), ((x0, y0 + H, zm), (x1, y0 + H, zm)), 0, 1)
    [s.cb(p, q, .07, renk(c) * .9, 'd.9', 8 if s.y else 4) for p, q in (((xm, y0 + H + .02, z0), (xm, y0 + H + .02, z1)), ((x0, y0 + H + .02, zm), (x1, y0 + H + .02, zm)))]
def dondur(s, o, aci, kay): s.o.birles(o, don('y', aci), A(*kay))
def muzecati(y):  # y = 0: üst katın tavanı
    s = Ev(y); R = random.Random(55); H, x0, x1, z0, z1 = 3.9, -.55, 16.55, -16.55, 1.5; kt = s.kt; catili(s, x0, x1, z0, z1, H, .0, R); xm, zm = 8.0, (z0 + z1) / 2; e = H / (xm - x0)
    on = Ev(y); kes = lambda h: (x0 + h / e + .12, x1 - h / e - .12) if h < H - .2 else (xm - .05, xm + .05); W = [(3.5, 4.2, .55, 1.15), (6.3, 7.15, .9, 2.3), (8.85, 9.7, .9, 2.3), (11.8, 12.5, .55, 1.15)]; on.tahta(0, 0, .0, H - .12, W, '#5a2c24', R, .16, .14, 0, kes); [on.pen(*w, 2, 3 if w[3] > 1.5 else 2, MOR, '#1f1714', '#2a4470', '#3a1c18', .1, .0) for w in W]; s.o.birles(on.o, None, A(0, 0, .93))
    m, w = zm, (z1 - z0) / 2; g = H / w; yan = Ev(y); kes2 = lambda h: (-w + h / g + .12, w - h / g - .12) if h < H - .2 else (-.05, .05); W2 = [(.2, .95, .95, 1.95), (1.95, 2.7, .85, 1.85)]; yan.tahta(0, 0, .0, H - .12, W2, '#5c4a3c', R, .2, .18, 0, kes2); [yan.pen(*q, 2, 3, '#5c4a3c', '#2a1c16', '#1d2830', '#3b2c22', .1, .0) for q in W2]; dondur(s, yan.o, pi / 2, (16.02, 0, m))
    for o, aci, kay in ((Ev(False), -pi / 2, (-.02, 0, m)), (Ev(False), pi, (16.0, 0, -16.02))): o.tahta(0, 0, .0, H - .12, (), '#5c4a3c', R, .2, .1, 0, kes2 if aci < 0 else (lambda h: (16 - kes(h)[1], 16 - kes(h)[0]))); dondur(s, o.o, aci, kay)
    kt(-.02, 16.02, -.06, .02, .0, .95, '#4b281f', 'd.85'); s.cb((16.16, -3.0, -11.7), (16.16, 3.0, -11.7), .06, '#2b2c2e', 'd.6', 10); s.o.torna([(.0, .12), (.13, .0), (.13, -.02), (.0, .0)], '#2b2c2e', 'd.6', 10, 'y', (16.16, 3.1, -11.7)); return s
yaz('dk_muzecati', muzecati)
def muzeyan(y):  # sokağa dik yan yüz: iki kat düz beyaz duvar
    s = Ev(y); R = random.Random(57); s.kt(0, 15.95, 0, U, -.14, .02, BYM, 'd.9'); s.kt(0, 15.95, -2.0, .02, -.14, .035, '#dedad0', 'd.92'); s.doku(.3, 15.5, R, BYM, 6); s.boru(.12, -.8, U, .1, .045, '#e6e3da'); s.kt(.35, .75, .9, 1.5, .02, .2, '#a9aeb0', 'm.5', .01); return s
yaz('dk_muzeyan', muzeyan)
def muzeyanust(f):
    def yap(y):
        s = Ev(y); R = random.Random(58 + f); s.cb((.12, 0, .1), (.12, U, .1), .045, '#e6e3da', 'd.45', 10); s.cb((11.7, 1.0 if f == 1 else 0, .16), (11.7, U, .16), .06, '#2b2c2e', 'd.6', 8)
        if f == 1: s.tabela(.35, 1.75, 1.75, 2.5, .06, '#141516', 0, '#8a7443'); s.doku(.3, 15.5, R, BYM, 6); s.kt(0, 15.95, 2.86, U, 0, .09, '#4a3a30', 'd.8', .01); return s
        G = BOS['muzeyan'][1]; s.tahta(0, 15.95, 0, U, G, '#5c4a3c', R, .2, .2); [s.pen(a, b, u, v, 2, 4, '#5c4a3c', '#2a1c16', '#1d2830', '#3b2c22', z=.03) for a, b, u, v in G]; s.kt(15.83, 15.97, 0, U, 0, .06, '#46372d', 'd.85', .008); s.kt(-.02, .1, 0, U, 0, .06, '#46372d', 'd.85', .008); return s
    return yap
for f in (1, 2): yaz(f'dk_muzeyanust{f}', muzeyanust(f))
# ---- eski ahşap ev: yağmurda kararmış tahtalar, birinci katta kemerli pencereler
KRK = '#5f5144'
def eski(y):  # zemin: beyaz sıva, mavi çerçeveli camlar, altları mavi beyaz çizgili
    s = Ev(y); kt = s.kt; EN, D0, MV = 11.9, -.14, '#2f4f94'; R = random.Random(61); kt(0, EN, 2.45, U, D0, .02, '#eceae4', 'd.9'); kt(0, EN, -1.0, .02, D0, .03, '#d6d1c6', 'd.92'); u = 0; kt(0, EN, 2.8, 2.94, 0, .16, '#e3dfd6', 'd.85', .01)
    for a, b in ((.5, 4.0), (4.4, 5.5), (6.0, 9.8)): kt(u, a, 0, 2.45, D0, .02, '#eceae4', 'd.9'); u = b
    kt(u, EN, 0, 2.45, D0, .02, '#eceae4', 'd.9')
    for a, b, n in ((.5, 4.0, 2), (6.0, 9.8, 2)):
        s.pencere(a, b, .55, 2.45, n, MV, (1.8,)); kt(a, b, .02, .55, D0, -.03, '#eef0f2', 'd.6'); w = .17; [kt(x, x + w * .5, .04, .5, -.03, -.022, MV, 'd.6') for x in np.arange(a + .06, b - .1, w if y else w * 4)]; s.dogra(a, b, .5, .57, -.1, .0, MV)
    s.pencere(4.4, 5.5, .04, 2.45, 1, MV, (1.8,)); kt(4.47, 5.43, .1, .85, -.1, -.05, '#eef0f2', 'd.55', .008); s.mandal(5.36, 1.1, -.045, -1); kt(4.3, 5.6, -.16, .0, 0, .36, '#b7b1a5', 'd.85', .012); s.boru(11.7, -.5, U, .1, .05, '#dfdcd3')
    return s
yaz('dk_eski', eski)
def eskiust(f):
    def yap(y):
        s = Ev(y); R = random.Random(62 + f); G = BOS['eski'][f - 1]; EN = 11.9; s.tahta(0, EN, 0, U, G, KRK, R, .21, .24)
        for a, b, u, v in G:
            s.pen(a, b, u, v, 2, 3 if f == 1 else 4, KRK, '#8a7c66' if f == 1 else '#4a3a2c', '#5b6a74' if f == 1 else '#26313a', '#6e604f' if f == 2 else None, z=.03)
            if f == 1: s.kemer(a, b, v, .42, -.05, .045, renk(KRK) * .95); [s.kt(*k, 0, .06, '#75664f', 'd.85', .005) for k in ((a - .09, a, u - .06, v - .4), (b, b + .09, u - .06, v - .4), (a - .13, b + .13, u - .1, u))]
        [s.kt(a, b, 0, U, 0, .075, renk(KRK) * .8, 'd.88', .01) for a, b in ((0, .16), (EN - .16, EN))]; s.cb((11.7, 0, .14), (11.7, U, .14), .05, '#dfdcd3', 'd.45', 10)
        if f == 1: s.kt(0, EN, -.1, .06, 0, .12, '#4d4137', 'd.85', .01)
        else: s.kt(0, EN, -.05, .06, 0, .09, '#4d4137', 'd.85', .01); s.olukk(-.4, EN + .4, .48); s.kt(-.1, EN + .1, 2.7, 2.78, .0, .46, '#5a4c40', 'd.88')
        return s
    return yap
for f in (1, 2): yaz(f'dk_eskiust{f}', eskiust(f))
# ---- kızıl ahşap ev: üst katı öne çıkık
KZL = '#a4523f'
def kizil(y):
    s = Ev(y); kt = s.kt; EN, D0, BY_ = 11.9, -.14, '#e6e2d8'; R = random.Random(71); kt(0, EN, 2.45, U, D0, .02, BY_, 'd.9'); tasduvar(s, 0, EN, -1.5, .02, .04, '#a59c8f', '#7d766b', R); u = 0
    for a, b in ((.5, 3.4), (3.8, 6.8), (7.2, 8.2), (8.6, 11.4)): kt(u, a, 0, 2.45, D0, .02, BY_, 'd.9'); u = b
    kt(u, EN, 0, 2.45, D0, .02, BY_, 'd.9')
    for a, b, n in ((.5, 3.4, 3), (3.8, 6.8, 3), (8.6, 11.4, 3)): s.pencere(a, b, .5, 2.45, n, '#eceae4', (1.95,)); kt(a, b, .02, .5, D0, -.02, '#dcd7cb', 'd.7'); s.denizlik(a, b, .47, '#d5d0c4', .05)
    s.pencere(7.2, 8.2, .04, 2.45, 1, '#4a3226', (2.0,)); kt(7.27, 8.13, .1, .9, -.1, -.05, '#5b3f30', 'd.55', .01); s.mandal(8.06, 1.1, -.045, -1); kt(7.1, 8.3, -.17, .0, 0, .4, '#b7b1a5', 'd.85', .012); kt(6.95, 8.45, -.34, -.17, 0, .7, '#a9a397', 'd.85', .012)
    s.tabela(3.7, 6.9, 2.3, 2.86, .12, '#eceae4', 0, '#b9bcbe'); s.kt(0, EN, 2.84, U, 0, .2, '#7a3a2c', 'd.8', .01); return s
yaz('dk_kizil', kizil)
def kizilust(ad, EN, tohum):
    def ust(f):
        def yap(y):
            s = Ev(y); kt = s.kt; R = random.Random(tohum + f); G = BOS[ad][f - 1]; e = .32 if f == 2 and ad == 'kizil' else .0; q = Ev(y); q.tahta(0, EN, 0, U, G, KZL, R, .17, .09); [q.pen(a, b, u, v, 2, 4, KZL, '#4a2a20', '#232d35', '#7d3b2d', .13 if not e else .1, .03) for a, b, u, v in G]
            [q.kt(a, b, 0, U, 0, .07, '#7d3b2d', 'd.8', .008) for a, b in ((0, .14), (EN - .14, EN))]; q.kt(0, EN, -.04, .1, 0, .1, '#7d3b2d', 'd.8', .01); s.o.birles(q.o, None, A(0, 0, e))
            if e: [kt(a, b, 0, U, 0, e, KZL, 'd.88') for a, b in ((0, .03), (EN - .03, EN))]; kt(0, EN, -.06, .0, 0, e + .05, '#6a3226', 'd.85'); [s.o.ekle([(x, -.05, e), (x, -.05, .02), (x, -.6, .02)], [(0, 1, 2), (2, 1, 0)], '#6a3226', 'd.8') for x in np.linspace(.1, EN - .1, 6)]
            if f == 2: s.olukk(-.4 if ad == 'kizil' else -.3, EN + .4, .48, c='#cfcac0')
            return s
        return yap
    for f in (1, 2): yaz(f'dk_{ad}ust{f}', ust(f))
kizilust('kizil', 11.9, 72); kizilust('kizilyan', 7.9, 76)
def kizilyan(y): s = Ev(y); R = random.Random(75); s.kt(0, 7.9, 0, U, -.14, .02, '#e6e2d8', 'd.9'); tasduvar(s, 0, 7.9, -1.8, .02, .04, '#a59c8f', '#7d766b', R); s.pen(2.2, 3.1, 1.2, 2.2, 2, 3, '#e6e2d8', '#4a2a20', z=.02); s.kt(2.2, 3.1, 1.2, 2.2, .02, .024, '#1d2830', 'd.08'); s.doku(.3, 7.5, R, '#e6e2d8', 5); return s
yaz('dk_kizilyan', kizilyan)
# ================ caminin önündeki şadırvan: kiremit kırma çatı, ahşap direkler, mermer çeşme; y = 0 döşeme
def sadirvan(y):
    s = Ev(y); kt = s.kt; R = random.Random(81); MR, AH = '#dcd8cf', '#86624c'; W = 2.3; kt(-W, W, -1.2, .0, -W, W, '#c9c4b8', 'd.85', .02); kt(-W - .15, W + .15, -1.2, -.14, -W - .15, W + .15, '#aca69a', 'd.88', .02)
    for x in (-2.05, -.0, 2.05):
        for z in (-2.05, 0, 2.05):
            if x == 0 and z == 0: continue
            kt(x - .13, x + .13, 0, .22, z - .13, z + .13, '#bdb7aa', 'd.85', .015); kt(x - .075, x + .075, .22, 2.45, z - .075, z + .075, AH, 'd.75', .01)
            for dx, dz in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                if abs(x + dx * .5) < 2.2 and abs(z + dz * .5) < 2.2 and (abs(x) > 2 if dz else abs(z) > 2): s.cb((x, 2.0, z), (x + dx * .45, 2.42, z + dz * .45), .035, AH, 'd.75', 6)
    for k in (-1, 1): kt(-2.2, 2.2, 2.45, 2.63, k * 2.05 - .07, k * 2.05 + .07, AH, 'd.75', .01); kt(k * 2.05 - .07, k * 2.05 + .07, 2.45, 2.63, -2.2, 2.2, AH, 'd.75', .01)
    kt(-2.75, 2.75, 2.63, 2.7, -2.75, 2.75, '#94705a', 'd.85'); [kt(*p, '#7a5442', 'd.75', .01) for p in ((-2.8, 2.8, 2.6, 2.78, 2.75, 2.8), (-2.8, 2.8, 2.6, 2.78, -2.8, -2.75), (-2.8, -2.75, 2.6, 2.78, -2.75, 2.75), (2.75, 2.8, 2.6, 2.78, -2.75, 2.75))]
    h = 2.76; alaturkacati(s, [(-2.85, h, 2.85), (2.85, h, 2.85), (2.85, h, -2.85), (-2.85, h, -2.85)], [(-.35, h + 1.35, 0), (.35, h + 1.35, 0)], R); s.o.torna([(.0, .0), (.07, .02), (.03, .12), (.07, .2), (.0, .34)], '#b79a4c', 'm.35', 10, 'y', (0, h + 1.34, 0))
    n = 8; P = lambda r, a: (r * math.cos(a), r * math.sin(a)); s.o.torna([(.78, .0), (.78, .16), (.66, .2), (.66, .95), (.72, .98), (.72, 1.06), (.0, 1.06)], MR, 'd.35', n, 'y'); s.o.torna([(.72, 1.06), (.3, 1.3), (.0, 1.34)], '#cfcabf', 'd.35', n, 'y'); s.o.torna([(1.2, .0), (1.2, .1), (1.05, .1), (1.0, .02), (.78, .02)], '#cbc6ba', 'd.4', n, 'y')
    for i in range(n):
        a = 2 * pi * (i + .5) / n; c, d = math.cos(a), math.sin(a); s.cb((c * .6, .72, d * .6), (c * .8, .72, d * .8), .022, '#c2a24e', 'm.3', 8); s.cb((c * .79, .72, d * .79), (c * .79, .64, d * .79), .016, '#c2a24e', 'm.3', 6); y and s.cb((c * .72, .74, d * .72), (c * .72, .8, d * .72), .018, '#c2a24e', 'm.3', 6)
        s.o.torna([(.17, .0), (.17, .36), (.19, .38), (.19, .42), (.0, .42)], '#d2cdc2', 'd.4', 10 if y else 6, 'y', (c * 1.5, 0, d * 1.5))
    return s
yaz('dk_sadirvan', sadirvan)
# ================ caminin kapısının önündeki revak: taş kaide, ahşap direkler ve korkuluk, rulo brandalar, kiremit çatı; x = 0 sol direk, sağ ucu duvarın köşesi
def revak(y):
    s = Ev(y); kt = s.kt; R = random.Random(91); EN, D, F, UST = 7.0, 2.1, .65, 3.02; AH, AK, BORDO = '#8a6b59', '#a17f67', '#8c3b3d'
    # kaide: gri taş bloklar, üstünde döşeme; solda duvar boyunca basamaklar
    kt(0, EN, -1.3, F - .08, 0, D - .02, '#6f706d', 'd.92'); kt(-.04, EN + .04, F - .08, F, 0, D + .04, '#8b8b87', 'd.8', .012)
    if y:
        for j in range(4):
            v0, v1 = F - .08 - .34 * (j + 1), F - .08 - .34 * j; x = -.35 * (j % 2)
            while x < EN: p, q = max(0, x) + .006, min(EN, x + .7) - .006; q - p > .05 and kt(p, q, v0 + .006, v1 - .006, D - .03, D, renk('#8d8e8a') * R.uniform(.86, 1.1), 'd.9', .006); x += .7
            for x in np.arange(0, D, .7): kt(EN - .01, EN + .012, v0 + .006, v1 - .006, x + .006, min(D, x + .7) - .006, renk('#8d8e8a') * R.uniform(.86, 1.1), 'd.9', .006)
    for i in range(5): kt(-1.6 + .32 * i, 0, -1.3, F - .19 * (5 - i) + .19, .02, 1.05, renk('#7f807c') * (1 + .03 * (i % 2)), 'd.9', .01)
    DM = '#1d1f21'; g = lambda x: F - .19 * max(0, (-x) / .32 - .5)
    s.cb((-1.55, g(-1.55) + .9, 1.0), (-.06, F + .9, 1.0), .02, DM, 'm.5', 8); s.cb((-1.55, g(-1.55) + .15, 1.0), (-.06, F + .15, 1.0), .013, DM, 'm.5', 6); s.cb((-1.55, g(-1.55) - .1, 1.0), (-1.55, g(-1.55) + 1.0, 1.0), .022, DM, 'm.5', 8); s.o.kure((-1.55, g(-1.55) + 1.02, 1.0), .035, DM, 'm.5', 8, 6)
    for x in np.linspace(-1.4, -.2, 9) if y else (): s.cb((x, g(x) + .15, 1.0), (x, g(x) + .9, 1.0), .009, DM, 'm.5', 5)
    # direkler ve kiriş
    X = (.08, 2.42, 4.72, EN - .08)
    for x in X: kt(x - .075, x + .075, F, UST - .2, D - .2, D - .05, AH, 'd.8', .01); kt(x - .11, x + .11, F - .02, F + .16, D - .24, D - .01, '#a9a69e', 'd.85', .015)
    for x in (X[0], X[3]): kt(x - .07, x + .07, F, UST - .2, .0, .13, AH, 'd.8', .01); kt(x - .06, x + .06, UST - .24, UST - .06, 0, D - .06, AH, 'd.8', .008)
    kt(0, EN, UST - .24, UST - .06, D - .2, D - .05, AH, 'd.8', .008)
    # korkuluk: aralıklı dikmeler, dışında ince saydam branda (açık renkli şerit), üstte kalın küpeşte
    def kork(a, b, yan=None):
        P = (lambda u0, u1, v0, v1, z0, z1, c, m='d.8', r=0: kt(u0, u1, v0, v1, D - .125 + z0, D - .125 + z1, c, m, r)) if yan is None else (lambda u0, u1, v0, v1, z0, z1, c, m='d.8', r=0: kt(yan - z1, yan - z0, v0, v1, u0, u1, c, m, r))
        P(a, b, F + .88, F + .98, -.06, .06, AH, 'd.75', .01); P(a, b, F + .04, F + .13, -.04, .04, AH, 'd.8', .008); P(a, b, F + .74, F + .8, -.03, .03, AH, 'd.8', .006); P(a, b, F + .1, F + .78, -.028, -.02, '#a39a8e', 'd.6')
        n = max(1, round((b - a) / .27)); [P(a + (b - a) * (i + .5) / n - .05, a + (b - a) * (i + .5) / n + .05, F + .1, F + .78, -.018, .012, renk(AK) * R.uniform(.88, 1.14), 'd.8', .004) for i in range(n)] if y else P(a, b, F + .1, F + .78, -.018, .012, '#85705f')
    for a, b in zip(X, X[1:]): kork(a + .075, b - .075)
    kork(.13, D - .2, X[3]); kork(1.08, D - .2, X[0])
    # yukarı toplanmış brandalar
    for a, b in zip(X, X[1:]):
        a, b = a + .09, b - .09; kt(a, b, UST - .66, UST - .2, D - .15, D - .135, '#83695b', 'd.95'); s.cb((a, UST - .69, D - .13), (b, UST - .69, D - .13), .04, '#cfcac0', 'd.7', 10); y and [kt(x, x + .025, UST - .68, UST - .2, D - .136, D - .125, '#a89787', 'd.9') for x in np.linspace(a + .3, b - .3, 3)]
    # arka duvar: taş söveli kemerli kapı, iki yanda ayakkabılıklar, fenerler
    kx, kw, kh = 3.35, .56, 2.12; n = 14 if y else 6; kem = lambda r, x0, h, z: [(x0 - r, F, z)] + [(x0 - r * math.cos(pi * i / n), F + h + r * math.sin(pi * i / n) * .9, z) for i in range(n + 1)] + [(x0 + r, F, z)]
    d0, d1 = kem(kw + .3, kx, kh - .5, .07), kem(kw, kx, kh - .5, .07); m = len(d0); s.o.ekle(d0 + d1, [(i, i + m, i + m + 1, i + 1) for i in range(m - 1)], '#a19d93', 'd.9'); d2 = kem(kw + .3, kx, kh - .5, .0); s.o.ekle(d0 + d2, [(i, i + 1, i + m + 1, i + m) for i in range(m - 1)], '#8d897f', 'd.9'); s.o.ekle(kem(kw, kx, kh - .5, .02), [tuple(range(m))[::-1]], '#6e4534', 'd.55')
    s.kt(kx - .012, kx + .012, F, F + kh, .02, .05, '#4a3026', 'd.6'); [kt(kx + e * .28 - .2, kx + e * .28 + .2, F + v0, F + v1, .02, .04, '#805241', 'd.5', .012) for e in (-1, 1) for v0, v1 in ((.12, .85), (.98, 1.6))]; [s.cb((kx + e * .07, F + .95, .04), (kx + e * .07, F + 1.12, .07), .014, '#26201c', 'm.4', 6) for e in (-1, 1)]
    for x in (2.2, 4.35): kt(x - .07, x + .07, F, UST - .1, 0, .12, AH, 'd.8', .01)
    for a, b in ((.22, 2.08), (4.5, 6.1)):
        kt(a, b, F, F + 1.22, .0, .03, '#6e4a2f', 'd.8'); [kt(x, x + .035, F, F + 1.24, .0, .34, '#7d5636', 'd.75', .004) for x in (a, b - .035)]
        for i in range(6): h = F + .02 + .24 * i; kt(a, b, h, h + .025, .0, .34, '#9a6b3f', 'd.75', .003)
        for i in (3, 4): kt(a + .04, b - .04, F + .05 + .24 * i, F + .23 + .24 * i, .3, .32, '#b07f45', 'd.75') if y else 0
        if y:
            for q in range(5): x, h = R.uniform(a + .15, b - .3), F + .045 + .24 * R.choice((0, 1, 2)); [kt(x + e, x + e + .085, h, h + .07, .06, .3, R.choice(('#20232a', '#4b3a2e', '#c8c6c0', '#33405c')), 'd.7', .02) for e in (0, .1)]
    for x in (2.0, 4.6): s.cb((x, F + 1.62, 0), (x, F + 1.62, .12), .012, DM, 'm.5', 6); kt(x - .045, x + .045, F + 1.42, F + 1.62, .08, .17, '#d9c48a', 'd.4', .01); kt(x - .06, x + .06, F + 1.62, F + 1.66, .065, .185, DM, 'm.5', .005); kt(x - .055, x + .055, F + 1.4, F + 1.42, .07, .18, DM, 'm.5')
    # çatı: ahşap tavan, dişli alınlık, bordo oluk ve inişler
    x0, x1, z1 = -.72, EN + .5, D + .55; kt(x0, x1, UST - .06, UST - .02, 0, z1, '#94705a', 'd.85')
    for a, b, v in (((x0, z1), (x1, z1), (0, 1)), ((x0, 0), (x0, z1), (-1, 0)), ((x1, z1), (x1, 0), (1, 0))):
        L = math.hypot(b[0] - a[0], b[1] - a[1]); ux, uz = (b[0] - a[0]) / L, (b[1] - a[1]) / L; P = lambda u, h, o=0: (a[0] + ux * u + v[0] * o, h, a[1] + uz * u + v[1] * o); s.o.ekle([P(0, UST - .08), P(L, UST - .08), P(L, UST + .07), P(0, UST + .07)], [(0, 1, 2, 3), (3, 2, 1, 0)], '#8f6a55', 'd.8')
        k = round(L / .13) if y else 0
        for i in range(k): u0, u1 = L * i / k, L * (i + 1) / k; s.o.ekle([P(u0, UST - .08, -.004), P(u0 + .012, UST - .125, -.004), P((u0 + u1) / 2, UST - .15, -.004), P(u1 - .012, UST - .125, -.004), P(u1, UST - .08, -.004)], [(0, 1, 2, 3, 4), (4, 3, 2, 1, 0)], '#9a745d', 'd.8')
        s.cb(P(0, UST + .03, .06), P(L, UST + .03, .06), .065, BORDO, 'd.45', 10)
    for x in (-.02, EN + .02): s.o.tup(egri([(x, UST, z1), (x, UST - .12, z1 - .05), (x, UST - .34, D + .08), (x, UST - .5, D + .06)], 8 if y else 3), .05, BORDO, 'd.45', 10 if y else 4); s.cb((x, UST - .48, D + .06), (x, -.32, D + .06), .05, BORDO, 'd.45', 12); y and [kt(x - .065, x + .065, h, h + .03, D - .02, D + .115, '#d8d5cd', 'd.6') for h in (.1, 1.0, 1.9)]
    h = UST + .05; alaturkacati(s, [(x0, h, z1), (x1, h, z1), (x1, h, 0), (x0, h, 0)], [(2.75, h + 1.0, .02), (3.95, h + 1.0, .02)], R, arka=False)
    # yuvarlak ahşap levha
    s.o.torna([(.0, .0), (.4, .0), (.43, .02), (.43, .05), (.39, .06), (.38, .045), (.0, .045)], '#8f5a41', 'd.6', 28 if y else 12, 'z', (3.57, UST - .3, D - .04)); return s
yaz('dk_revak', revak)
# ================ köşedeki beyaz beş katlı bina ile yanındaki alçak bina
BZ2 = '#f1f0ec'
def ahsapband(s, a, b, y0, y1, i=0, z=.16):
    n = 5 if s.y else 1; [s.kt(a, b, y0 + (y1 - y0) * k / n + .003, y0 + (y1 - y0) * (k + 1) / n - .003, 0, z + .004 * (k % 2), renk('#7d4226') * (.9 + .07 * ((k * 7 + i) % 4)), 'd.5', .006) for k in range(n)]
def aci(s, ac, EN, D0, c, ust=2.5):
    u = 0; s.kt(0, EN, ust, U, D0, .02, c, 'd.85'); s.kt(0, EN, -.9, .04, D0, .03, '#b3aea4', 'd.88')
    for a, b in ac: a - u > .02 and s.kt(u, a, 0, ust, D0, .02, c, 'd.85', .006); u = b
    s.kt(u, EN, 0, ust, D0, .02, c, 'd.85', .006)
def alcak(y):
    s = Ev(y); kt = s.kt; EN, D0, BY_ = 11.4, -.14, '#e9e7e1'; aci(s, [(.55, 1.65), (1.65, 2.65), (2.95, 3.7), (4.6, 5.3), (5.75, 6.75), (6.75, 7.7), (7.7, 10.7)], EN, D0, BZ2)
    s.pencere(.55, 1.65, .35, 2.5, 1, BY_, (2.0,)); kt(.55, 1.65, .04, .35, D0, 0, BY_, 'd.6'); s.pencere(1.65, 2.65, .04, 2.5, 1, BY_, (2.0,)); s.kol(1.78, .9, 1.35, -.02); s.esik(1.65, 2.65)
    for a, b in ((2.95, 3.7), (4.6, 5.3)): kt(a, b, .04, 2.1, -.12, -.05, '#d8d6cf', 'd.45', .006); s.pencere(a, b, 2.1, 2.5, 1, BY_); kt(a + .1, b - .1, .25, .95, -.05, -.04, '#c9c7c0', 'd.45', .008); kt(a + .1, b - .1, 1.1, 1.95, -.05, -.042, '#28323a', 'd.1'); s.mandal(b - .07, 1.05, -.045, -1); s.esik(a, b)
    s.pencere(5.75, 6.75, .04, 2.5, 1, '#e6e8e9', (2.05,)); s.kol(6.62, .9, 1.4, -.02); s.esik(5.75, 6.75); s.pencere(6.75, 7.7, .3, 2.5, 1, '#e6e8e9'); kt(6.75, 7.7, .04, .3, D0, 0, '#e6e8e9', 'd.5'); s.pencere(7.7, 10.7, .04, 2.5, 3, '#e6e8e9', (2.05,)); kt(5.75, 10.7, 2.12, 2.46, -.03, -.01, '#c4242c', 'd.45')
    ahsapband(s, .5, 2.75, 2.42, 2.92); s.tente(.45, 2.8, 2.4, .6, .2, .14, '#a02a35', renkbar='#d9dadb'); ahsapband(s, 5.7, 10.95, 2.42, 2.95, 2); s.tente(5.5, 11.0, 2.4, .85, .26, .15, '#a02a35', renkbar='#d9dadb'); s.boru(11.2, .05, U, .08, .045, '#e4e2dc'); s.kt(3.95, 4.3, 1.3, 1.8, .02, .16, '#d8d5cc', 'd.5', .01); return s
yaz('dk_alcak', alcak)
def alcakust(f):
    def yap(y):
        s = Ev(y); kt = s.kt; EN, KH = 11.4, '#6b3f2b'; R = random.Random(90 + f); G = BOS['alcak'][f - 1]
        for a, b, u, v in G: s.pvc(a, b, u, v, 3 if b - a > 2 else 2, BZ2, R, ustcam=.0 if u < .3 else .4, cerceve=KH if u > .3 else None, perde=.9); u < .3 and [kt(*k, -.01, .035, KH, 'd.7', .006) for k in ((a - .15, a, u, v + .15), (b, b + .15, u, v + .15), (a, b, v, v + .15))]
        if f == 1: s.klima(3.75, .75); s.doku(.4, 11, R, BZ2, 4); kt(-.02, EN + .02, 2.62, 2.95, 0, .95, BZ2, 'd.85', .01); return s
        kt(-.02, EN + .02, -.03, .05, 0, .97, '#d9d5cb', 'd.8'); kt(3.66, 3.86, .05, U, 0, .92, BZ2, 'd.85', .008); KR = '#d9dcdd'
        for a, b in ((.04, 3.66), (3.86, EN - .04)): [s.cb((a, h, .9), (b, h, .9), .018 if h > .9 else .011, KR, 'm.3', 8) for h in (.2, .42, .64, .96)]; [s.cb((x, .05, .9), (x, .96, .9), .014, KR, 'm.3', 6) for x in np.linspace(a, b, max(3, round((b - a) / 1.1) + 1))]
        [s.cb((x, h, .02), (x, h, .9), .012, KR, 'm.3', 6) for x in (.04, EN - .04) for h in (.42, .96)]
        for x, c in ((4.75, '#e9e6df'), (9.6, '#e9e6df')): s.cb((x, .05, .6), (x, 2.35, .6), .018, '#c9ccce', 'm.4', 6); s.o.torna([(.0, 1.1), (.12, 1.15), (.1, 1.5), (.035, 2.25), (.0, 2.3)], c, 'd.9', 10 if y else 6, 'y', (x, 0, .6))
        kt(-.45, EN + .4, 2.78, 2.98, .46, .56, '#8e2433', 'd.45', .01); kt(-.02, EN, 2.72, 2.78, 0, .5, '#efede8', 'd.85'); return s
    return yap
for f in (1, 2): yaz(f'dk_alcakust{f}', alcakust(f))
def kose(y):
    s = Ev(y); kt = s.kt; EN, D0, BY_ = 11.7, -.14, '#c9cccd'; aci(s, [(.35, 1.25), (1.25, 2.4), (2.65, 6.0), (7.25, 11.4)], EN, D0, BZ2)
    s.pencere(.35, 1.25, .3, 2.5, 1, BY_); kt(.35, 1.25, .04, .3, D0, 0, BY_, 'd.5'); s.pencere(1.25, 2.4, .04, 2.5, 1, BY_, (2.1,)); s.kol(2.24, .85, 1.45, -.02); s.esik(1.25, 2.4); kt(2.4, 2.65, .04, 2.5, D0, .03, '#c4242c', 'd.45', .006); kt(.12, .35, .04, 2.5, D0, .03, '#c4242c', 'd.45', .006); s.pencere(2.65, 6.0, .14, 2.5, 2, '#5a4a3c'); kt(2.65, 6.0, .04, .14, D0, 0, '#5a4a3c', 'd.6')
    kt(7.25, 11.4, .04, 2.5, D0, -.05, '#a9adaf', 'd.42'); kt(7.25, 11.4, .04, .14, -.05, -.02, '#4a4d4f', 'd.5'); y and [kt(7.25, 11.4, h, h + .045, -.05, -.036, '#bcc0c2', 'd.4') for h in np.arange(.18, 2.46, .085)]; [kt(a, a + .06, .04, 2.5, -.08, .0, '#8e9295', 'm.5') for a in (7.2, 11.39)]
    ahsapband(s, .65, 6.05, 2.42, 2.95); s.tente(.0, 5.95, 2.4, 1.1, .32, .18, '#a02a35', renkbar='#d9dadb'); ahsapband(s, 7.15, 11.2, 2.42, 2.95, 3); s.tente(7.1, 11.3, 2.4, .85, .26, .16, '#a02a35', renkbar='#d9dadb')
    kt(6.5, 6.62, 1.86, 2.14, .08, .18, '#25272a', 'm.5', .02); kt(6.52, 6.6, 1.9, 2.08, .175, .19, '#efe3bd', 'd.3'); kt(6.55, 6.57, 2.1, 2.14, .0, .1, '#25272a', 'm.5'); kt(6.4, 6.54, 1.4, 1.54, .02, .03, '#4d3f7a', 'd.4'); s.boru(11.55, .05, U, .08, .045, '#e4e2dc'); return s
yaz('dk_kose', kose)
def koseust(f):  # 1: çıkmanın altı, 2: ara kat, 3: saçaklı en üst kat
    def yap(y):
        s = Ev(y); kt = s.kt; EN = 11.7; R = random.Random(95 + f); [s.pvc(a, b, u, v, 3, BZ2, R, ustcam=0, cerceve='#6b3f2b', perde=.35) for a, b, u, v in BOS['kose'][min(f, 2) - 1]]; s.cb((11.55, 0, .08), (11.55, U, .08), .045, '#e4e2dc', 'd.45', 10); s.doku(.4, 11, R, BZ2, 4)
        if f == 1: kt(5.8, EN, 2.8, U, 0, .22, BZ2, 'd.85', .01); kt(0, 5.8, 2.86, U, 0, .06, BZ2, 'd.85', .01)
        return s
    return yap
for f in (1, 2): yaz(f'dk_koseust{f}', koseust(f))
def kosesacak(y): s = Ev(y); s.kt(-.45, 12.15, -.18, .03, .46, .56, '#8e2433', 'd.45', .01); return s
yaz('dk_kosesacak', kosesacak)
# ---- sokak eşyaları
def taksi(y):  # sarı siyah kutulu taksi durağı kulübesi, yanında gölgelik
    s = Ev(y); kt = s.kt; SR, SY = '#f0b81e', '#1d1d1f'; kt(-1.7, 1.7, -.7, .05, -.95, .95, '#b7b1a5', 'd.88', .02)
    [kt(x - .05, x + .05, .05, 2.4, z - .05, z + .05, SR, 'd.45', .008) for x in (-1.6, 1.6) for z in (-.85, .85)]; kt(-1.72, 1.72, 2.4, 2.5, -.97, .97, '#e9e7e0', 'd.7'); n = 9
    for i in range(n): a = -1.72 + 3.44 * i / n; kt(a, a + 3.44 / n, 2.22, 2.6, .95, 1.0, SR if i % 2 == 0 else SY, 'd.45')
    for k in (-1, 1): [kt(k * 1.72 - .025, k * 1.72 + .025, 2.22, 2.6, -.97 + 1.94 * i / 5, -.97 + 1.94 * (i + 1) / 5, SR if i % 2 else SY, 'd.45') for i in range(5)]
    kt(-1.6, 1.6, .05, .75, .82, .86, '#e8e6df', 'd.6'); kt(-1.6, -1.56, .05, .75, -.85, .85, '#e8e6df', 'd.6'); kt(-1.6, 1.6, .05, 2.4, -.88, -.84, '#e3e0d7', 'd.8'); [kt(*p, '#9fb1b8', 'd.08') for p in ((-1.55, -.05, .78, 2.2, .83, .845), (.05, .7, .78, 2.2, .83, .845), (-1.59, -1.575, .78, 2.2, -.8, .8))]; [s.dogra(x, x + .05, .05, 2.4, .81, .87, SR) for x in (-.03, .72)]; kt(-1.2, .5, .42, .48, -.8, -.35, '#7a4c2c', 'd.7', .01); kt(-1.2, .5, .48, .95, -.82, -.77, '#7a4c2c', 'd.7', .01)
    [s.cb((x, -.5, .85), (x, 2.15, .85), .035, '#2f5d3f', 'm.5', 8) for x in (1.95, 3.7)]; s.o.ekle([(1.75, 2.45, -.9), (3.85, 2.45, -.9), (3.85, 2.1, 1.05), (1.75, 2.1, 1.05)], [(3, 2, 1, 0)], '#2c4a38', 'd.9'); s.o.ekle([(1.75, 2.1, 1.05), (3.85, 2.1, 1.05), (3.85, 1.9, 1.06), (1.75, 1.9, 1.06)], [(3, 2, 1, 0)], '#243d2e', 'd.9'); return s
yaz('dk_taksi', taksi)
def yangin(y):  # yangın musluğu
    s = Ev(y); n = 14 if y else 7; KR = '#c4222a'; s.o.torna([(.15, 0), (.15, .04), (.09, .06), (.085, .62), (.115, .64), (.115, .69), (.1, .71), (.08, .8), (.03, .86), (.03, .92), (.0, .92)], KR, 'd.4', n, 'y'); s.o.torna([(.0, -.2), (.05, -.2), (.05, .2), (.0, .2)], KR, 'd.4', n, 'x', (0, .52, 0)); s.o.torna([(.0, .0), (.065, .0), (.065, .19), (.0, .19)], KR, 'd.4', n, 'z', (0, .45, 0)); return s
yaz('dk_yangin', yangin)

bitir()
