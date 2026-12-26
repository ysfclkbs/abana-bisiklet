# Çarşı caddesinin kara tarafındaki sıra; sahibinin fotoğraflarına göre: public/model/karsisira.glb
#   besyan + besek: köşedeki beş katlı gri beyaz binanın caddeye bakan uzun yüzü (kırtasiye, kasap, tüpçü, butik, kafe) | turuncu: turuncu karolu bina | kiremit: kiremit renkli bina
#   blender -b --factory-startup --python araclar/blender/karsisira.py [-- --resim <klasör> [--yalniz a1,b1]]   (--yalniz: yalnızca o parçalar, dosya yazılmaz)
# Üst kat boşlukları oyunla ortaktır: src/cadde.json. Camlar, iç eşyalar ve yazılar src/karsisira.ts içindedir. İşletme, marka ve kişi adı, telefon numarası yoktur.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cephe import *
import json
RESIM = (
    ('a1', ['dk_besyan'], (10, 1.7, 13), (10, 1.4, 0)), ('a2', ['dk_besyanust1'], (10, .5, 13), (10, 1.4, 0)), ('a3', ['dk_besyanust4'], (10, .5, 13), (10, 1.4, 0)),
    ('b1', ['dk_besek'], (5.1, 1.7, 9), (5.1, 1.4, 0)), ('b2', ['dk_besekust3'], (5.1, .5, 9), (5.1, 1.4, 0)), ('b3', ['dk_besekcati'], (16, 7, 16), (5, 0, -5)),
    ('c1', ['dk_turuncu'], (5, 1.7, 9), (5, 1.4, 0)), ('c2', ['dk_turuncuust1'], (5, .5, 9), (5, 1.4, 0)), ('c3', ['dk_turuncuust4', 'dk_turuncucati'], (5, .5, 10), (5, 1.6, 0)),
    ('d1', ['dk_kiremit'], (4.2, 1.7, 9), (4.2, 1.4, 0)), ('d2', ['dk_kiremitust2'], (4.2, .5, 9), (4.2, 1.4, 0)), ('d3', ['dk_kiremitust4', 'dk_kiremitcati'], (4.2, .5, 10), (4.2, 1.6, 0)),
)
yaz, bitir = dosya('karsisira', RESIM); BOS = json.load(open(os.path.join(KOK, 'src', 'cadde.json'), encoding='utf8'))
BG, KG, TAS, ALTIN, AL, BRD, KHV = '#dddbd7', '#55585c', '#cdc8bc', '#a8803c', '#a4a8aa', '#7d2233', '#7a3f28'; DE = .5; bal = (1.0, 2.72); Y0, Y1 = .85, 2.3

# ================ gri beyaz bina, ilk bölüm: köşe balkonu, üç gri şerit, beyaz balkon, iki gri şerit
E1 = 19.96
def besyan(y):
    s = Yol(y); kt = s.kt; R = random.Random(1001); ac = [(2.1, 6.0), (6.6, 8.9), (9.1, 11.2), (11.35, 12.4), (12.75, 13.85), (14.2, 15.35), (15.6, 16.95), (17.2, 19.6)]
    s.bolge(0, E1, ac, TAS, m='d.6')
    for a, b in ((2.1, 6.0), (6.6, 8.9)):  # yaldızlı ince çerçeveli kırtasiye vitrini
        s.pencere(a, b, .2, 2.5, 2, '#26241f', (1.72,)); s.pencere(a + .02, b - .02, .22, 2.48, 2, ALTIN, (1.74,), z=-.05, fit=False); kt(a, b, .04, .2, -.14, -.02, '#8d877a', 'd.7')
    s.cam(9.1, 11.2, 2, AL, .35, yat=(1.95,)); s.kapi(11.35, 12.4, AL); s.kapi(12.75, 13.85, '#e4e4e0'); s.gecit(14.2, 15.35, 1.7, '#e6e4de', '#d5d1c7', kapi='#6b4a36')
    s.karo(15.45, 19.75, 2.5, U, '#24262a', R, .17, .0, (.7, 1.3)); s.karo(16.95, 17.2, .05, 2.5, '#24262a', R, .125, .0, (.7, 1.3)); s.karo(19.6, 19.9, .05, 2.5, '#3a3d41', R, .15, .0, (.8, 1.2)); s.cam(15.6, 16.95, 1, '#c9ccce', .14); s.cam(17.2, 19.6, 2, '#c9ccce', .14)
    s.gaz([(.5, 2.72, .06), (14.1, 2.72, .06)], .026, '#eab82a'); s.gaz([(.5, 2.72, .06), (.5, .06, .06)], .024, '#eab82a'); s.gaz([(15.48, 2.62, .06), (15.48, .06, .06)], .024, '#eab82a'); gazkutu(s, 15.46, .95, .02); s.gaz([(6.3, 2.72, .06), (6.3, 2.0, .06)], .02, '#eab82a')
    kt(1.2, 1.75, .9, 1.6, 0, .24, '#d9d9d5', 'd.5', .015); s.klima(1.25, 1.9); s.boru(14.0, .05, U, .07, .045, '#dcdad4')
    s.tente(9.0, 12.5, 2.88, 1.35, .45, .22, '#b3202c', renkbar='#dcdddd'); kt(12.62, 14.05, 2.3, 2.9, .0, .1, '#e9edf2', 'd.45', .012); kt(17.1, 20.0, 2.42, 3.06, .42, DE + .03, '#efefea', 'd.45', .012)
    # köşede asılı cips ve şeker askıları
    for k, (x, z) in enumerate(((-.05, .75), (.75, .9), (1.5, .75))):
        kt(x - .33, x + .33, .06, 1.9, z - .22, z - .19, '#c22a2a', 'm.45'); [kt(x + e - .02, x + e + .02, .02, 1.95, z - .24, z + .1, '#b5242a', 'm.45') for e in (-.34, .34)]
        [(kt(x - .33, x + .33, .25 + .33 * j, .27 + .33 * j, z - .19, z + .1, '#c22a2a', 'm.45'), [kt(x - .3 + .155 * i, x - .165 + .155 * i, .28 + .33 * j, .5 + .33 * j, z - .1, z + .07, R.choice(('#c4242c', '#e8a52e', '#8a2a24', '#d9692a', '#e8c23a', '#3f8a4a', '#6a3fa0', '#2f6fb0')), 'd.4', .025) for i in range(4)]) for j in range(5)]
    # el arabası ve su damacanaları
    kt(12.5, 12.95, .1, .14, .3, .7, '#26282b', 'm.5'); [s.cb((x, .1, .32), (x, 1.2, .26), .016, '#26282b', 'm.5', 6) for x in (12.55, 12.9)]; s.cb((12.55, 1.2, .26), (12.9, 1.2, .26), .016, '#26282b', 'm.5', 6)
    [s.o.torna([(.0, 0), (.13, 0), (.14, .05), (.14, .3), (.06, .38), (.05, .44), (.0, .44)], '#7fb2d8', 'd.15', 14 if y else 7, 'y', (x, .15 if x < 13 else .03, z)) for x, z in ((12.72, .5), (13.95, .32), (13.98, .64))]; return s
yaz('dk_besyan', besyan)
KOL = [(3.6, 5.1), (6.5, 8.0), (9.4, 10.9), (15.72, 16.78), (17.75, 19.4)]; PEN = [(3.75, 4.95), (6.65, 7.85), (9.55, 10.75), (15.84, 16.66), (17.88, 19.27)]; HAV = (12.0, 12.36, 1.45, 1.86); KOSE, BAL = (-.42, 2.05), (13.35, 15.62)
CER = {1: 'KKKB BB', 2: 'BBB BBK', 3: 'KKK KBB', 4: 'BBB BKK'}  # K: ahşap, B: beyaz; sıra: üç şerit, balkon, iki şerit
def besyanust(f):
    def yap(y):
        s = Yol(y); kt = s.kt; R = random.Random(1010 + f); G = [(*KOSE, *bal), *((a, b, Y0, Y1) for a, b in PEN[:3]), HAV, (*BAL, *bal), *((a, b, Y0, Y1) for a, b in PEN[3:])]; dolu(s, E1, G, DE, BG, x0=-.62)
        for a, b in KOL: s.boya(a, b, 0, U, [g for g in G if a < g[0] < b], KG, .02)
        kt(-.64, 2.2, 0, bal[0], -.0, .06, KG, 'd.85', .01); kt(-.67, -.62, 0, bal[0], -.45, .06, KG, 'd.85', .01); kt(-.64, 2.2, 2.72, U, 0, .03, BG, 'd.85'); c = CER[f].replace(' ', '')
        for (a, b), k in zip(PEN, (c[0], c[1], c[2], c[4], c[5])): s.pvc(a, b, Y0, Y1, 2, KG, R, ustcam=.4, perde=.85, prf=KHV if k == 'K' else None)
        a, b, u, v = HAV; s.pvc(a, b, u, v, 1, BG, R, ustcam=0, perde=0, prf='#8a4a28' if f < 3 else None); a, b = KOSE
        if f in (1, 3): s.pvc(a, b, *bal, 4, KG, R, ustcam=.45 if f == 1 else 0, perde=1)
        elif f == 2:
            s.camli(a, b, *bal, 4, KG, cam='#1c3150'); s.rayli(a + .03, b - .03, .3, 1.0, (1.12, 1.3), 5, '#e4e6e7'); [s.cb((a + .1, 1.34, .16 + .09 * i), (b - .1, 1.34, .16 + .09 * i), .007, '#e9ebec', 'm.4', 4) for i in range(5)]
        else: s.acik(a, b, *bal, '#e9e7e2', R, False, d=.44); s.rayli(a, b, .05, 1.0, (1.16, 1.32), 4, '#e4e6e7')
        a, b = BAL; kt(a - .1, b + .06, .9, 1.0, 0, .05, '#cfccc5', 'd.7', .008)
        if f == 1: [s.kepenk(a + (b - a) * i / 4 + .015, a + (b - a) * (i + 1) / 4 - .015, *bal, '#e9e7e0', -.04, kutu=False) for i in range(4)]
        elif f < 4: s.pvc(a, b, *bal, 5, BG, R, ustcam=.45, perde=.8, prf='#8a4a28' if f == 3 else None)
        else: s.acik(a, b, *bal, '#efede8', R, True, d=1.35)
        if f == 2: s.o.torna([(.0, 0), (.13, 0), (.13, .16), (.1, .17), (.0, .1)], '#2a2c2f', 'd.6', 14 if y else 7, 'z', (4.35, .45, .02))
        for x, h in ((8.7, 1.5), (5.8, 1.2), (11.4, 1.6)): s.o.torna([(.0, 0), (.05, 0), (.05, .08), (.0, .08)], '#c9c6be', 'd.6', 8 if y else 5, 'z', (x, h + .2 * (f % 2), 0))
        s.boru(13.2, 0, U, .06, .045, '#e4e2dc'); s.boru(19.72, 0, U, .06, .045, '#e4e2dc'); f == 1 and [s.kt(x - .02, x + .02, -.03, .01, -DE + .05, 0, '#b5b1a6', 'd.7') for x in (13.2, 19.72)]; s.doku(5.2, 6.4, R, BG, 1); s.doku(8.1, 13, R, BG, 3); return s
    return yap
for f in (1, 2, 3, 4): yaz(f'dk_besyanust{f}', one(besyanust(f), DE))

# ================ gri beyaz bina, ikinci bölüm: kırmızı demir kapı, bordo tenteli kafe; sağda camlı balkonlar
E2 = 10.22
def besek(y):
    s = Yol(y); kt = s.kt; R = random.Random(1101); s.bolge(0, E2, [(.4, 1.75), (2.3, 3.85), (3.85, 4.9), (4.95, 6.05), (6.45, 8.1), (8.1, 9.85)], '#d5d1c7', m='d.6'); KR = '#a3262c'
    kt(.4, 1.75, .04, 2.5, -.14, -.1, KR, 'd.5'); [s.dogra(p, q, .05, 2.5, -.1, -.03, KR) for p, q in ((.4, .47), (1.02, 1.09), (1.68, 1.75))]; [s.dogra(.4, 1.75, h, h + .06, -.1, -.03, KR) for h in (.05, 1.0, 1.95, 2.44)]; kt(.5, 1.0, 1.1, 1.92, -.1, -.09, '#4a3a38', 'd.2'); kt(1.12, 1.66, 1.1, 1.92, -.1, -.09, '#4a3a38', 'd.2'); y and [s.kt(x, x + .012, 2.02, 2.44, -.09, -.05, KR, 'm.5') for x in np.arange(.55, 1.68, .11)]; kt(1.15, 1.4, 1.35, 1.62, -.09, -.08, '#e9e7e0', 'd.7')
    gazkutu(s, .17, .9, .02); s.gaz([(.17, 1.5, .1), (.17, 2.55, .1), (.6, 2.62, .1), (1.9, 2.62, .1)], .024, '#eab82a'); kt(1.75, 2.3, .05, 2.5, -.0, .05, KG, 'd.6', .01); kt(9.85, E2, .05, 2.5, 0, .05, '#6b6e71', 'd.6', .01); y and [s.cb((.3 + .2 * i, 2.5 + .1 * math.sin(i * 2), .04), (.5 + .2 * i, 2.5 + .1 * math.sin(i * 2 + 2), .05), .008, '#2a2c2f', 'd.7', 4) for i in range(8)]
    B_ = '#e6e6e2'; s.cam(2.3, 3.85, 1, B_, .4); s.kepenk(2.36, 3.79, .5, 2.44, '#dfe2e2', -.085, kutu=False); s.cam(3.85, 4.9, 1, B_, .9, yat=(2.05,), pan='#dcdad4'); s.dogra(4.95, 5.02, .05, 2.5, -.11, -.03, '#26282b'); s.dogra(5.98, 6.05, .05, 2.5, -.11, -.03, '#26282b'); s.dogra(4.95, 6.05, 2.42, 2.5, -.11, -.03, '#26282b'); kt(4.98, 5.03, .05, 2.42, -1.0, -.1, '#26282b', 'd.4')
    s.pencere(6.45, 8.1, .75, 2.5, 3, B_, (2.05,)); s.pencere(8.1, 9.85, .75, 2.5, 3, B_, (2.05,)); [kt(a, b, .04, .75, -.14, -.02, '#4c4f53', 'd.6') for a, b in ((6.45, 8.1), (8.1, 9.85))]; kt(4.8, 6.2, -.05, .14, .0, .42, '#c79a4a', 'd.7', .015)
    for a, b, h in ((2.05, 6.6, 2.9), (6.55, 10.3, 2.86)): s.tente(a, b, h, 1.65, .6, .26, BRD, renkbar='#d8d9da'); y and [s.kt(x, x + .05, h - .6 - .255, h - .6 - .02, 1.655, 1.662, '#c98a94', 'd.9') for x in np.arange(a + .05, b - .05, .15)]
    return s
yaz('dk_besek', besek)
KOL2, PEN2, BAL2 = [(.95, 2.85), (4.2, 5.55)], [(1.12, 2.68), (4.37, 5.38)], (7.2, 9.98)
def besekust(f):
    def yap(y):
        s = Yol(y); kt = s.kt; R = random.Random(1110 + f); G = [*((a, b, Y0, Y1) for a, b in PEN2), (*BAL2, *bal)]; dolu(s, E2, G, DE, BG); kt(0, .2, 0, U, 0, .03, KG, 'd.85')
        for a, b in KOL2: s.boya(a, b, 0, U, [g for g in G if a < g[0] < b], KG, .02)
        kt(7.05, E2, 0, bal[0], 0, .06, KG, 'd.85', .01); kt(7.05, E2, 2.72, U, 0, .05, KG, 'd.85'); [kt(p, q, 1.0, 2.72, 0, .03, KG, 'd.85') for p, q in ((7.05, 7.2), (9.98, E2))]; a, b = BAL2
        for i, (p, q) in enumerate(PEN2): s.pvc(p, q, Y0, Y1, 2, KG, R, ustcam=.42 if i == 0 or f < 4 else 0, perde=.95); (i == 0 and f == 2 or i == 1 and f == 2) and [s.kt(p + .1, q - .1, h, h + .02, -.118, -.112, '#dfe6ee', 'd.6') for h in np.arange(1.0, 1.85, .09 if y else .3)]
        if f == 1: s.camli(a, b, *bal, 6, KG, cam='#59646b'); s.pencere(a, b, 1.0, 1.35, 4, '#dfe2e3', z=-.02, fit=False)
        elif f == 2: s.camli(a, b, *bal, 4, KG, cam='#1c3a78', kork=True); s.rayli(a + .03, b - .03, .22, 1.0, (1.14, 1.32), 6, '#e4e6e7')
        elif f == 3:
            s.camli(a, b, *bal, 4, KG, cam='#3a4248'); s.kepenk(8.7, 9.95, 1.02, 2.66, '#e6e4dc', -.03, kutu=False); kt(a - .05, b + .05, 1.02, 1.07, 0, .09, '#d8cfbd', 'd.7', .008); n = 15 if y else 5; w = (b - a + .1) / n
            for i in range(n): x = a - .05 + w * i; s.kt(x + .015, x + w - .015, .84, 1.03, .07, .085, '#ddd3c2', 'd.8', .006); y and s.kt(x + w * .3, x + w * .7, .88, .97, .085, .088, '#8a6a4a', 'd.8')
        else: s.camli(a, b, *bal, 6, KG, cam='#a9b4b8'); s.rayli(a + .03, b - .03, .08, 1.0, (1.12, 1.26), 6, '#e4e6e7')
        s.boru(6.88, 0, U, .07, .05, '#ecebe6'); s.boru(.55, 0, U, .06, .045, '#ecebe6'); f == 2 and s.o.torna([(.0, 0), (.09, 0), (.09, .1), (.0, .06)], '#2a2c2f', 'd.6', 12 if y else 6, 'z', (3.6, .5, 0)); f in (1, 3) and s.kt(9.35, 9.55, 2.75, 2.87, .05, .25, '#e9e9e6', 'd.4', .02)
        s.doku(2.9, 4.1, R, BG, 1); s.doku(5.6, 6.8, R, BG, 1); return s
    return yap
for f in (1, 2, 3, 4): yaz(f'dk_besekust{f}', one(besekust(f), DE))
KAT_ = [(-.06, .3, .1, '#6a6d70'), (.3, .62, .14, '#4c4f53')]
def besekcati(y): s = Yol(y); duzcati(s, [(0, 0), (10.24, 0), (9.66, -12.48), (-.99, -12.51)], [DE + .75, 0, .6, 0], KAT_); [(s.kt(x, x + .7, .5, 1.7, z, z + .7, '#b06a4e', 'd.9'), s.kt(x - .08, x + .78, 1.7, 1.8, z - .08, z + .78, '#c4beb2', 'd.85')) for x, z in ((6, -6),)]; return s
yaz('dk_besekcati', besekcati)

# ================ turuncu karolu bina: yapı malzemecisi ve çiğ köfteci
E3, KRM, TRN, TS = 9.93, '#dcbfa6', '#c4813f', '#8d7c6d'
def turuncu(y):
    s = Yol(y); kt = s.kt; R = random.Random(1201); W = '#ecebe6'; s.bolge(0, E3, [(.5, 3.6), (3.9, 5.0), (5.4, 6.5), (6.5, 7.6), (7.85, 9.15)], '#26282a', m='d.45')
    for a, b in ((0, .5), (3.6, 3.9), (5.0, 5.4)): s.tugla(a, b, .05, 2.5, R, TS, '#b5a898', .02, .11, .2, (.65, 1.3))
    s.cam(.5, 3.6, 2, W, .45, yat=(1.95,)); s.kapi(3.9, 5.0, W, yat=(1.95,)); s.cam(5.4, 6.5, 1, W, .3, yat=(1.85,)); s.kapi(6.5, 7.6, W, yat=(1.85,)); s.cam(7.85, 9.15, 1, W, .3, yat=(1.85,)); kt(9.15, 9.6, .05, 2.5, 0, .03, '#1b1c1f', 'd.4', .008)
    if y: [s.o.torna([(r, 0), (r + .012, 0)], '#e9e7e0', 'd.5', 14, 'z', (9.37, h, .036)) for h, r in ((.5, .1), (.85, .06), (1.2, .12), (1.6, .07), (1.95, .11))]
    kt(.1, 5.3, 2.5, 3.08, 0, .14, '#1c1d20', 'd.4', .012); kt(5.35, 7.35, 2.5, 3.12, 0, .14, '#c4242c', 'd.45', .012); kt(7.4, 9.4, 2.5, 3.12, 0, .14, '#1c1d20', 'd.45', .012)
    kt(9.62, 9.78, 1.95, 2.75, .05, .85, '#c4242c', 'd.45', .015); kt(9.66, 9.74, 2.75, 2.8, 0, .85, '#3a3c3f', 'm.5')  # yola dik asılı kutu tabela
    kt(3.62, 3.88, .05, .75, .1, .4, '#8d9092', 'd.6', .02); kt(.6, 1.6, .02, .3, .2, .6, '#d5d1c7', 'd.7', .01); [kt(.62 + .24 * i, .8 + .24 * i, .3, .62, .25, .5, c, 'd.6', .015) for i, c in enumerate(('#e9e7e0', '#c9482f', '#e9e7e0', '#3b6fae'))]; return s
yaz('dk_turuncu', turuncu)
def turuncuust(f):
    def yap(y):
        s = Yol(y); kt = s.kt; R = random.Random(1210 + f); G = BOS['turuncu'][f - 1]; A_, B_, C_ = G; W, K_ = '#efeee9', '#8a3f28'
        s.boya(0, E3, 0, U, G, KRM, .004)
        if y:  # yatay sıralı küçük cephe karoları, biri ötekinden az farklı
            for r in range(int(U / .1)):
                h = r * .1
                if .76 < h + .05 < 2.36: continue
                ar, u = [], 0
                for g in G:
                    if h + .1 > g[2] and h < g[3]: ar.append((u, g[0])); u = g[1]
                for p, q in (*ar, (u, E3)):  # boşlukların arasında kalan parçalar
                    x = p
                    while x < q - .01: k = q if q - x < 1.3 else x + R.uniform(.45, 1.1); s.o.ekle([(x + .003, h + .005, .009), (k - .003, h + .005, .009), (k - .003, h + .095, .009), (x + .003, h + .095, .009)], [(0, 1, 2, 3)], renk(KRM) * R.uniform(.95, 1.04), 'd.55'); x = k
        for a, b in ((.0, A_[0]), (A_[1], B_[0]), (B_[1], C_[0]), (C_[1], E3)):  # pencere aralarındaki turuncu karolar
            if b - a < .06: continue
            nx, ny = (max(1, round((b - a) / .16)), 10) if y else (1, 1); dx, dy = (b - a) / nx, 1.6 / ny; s.boya(a, b, .76, 2.36, (), renk(TRN) * .8, .012); [s.o.ekle([(a + i * dx + .005, .76 + j * dy + .005, .018), (a + (i + 1) * dx - .005, .76 + j * dy + .005, .018), (a + (i + 1) * dx - .005, .76 + (j + 1) * dy - .005, .018), (a + i * dx + .005, .76 + (j + 1) * dy - .005, .018)], [(0, 1, 2, 3)], renk(TRN) * R.uniform(.8, 1.2), 'd.4') for i in range(nx) for j in range(ny)]
        s.boya(0, E3, 2.36, 2.5, (), KRM, .02); s.boya(0, E3, .66, .76, [(g[0], g[1], .6, .8) for g in G if g[2] < .6], KRM, .02)
        a, b, u, v = A_
        if f == 4: s.acik(a, b, u, v, KRM, R, False, d=1.1); s.pvc(a, a + .95, u, v, 1, KRM, R, ustcam=0, perde=0); y and [s.cb((a + 1, v - .25 - .05 * i, -.25 - .15 * i), (b, v - .25 - .05 * i, -.25 - .15 * i), .006, '#8d9092', 'd.6', 4) for i in range(3)]
        elif f == 2: s.pvc(a, b, u, v, 4, KRM, R, ustcam=.45, perde=.9); s.kepenk(a + .03, a + (b - a) * .42, u + .06, v - .06, '#eceae4', -.05, kutu=False)
        else: s.pvc(a, b, u, v, 4, KRM, R, ustcam=.45 if f == 3 else 0, perde=.8, prf=K_ if f == 3 else W)
        s.pvc(*B_, 3, KRM, R, ustcam=.45, perde=1, prf=K_ if f == 3 else W); a, b, u, v = C_
        if f == 4: s.acik(a, b, u, v, KRM, R, False, d=1.1); s.rayli(a, b, .02, u, (u + .16,), 4, '#dfe2e3'); [s.cb((a + .1, u + .55 + .1 * i, -.2 - .2 * i), (b - .1, u + .55 + .1 * i, -.2 - .2 * i), .006, '#8d9092', 'd.6', 4) for i in range(2)]
        elif f == 1: s.pvc(a, b, u, v, 3, KRM, R, ustcam=0, perde=1); kt(a - .04, b + .04, u + .02, u + .78, .05, .07, '#a9b8bc', 'd.15'); [kt(p - .02, p + .02, u, u + .84, .04, .09, '#b9bdbf', 'm.4') for p in np.linspace(a, b, 5)]; kt(a - .06, b + .06, u + .8, u + .85, .03, .1, '#c9ccce', 'm.4', .008); kt(a - .08, b + .08, u - .1, u, 0, .14, '#cbb49c', 'd.8', .01)
        else: s.camli(a, b, u, v, 4, KRM, cam='#8d999e' if f == 2 else '#39444c')
        if f == 3: s.kepenk(a + .55, b - .1, u + .1, v - .1, '#cfdbe2', -.068, kutu=False)
        f == 1 and (s.klima(3.95, .95), s.kt(3.4, 4.5, .84, .9, .0, .4, '#8d9092', 'm.5')); s.y and [s.cb((q, h, .02), (q + 1.6, h - .03, .02), .006, '#5a4a3f', 'd.8', 4) for q, h in ((4.2, .32), (6.0, .3))]; return s
    return yap
for f in (1, 2, 3, 4): yaz(f'dk_turuncuust{f}', turuncuust(f))
def eskisacak(ad, P, pay, c, yu, s0=.02):
    def yap(y):  # eskimiş, yosunlu beton saçak
        s = Yol(y); R = random.Random(len(ad)); duzcati(s, P, pay, [(-.05, yu + .06, .0, c)], '#cfc6b8', '#857f74', yu); [s.kt(x, x + R.uniform(.05, .2), yu * R.uniform(0, .4), yu + .062, pay[0], pay[0] + .008, renk(c) * R.uniform(.6, .85), 'd.95') for x in np.arange(.1, P[1][0] - .2, .24 if y else 1.2)]; s.kt(2.6, 3.4, yu, yu + 1.2, -6, -5.2, '#b06a4e', 'd.9'); s.kt(2.5, 3.5, yu + 1.2, yu + 1.3, -6.1, -5.1, '#c4beb2', 'd.85'); return s
    yaz(ad, yap)
eskisacak('dk_turuncucati', [(0, 0), (9.95, 0), (9.5, -12.51), (-.64, -12.47)], [.75, 0, .4, 0], '#8f897d', .3)

# ================ kiremit renkli bina: apartman girişi ve yapı market
E4, KRT, BTN = 8.4, '#a5685a', '#b3a898'
def kiremit(y):
    s = Yol(y); kt = s.kt; R = random.Random(1301); s.bolge(0, E4, [(.15, 1.4), (2.7, 4.3), (4.4, 5.6), (5.85, 8.1)], '#c9c4ac', m='d.7'); s.gecit(.15, 1.4, 2.0, '#c98a5c', '#c9c4b8', '#e9d5b5', '#5a3d2e'); kt(1.4, 2.7, .05, .9, 0, .015, '#86a86a', 'd.6'); s.gaz([(1.72, 2.6, .06), (1.72, .06, .06)], .024, '#eab82a'); gazkutu(s, 1.72, .95, .02); kt(0, 2.65, 2.5, U, -.0, .02, '#a5685a', 'd.8')
    G_ = '#8d9092'; s.cam(2.7, 4.3, 1, G_, .4, yat=(2.0,)); s.dogra(4.4, 4.46, .05, 2.5, -.11, -.03, G_); s.dogra(5.54, 5.6, .05, 2.5, -.11, -.03, G_); s.dogra(4.4, 5.6, 2.42, 2.5, -.11, -.03, G_); kt(4.42, 4.47, .05, 2.42, -.95, -.1, G_, 'd.4'); s.cam(5.85, 8.1, 2, G_, .4, yat=(2.0,)); kt(8.1, E4, .05, 2.5, 0, .03, '#6b6e70', 'd.6')
    s.tente(2.55, 8.75, 2.9, 1.5, .42, .06, '#7d2a35', renkbar='#dcdddd'); e = 1.5; n = 21 if y else 7; [kt(2.55 + 6.2 * i / n, 2.55 + 6.2 * (i + 1) / n, 2.16, 2.43, e, e + .012, ('#b3343c', '#efece6')[i % 2], 'd.9') for i in range(n)]
    kt(1.5, 2.6, 2.42, 3.02, .02, .1, '#4f93cf', 'd.45', .01); kt(2.02, 2.68, .75, 2.2, .5, .54, '#4f93cf', 'd.45', .01); [s.cb((x, .02, .52), (x, .8, .52), .014, '#8d9092', 'm.5', 5) for x in (2.08, 2.62)]
    # kapı önündeki mallar: teller, yeşil sandalye, saksılar, yangın tüpü
    [s.o.torna([(.26 + .05 * math.cos(q), .05 * math.sin(q)) for q in np.linspace(0, 6.283, 7)[:-1]][::-1], '#c9ccce', 'm.45', 18 if y else 8, 'y', (3.1, .08 + .1 * i, .65), True) for i in range(5)]
    for i in range(3): kt(3.65, 4.1, .02 + .06 * i, .07 + .06 * i, .4, 1.0, R.choice(('#e9e7e0', '#c9c4b8')), 'd.7', .01)
    [s.o.torna([(.0, 0), (.08, 0), (.085, .04), (.085, .4), (.03, .5), (.0, .5)], '#c4242c', 'd.35', 12 if y else 6, 'y', (x, .02, .4)) for x in (4.0, 5.75)]; kt(6.2, 6.65, .4, .44, .5, .95, '#4fae3f', 'd.4', .012); kt(6.2, 6.65, .44, .85, .48, .52, '#4fae3f', 'd.4', .015); [kt(x, x + .04, .02, .4, z, z + .04, '#4fae3f', 'd.4') for x in (6.21, 6.6) for z in (.5, .9)]
    [s.saksi(x, z, R, c, y=.02, cicek=k) for x, z, c, k in ((6.95, .45, '#a5583a', '#d85a8a'), (7.3, .5, '#efece4', '#e8d04a'), (7.65, .42, '#a5583a', '#c4433f'), (8.0, .5, '#6d7075', '#efe9f0'))]; [s.cb((7.0 + .12 * i, .02, .16), (7.02 + .12 * i, 1.5, .06), .013, ('#c9a36a', '#b5463a')[i % 2], 'd.6', 5) for i in range(5)]; return s
yaz('dk_kiremit', kiremit)
def kiremitust(f):
    def yap(y):
        s = Yol(y); kt = s.kt; R = random.Random(1310 + f); G = BOS['kiremit'][f - 1]; A_, B_ = G; W = '#efeee9'
        for a, b in ((0, A_[0] - .12), (A_[1] + .12, B_[0] - .12), (B_[1] + .12, E4)): s.boya(a, b, 0, U, (), KRT, .03)
        for g in G: s.boya(g[0] - .12, g[1] + .12, 0, U, (g,), BTN, .012, False)
        a, b, u, v = A_
        if f in (1, 4): s.pvc(a, b, u, v, 3 if f == 1 else 4, BTN, R, ustcam=.42, perde=.95, prf=W)
        elif f == 2: s.pvc(a, b, u, v, 3, BTN, R, ustcam=0, perde=.9, prf=W); [s.kepenk(a + (b - a) * i / 3 + .02, a + (b - a) * (i + 1) / 3 - .02, v - .62, v, '#e4e1d6', -.03, kutu=False) for i in range(3)]
        else: s.kepenk(a, b, u, v, '#e6e4de', -.02)
        kt(a - .08, b + .08, v, v + .1, 0, .08, '#d5cdbf', 'd.7', .01); a, b, u, v = B_
        if f == 1: s.acik(a, b, u, v, '#e9e6df', R, False, d=.9); s.kepenk(a + .02, a + (b - a) * .55, u + .02, v, '#eae8e2', -.08, kutu=False); s.rayli(a, b, .05, u - .02, (u + .15, u + .3), 4, '#d9dcdd')
        elif f == 2: s.pvc(a, b, u, v, 3, BTN, R, ustcam=0, perde=.3, prf='#7a4a34'); [s.kepenk(a + (b - a) * i / 3 + .02, a + (b - a) * (i + 1) / 3 - .02, v - (.95, .8, .8)[i], v, '#dcd6c8', -.03, kutu=False) for i in range(3)]; kt(a - .06, b + .06, u - .12, u + .16, 0, .06, '#e4dfd3', 'd.8', .01)
        elif f == 3:
            [s.kepenk(a + (b - a) * i / 2 + .015, a + (b - a) * (i + 1) / 2 - .015, u, v, '#dcd7ca', -.02, kutu=False) for i in range(2)]; n = 14 if y else 5; w = (b - a) / n; kt(a - .05, b + .05, u + .04, u + .08, 0, .08, '#e9e6dd', 'd.7'); [kt(a + w * i + .015, a + w * (i + 1) - .015, u - .13, u + .05, .055, .07, ('#e9e6dd', '#8d8578')[i % 2], 'd.8', .005) for i in range(n)]
        else: s.pvc(a, b, u, v, 3, BTN, R, ustcam=0, perde=.4, prf=W); s.rayli(a, b, .05, u - .02, (u + .14, u + .28), 4, '#d9dcdd')
        s.doku(.2, 1.4, R, KRT, 2); s.doku(4.2, 5.4, R, KRT, 2); return s
    return yap
for f in (1, 2, 3, 4): yaz(f'dk_kiremitust{f}', kiremitust(f))
eskisacak('dk_kiremitcati', [(0, 0), (8.42, 0), (8.54, -12.49), (-.39, -12.51)], [.62, .3, .4, 0], '#6f6054', .24)
bitir()
