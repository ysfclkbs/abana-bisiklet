# Çarşı caddesinin sahil tarafındaki sıra ile meydan çevresindeki üç köşe cephe; sahibinin fotoğraflarına göre: public/model/dizi.glb
#   dizi: giyimci, taş kaplı giyimci, su ürünleri ile el sanatları, yapı market, köşedeki kıraathane | gri: kafe, pideci, elektronikçi, hediyelik olan kırmızı gri apartman
#   uzunbas: dokuz dükkânlı uzun binanın caddeye bakan başı | bes: beş katlı balkonlu bina | insaat: şıngıl sundurmalı eski bina
#   blender -b --factory-startup --python araclar/blender/dizi.py [-- --resim <klasör> [--yalniz a1,b1]]   (--yalniz: yalnızca o parçalar, dosya yazılmaz)
# Üst kat boşlukları oyunla ortaktır: src/cadde.json. Camlar, iç eşyalar ve yazılar src/dizi.ts içindedir. İşletme, apartman, marka ve kişi adı, telefon numarası yoktur.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cephe import *
import json
RESIM = (
    ('a1', ['dk_dizia'], (5, 1.7, 9), (5, 1.4, 0)), ('a2', ['dk_dizia', 'dk_dizib'], (15, 1.7, 9), (15, 1.4, 0)), ('a3', ['dk_dizib'], (24.5, 1.7, 9), (24.5, 1.4, 0)), ('a4', ['dk_dizib', 'dk_dizic'], (34, 1.7, 9), (34, 1.4, 0)), ('a5', ['dk_dizic'], (45, 1.7, 9), (45, 1.4, 0)),
    ('u1', ['dk_diziust1a', 'dk_diziust1b'], (10, .5, 14), (10, 1.4, 0)), ('u2', ['dk_diziust2b', 'dk_diziust2c'], (29, .5, 14), (29, 1.4, 0)), ('u3', ['dk_diziust4b', 'dk_diziust4c'], (40, .5, 16), (40, 1.4, 0)), ('u4', ['dk_dizicati'], (25, 14, 40), (25, 0, -5)),
    ('g1', ['dk_gria'], (6, 1.7, 11), (6, 1.4, 0)), ('g2', ['dk_gria', 'dk_grib'], (15, 1.7, 9), (15, 1.4, 0)), ('g3', ['dk_grib'], (24.5, 1.7, 9), (24.5, 1.4, 0)), ('g4', ['dk_griust1a', 'dk_griust1b'], (14.5, .5, 19), (14.5, 1.4, 0)), ('g5', ['dk_griust2a', 'dk_griust2b'], (14.5, .5, 19), (14.5, 1.4, 0)), ('g6', ['dk_griek'], (20, 5, 26), (14, 1, 0)),
    ('b1', ['dk_uzunbas'], (6.3, 1.7, 11), (6.3, 1.4, 0)), ('b2', ['dk_uzunbasust1'], (6.3, .5, 11), (6.3, 1.4, 0)), ('b3', ['dk_uzunbasust2', 'dk_uzunbassacak'], (6.3, .5, 11), (6.3, 1.4, 0)),
    ('c1', ['dk_bes'], (6.2, 1.7, 11), (6.2, 1.4, 0)), ('c2', ['dk_besust1'], (6.2, .5, 11), (6.2, 1.4, 0)), ('c3', ['dk_besust4'], (6.2, .5, 11), (6.2, 1.4, 0)), ('c4', ['dk_bescati'], (20, 6, 20), (6, 0, -8)),
    ('d1', ['dk_insaat'], (7.7, 1.7, 12), (7.7, 1.4, 0)), ('d2', ['dk_insaatust1'], (7.7, .5, 12), (7.7, 1.4, 0)), ('d3', ['dk_insaatust2'], (7.7, .5, 12), (7.7, 1.4, 0)), ('d4', ['dk_insaatust4', 'dk_insaatcati'], (7.7, .5, 13), (7.7, 1.6, 0)),
)
yaz, bitir = dosya('dizi', RESIM); BOS = json.load(open(os.path.join(KOK, 'src', 'cadde.json'), encoding='utf8'))
BRD, ALTIN, GRI, KIRMIZI = '#a8283f', '#8d6a34', '#77797b', '#d4454a'
CIC = ('#d8b13a', '#c4433f', '#e6ddcb', '#3b6fae', '#5e8c5a', '#7a3f6b', '#dd8a3c', '#20242c')
def renkli(R, n, turler=('elbise', 'gomlek', 'etek'), C=CIC): return [(t := R.choice(turler), R.choice(C), {'elbise': .46, 'gomlek': .5, 'etek': .42, 'pant': .4, 'sort': .4, 'bez': .5}[t], {'elbise': R.uniform(.85, 1.15), 'gomlek': .62, 'etek': .7, 'pant': .95, 'sort': .42, 'bez': .8}[t], R.choice((None, R.choice(C), '#f3ede0'))) for _ in range(n)]

# ================ köşe kıraathaneden bej binaya kadar beş cephe
def dizi(y):
    s = Yol(y); kt = s.kt; R = random.Random(501); BJ = '#6e2a35'
    # bej bina: giyimci; bordo kaplama, pirinç rengi doğrama
    s.bolge(0, 9.7, [(.75, 2.35), (2.55, 3.7), (3.9, 5.7), (5.7, 6.8), (6.8, 8.2), (8.45, 9.5)], BJ); kt(0, .62, .05, 2.5, -.14, .05, '#b9d3b4', 'd.6')
    for a, b, n in ((.75, 2.35, 1), (3.9, 5.7, 1), (6.8, 8.2, 1)): s.cam(a, b, n, ALTIN, .45, yat=(2.05,), pan='#5d3a24')
    s.kapi(5.7, 6.8, ALTIN); s.dogra(2.55, 2.61, .04, 2.5, -.11, -.03, ALTIN); s.dogra(3.64, 3.7, .04, 2.5, -.11, -.03, ALTIN); s.dogra(2.55, 3.7, 2.44, 2.5, -.11, -.03, ALTIN)
    kt(8.45, 9.5, .05, 2.5, -.12, -.06, '#565b5e', 'm.55'); kt(8.55, 9.4, .2, 1.0, -.06, -.04, '#6b7174', 'm.5', .01); kt(8.55, 9.4, 1.15, 2.2, -.06, -.05, '#28343c', 'd.1')
    for i in range(4 if y else 0):  # kıvrımlı demir süsler
        x = 8.76 + .21 * i; s.o.torna([(.075, 0), (.09, .0), (.09, .015), (.075, .015)], '#c9ccce', 'm.45', 12, 'z', (x, 1.45, -.045)); s.o.torna([(.05, 0), (.065, 0), (.065, .015), (.05, .015)], '#c9ccce', 'm.45', 12, 'z', (x, 1.95, -.045)); s.cb((x, 1.18, -.04), (x, 2.18, -.04), .009, '#c9ccce', 'm.45', 5)
    s.tente(-.12, 3.95, 2.8, 1.5, .62, .2, BRD, renkbar='#e4e4e1'); s.tente(3.75, 9.95, 2.86, 1.75, .66, .24, BRD, renkbar='#e4e4e1'); gazkutu(s, .3)
    s.aski(.75, 2.4, 2.1, 1.0, [('gomlek', '#35205c', .45, .6), ('sort', '#e5b33c', .4, .4, '#3b6fae'), ('gomlek', '#22242b', .45, .62), ('sort', '#d8d2c4', .4, .4, '#7a3f6b'), ('gomlek', '#2f5fae', .42, .55)]); s.aski(2.7, 3.7, 2.1, 1.05, [('sort', '#c4433f', .36, .36, '#f0ead9'), ('sort', '#3b6fae', .36, .36, '#f0ead9'), ('gomlek', '#f1efe8', .5, .8)]); s.aski(4.0, 5.5, 2.12, 1.15, [('gomlek', '#f1efe8', .48, .7), ('gomlek', '#1d1f24', .48, .7), ('gomlek', '#24262c', .46, .66)]); s.aski(6.9, 9.3, 2.14, 1.2, [('pant', '#6f8fb5', .4, .9), ('gomlek', '#2b9348', .5, .7), ('elbise', '#8f2f3b', .42, .95, '#d8b13a'), ('etek', '#4c8a63', .44, .85, '#e8d9a8'), ('elbise', '#20242c', .42, .9), ('gomlek', '#f0ece2', .4, .5, '#d98aa0')])
    for i in range(8 if y else 3): h = .35 + .2 * i if y else .4 + .5 * i; [kt(2.72 + .17 * k, 2.85 + .17 * k, h, h + .1, .1, .32, R.choice(CIC), 'd.8', .02) for k in range(5)] if y else kt(2.72, 3.55, h, h + .12, .1, .3, R.choice(CIC), 'd.8')  # terlik askısı
    kt(2.68, 3.62, .1, 2.0, .06, .1, '#d9d9d6', 'd.6')
    # taş kaplı giyimci: antrasit tabela, solda reklam camı, ortada açık kapı, sağda tek parça cam
    kt(5.2, 8.5, 2.98, 3.62, 0, .14, '#26313c', 'd.45', .012); AN = '#30383d'; ac = [(10.15, 11.85), (12.5, 15.2), (15.8, 19.4)]; kt(9.7, 19.7, 2.5, U, -.14, -.0, '#6f6a68', 'd.9'); kt(9.7, 19.7, -.9, .05, -.14, .05, '#a9a49a', 'd.88')
    for a, b in ((9.7, 10.15), (11.85, 12.5), (15.2, 15.8), (19.4, 19.7)): s.tugla(a, b, .05, 2.5, R, '#837d79', '#4e4a49', .03, .1, .3, (.72, 1.2))
    for a, b in ((9.7, 13.0), (16.7, 19.7)): s.tugla(a, b, 2.5, U, R, '#837d79', '#4e4a49', .03, .1, .3, (.72, 1.2))
    kt(10.15, 11.85, .05, 2.5, -.12, -.06, '#3d4042', 'd.35'); s.pencere(10.15, 11.85, .05, 2.5, 1, AN); s.pencere(12.5, 13.85, .05, 2.5, 1, AN, (2.1,)); s.dogra(15.14, 15.2, .05, 2.5, -.11, -.03, AN); s.dogra(13.85, 15.2, 2.1, 2.16, -.11, -.03, AN); s.dogra(13.85, 15.2, 2.44, 2.5, -.11, -.03, AN); s.kol(13.72, .9, 1.5, -.02); s.esik(12.5, 15.2); s.pencere(15.8, 19.4, .35, 2.5, 1, AN); s.tugla(15.8, 19.4, .05, .35, R, '#837d79', '#4e4a49', .0, .1, .3, (.72, 1.2)); kt(13.0, 16.7, 2.42, 3.1, .0, .13, '#2c363c', 'd.5', .012)
    for x in (9.95, 10.75, 11.55): s.cb((x, .02, .75), (x, 1.12, .75), .014, '#b9bcbe', 'm.4', 6)
    s.cb((9.9, 1.12, .75), (11.6, 1.12, .75), .014, '#b9bcbe', 'm.4', 6); s.aski(9.95, 11.6, 1.08, .78, [('bez', '#e8743b', .4, .55, '#f3ede0'), ('bez', '#f0ebe0', .55, .7), ('sort', '#d45a4b', .38, .42, '#f3ede0'), ('sort', '#e6cf7a', .38, .42, '#3b6fae'), ('sort', '#2f7fa8', .38, .42, '#f3ede0')], False)
    # beyaz bina: basamaklı giriş, inik kepenk, gri kaplamalı el sanatları dükkânı
    s.bolge(19.7, 28.7, [(20.0, 21.2), (21.5, 23.95), (24.45, 27.55)], '#a3a7aa', m='d.45'); kt(19.7, 20.0, .05, 2.5, -.14, .015, '#c98a55', 'd.5'); kt(21.2, 21.5, .05, 2.5, -.14, .015, '#c98a55', 'd.5'); s.gecit(20.0, 21.2, 2.4, '#d08a58', kapi='#5a4334'); [kt(20.03, 21.17, .04, .2 + .17 * i, -2.36, -.55 - .32 * i, '#d6c7ae', 'd.6') for i in range(5)]; s.boru(19.78, .05, U, .07, .04, '#e8e6e0')
    s.kepenk(21.5, 23.95, .05, 2.5, '#cfd1d1'); s.pencere(24.45, 27.55, .12, 2.5, 3, '#c5c8c9'); kt(24.45, 27.55, .04, .12, -.14, -.02, '#c5c8c9', 'd.5'); s.kol(25.6, .9, 1.4, -.02)
    for x in (21.4, 22.85, 24.3, 25.75, 27.2, 28.68): kt(x, x + .015, 2.5, U, .0, .004, '#7f8386', 'd.6')
    kt(27.55, 28.7, .05, 2.5, -.0, .06, '#9da2a6', 'd.45', .01); s.tente(19.8, 24.0, 2.78, 1.15, .4, .05, '#e8dcbf', renkbar='#d5d7d8'); kt(19.8, 24.0, 2.02, 2.36, 1.13, 1.16, '#efe6cf', 'd.85'); n = 14 if y else 5; [kt(19.8 + 4.2 * i / n, 19.8 + 4.2 * (i + 1) / n, 2.36, 2.5, 1.12, 1.17, ('#3f86b8', '#f1efe8')[i % 2], 'd.85') for i in range(n)]
    kt(27.85, 28.55, .05, 1.35, .1, .5, '#a5aaac', 'm.5', .015); y and (kt(27.9, 28.5, .12, 1.3, .5, .508, '#b0b5b7', 'm.45', .006), kt(28.12, 28.26, .8, 1.0, .508, .515, '#e8a83a', 'd.5')); gazkutu(s, 20.05, .95, .02)
    # koyu gri bina: oymalı çift kanat ahşap kapı, üstünde koyu karolar; yapı market
    s.bolge(28.7, 38.5, [(29.1, 30.85), (31.3, 34.6), (34.8, 35.9), (36.1, 38.3)], '#33363a', m='d.4'); s.karo(28.7, 31.3, 2.5, U, '#4a4e55', R, .16, .0, (.7, 1.25)); AH = '#8a4522'
    for a, b in ((28.86, 29.1), (30.85, 31.08)): kt(a, b, .05, 2.52, -.14, .05, '#e0cfae', 'd.5', .008)
    kt(29.1, 30.85, .05, 2.5, -.14, -.08, AH, 'd.5'); s.dogra(29.1, 30.85, 1.98, 2.06, -.09, -.02, renk(AH) * .8); y and [kt(x, x + .06, 2.08, 2.47, -.08, -.066, renk(AH) * .8, 'd.5') for x in np.arange(29.15, 30.8, .11)]
    for a, b in ((29.14, 29.95), (30.0, 30.81)):
        s.dogra(a, b, .06, .2, -.08, -.03, renk(AH) * 1.1); [s.dogra(p, p + .1, .06, 1.98, -.08, -.03, renk(AH) * 1.1) for p in (a, b - .1)]; s.dogra(a, b, 1.86, 1.98, -.08, -.03, renk(AH) * 1.1); [kt(a + .13, b - .13, h, h + .4, -.08, -.045, renk(AH) * 1.25, 'd.45', .02) for h in (.26, .82, 1.4)]; y and [kt(a + .2, b - .2, h + q, h + q + .02, -.045, -.035, renk(AH) * .75, 'd.5') for h in (.26, .82, 1.4) for q in (.08, .16, .24, .32)]
    s.kol(29.88, .9, 1.35, -.03, '#c9a24a'); s.kol(30.08, .9, 1.35, -.03, '#c9a24a')
    s.cam(31.3, 34.6, 2, ALTIN, .3, yat=(2.05,)); s.kapi(34.8, 35.9, ALTIN); s.cam(36.1, 38.3, 1, ALTIN, .3, yat=(2.05,)); s.tente(31.2, 35.9, 2.62, 1.6, .55, .3, '#d8cfbd', renkbar='#e6e4de'); s.tente(35.8, 39.3, 2.66, 1.6, .55, .3, '#d8cfbd', renkbar='#e6e4de'); kt(32.0, 36.1, 2.66, 3.22, .0, .14, '#f3f1ec', 'd.5', .012)
    s.o.torna([(.0, 0), (.3, 0), (.32, .03), (.32, .11), (.3, .14), (.0, .14)], '#f3f1ec', 'd.5', 24 if y else 10, 'z', (36.5, 3.0, .16)); s.klima(29.75, 2.55) if False else None
    for i, c in enumerate(('#2f7fc4', '#c23a3a', '#2f7fc4', '#e5c02f', '#3f9a5a', '#c9ccd0')): s.o.torna([(.0, 0), (.15, 0), (.19, .34), (.2, .34), (.17, .02), (.0, .02)], c, 'd.45', 12 if y else 6, 'y', (31.55 + (i % 3) * .42, .05 + (i // 3) * .3, .5))
    for k in (-1, 1): s.cb((31.45, .05, .28 + .0 * k), (31.45, .05, .28), .01, '#b9bcbe', 'm.4'); s.cb((31.32 + .19 + k * .19, .05, .3), (31.51 + k * .14, 2.15, .08), .018, '#c4c8ca', 'm.4', 6)
    [s.cb((31.3 + .03, h, .3 - .1 * h), (31.7 - .03, h, .3 - .1 * h), .012, '#c4c8ca', 'm.4', 5) for h in np.arange(.3, 2.1, .28)]
    kt(32.9, 34.4, .05, .1, .35, .95, '#8d9092', 'd.7'); [kt(32.95, 34.35, h, h + .02, .4, .8, '#c9ccce', 'm.5') for h in (.5, .95, 1.4)]; [s.o.torna([(.0, 0), (.12, 0), (.17, .16), (.18, .16), (.15, .02), (.0, .02)], R.choice(('#b5653a', '#e9e7e0', '#3b6fae', '#c23a3a')), 'd.6', 10 if y else 5, 'y', (33.15 + .33 * i, h + .02, .6)) for h in (.5, .95, 1.4) for i in range(4)]; [s.cb((x, .05, z), (x, 1.5, z), .012, '#8d9092', 'm.5', 5) for x in (32.95, 34.35) for z in (.4, .8)]
    for i in range(5): s.cb((36.3 + .13 * i, .05, .5), (36.2 + .15 * i, 1.55, .12), .014, ('#c9a36a', '#b5463a')[i % 2], 'd.6', 5); kt(36.2 + .13 * i, 36.42 + .13 * i, .05, .13, .4, .6, R.choice(CIC), 'd.8')
    # köşe: apartman kapısı ve kıraathane; benekli koyu taş ayaklar, camları açılan pencereler
    TS, YS, KR = '#4a4543', '#7fa58b', '#e8dcb0'; s.bolge(38.5, 50.2, [(38.9, 39.95), (40.45, 42.2), (42.6, 44.35), (44.75, 46.6), (47.15, 49.6)], TS, m='d.35')
    if y: [kt(q := R.choice((38.55, 40.0, 40.2, 42.25, 42.4, 44.4, 44.55, 46.65, 46.85, 49.65, 49.9)) + R.uniform(0, .22), q + R.uniform(.012, .03), h := R.uniform(.1, 2.7), h + R.uniform(.012, .03), 0, .002, R.choice(('#8d8a86', '#b5b0a8', '#2a2625')), 'd.4') for _ in range(260)]
    kt(38.9, 39.95, .05, 2.5, -.14, -.07, '#3f2d25', 'd.5'); kt(39.0, 39.85, .2, 2.0, -.07, -.045, '#5a4134', 'd.5', .015); kt(39.15, 39.7, 1.1, 1.85, -.045, -.04, '#28343c', 'd.1'); s.mandal(39.72, 1.05, -.045, -1)
    for a, b in ((40.45, 42.2), (42.6, 44.35), (44.75, 46.6)):  # dışa açılmış kanatlar, altta ahşap parmaklık
        kt(a, b, .05, .72, -.14, -.02, TS, 'd.35'); [s.cb((a, h, .02), (b, h, .02), .02, '#5a3a28', 'd.5', 6) for h in (.8, .92)]; s.denizlik(a, b, .7, '#5a3a28', .06); s.dogra(a, a + .07, .75, 2.5, -.12, -.03, YS); s.dogra(b - .07, b, .75, 2.5, -.12, -.03, KR); s.dogra(a, b, 2.42, 2.5, -.12, -.03, KR); s.dogra(a, b, 1.98, 2.04, -.1, -.04, KR)
        for x, c in ((a + .1, YS), (b - .1, KR)): kt(x - .02, x + .02, .78, 1.98, -.55, -.12, c, 'd.5')
    AL = '#b08a3c'; s.pencere(47.15, 49.6, .05, 2.12, 3, AL, (1.75,)); kt(47.15, 47.95, .05, .5, -.1, -.03, '#d9c27a', 'd.5'); kt(48.8, 49.6, .05, .5, -.1, -.03, '#d9c27a', 'd.5'); s.kol(48.68, .9, 1.4, -.02); kt(47.05, 49.7, 2.12, 2.72, -.02, .1, AL, 'd.45', .012)
    s.sundurma(39.4, 50.45, 2.9, 1.2, .22, '#7a5a4c', R); kt(41.0, 44.0, .42, .46, .3, .72, '#8a5a34', 'd.6', .008); [kt(41.0, 44.0, h, h + .09, .2, .24, '#8a5a34', 'd.6', .008) for h in (.62, .76, .9)]; [kt(x, x + .05, .02, .95 if z < .3 else .42, z, z + .05, '#6b4326', 'd.6') for x in (41.1, 42.5, 43.85) for z in (.22, .64)]
    kt(45.0, 45.55, .48, .52, .55, 1.0, '#a56a35', 'd.55', .008); [kt(x, x + .04, .02, .48, z, z + .04, '#8a5428', 'd.6') for x in (45.03, 45.48) for z in (.58, .93)]; s.o.torna([(.17, .0), (.14, .4), (.15, .42), (.0, .43)], '#6a55b5', 'd.5', 12 if y else 6, 'y', (46.0, .02, .85)); return s
BOL = (-9, 14.0, 31.2, 99); yaz('dk_dizi', dizi, bol=BOL)
BYZ, BEJK, GRB, KOY, SOVE = '#eeede9', '#d3bda2', '#c9cccc', '#5f6265', '#a5525a'
def dokuk(s, x, y, w, h, R, c='#b98f72'):  # dökülmüş sıva
    n = 9; P = [(x + w * .5 * math.cos(i / n * 6.283) * R.uniform(.55, 1), y + h * .5 * math.sin(i / n * 6.283) * R.uniform(.55, 1), .004) for i in range(n)]; s.o.ekle([(x, y, .004)] + P, [(0, 1 + i, 1 + (i + 1) % n) for i in range(n)], renk(c) * R.uniform(.9, 1.1), 'd.95')
def siyahray(s, a, b, y0, h=.5, z=.32): s.demir(a, b, y0 + .05, y0 + h, z); [s.kt(x - .012, x + .012, y0 + .05, y0 + .075, 0, z, '#1f2023', 'm.6') for x in (a, b)]
def diziust(f):
    def yap(y):
        s = Yol(y); kt = s.kt; R = random.Random(520 + f); G = BOS['dizi'][f - 1]; B1, B2, Y1, Y2, Y3, W1, W2, W3, M1, M2, M3, O1, O2, O3 = G; MOL = '#f1eee8'
        # bej
        s.boya(0, 9.7, 0, U, (B1, B2), BEJK, .012); s.kosetas(.0, .42, 0, U); s.kosetas(9.4, 9.86, 0, U)
        if f == 3: s.camli(*B1, 7, BEJK)
        else:
            s.pvc(*B1, 2, BEJK, R, ustcam=.42, perde=.75 if f != 1 else 0); a, b, u, v = B1; [kt(a + .06 + (b - a - .1) * i / 3, a + (b - a - .1) * (i + 1) / 3, v - .37, v - .07, -.1, -.085, ('#8a5f43', '#a9764c', '#8a5f43')[i], 'd.8') for i in range(3)]; [kt(x, x + .05, v - .42, v, -.13, -.07, PVC, 'd.45') for x in (a + (b - a) / 3, a + (b - a) * 2 / 3)]
        s.pvc(*B2, 3, BEJK, R, perde=.95)
        for a, b, u, v in (B1, B2):  # basamaklı beyaz söve
            for e, z in ((.17, .035), (.1, .06)): [kt(*k, 0, z, MOL, 'd.7', .006) for k in ((a - e, a, u - .06, v + e), (b, b + e, u - .06, v + e), (a - e, b + e, v, v + e))]
            kt(a - .2, b + .2, u - .1, u - .02, 0, .09, MOL, 'd.7', .008)
        f < 3 and s.doku(4, 9, R, BEJK, 3)
        # bordo söveli
        s.boya(9.7, 19.7, 0, U, (Y1, Y2, Y3), GRB, .012); [s.pvc(a, b, u, v, n, GRB, R, ustcam=.42, perde=.92) for (a, b, u, v), n in ((Y1, 5 if f < 4 else 3), (Y2, 3), (Y3, 5))]
        for a, b, u, v in (Y1, Y2, Y3): [kt(*k, 0, .07, SOVE, 'd.75', .01) for k in ((a - .2, a, u - .06, v + .2), (b, b + .2, u - .06, v + .2), (a, b, v, v + .2))]; kt(a - .24, b + .24, u - .13, u - .04, 0, .1, renk(SOVE) * .9, 'd.75', .008)
        s.boru(19.62, -.12, U, .07, .045, '#ddd9cf')
        # eski beyaz bina: demir korkuluklu balkonlar, paslı çanaklar, dökülmüş sıvalar
        s.pvc(*W1, 3, BYZ, R, perde=.9); s.pvc(*W3, 3 if f != 4 else 2, BYZ, R, perde=.9); a, b, u, v = W2; s.kosetas(19.7, 19.72, 0, .1) if False else None
        if f == 1: s.pvc(a, b, u, v, 2, BYZ, R, ustcam=0, perde=0); s.perde(a + .06, a + 1.0, u + .06, v - .06, -.11); s.giysi(a + 1.25, v - .15, .1, 'atki', '#f2efe8', .7, 1.55, None, R)
        elif f == 4: s.kepenk(a, b, u, v, '#e4e1d8', -.06); siyahray(s, a - .05, b + .05, u - .05, .32, .16)
        else:
            s.acik(a, b, u, v, BYZ, R, False, d=.9); s.kepenk(a + .02, a + (1.25 if f == 2 else 2.08), (1.35 if f == 2 else 1.0), v, '#e6e4dc', -.1); siyahray(s, a - .25, b + .1, u - .05, .55, .38)
        for x, h, r, c, yon in ({1: ((23.2, .55, .5, '#d9c7b0', (-.5, .55, .7)),), 2: ((24.05, .55, .42, '#b8653c', (-.6, .4, .7)), (25.15, .65, .46, '#c98a68', (.2, .5, .8))), 3: ((24.9, .8, .4, '#c0805e', (-.2, .6, .8)),), 4: ((27.6, 2.3, .34, '#e4e2dc', (.5, .4, .7)), (28.2, 2.6, .3, '#d5d3cc', (.5, .4, .7)))}[f]): s.canak(x, h, .72, r, c, yon, (0, -.35, -.6))
        for _ in range(5): dokuk(s, R.uniform(20, 28.4), R.uniform(.05, .55), R.uniform(.12, .5), R.uniform(.08, .26), R)
        f == 1 and [dokuk(s, x, .08, .8, .14, R) for x in (20.6, 22.3, 25.2, 26.4, 27.8)]; s.cb((23.2, 0, .05), (23.25, U, .05), .03, '#d5d1c7', 'd.5', 6); s.doku(20, 28.4, R, BYZ, 6)
        # koyu gri bina: mor şeritler, katlanır cam
        MR = '#5a3f86'; s.boya(28.7, 32.25, 0, U, (M1,), KOY if f < 4 else BYZ, .015); s.boya(34.4, 38.5, 0, U, (M3,), KOY if f < 4 else BYZ, .015); f == 4 and [kt(a, b, 0, U, 0, .03, KOY, 'd.85') for a, b in ((28.7, 28.95), (31.85, 32.05), (34.65, 34.9), (38.1, 38.5))]
        for a, b in ((32.05, 32.3), (34.38, 34.63)): kt(a, b, 0, U if f < 4 else 2.62, 0, .07, MR, 'd.7', .01)
        f == 4 and kt(32.05, 34.63, 2.4, 2.62, 0, .07, MR, 'd.7', .01); s.pvc(*M2, 3, BYZ, R, ustcam=.4 if f < 4 else 0, perde=.95)
        for i, (a, b, u, v) in enumerate((M1, M3)):
            if f < 4: s.camli(a, b, u + .22, v, 6, KOY, cam='#142238' if f > 1 else '#161f24'); s.kenar(a, b, u, u + .22, .1, KOY); kt(a, b, u, u + .18, -.12, -.09, '#1a2530', 'd.1'); kt(a - .05, b + .05, u + .17, u + .23, -.08, .07, '#c9ccce', 'm.4', .006); kt(a - .08, b + .08, u - .07, u, -.02, .08, '#3c3f42', 'd.7', .008)
            else: s.pvc(a, b, u, v, 3 if i == 0 else 2, BYZ, R, ustcam=0, perde=.8); i and s.rayli(a - .1, b + .1, .14, u - .02, (u + .2, u + .42, u + .62), 5, '#d9dcdd')
        s.boru(38.6, -.12, U, .1, .055, '#5b5e61'); s.boru(28.78, -.12, U, .09, .04, '#4b4e51')
        # köşe apartman: gri söveler, cam balkonlar, köşe taşları
        for q in (O1, O2): s.pvc(*q, 3, BYZ, R, perde=.95); a, b, u, v = q; [kt(*k, 0, .045, '#8f9193', 'd.75', .008) for k in ((a - .16, a, u - .06, v + .16), (b, b + .16, u - .06, v + .16), (a, b, v, v + .16), (a - .16, b + .16, u - .16, u - .05))]
        a, b, u, v = O3; s.boya(45.2, 50.2, 0, U, (O3,), '#6f7275', .03); s.camli(a, b, u, v, 6, '#6f7275', cam='#1b262d', kork=True); s.kosetas(49.86, 50.22, 0, U, '#d9d6cf'); kt(45.2, 50.2, U - .06, U, 0, .05, '#8b8e90', 'd.8')
        return s
    return yap
for f in (1, 2, 3, 4): yaz(f'dk_diziust{f}', diziust(f), bol=BOL)
def dizicati(y):  # y = 0: en üst katın tavanı; bölümlerin çatıları ayrı ayrı biter
    s = Yol(y); kt = s.kt; R = random.Random(540); D = -14.35; kt(0, 50.2, -.02, .1, D, 0, '#8b8780', 'd.92')
    kt(0, 9.7, 0, .78, -.22, .012, BEJK, 'd.88'); kt(-.02, 9.72, .78, .86, -.26, .05, '#c9b69d', 'd.8', .01); s.kosetas(.0, .42, 0, .78); s.kosetas(9.4, 9.86, 0, .78); kt(0, .2, 0, .78, D, -.2, BEJK, 'd.88')
    def sacak(a, b, e, h, c, alt='#e9e7e1', ust=None): kt(a, b, -.06, .02, 0, e, alt, 'd.8'); kt(a, b, -.1, h, e, e + .07, c, 'd.6', .012); s.o.ekle([(a, h, e + .03), (b, h, e + .03), (b, h + .42, -1.6), (a, h + .42, -1.6)], [(0, 1, 2, 3)], ust or renk(c) * .9, 'd.85'); [s.o.ekle([(x, 0, e), (x, h, e), (x, h + .42, -1.6), (x, 0, -1.6)], [(0, 1, 2, 3)], alt, 'd.8') for x in (a, b)]; kt(a, b, .1, h + .42, -1.75, -1.6, '#8b8780', 'd.9')
    sacak(9.86, 19.7, .75, .32, '#8a3a44'); sacak(19.7, 28.7, .7, .26, '#d9d7d0', ust='#8b8780'); sacak(28.7, 38.5, .85, .3, '#3f4245'); sacak(38.5, 50.6, 1.05, .42, '#45484b')
    # koyu gri binanın camlı çatı katı
    a, b, z1, z0, h = 29.6, 38.0, -1.3, -7, 2.5; kt(a, b, .1, h, z0, z1 - .06, '#22303a', 'd.1'); [kt(x - .04, x + .04, .1, h, z1 - .08, z1, '#34383b', 'd.5') for x in np.linspace(a, b, 9)]; [kt(a, b, q, q + .08, z1 - .08, z1 + .01, '#34383b', 'd.5') for q in (.1, 1.0, h - .08)]; kt(a - .25, b + .25, h, h + .12, z0, z1 + .3, '#3a3d40', 'd.6'); [s.cb((x, h + .1, z1 + .15), (x, h + .45, z1 + .3), .03, '#3a3d40', 'd.6', 6) for x in np.linspace(a + .3, b - .3, 5)]
    s.canak(10.7, 1.35, .1, .5, '#e9e6df', (-.4, .5, .7)); s.canak(12.6, 1.45, .1, .55, '#cf7f63', (-.4, .5, .7)); s.canak(26.8, 1.1, .1, .4, '#dcdad3', (.5, .5, .7))
    for x, z in ((4.5, -6), (15, -7), (24, -5), (44, -8)): kt(x, x + .7, .1, 1.5, z, z + .7, '#b06a4e', 'd.9'); kt(x - .08, x + .78, 1.5, 1.6, z - .08, z + .78, '#c4beb2', 'd.85')
    return s
yaz('dk_dizicati', dizicati)

# ================ kırmızı gri apartman: kafe, pideci, dar dükkân, elektronikçi, hediyelik
PRN = '#8a6330'
def gri(y):
    s = Yol(y); kt = s.kt; R = random.Random(601); TG = '#a34a35'; SI = '#1c1e21'
    kt(0, 29, -.9, .05, -.14, .05, '#c9c4b8', 'd.7'); kt(0, 11.3, 2.5, U, -.14, 0, '#8f3f2d', 'd.9'); s.tugla(0, 11.3, 2.5, U, R, TG, '#8d7668')
    for a, b in ((0, .6), (5.7, 6.7), (9.2, 9.5), (11.0, 11.3)): s.tugla(a, b, .05, 2.5, R, TG, '#8d7668')
    s.pencere(.6, 1.9, .05, 2.5, 1, SI); s.dogra(1.9, 4.2, 2.42, 2.5, -.11, -.03, SI); s.pencere(4.2, 5.7, .05, 2.5, 1, SI); s.pencere(6.7, 9.2, .3, 2.5, 3, SI); s.tugla(6.7, 9.2, .05, .3, R, TG, '#8d7668', .01); s.esik(1.9, 4.2)
    e = 1.05; kt(-.1, 9.95, 2.74, 2.77, .02, e, '#3a3d40', 'd.35'); kt(-.1, 9.95, 2.68, 2.76, e, e + .04, SI, 'm.5')
    for x in (.1, 2.5, 5.0, 7.4, 9.75):  # ferforje payandalar
        kt(x - .012, x + .012, 2.71, 2.74, 0, e, SI, 'm.55'); kt(x - .012, x + .012, 2.25, 2.74, 0, .025, SI, 'm.55'); s.o.tup(egri([(x, 2.28, .02), (x, 2.4, .32), (x, 2.62, .55), (x, 2.7, .9)], 10 if y else 3), .012, SI, 'm.55', 5); y and [s.o.torna([(r, 0), (r + .015, 0)], SI, 'm.55', 12, 'x', (x, 2.58, z)) for r, z in ((.09, .16), (.055, .4))]
    s.gecit(9.5, 11.0, 2.2, '#e9e6de', '#d9d4c8', '#4a2a22'); s.sayac(9.42, 1.0, .02, '#eab82a'); s.gaz([(9.42, 1.55, .1), (9.42, 2.42, .1), (11.0, 2.44, .1)], .026, '#eab82a'); s.gaz([(9.42, 1.0, .1), (9.42, .06, .1)], .026, '#eab82a')
    # krem taş kaplı bölüm, pirinç doğramalar
    KRT = '#d8c7a6'; s.bolge(11.3, 29, [(11.4, 12.55), (12.55, 13.7), (13.7, 14.55), (14.75, 15.6), (15.6, 16.45), (16.95, 18.8), (18.8, 20.65), (20.95, 22.25), (22.6, 24.4), (24.7, 26.3), (26.3, 27.3), (27.3, 28.2), (28.35, 28.95)], KRT, m='d.55', ta='#c9c4b8')
    if y: [kt(x, x + .008, 2.5, U, 0, .003, '#a8977a', 'd.8') for x in np.arange(11.6, 29, .42)]
    for a, b in ((11.4, 12.55), (12.55, 13.7)): s.cam(a, b, 1, PRN, .5, yat=(1.95,), pan='#7a3d24')
    s.dogra(13.7, 13.76, .05, 2.5, -.11, -.03, PRN); s.dogra(14.49, 14.55, .05, 2.5, -.11, -.03, PRN); s.dogra(13.7, 14.55, 1.95, 2.02, -.11, -.03, PRN); s.dogra(13.7, 14.55, 2.44, 2.5, -.11, -.03, PRN); kt(13.72, 13.78, .05, 1.95, -.85, -.1, PRN, 'd.5')
    s.kapi(14.75, 15.6, PRN, yat=(1.95,)); s.cam(15.6, 16.45, 1, PRN, .4, yat=(1.95,), pan='#7a3d24'); s.cam(16.95, 18.8, 1, PRN, .5, yat=(1.95,), pan='#7a3d24'); s.cam(18.8, 20.65, 1, PRN, .5, yat=(1.95,), pan='#7a3d24')
    for k in (-1, 1): s.cb((16.7 + k * .17, .05, .55), (16.7 + k * .15, 2.8, .1), .02, '#c4c8ca', 'm.4', 6)
    [s.cb((16.55, h, .55 - .164 * (h - .05)), (16.85, h, .55 - .164 * (h - .05)), .013, '#c4c8ca', 'm.4', 5) for h in np.arange(.35, 2.75, .29)]
    s.gaz([(11.35, 2.7, .05), (20.8, 2.7, .05), (20.8, .06, .05)], .024, '#eab82a'); s.sayac(20.8, 1.15, .03, '#eab82a'); s.sayac(14.65, 1.5, .02, '#eab82a') if False else None; kt(14.57, 14.74, 1.75, 2.0, .01, .1, '#eab82a', 'd.45', .01)
    s.gecit(20.95, 22.25, 2.2, '#e9e6de', '#d9d4c8', '#4a2a22'); kt(20.9, 21.75, 2.52, 2.86, .0, .04, '#2c2e31', 'd.5', .008)
    # hediyelik: bordo tenteler, asılı elbiseler, saksılar
    s.cam(22.6, 24.4, 1, PRN, .45, yat=(2.0,), pan='#5d3a24'); s.cam(24.7, 26.3, 1, PRN, .5, yat=(2.0,), pan='#5d3a24'); s.dogra(26.3, 26.36, .05, 2.5, -.11, -.03, PRN); s.dogra(27.24, 27.3, .05, 2.5, -.11, -.03, PRN); s.cam(27.3, 28.2, 1, PRN, .5, yat=(2.0,), pan='#5d3a24'); kt(28.35, 28.95, .05, 2.5, -.12, -.07, '#26282b', 'm.55'); gazkutu(s, 28.28, 1.1)
    s.tente(22.3, 25.05, 2.78, 1.35, .5, .18, BRD, dalga=True, renkbar='#e4e4e1'); s.tente(24.95, 29.35, 2.78, 1.4, .5, .18, BRD, dalga=True, renkbar='#e4e4e1')
    s.aski(22.4, 24.7, 2.1, 1.0, [('elbise', '#9fb6d6', .48, 1.0, '#e8c4cc'), ('gomlek', '#6d7075', .5, .6), ('elbise', '#c9482f', .5, 1.05), ('elbise', '#c9a63c', .5, 1.15), ('gomlek', '#1f2126', .5, .7)]); s.aski(24.9, 29.0, 2.12, 1.08, [('elbise', '#4f6a3c', .5, 1.2), ('elbise', '#56585e', .48, 1.25), ('elbise', '#2f56a8', .46, 1.3, '#f0ede2'), ('gomlek', '#f0ebe0', .4, .5), ('etek', '#2b4fae', .36, .8), ('elbise', '#f0e6d2', .42, 1.0, '#c9482f'), ('pant', '#7d8f76', .42, 1.0), ('gomlek', '#7c93ab', .46, .65), ('elbise', '#c4433f', .4, 1.0, '#2f7f8a'), ('gomlek', '#ddcf9a', .4, .55), ('gomlek', '#f1efe8', .46, .6), ('gomlek', '#c9b48e', .42, .55)])
    kt(22.5, 24.6, .05, .3, .25, .55, '#b9b4a8', 'd.8'); kt(22.5, 24.6, .05, .16, .55, .95, '#b9b4a8', 'd.8')
    for i in range(9 if y else 5): s.saksi(22.65 + (i % 5) * .46, (.4, .75)[i // 5], R, ('#a5583a', '#efece4', '#3f8a8f', '#8d4a30')[i % 4], y=(.3, .16)[i // 5], cicek=('#d85a6a', '#e8d04a', None)[i % 3])
    s.o.torna([(.0, .74), (.42, .74), (.42, .77), (.0, .77)], '#efece4', 'd.45', 20 if y else 8, 'y', (26.9, 0, .95)); [s.cb((26.9 + k * .22, .05, .95 + e), (26.9 - k * .1, .74, .95), .018, '#c9ccce', 'm.4', 5) for k in (-1, 1) for e in (-.18, .18)]
    kt(27.35, 28.5, .05, .7, .62, 1.0, '#c9a878', 'd.85', .02)  # örtülü tezgâh ve askılar
    s.aski(27.35, 28.5, 1.35, .82, renkli(R, 5, ('gomlek', 'bez')), True); return s
BOLG = (-9, 14.65, 99); yaz('dk_gri', gri, bol=BOLG)
ACIKG = '#d5d8d8'
def grikat(s, f, G):  # f. katın önü: iki renkli bölümler, kırmızı alınlıklar, balkonlar
    kt = s.kt; R = random.Random(610 + f); P1, B1, P2, B2, B3, P3 = G
    s.boya(6.2, 11.4, 0, U, (B1,), GRI, .02); s.boya(16.4, 24.9, 0, U, (B2, B3), GRI, .02)
    for a, b in ((6.2, 6.42), (11.18, 11.4), (16.4, 16.6), (24.7, 24.9)): kt(a, b, 0, U, 0, .05, renk(GRI) * .82, 'd.85')
    for (a, b, u, v), n in ((P1, 3), (P2, 3), (P3, 3)):
        if (f, a) == (2, P1[0]): s.kepenk(a, b, u, v, '#d9dbd9'); kt(a - .07, b + .07, u - .055, u, -.08, .06, '#c9c4b8', 'd.55')
        elif (f, a) == (1, P2[0]): s.kepenk(a + .1, b - .02, u, v, '#7a6a5a', -.04); s.kepenk(a, a + .62, u, v, '#b3a48f', -.02, kutu=False); s.kepenk(b - .55, b, u, v, '#b3a48f', -.02, kutu=False); kt(a - .05, b + .05, v - .05, v + .16, 0, .16, '#e4e2da', 'd.5', .015)
        else: s.pvc(a, b, u, v, n, ACIKG, R, ustcam=.42, perde=.9, prf='#7a4326' if (f, a) == (3, P2[0]) else None)
    KA = '#dfe2e2'
    for i, (a, b, u, v) in enumerate((B1, B2, B3)):
        kt(a - .04, b + .04, v, v + .42, 0, .045, KIRMIZI, 'd.75', .008); kt(a - .06, b + .06, u - .06, u, -.1, .07, '#d9d8d2', 'd.6', .008); m = (a + b) / 2 + .15; tur = ('CKYP', 'KAPP', 'TPCC')[i][f - 1]
        if tur == 'C': s.camli(a, b, u, v, 6, GRI, cam='#2a3138' if f == 1 else '#3a567e')
        elif tur == 'K': s.kenar(a, b, u, v, .12, GRI); s.kepenk(a, b, u, v, '#e2ddcf' if i == 1 else KA, -.04); [kt(x - .03, x + .03, u, v, -.05, .0, '#c9c7bd', 'd.5', .005) for x in (a + (b - a) / 3, a + (b - a) * 2 / 3)]; i == 1 and kt(a - .06, b + .06, v - .08, v + .14, 0, .2, '#ece8dc', 'd.5', .02)
        elif tur == 'P' and i < 2: s.kenar(a, b, u, v, .12, GRI); kt(a, b, u, v, -.17, -.13, '#20282d', 'd.1'); s.pencere(a, b, u, v, 4, PVC, z=-.1); w = (b - a) / 3; [s.kepenk(a + w * k + .02, a + w * (k + 1) - .02, u + h, v, KA, -.03, kutu=False) for k, h in enumerate((.75, .0, .55) if i else (.9, .3, 1.0))]; kt(a, b, v - .13, v, -.05, .07, KA, 'd.5', .01)
        elif tur == 'T': s.pvc(a, b, u, v, 4, GRI, R, ustcam=0, perde=1)
        elif tur == 'P': s.pvc(a, b, u, v, 3, GRI, R, ustcam=0, perde=0); s.perde(a + .08, a + .95, u + .08, v - .08, -.05, '#e6eef4'); s.perde(b - .95, b - .08, u + .08, v - .08, -.05, '#e6eef4')
        else:  # Y: kısmen açık balkon, dışa kalkmış beyaz panjurlar; A: tentesi inik balkon
            s.acik(a, b, u, v, GRI, R, False, d=.95); w = (b - a) / 3
            if tur == 'Y': s.kepenk(b - w, b, u, v, KA, -.06, kutu=False); s.kepenk(a, b - w, v - .35, v, KA, -.06, kutu=False)
            for k in range(3 if tur == 'A' else 2): p, q = a + w * k + .03, a + w * (k + 1) - .03; h = v - .2 if tur == 'A' else v - .32; z1, h1 = (.85, h - .28) if tur == 'A' else (.7, h - .05); s.o.ekle([(p, h, .02), (q, h, .02), (q, h1, z1), (p, h1, z1)], [(3, 2, 1, 0)], '#eceeec', 'd.7'); [s.cb((x, h - .75, .0), (x, h1, z1), .011, '#c9ccce', 'm.4', 4) for x in (p, q)]
            [kt(x - .02, x + .02, u, v, -.08, -.03, KA, 'm.4') for x in (a + w, b - w)]
        kt(m - .7, m + .55, u - .42, u - .08, 0, .05, '#e9e8e3' if (f, i) != (1, 2) else '#8a7a62', 'd.6', .01); s.y and kt(m - .62, m + .47, u - .36, u - .14, .05, .054, '#b9bcbc' if (f, i) != (1, 2) else '#3a3027', 'd.6')
        if i == 2 and f != 1: s.cb((a - .25, v - .1, .05), (a - .1, v + .25, .5), .045, '#2a2c2f', 'm.5', 8)
    if f in (2, 4): s.duvarbayrak(4.85, .02); s.duvarbayrak(25.25, .3 if f == 2 else .1)
    s.doku(.3, 6, R, ACIKG, 3); s.doku(11.6, 16.2, R, ACIKG, 3); s.doku(25, 28.8, R, ACIKG, 2)
def griust(f):
    def yap(y):
        s = Yol(y); grikat(s, f, BOS['gri'][f - 1]); s.y and f == 1 and [s.kt(0, 29, -.01, .02, 0, .02, '#a9a69e', 'd.9')]; return s
    return yap
for f in (1, 2, 3): yaz(f'dk_griust{f}', griust(f), bol=BOLG)
def griek(y):  # y = 0: dördüncü katın tavanı; gerçek bina beş katlı: fazladan kat ve düz çatı
    s = Yol(y); kt = s.kt; D, EN = -14.4, 28.97; G = BOS['gri'][0]; u = 0
    for a, b, v, w in G: kt(u, a, 0, U, -.12, 0, ACIKG); kt(a, b, 0, v, -.12, 0, ACIKG); kt(a, b, w, U, -.12, 0, ACIKG); u = b
    kt(u, EN, 0, U, -.12, 0, ACIKG); kt(0, .12, 0, U, D, -.12, ACIKG); kt(EN - .12, EN, 0, U, D, -.12, ACIKG); kt(0, EN, 0, U, D, D + .12, ACIKG); grikat(s, 4, G)
    for x in np.arange(2.2, 28, 4.1): kt(x, x + 1.6, .85, 2.25, D - .03, D, '#eceae5', 'd.5'); kt(x + .07, x + 1.53, .92, 2.18, D - .036, D - .02, '#28323a', 'd.1')
    e = .95; kt(-.1, EN + .1, U - .02, U + .06, D - .2, e, '#e4e2dc', 'd.8'); kt(-.12, EN + .12, U - .06, U + .2, e, e + .07, '#8b8e90', 'd.6', .012); kt(-.14, EN + .14, U + .2, U + .44, e - .04, e + .13, '#5f6265', 'd.6', .012); s.o.ekle([(-.1, U + .4, e), (EN + .1, U + .4, e), (EN + .1, U + .62, -2), (-.1, U + .62, -2)], [(0, 1, 2, 3)], '#6d7072', 'd.85'); kt(-.1, EN + .1, U, U + .62, D - .2, -2, '#8b8780', 'd.92')
    [s.o.ekle([(x, U, e), (x, U + .4, e), (x, U + .62, -2), (x, U, -2)], [(0, 1, 2, 3)], '#7b7e80', 'd.85') for x in (-.1, EN + .1)]; [(kt(x, x + .7, U + .6, U + 1.9, -7, -6.3, '#b06a4e', 'd.9'), kt(x - .08, x + .78, U + 1.9, U + 2, -7.08, -6.22, '#c4beb2', 'd.85')) for x in (6, 21)]; return s
yaz('dk_griek', griek)

# ================ uzun binanın caddeye bakan başı: vitrininde deniz malzemeleri, önünde asılı giysiler
EB = 12.74
def uzunbas(y):
    s = Yol(y); kt = s.kt; R = random.Random(701); W = '#f0efeb'; s.bolge(0, EB, [(.42, 4.36), (4.61, 8.38), (8.63, 12.07)], W, ust=2.55, ta='#b9b5ab')
    for a, b in ((.42, 4.36), (4.61, 8.38), (8.63, 12.07)): kt(a, b, .05, .8, -.14, 0, W); s.pencere(a, b, .8, 2.55, 2, '#f3f2ee'); s.denizlik(a, b, .78, '#d9d6ce')
    s.gaz([(0.3, 2.74, .06), (12.6, 2.74, .06)], .024, '#eab82a'); s.gaz([(8.5, 2.74, .06), (8.5, 1.75, .06)], .02, '#eab82a'); s.gaz([(4.5, 2.74, .06), (4.5, 1.0, .06)], .02, '#eab82a'); s.sayac(8.5, 1.2, .0, '#eab82a'); z = .62
    s.cb((-.1, 2.28, z), (13.1, 2.3, z), .009, '#3a3a3a', 'd.7', 4); [s.cb((x, 2.28, z), (x, 2.93, .4), .006, '#3a3a3a', 'd.7', 4) for x in (.1, 4.5, 8.5, 12.6)]
    for x in np.arange(1.1, 12.6, 1.75): s.cb((x, 2.7, .3), (x, 2.85, .3), .02, '#26282a', 'd.6', 6); s.o.kure((x, 2.64, .3), (.05, .065, .05), '#f3efe2', 'd.15', 8, 6)
    for x, t, c, w, h, c2 in ((.05, 'gomlek', '#e8662f', .3, .42, None), (.85, 'sort', '#2a3f9a', .36, .55, None), (2.35, 'sort', '#cfe22f', .46, .5, None), (5.15, 'sort', '#f4f3ef', .62, .46, None), (6.2, 'sort', '#1d1f24', .42, .5, '#c9a0a8'), (6.95, 'sort', '#e8492f', .52, .5, None), (7.8, 'sort', '#5a78a0', .4, .52, None), (8.75, 'sort', '#48d84f', .6, .5, None), (9.65, 'sort', '#cfe0ea', .52, .52, '#3b6fae'), (10.35, 'sort', '#7a5f4c', .5, .52, None), (10.95, 'sort', '#3b62b0', .42, .55, '#e8e4d8'), (11.6, 'sort', '#3a3d44', .4, .5, None), (12.25, 'sort', '#1d1f24', .5, .5, None), (12.75, 'gomlek', '#5fd04a', .36, .5, None)): s.giysi(x, 2.2, z, t, c, w, h, c2, R, R.uniform(-.2, .2))
    kt(4.32, 4.86, 0.62, 2.2, z - .012, z + .006, '#1f2a5a', 'd.9'); [kt(4.32 + .108 * i, 4.32 + .108 * i + .054, .62, 1.72, z - .016, z + .01, '#e8c51f', 'd.9') for i in range(5)]  # sarı lacivert atkı
    for x, yy, c in ((1.5, 1.82, '#6fa8d8'), (1.95, 1.78, '#b8c437')): s.o.torna([(.29 + .1 * math.cos(q), .1 * math.sin(q)) for q in np.linspace(0, 6.283, 9 if y else 5)[:-1]][::-1], c, 'd.35', 22 if y else 9, 'z', (x, yy, z), True)
    kt(1.15, 2.6, .02, .62, .5, .95, '#b98d5c', 'd.85', .01); RM = ('#f07a3a', '#f4d63a', '#8a6fd0', '#4f8fd8', '#e85f9a', '#7a5fc0', '#f0a03a')
    for i in range(22 if y else 9): q = -.75 + 1.5 * i / (21 if y else 8); s.cb((1.88 + q * .8, .3, .72 + .1 * (i % 3 - 1)), (1.88 + q * 1.5, 1.5 - .25 * abs(q), .72 + .1 * (i % 3 - 1)), .036, RM[i % 7], 'd.6', 8)
    kt(-.05, .75, .02, .4, .5, 1.0, '#b08a5c', 'd.85', .01)
    for i in range(6 if y else 3): s.cb((.05 + .12 * i, .1, .75), (.02 + .16 * i, 1.55 - .06 * (i % 3), .62), .06, ('#4f8a5a', '#e4ece0')[i % 2], 'd.6', 8)
    kt(.8, 1.12, .02, 1.25, .35, .8, '#b98d5c', 'd.85', .01); s.o.torna([(.2, .0), (.34, .1), (.4, .22), (.34, .34), (.2, .38)], '#f08a2f', 'd.4', 16 if y else 8, 'y', (-1.05, .75, 1.0)); s.o.kure((-1.05, 1.25, 1.25), .16, '#f4c42f', 'd.4', 12 if y else 7, 8 if y else 5); s.o.kure((-1.05, 1.2, 1.42), (.09, .04, .1), '#e8602f', 'd.4', 8, 5); kt(-1.4, -.7, .02, .55, .7, 1.3, '#8d5f42', 'd.85', .01); s.o.kure((-1.0, .68, 1.0), (.32, .18, .28), '#3f8fc0', 'd.45', 10, 6)
    kt(10.0, 12.2, .42, .47, .25, .62, '#7a4a2a', 'd.6', .008); [kt(x, x + .06, .02, .42, .3, .57, '#5a3520', 'd.6') for x in (10.1, 12.04)]; return s
def tas(s, x, w=.42):  # kahverengi bloklu köşe süsü
    n = 9 if s.y else 1; [s.kt(x - w / 2 * (1 if i % 2 else .84), x + w / 2 * (1 if i % 2 else .84), U * i / n + .01, U * (i + 1) / n - .01, 0, .05, renk(KHV) * (1 + .08 * (i % 2)), 'd.7', .01) for i in range(n)]
KHV = '#5a3a2e'; PB = {1: [(1.4, 4.0, .8, 2.3), (5.43, 7.9, .8, 2.3), (9.23, 11.5, .8, 2.3)]}; PB[2] = PB[1]
def uzunbasust(f):
    def yap(y):
        s = Yol(y); kt = s.kt; R = random.Random(710 + f); G = PB[f]; dolu(s, EB, G, .45, '#f2f1ed')
        for a, b, u, v in G: s.pvc(a, b, u, v, 3, '#f2f1ed', R, ustcam=.42, perde=.9); [kt(*k, 0, .06, KHV, 'd.65', .01) for k in ((a - .28, a, u - .24, v + .28), (b, b + .28, u - .24, v + .28), (a, b, v, v + .28), (a, b, u - .24, u - .05))]
        tas(s, .2); tas(s, EB - .2); s.gaz([(4.78, 0, .04), (4.78, U if f == 1 else .95, .04)], .022, '#eab82a'); s.cb((8.52, 0, .07), (8.52, U, .07), .045, '#f0efea', 'd.45', 12 if y else 5); [kt(8.46, 8.58, h, h + .03, 0, .12, '#a9adb0', 'm.4') for h in (.6, 2.1)]; s.doku(.6, 12, R, '#f2f1ed', 5)
        f == 2 and (s.cb((5.05, 2.55, 0), (5.05, 2.55, .12), .03, '#26282a', 'd.6', 8), s.o.kure((5.05, 2.62, .14), .05, '#26282a', 'd.6', 8, 6)); return s
    return yap
for f in (1, 2): yaz(f'dk_uzunbasust{f}', one(uzunbasust(f), .45))
yaz('dk_uzunbas', uzunbas)
def uzunbassacak(y):  # y = 0: üst katın tavanı
    s = Yol(y); a, b, e = -.45, EB + .5, 1.35; s.kt(a, b, -.14, -.05, 0, e, '#f0efeb', 'd.85'); s.kt(a, b, -.16, .06, e, e + .07, '#7d1f2b', 'd.45', .012); [s.kt(x, x + .05, -.16, .06, -.4, e + .07, '#7d1f2b', 'd.45', .01) for x in (a - .05, b)]; s.o.ekle([(a, .03, e + .02), (b, .03, e + .02), (b, .42, .2), (a, .42, .2)], [(0, 1, 2, 3)], '#a5533a', 'd.9'); [(s.kt(x, x + .7, .2, 1.45, -1.2, -.7, '#8d8a85', 'd.9'), s.kt(x - .06, x + .76, 1.45, 1.55, -1.26, -.64, '#c9c5bb', 'd.85'), s.kt(x + .1, x + .6, 1.55, 1.75, -1.1, -.8, '#5f5c58', 'd.9')) for x in (4.3, 8.2)]; return s
yaz('dk_uzunbassacak', uzunbassacak)

# ================ beş katlı gri beyaz bina: sağda köşe balkonlar, altta tavukçu ve büfe
E5, DE, BG, KG = 12.3, .62, '#dddbd7', '#55585c'; S5 = [(2.92, 4.08), (6.85, 8.15)]
def bes(y):
    s = Yol(y); kt = s.kt; R = random.Random(801); s.bolge(0, E5, [(.25, 2.05), (2.25, 3.9), (4.1, 5.5), (5.9, 7.2), (7.35, 9.6), (9.8, 11.95)], '#c9c5bb', m='d.6'); AL = '#9a9ea1'
    s.dogra(.25, .31, .05, 2.5, -.11, -.03, AL); s.dogra(1.99, 2.05, .05, 2.5, -.11, -.03, AL); s.dogra(.25, 2.05, 2.42, 2.5, -.11, -.03, AL); s.cam(2.25, 3.9, 2, AL, .4); s.cam(4.1, 5.5, 1, AL, .4); s.kapi(5.9, 7.2, PRN); s.cam(7.35, 9.6, 2, PRN, .4, yat=(2.0,), pan='#5d3a24'); s.cam(9.8, 11.95, 2, PRN, .4, yat=(2.0,), pan='#5d3a24')
    for i in range(3): kt(.05 + 1.95 * i, 1.95 + 1.95 * i, 2.5, 3.1, 0, DE + .02, ('#eef0ee', '#cfe0ea', '#eef0ee')[i], 'd.5', .01)
    e = 2.0; s.tente(5.85, 12.55, 2.98, e, .85, .28, '#a92f38', '#b8444c', dalga=True, renkbar='#d9dadb')
    if y: [s.cb((x, 2.985, .04), (x, 2.145, e - .01), .008, '#e2b9b9', 'd.9', 4) for x in np.arange(6.05, 12.5, .3)]
    # köşede asılı cips askıları
    for k, x in enumerate((11.2, 11.85, 12.5)):
        kt(x - .28, x + .28, .1, 1.75, .95 - .28 * k, .98 - .28 * k, '#c9ccce', 'm.4'); [kt(x - .27 + .185 * i, x - .11 + .185 * i, .2 + .3 * j, .44 + .3 * j, .98 - .28 * k, 1.07 - .28 * k, R.choice(('#c4242c', '#e8a52e', '#8a2a24', '#d9692a', '#e8c23a', '#3f8a4a')), 'd.4', .025) for i in range(3) for j in range(5)]
    kt(-.1, 2.3, .05, .95, 1.3, 1.95, '#eceeee', 'd.4', .02); kt(-.12, 2.32, .95, 1.0, 1.28, 1.97, '#26282b', 'd.4', .01); kt(-.1, 2.3, .05, .14, 1.29, 1.96, '#26282b', 'd.5'); kt(2.5, 3.1, .05, .95, 2.05, 2.1, '#e6dfb0', 'd.6'); [s.cb((x, .02, 2.2), (x, .95, 2.05), .012, '#6d7072', 'm.5', 4) for x in (2.52, 3.08)]; kt(1.45, 1.75, .05, 1.9, .3, .6, '#c4242c', 'd.4', .02); return s
yaz('dk_bes', bes)
def bescephe(f):
    def yap(y):
        s = Yol(y); kt = s.kt; R = random.Random(810 + f); y0, y1 = .85, 2.3; SB, GB = (.06, 1.1), (9.4, 12.24); bal = (1.0, 2.72)
        G = [(*SB, *bal), *((a, b, y0, y1) for a, b in S5), (*GB, *bal)]; dolu(s, E5, G, DE, BG)
        for a, b in ((2.75, 4.25), (6.7, 8.3)): s.boya(a, b, 0, U, [g for g in G if a < g[0] < b], KG, .02)
        for a, b in ((0, 1.15), (9.3, E5)): kt(a, b, 0, bal[0], 0, .06, KG, 'd.85', .01); kt(a, b, 2.72, U, 0, .03, BG, 'd.85')
        for i, (a, b) in enumerate(S5): KV = '#7a3f28' if (i, f) in ((0, 3), (1, 1), (1, 3)) else None; s.pvc(a, b, y0, y1, 2, KG, R, ustcam=.4 if KV else 0 if i == 0 else .4, perde=.9, prf=KV)
        a, b = GB; c, d = SB
        if f == 1: s.pvc(a, b, *bal, 4, KG, R, ustcam=.45, perde=1); s.pvc(c, d, *bal, 2, KG, R, ustcam=.45, perde=1)
        elif f in (2, 3):
            s.camli(a, b, *bal, 4 if f == 2 else 5, KG, cam='#1d2b3d' if f == 2 else '#8d9aa0', kork=True); s.pvc(c, d, *bal, 2, KG, R, ustcam=0, perde=1) if f == 2 else s.camli(c, d, *bal, 2, KG, cam='#1c3150')
            s.rayli(a + .05, b - .05, .32 if f == 2 else .16, 1.0, (1.12, 1.3), 6, '#e4e6e7')
            if f == 2: [s.cb((a + .1, 1.34, .2 + .09 * i), (b - .1, 1.34, .2 + .09 * i), .007, '#e9ebec', 'm.4', 4) for i in range(5)]
        else: s.acik(a, b, *bal, KG, R, True, d=1.35); s.acik(c, d, *bal, KG, R, False, d=1.35); s.rayli(c, d, .06, 1.0, (1.16, 1.32), 3, '#e4e6e7')
        if f == 1: s.klima(4.72, 2.2); kt(4.3, 5.14, 2.18, 2.8, .055, .37, '#cfc6b0', 'd.6', .02) if False else None
        s.doku(4.4, 6.5, R, BG, 3); return s
    return yap
for f in (1, 2, 3, 4): yaz(f'dk_besust{f}', one(bescephe(f), DE))
def bescati(y):  # y = 0: en üst katın tavanı; geniş saçaklı düz çatı, binanın eğik köşelerine oturur
    s = Yol(y); kt = s.kt; z1 = DE + 1.25; duzcati(s, [(0, 0), (12.31, 0), (14.54, -19.86), (2.01, -20.22)], [z1, .5 + .75, 0, 1.25], [(-.06, .3, .1, '#6a6d70'), (.3, .62, .14, '#4c4f53')]); kt(5.35, 5.85, -.12, .64, z1 - .02, z1 + .2, '#4c4f53', 'd.7', .012)
    for a, b in ((2.75, 4.25), (6.7, 8.3)): kt(a, b, -.06, .02, DE, z1, '#4c4f53', 'd.8')
    [(kt(x, x + .7, .5, 1.7, z, z + .7, '#b06a4e', 'd.9'), kt(x - .08, x + .78, 1.7, 1.8, z - .08, z + .78, '#c4beb2', 'd.85')) for x, z in ((3, -6), (8, -14))]; return s
yaz('dk_bescati', bescati)

# ================ şıngıl sundurmalı eski beyaz bina
EI, KIR = 15.38, '#e2e0d9'
def insaat(y):
    s = Yol(y); kt = s.kt; R = random.Random(901); KR = '#6b4a3a'; B_ = '#eceae4'; ac = [(.4, 1.5), (1.5, 2.5), (3.0, 5.4), (5.4, 6.4), (6.9, 9.5), (10.0, 14.8)]
    s.bolge(0, EI, ac, KR, m='d.4', ta='#a9a49a'); [s.karo(a, b, .05, 2.5, KR, R, .2, .0, (.8, 1.2)) for a, b in ((0, .4), (2.5, 3.0), (6.4, 6.9), (9.5, 10.0), (14.8, EI))]
    s.cam(.4, 1.5, 1, B_, .5, yat=(2.0,)); s.kapi(1.5, 2.5, B_, yat=(2.0,)); s.cam(3.0, 5.4, 3, B_, .5, yat=(2.0,)); s.kapi(5.4, 6.4, B_, yat=(2.0,), sag=False); s.cam(6.9, 9.5, 3, B_, .5, yat=(2.0,)); s.cam(10.0, 14.8, 5, B_, .5, yat=(2.0,))
    s.sundurma(-.15, EI + .15, 2.98, 1.55, .42, '#5a4038', R, None); kt(-.17, EI + .17, 2.28, 2.56, 1.52, 1.58, '#efede7', 'd.6', .008); y and [kt(x, x + .008, 2.29, 2.55, 1.58, 1.583, '#b9b6ae', 'd.7') for x in np.arange(0, EI, .13)]
    kt(4.8, 8.9, 3.02, 3.74, 0, .1, '#17181b', 'd.4', .01)
    for x in (.12, 7.6, EI - .12): s.cb((x, .02, 1.46), (x, 2.4, 1.46), .045, '#d9d7d0', 'd.5', 10)
    kt(-.17, -.13, 2.3, 2.95, 0, 1.55, '#e4e1d9', 'd.7'); kt(EI + .13, EI + .17, 2.3, 2.95, 0, 1.55, '#e4e1d9', 'd.7'); return s
yaz('dk_insaat', insaat)
def kirli(s, x0, x1, y0, y1, delik, f, c=KIR, z=.012):  # köşe renkleriyle kir, yosun ve akıntı izleri
    dx, dy = (.24, .21) if s.y else (1.2, 1.0); X = sorted({x0, x1, *np.arange(x0 + dx, x1 - dx * .4, dx), *(q for g in delik for q in g[:2])}); Y = sorted({y0, y1, *np.arange(y0 + dy, y1 - dy * .4, dy), *(q for g in delik for q in g[2:])}); nx = len(X); T_ = renk(c); K_ = renk('#6f6d62')
    def ton(x, h):
        g = f * U + h; k = .5 + .5 * math.sin(x * 1.7 + 2.1 * math.sin(g * .8 + x * .33)) * math.sin(g * 1.3 + x * .6); a = max(0, k - .62) * .75 * 1.25 + .16 * abs(math.sin(x * 9.1 + g * 3.3) * math.sin(x * 5.3 - g * 7.7)); a += max(0, (f - 3) * .16) * max(0, h / U) + (.12 if h < .12 else 0)
        for p, q, u, v in delik: a += .42 * max(0, 1 - (u - h) / .7) * (1 if min(abs(x - p), abs(x - q)) < .25 else .35) if p - .2 < x < q + .2 and h <= u else 0
        return T_ * (1 - min(.62, a)) + K_ * min(.62, a)
    V = [(x, h, z) for h in Y for x in X]; F = [(j * nx + i, j * nx + i + 1, (j + 1) * nx + i + 1, (j + 1) * nx + i) for j in range(len(Y) - 1) for i in range(nx - 1) if not any(p <= (X[i] + X[i + 1]) / 2 <= q and u <= (Y[j] + Y[j + 1]) / 2 <= v for p, q, u, v in delik)]; s.o.ekle(V, F, np.array([ton(x, h) for x, h, _ in V]), 'd.93')
def insaatust(f):
    def yap(y):
        s = Yol(y); kt = s.kt; R = random.Random(910 + f); G = BOS['insaat'][f - 1]; B = G[3]; kirli(s, 0, EI, 0, U, G, f)
        for i, q in enumerate(G[:3]):
            if i == 2 and f == 1: s.kepenk(*q, '#d8cdb4', -.03); kt(q[0] - .05, q[1] + .05, q[3] - .1, q[3] + .12, 0, .14, '#ddd6c4', 'd.6', .012)
            else: s.pvc(*q, 2, KIR, R, ustcam=.42, perde=.8, prf='#8a4a28' if i < 2 and f in (2, 3) else None)
            kt(q[0] - .1, q[1] + .1, q[2] - .11, q[2] - .04, 0, .09, '#a39e92', 'd.9', .01)
        a, b, u, v = B
        if f == 1: s.kenar(a, b, u, v, .12, KIR); [s.kepenk(a + (b - a) * i / 4 + .02, a + (b - a) * (i + 1) / 4 - .02, u, v, '#ecebe6', -.02) for i in range(4)]; kt(a - .08, b + .08, u - .08, u, -.1, .1, '#b5b1a6', 'd.8')
        elif f == 3: s.camli(a, b, u, v, 8, KIR, cam='#16202c')
        else:
            s.acik(a, b, u, v, KIR, R, f == 4, d=1.1); f == 4 and s.rayli(a, b, .05, u, (u + .14, u + .3), 7, '#dfe2e3')
        kt(9.45, EI, -.02, .1, 0, .12, '#c9c6bc', 'd.9', .01); kt(9.45, EI, u - .06, u, 0, .1, '#b5b1a6', 'd.9', .01); f > 1 and kirli(s, 9.5, EI - .05, .1, u - .06, (), f + 1.2, z=.1)
        CN = {1: ((1.85, 1.25, .46, '#d9c6ac'), (9.45, 2.4, .46, '#e6e4de'), (12.7, .3, .42, '#e6e4de')), 2: ((1.85, .75, .42, '#e6e4de'), (9.4, 1.9, .44, '#e6e4de'), (15.1, .35, .4, '#dcd2c0')), 3: ((1.85, .55, .42, '#e6e4de'),), 4: ((9.35, 1.55, .3, '#e6e4de'),)}[f]
        for x, h, r, c in CN: s.canak(x, h, .62, r, c, (-.35, .5, .8), (.05, -.45, -.6))
        s.cb((.3, 0, .03), (.33, U, .03), .012, '#3a3a3a', 'd.8', 4); s.cb((9.25, 0, .03), (9.22, U, .03), .012, '#3a3a3a', 'd.8', 4); s.boru(EI - .08, -.12, U, .1, .04, '#d5d1c7'); return s
    return yap
for f in (1, 2, 3, 4): yaz(f'dk_insaatust{f}', insaatust(f))
def insaatcati(y):  # y = 0: korkuluğun altı
    s = Yol(y); kirli(s, 0, EI, 0, .7, (), 5.5); s.kt(-.05, EI + .05, .68, .76, -.2, .08, '#8d897d', 'd.92', .012)
    for x, r, yon in ((2.0, .36, (-.4, .6, .6)), (9.2, .36, (-.5, .6, .6)), (10.1, .36, (.3, .6, .7))): s.canak(x, 1.35, -.1, r, '#e6e4de', yon, (0, -.62, 0))
    return s
yaz('dk_insaatcati', insaatcati)
bitir()
