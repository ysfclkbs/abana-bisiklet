# Çelikbaş'ın sol yanı ve karşısı, sahibinin iki fotoğrafına göre: public/model/cadde.glb
#   blender -b --factory-startup --python araclar/blender/cadde.py [-- --resim <klasör> [--yalniz e1,e2]]   (--yalniz: yalnızca o parçalar, dosya yazılmaz)
# Üst kat boşlukları oyunla ortaktır: src/cadde.json. Camlar, iç eşyalar ve yazılar src/cadde.ts içindedir.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cephe import *
temiz(); obs = []; AZ = sys.argv[-1].split(',') if '--yalniz' in sys.argv else None
RESIM = (
        ('e1', ['dk_bufe'], (8, 1.7, 13), (8, 2, 0)), ('e2', ['dk_bufe'], (13.6, 1.7, 5.5), (12.4, 1.9, 0)), ('e3', ['dk_yufka'], (7, 1.7, 12), (7.2, 2, 0)), ('e4', ['dk_karsi'], (6, 1.7, 11), (6, 2, 0)), ('e5', ['dk_karsi'], (19.6, 1.7, 12), (19.8, 2, 0)), ('e6', ['dk_karsiust1'], (13, 1.5, 21), (13.5, 1.5, 0)), ('e7', ['dk_yufkaust1'], (7, 1.4, 12), (7.2, 1.5, 0)), ('e8', ['dk_ebis'], (.5, .9, 2.6), (0, .5, 0)), ('e9', ['dk_dondurma'], (1.2, 1.4, 2.8), (0, .5, 0)),
        ('h1', ['dk_hali'], (7.5, 1.7, 13), (7.5, 1.6, 0)), ('h2', ['dk_haliust1'], (6, .5, 13), (7.5, 1.3, 0)), ('h3', ['dk_haliust3'], (6, .5, 13), (7.5, 1.3, 0)), ('h4', ['dk_haliust4'], (12, -1, 7), (11.5, 1.4, 0)), ('s1', ['dk_sari'], (9, 1.7, 15), (8.75, 1.6, 0)), ('s2', ['dk_sariust1'], (9, .5, 14), (8.75, 1.3, 0)), ('s3', ['dk_sariust2'], (13, 0, 8), (12.5, 1.3, 0)), ('s4', ['dk_icecek'], (.8, 1.5, 2.8), (0, 1, 0)), ('y1', ['dk_yan'], (12.5, 1.7, 20), (12.5, 1.6, 0)), ('y2', ['dk_yanust2'], (12.5, .5, 20), (12.5, 1.3, 0)), ('y3', ['dk_arka'], (12.5, 1.7, 20), (12.5, 1.6, 0)))
def yaz(ad, f, golge=.35):
    if AZ and not any(e in AZ and ad in l for e, l, *_ in RESIM): return
    for y in (True, False): obs.append(parca(ad + ('' if y else '_u'), f(y).o, golge, .65, 18 if y else 9, keskin=35))
import json; BOS = json.load(open(os.path.join(KOK, 'src', 'cadde.json'), encoding='utf8')); PVC, ALU, KOYU = '#f1f0eb', '#b4b8ba', '#3b4045'
class Kat(Cep):
    def kenar(s, a, b, y0, y1, d, c):  # duvar kalınlığı: boşluğun dört iç yüzü
        for P in (((a, y0), (a, y1)), ((a, y1), (b, y1)), ((b, y1), (b, y0)), ((b, y0), (a, y0))): (p, q), (u, v) = P; s.o.ekle([(p, q, 0), (u, v, 0), (u, v, -d), (p, q, -d)], [(0, 1, 2, 3)], renk(c) * (.95 if q == v == y0 else .78), 'd.9')
    def perde(s, a, b, y0, y1, z, c='#ddd8cb'):
        X = np.linspace(a, b, max(3, int((b - a) / .05)) if s.y else 2); s.o.ekle([(x, h, z + .008 * math.sin(i * 1.9) if s.y else z) for i, x in enumerate(X) for h in (y0, y1)], [(i * 2, i * 2 + 2, i * 2 + 3, i * 2 + 1) for i in range(len(X) - 1)], c, 'd.92')
    def pvc(s, a, b, y0, y1, n, duvar, R, ustcam=.42, cerceve=None, perde=.8, prf=None):
        """Duvara gömülü PVC pencere: üstte küçük camlar, tül perde, mermer denizlik; cerceve: çevresindeki koyu söve"""
        PVC_ = prf or PVC; d = .15; s.kenar(a, b, y0, y1, d, duvar); s.kt(a, b, y0, y1, -d - .03, -d + .01, '#222c33', 'd.06'); w = (b - a) / n
        for i in range(n + 1): x = a + w * i; e = 0 if i == 0 else -.065 if i == n else -.0325; s.dogra(x + e, x + e + .065, y0, y1, -d + .01, -.07, PVC_)
        for u in (y0, y1 - .065, *((y1 - ustcam,) if ustcam else ())): s.dogra(a, b, u, u + .055, -d + .01, -.072, PVC_)
        for i in range(n):
            p, q = a + w * i + .04, a + w * (i + 1) - .04; t = y1 - (ustcam or .06)
            if s.y and i % 2: [s.kt(*k, -.09, -.06, PVC_, 'd.45', .005) for k in ((p, p + .05, y0 + .06, t - .005), (q - .05, q, y0 + .06, t - .005), (p, q, y0 + .06, y0 + .11), (p, q, t - .055, t - .005))]; s.kt(q - .035, q - .015, (y0 + t) / 2 - .06, (y0 + t) / 2 + .06, -.06, -.035, '#dcdbd5', 'd.4', .004)
            if R.random() < perde: s.perde(p + .01, q - .01, y0 + .06, y1 - .065, -d + .024, renk('#ddd8cb') * R.uniform(.85, 1.05))
        s.kt(a - .07, b + .07, y0 - .055, y0 + .003, -.08, .06, '#c9c4b8', 'd.55', .008)
        if cerceve: [s.kt(*k, -.01, .035, cerceve, 'd.7', .006) for k in ((a - .17, a, y0 - .17, y1 + .17), (b, b + .17, y0 - .17, y1 + .17), (a, b, y1, y1 + .17), (a, b, y0 - .17, y0 - .05))]
    def camli(s, a, b, y0, y1, n, duvar, cam='#141b22', pur='d.06', kork=False, stor=None):
        """Katlanır camla kapatılmış balkon: ince alüminyum çıtalar, alt ve üst ray"""
        d = .1; s.kenar(a, b, y0, y1, d, duvar); w = (b - a) / n
        for i in range(n): s.kt(a + w * i, a + w * (i + 1), y0, y1, -d - .02, -d + .02 + (.004 * (i % 2)), renk(stor) * (.96 + .06 * (i % 2)) if stor else renk(cam) * (.85 + .3 * ((i * 5) % 3) / 2), 'd.6' if stor else pur)
        for i in range(n + 1): x = min(b - .012, max(a + .012, a + w * i)); s.kt(x - .012, x + .012, y0, y1, -d, -.055, '#a9adaf' if not stor else '#d5d4cd', 'm.4' if not stor else 'd.5')
        for u in (y0, y1 - .07): s.dogra(a, b, u, u + .07, -d, -.03, '#c4c7c8', 'm.45')
        if stor and s.y: [s.kt(a, b, h, h + .008, -d + .02, -.07, '#cfcdc4', 'd.6') for h in np.arange(y0 + .12, y1 - .08, .09)]
        s.kt(a - .04, b + .04, y0 - .05, y0 + .003, -.08, .05, '#c2bdb1', 'd.6', .008); kork and s.korkuluk(a, b, y0)
    def korkuluk(s, a, b, y0, h=.2):
        for u in (.02, h): s.cb((a, y0 + u, .045), (b, y0 + u, .045), .014, '#e9e9e6', 'm.4')
        for i in range(max(2, int((b - a) / (.42 if s.y else 1.2))) + 1): x = a + (b - a) * i / max(2, int((b - a) / (.42 if s.y else 1.2))); s.cb((x, y0 - .02, .045), (x, y0 + h, .045), .011, '#e9e9e6', 'm.4', 6)
    def acik(s, a, b, y0, y1, duvar, R, kapi=True, renkk='#5b3324', d=1.15):
        """İçeri çekilmiş açık balkon: arkada pencere ve kapı"""
        c = renk(duvar) * .92; s.kt(a, b, -.02, .04, -d, -.1, '#b5afa3', 'd.8'); s.kt(a, b, y1, y1 + .04, -d, -.0, c * .85, 'd.9'); s.kt(a - .04, a, 0, y1, -d, 0, c * .85, 'd.9'); s.kt(b, b + .04, 0, y1, -d, 0, c * .8, 'd.9'); s.kt(a, b, .04, y1, -d - .05, -d, c, 'd.9')
        s.o.ekle([(a, 0, -.12), (b, 0, -.12), (b, y0, -.12), (a, y0, -.12)], [(3, 2, 1, 0)], c * .8, 'd.9'); s.kt(a - .02, b + .02, y0 - .05, y0 + .01, -.14, .04, '#c2bdb1', 'd.6', .008)
        k = b - 1.05 if kapi else b - .2; p, q = a + .2, k - .15; q - p > .5 and (s.kt(p, q, .9, y1 - .15, -d, -d + .02, '#222c33', 'd.06'), [s.dogra(x, x + .06, .9, y1 - .15, -d + .01, -d + .06, PVC) for x in np.linspace(p, q - .06, max(2, round((q - p) / .65) + 1))], [s.dogra(p, q, u, u + .06, -d + .01, -d + .058, PVC) for u in (.9, y1 - .62, y1 - .21)], s.perde(p + .06, q - .06, .96, y1 - .21, -d + .03))
        if kapi: s.kt(k, k + .85, .04, 2.15, -d, -d + .05, renkk, 'd.5', .008); s.kt(k + .15, k + .7, 1.1, 2.0, -d + .05, -d + .056, '#26313a', 'd.08'); s.mandal(k + .08, 1.05, -d + .05)
    def gaz(s, P, r=.022, c='#d9a920'): s.o.tup(P, r, c, 'd.4', 8 if s.y else 4)
    def sayac(s, x, y, z=0, c='#e0b32a'): s.kt(x - .2, x + .2, y, y + .55, z, z + .2, c, 'd.45', .015); s.y and (s.kt(x - .17, x + .17, y + .03, y + .52, z + .2, z + .207, renk(c) * .94, 'd.45', .006), s.kt(x + .1, x + .13, y + .24, y + .31, z + .2, z + .22, '#3a3a3a', 'd.5'))
    def seri(s, a, b, y0, y1, z, c, adim=.075, m='d.45'):  # düşey oluklu saç kaplama
        s.kt(a, b, y0, y1, z - .05, z, c, m); s.y and [s.kt(x, x + adim * .5, y0, y1, z, z + .016, renk(c) * 1.05, m, .005) for x in np.arange(a + .01, b - adim * .5, adim)]
    def doku(s, a, b, R, c, n=4):  # sıva üzerinde yağmur izleri yerine ince çatlak ve tamir şeritleri
        if s.y: [s.kt(x, x + R.uniform(.006, .012), h, h + R.uniform(.3, .8), -.005, .0025, renk(c) * R.uniform(.72, .82), 'd.95') for x, h in ((R.uniform(a, b), R.uniform(.0, .5)) for _ in range(n))]

# ---------------- büfe, temsilcilik, apartman geçidi, boş dükkân
SIVA = '#d9c9ac'
def bufe(y):
    s = Kat(y); kt = s.kt; EN, D0, K, AN = 15.6, -.14, SIVA, '#353b42'; BR = '#4a4844'
    kt(0, EN, 2.45, U, D0, 0, K); kt(0, 10.4, -.6, .3, D0, .0, '#aaa294'); kt(10.4, EN, -.6, .1, D0, .0, '#aaa294')
    for a, b in ((0, .4), (3.9, 4.25), (5.25, 5.42), (7.0, 7.32), (8.12, 8.32), (10.2, 10.5), (14.95, EN)): kt(a, b, 0, 2.45, D0, .0, K)
    # boş dükkân: geniş cam ve kapı, kat silmesi
    s.pencere(.4, 3.9, .3, 2.45, 3, BR, (1.95,)); s.denizlik(.38, 3.92, .28, '#b9b2a4'); s.perde(.5, 1.45, .36, 1.95, -.2, '#cfc9ba'); s.pencere(4.25, 5.25, .06, 2.45, 2, BR, (1.95,)); s.mandal(4.79, 1.1, -.028); s.esik(4.25, 5.25); kt(0, 8.0, 2.86, 2.95, 0, .06, renk(K) * .9, 'd.85', .01); kt(3.86, 4.29, 2.38, 2.46, 0, .03, renk(K) * .92, 'd.8', .006)
    # geçit: iki yan duvar, tavan, dipte demir kapı
    for a, b in ((5.38, 5.42), (7.0, 7.04)): kt(a, b, 0, 2.45, -1.9, D0, '#d9d5cb')
    kt(5.42, 7.0, 2.42, 2.46, -1.9, 0, '#b9b3a6'); kt(5.42, 7.0, -.1, .08, -1.9, .02, '#9c968a', 'd.7'); kt(5.42, 7.0, 0, 2.45, -1.95, -1.9, '#c9c4b8'); kt(5.62, 6.8, .08, 2.15, -1.9, -1.86, '#3a2d26', 'd.45', .008)
    for a in (5.68, 6.24): kt(a, a + .5, 1.0, 2.05, -1.86, -1.855, '#1d252b', 'd.1'); [s.cb((a + .1 * i, 1.0, -1.84), (a + .1 * i, 2.05, -1.84), .008, '#191512', 'm.5', 5) for i in range(1, 5)]; kt(a, a + .5, .2, .9, -1.86, -1.845, '#4b3b32', 'd.45', .01)
    kt(5.42, 5.45, 1.25, 1.6, -.9, -.65, '#c9ccce', 'm.35', .006)
    # temsilcilik: kapı, iki camlı vitrin (bayrak ve kırmızı zemin oyunda), ışıklı tabela
    s.pencere(7.32, 8.12, .06, 2.45, 1, BR, (1.95,)); kt(7.38, 8.06, .12, .5, -.09, -.05, BR, 'd.5', .006); s.kol(7.45, .9, 1.35, -.028); s.esik(7.32, 8.12); s.pencere(8.32, 10.2, .3, 2.45, 2, BR); s.denizlik(8.3, 10.22, .28, '#d9d5ca'); s.tabela(7.86, 10.3, 2.2, 2.86, .2, '#e4e6e6', 0, '#c4c8ca')
    s.sayac(10.36, 1.2, .0, '#d8bd6a'); s.gaz([(10.36, 1.75, .06), (10.36, 2.92, .06), (7.2, 2.92, .06), (7.2, 2.6, .06)]); s.gaz([(10.36, 1.2, .06), (10.36, .1, .06)]); s.boru(7.16, .06, 2.85, .07, .045, '#cfc8ba')
    # büfe: koyu gri saç kaplama, kepenk kutusu, sarı tabela kasası
    kt(10.5, 14.95, 2.3, 2.45, D0, .02, AN, 'd.5'); [kt(a, b, .02, 2.45, D0, .1, AN, 'd.5', .01) for a, b in ((10.5, 10.64), (14.81, 14.95))]; s.seri(10.64, 13.02, .02, .78, .03, '#3f464e'); s.seri(13.02, 13.42, .02, 2.32, .03, '#3f464e'); kt(10.64, 14.81, 2.13, 2.36, .02, .046, '#30363c', 'd.5')
    s.o.levha([(0, 2.36), (.3, 2.36), (.36, 2.46), (.36, 2.68), (.28, 2.78), (0, 2.78)], 10.42, 15.03, '#30363c', 'd.45'); y and [kt(10.64, 14.81, h, h + .004, .1, .106, '#23282d', 'd.6') for h in (2.31, 2.34)]
    for i in range(7 if y else 1): kt(10.66, 14.79, 2.13 + i * .035 if y else 2.13, 2.16 + i * .035 if y else 2.36, .045, .062 + .004 * (i % 2), '#3a4148', 'd.45', .004)
    s.dogra(10.64, 13.02, .76, .86, -.06, .07, '#c6c9ca', 'm.45'); s.dogra(12.94, 13.02, .8, 2.16, -.06, .06, '#c6c9ca', 'm.45'); s.dogra(10.64, 10.7, .8, 2.16, -.06, .06, '#8d9296', 'm.45'); [kt(x - .009, x + .009, .86, 2.16, -.02, .02, '#d5d8d9', 'm.35') for x in (11.07, 11.45, 11.83, 12.21, 12.59)]; kt(10.7, 12.94, .86, 1.38, -.012, .0, '#a9adaf', 'd.6')
    kt(13.42, 13.48, .06, 2.16, -.1, .04, '#17191c', 'm.5', .006); s.dogra(13.98, 14.04, .06, 2.16, -.1, .04, '#17191c', 'm.5'); kt(13.48, 13.98, .06, .62, -.05, -.02, '#1b1d20', 'd.4', .006); kt(13.48, 13.98, .62, 1.2, -.05, -.03, '#8f9396', 'd.6'); s.dogra(13.48, 13.98, 2.1, 2.16, -.1, .04, '#17191c', 'm.5'); kt(13.42, 14.81, .02, .08, -.16, .1, '#b9bdbf', 'm.45', .008)
    kt(13.6, 14.62, -.1, .2, .12, .46, '#8b8478', 'd.8', .012); y and [kt(13.59, 14.63, .2, .212, .13 + i * .11, .225 + i * .11, '#9a9285', 'd.75', .004) for i in range(3)]
    q = Kat(y); q.kt(-2.15, 2.15, -.44, .44, -.1, .06, '#1a1c1f', 'd.45', .012); [q.kt(*p, .04, .085, '#17191b', 'd.4', .006) for p in ((-2.16, 2.16, .4, .45), (-2.16, 2.16, -.45, -.4), (-2.16, -2.11, -.44, .44), (2.11, 2.16, -.44, .44))]; s.o.birles(q.o, don('x', .06), A(12.7, 3.24, .24)); [kt(x - .02, x + .02, 3.5, 3.55, 0, .2, '#1a1c1f', 'm.5') for x in (11.2, 14.2)]
    s.o.birles(Orgu().torna([(.0, 0), (.045, .01), (.05, .06), (.0, .1)], '#e9e9e6', 'd.4', 12 if y else 5, 'z'), np.eye(3), A(10.45, 2.55, .36))
    s.boru(15.1, .06, 2.85, .07, .05, '#6f6877'); s.o.tup(egri([(15.1, 2.84, .07), (15.12, 2.95, .1), (15.4, 3.0, .1), (15.5, 3.15, .08), (15.5, 3.75, .07)], 12 if y else 5), .05, '#d9d4c8', 'd.5', 12 if y else 5)
    if y:  # yanındaki beyaz karolar
        for i in range(8): kt(15.2, 15.56, .08 + i * .3, .37 + i * .3, 0, .014, renk('#ddd7c8') * (.96 + .02 * (i % 3)), 'd.25', .003)
    s.boru(.12, .06, 2.95, .07, .05, '#b7b0a2'); return s
yaz('dk_bufe', bufe)
def bufeust(f):
    def yap(y):
        s = Kat(y); R = random.Random(70 + f); G = BOS['bufe'][f - 1]; K = SIVA
        for i, (a, b, u, v) in enumerate(G):
            if (f, i) in ((1, 0), (2, 2)): s.camli(a, b, u, v, 6 if f == 1 else 4, K)
            else: s.pvc(a, b, u, v, 3 if b - a > 1.8 else 2, K, R)
        s.doku(.3, 15.2, R, K, 9); s.kt(4.1, 4.14, 0, 2.95, 0, .012, renk(K) * .86, 'd.9'); s.cb((15.5, 0, .07), (15.5, 2.95, .07), .05, '#d9d4c8', 'd.5', 12); [s.kt(15.43, 15.57, h, h + .03, 0, .13, '#a9adb0', 'm.4', .004) for h in (.7, 2.2)]; s.cb((.12, 0, .07), (.12, 2.95, .07), .05, '#b7b0a2', 'd.5', 12); return s
    return yap
for f in (1, 2): yaz(f'dk_bufeust{f}', bufeust(f))

# ---------------- bitişikteki gri bina: inşaatçı, yufkacı, bordo tenteli dükkân
GRI2 = '#a8a59d'
def yufka(y):
    s = Kat(y); kt = s.kt; EN, D0, K, BR = 14.4, -.14, GRI2, '#4a4844'; KH = '#3d2f28'; kt(0, EN, 2.45, U, D0, 0, K); kt(0, EN, -.6, .06, D0, .0, '#8f8b82')
    for a, b in ((0, .35), (1.65, 2.0), (6.2, 7.5), (9.4, 9.85), (13.95, EN)): kt(a, b, 0, 2.45, D0, 0, K)
    # apartman kapısı
    s.pencere(.35, 1.65, .06, 2.45, 2, '#5a4032', (2.02,)); [kt(a, a + .5, .14, .9, -.1, -.04, '#6b4c3b', 'd.45', .01) for a in (.43, 1.06)]; s.kol(1.07, .95, 1.3, -.02, '#c8a44e'); s.esik(.35, 1.65)
    # inşaatçı: koyu ahşap görünümlü çerçeve, siyah tabela
    [kt(a, b, 0, 2.3, D0, .05, KH, 'd.5', .008) for a, b in ((2.0, 2.3), (4.15, 4.3), (5.05, 5.2), (5.95, 6.2))]; kt(2.3, 4.15, 0, .34, D0, .04, KH, 'd.5', .008); s.pencere(2.3, 4.15, .34, 2.3, 1, '#2b2320'); s.pencere(4.3, 5.05, .06, 2.3, 1, '#2b2320', (2.0,)); s.pencere(5.2, 5.95, .06, 2.3, 1, '#2b2320'); s.kol(4.4, .9, 1.35, -.028); s.esik(4.3, 5.05); s.tabela(1.98, 6.25, 2.26, 2.9, .16, '#2a201c', 0, '#3a2c26')
    s.sayac(6.52, 1.15, 0, '#e2b91e'); s.gaz([(6.52, 1.7, .06), (6.52, 2.93, .06), (9.7, 2.93, .06)])
    kt(6.85, 7.5, .06, 2.3, 0, .012, '#c9c7d3', 'd.8')
    # yufkacı: beyaz doğrama, öne asılı levha
    s.pencere(7.5, 8.55, .5, 2.4, 1, '#e4e3de', (1.95,)); kt(7.5, 8.55, .06, .5, D0, 0, K); s.denizlik(7.48, 8.57, .48); s.pencere(8.55, 9.4, .06, 2.4, 1, '#e4e3de', (1.95,)); kt(8.61, 9.34, .12, .8, -.09, -.05, '#e9e8e3', 'd.45', .006); s.mandal(8.68, 1.08, -.028); s.esik(8.55, 9.4)
    s.tabela(6.9, 9.3, 2.44, 2.84, .3, '#dfe0df', 0, '#8f9599'); [s.o.tup([(x, 2.95, .02), (x, 2.96, .2), (x, 2.84, .22)], .012, '#2b2d2f', 'm.5', 6 if y else 3) for x in (7.2, 9.0)]
    # bordo tenteli dükkân
    s.pencere(9.85, 10.8, .06, 2.4, 1, BR, (1.95,)); s.kol(9.97, .9, 1.35, -.028); s.esik(9.85, 10.8); s.pencere(10.8, 13.95, .36, 2.4, 3, BR, (1.95,)); kt(10.8, 13.95, .06, .36, D0, .0, K); s.denizlik(10.78, 13.97, .33, '#b3ada0'); s.tente(9.75, 14.1, 2.84, .85, .22, .2, '#6b2430', renkbar='#e6e3dc'); s.boru(14.27, .06, 2.95, .07, .05, '#8f8a80'); return s
yaz('dk_yufka', yufka)
def yufkaust(f):
    def yap(y):
        s = Kat(y); kt = s.kt; R = random.Random(90 + f); K = GRI2; A_, P1, P2, B_ = BOS['yufka'][f - 1]
        s.camli(*A_, 6, K, '#5f7f9c' if f == 2 else '#2b353d', 'd.05'); s.pvc(*P1, 2, K, R, perde=.6); s.pvc(*P2, 2, K, R, perde=.6)
        if f == 1: s.acik(*B_, K, R, renkk='#5b2a22')
        else: s.camli(*B_, 7, K, stor='#e2e0d8')
        for a, b in ((.2, 3.8), (10.1, 13.9)): kt(a, b, .02, .05, 0, .02, renk(K) * .8, 'd.9'); [kt(x - .012, x + .012, 0, 2.95, 0, .014, renk(K) * .82, 'd.9') for x in (a, b)]; kt(a, b, 2.7, 2.73, 0, .02, renk(K) * .8, 'd.9')
        for x in (6.35, 6.75): s.o.birles(Orgu().torna([(.0, 0), (.05, .0), (.05, .02), (.03, .03), (.03, .12), (.0, .12)], '#6f7376', 'm.5', 10 if y else 4, 'z'), don('x', .5), A(x, 2.1, 0))
        s.doku(4, 10, R, K, 7); s.cb((14.27, 0, .07), (14.27, 2.95, .07), .05, '#8f8a80', 'd.5', 12); return s
    return yap
for f in (1, 2, 3): yaz(f'dk_yufkaust{f}', yufkaust(f))

# ---------------- karşı bina: teknoloji mağazası, mavi tenteli dükkân, makyaj stüdyosu, mor tenteli kafe
GRI3, FUME, BORDO = '#b7b7b3', '#44484d', '#7b3f42'
def karsi(y):
    s = Kat(y); kt = s.kt; EN, D0, K = 27.5, -.14, FUME; kt(0, EN, 2.5, U, D0, 0, K); kt(0, EN, -.6, .1, D0, .0, '#6d6f70')
    for a, b in ((0, .9), (6.5, 7.45), (11.2, 11.75), (15.05, 15.7), (18.25, 18.7), (20.9, 21.45), (24.15, 24.5), (27.15, EN)): kt(a, b, 0, 2.5, D0, .02, K, 'd.7', .006)
    # teknoloji mağazası
    def al(a, b, y0, n, yat=(2.1,)): s.pencere(a, b, y0, 2.5, n, ALU, yat)
    al(.9, 6.5, .16, 3); al(7.45, 10.25, .16, 2); kt(.88, 6.52, .06, .16, D0, .05, '#c9ccce', 'm.45', .008); kt(7.43, 10.27, .06, .16, D0, .05, '#c9ccce', 'm.45', .008); s.dogra(10.25, 10.32, .06, 2.5, -.1, 0, ALU, 'm.45'); s.dogra(11.14, 11.2, .06, 2.5, -.1, 0, ALU, 'm.45'); s.dogra(10.25, 11.2, 2.08, 2.14, -.1, 0, ALU, 'm.45'); s.esik(10.3, 11.2)
    q = Kat(y); [q.dogra(*p, -.02, .02, '#7d8285', 'm.45') for p in ((0, .06, 0, 2.0), (.76, .82, 0, 2.0), (.06, .76, 0, .08), (.06, .76, 1.93, 2.0))]; q.kol(.7, .85, 1.25, .02); s.o.birles(q.o, don('y', 1.2), A(10.33, .08, -.1))
    TK = '#363b42'; [s.tente(a, b, 2.96, 1.25, .34, .26, TK, renkbar='#e9e9e6') for a, b in ((.05, 7.15), (7.22, 11.62))]; [kt(a, b, 2.61, 2.64, 1.252, 1.262, '#eceae4', 'd.5') for a, b in ((.05, 7.15), (7.22, 11.62))]
    for i in range(15 if y else 5): h = 3.02 + i * (.05 if y else .15); kt(2.9, 9.7, h, h + (.03 if y else .1), .2, .235, renk('#5a3a2a') * (.92 + .08 * (i % 3)), 'd.6', .004)
    [kt(x - .02, x + .02, 2.98, 3.8, .1, .2, '#2b2624', 'm.55') for x in (3.0, 4.6, 6.3, 8.0, 9.6)]; [kt(x - .015, x + .015, h, h + .03, 0, .12, '#2b2624', 'm.55') for x in (3.0, 4.6, 6.3, 8.0, 9.6) for h in (3.15, 3.6)]
    s.boru(7.3, .06, 2.95, .09, .05, '#5d6166'); kt(6.95, 7.2, 1.45, 1.75, .02, .12, '#d9d8d2', 'd.45', .015); kt(11.35, 11.6, 1.5, 1.85, .02, .12, '#d9d8d2', 'd.45', .015)
    # mavi tenteli dükkân
    al(11.75, 12.85, .1, 1, ()); al(13.95, 15.05, .1, 1, ()); al(12.85, 13.95, .06, 1, (2.12,)); s.dogra(12.93, 13.87, .12, .2, -.09, -.02, ALU, 'm.45'); s.kol(13.78, .8, 1.5, -.02); s.esik(12.85, 13.95); s.tente(11.68, 15.2, 2.86, .8, .24, .2, '#2d68b8', renkbar='#e9e9e6')
    s.boru(15.28, .06, 2.95, .09, .05, '#d5d3cc'); s.sayac(15.48, 1.75, .02); s.gaz([(15.48, 2.3, .08), (15.48, 2.93, .08)]); s.gaz([(11.7, 2.93, .08), (21.2, 2.93, .08), (21.2, 1.95, .08)]); s.gaz([(21.2, 2.93, .08), (27.2, 2.93, .08)]); s.sayac(21.17, 1.42, .02)
    # makyaj stüdyosu
    al(15.7, 18.25, .1, 2, (2.1,)); al(18.7, 20.2, .1, 1, (2.1,)); s.pencere(20.2, 20.9, .06, 2.5, 1, ALU, (2.1,)); kt(20.27, 20.83, .1, 2.08, -.08, -.045, '#8d5f35', 'd.5', .008); s.mandal(20.34, 1.08, -.045); s.esik(20.2, 20.9); s.tabela(17.35, 19.75, 2.14, 2.7, .14, '#24272b', 0, '#3a3e43')
    # mor tenteli kafe: kutu biçimli bombeli tenteler
    al(21.45, 24.15, .3, 3, ()); al(24.5, 27.15, .3, 3, ()); kt(21.45, 24.15, .06, .3, D0, .01, K, 'd.7'); kt(24.5, 27.15, .06, .3, D0, .01, K, 'd.7'); s.kol(22.45, .9, 1.35, -.02); MOR = '#7f1f4c'
    for a, b in ((21.35, 24.28), (24.36, 27.4)):
        pr = [(.03, 2.9), (.45, 2.84), (.8, 2.66), (.98, 2.36), (1.0, 2.1)] if y else [(.03, 2.9), (.8, 2.66), (1.0, 2.1)]; n = 6 if y else 1; X = np.linspace(a, b, n + 1); s.o.ekle([(x, h - (.012 if 0 < i < n else 0), z) for i, x in enumerate(X) for z, h in pr], [(i * len(pr) + j, i * len(pr) + j + 1, (i + 1) * len(pr) + j + 1, (i + 1) * len(pr) + j) for i in range(n) for j in range(len(pr) - 1)], MOR, 'd.85')
        for x in (a, b): s.o.ekle([(x, 2.1, .03)] + [(x, h, z) for z, h in pr], [tuple(range(len(pr) + 1))], renk(MOR) * .85, 'd.85')
        s.cb((a, 2.1, 1.0), (b, 2.1, 1.0), .016, '#d9d9d6', 'm.4'); [s.cb((x, 2.1, .03), (x, 2.1, 1.0), .014, '#d9d9d6', 'm.4') for x in (a, b)]; y and [s.o.tup([(x, h + .004, z) for z, h in pr], .008, renk(MOR) * .7, 'd.8', 5) for x in X]
    return s
yaz('dk_karsi', karsi)
def karsiust(f):
    def yap(y):
        s = Kat(y); kt = s.kt; R = random.Random(110 + f); K = GRI3; a, b, c, d, e, g, h = BOS['karsi'][f - 1]
        s.pvc(*a, 5, K, R, cerceve='#55595e'); s.pvc(*c, 5, K, R); s.pvc(*e, 4, K, R); s.pvc(*h, 4, K, R, cerceve='#6a6d70', perde=.4)
        if f == 1: s.acik(*b, K, R); s.klima(10.1, .98)
        else: s.camli(*b, 6, K)
        if f < 3: s.acik(*g, K, R, kapi=f == 2); f == 2 and s.korkuluk(g[0], g[1], g[2], .24)
        else: s.camli(*g, 5, K, kork=True)
        # bordo bölüm: koyu kenarlar, baklava biçimli beyaz kafes
        x0, x1, y0, y1 = d; s.camli(*d, 5, BORDO, '#10161c', kork=True); [kt(p, q, 0, 2.95, 0, .05, FUME, 'd.75') for p, q in ((x0 - .27, x0 - .002), (x1 + .002, x1 + .27))]; kt(x0, x1, 0, y0 - .05, 0, .03, BORDO, 'd.85'); kt(x0, x1, y1, 2.95, 0, .03, BORDO, 'd.85')
        m, n = (x0 + x1) / 2, .36; q = Orgu(); [q.kutu((u, v, 0), (p, t, .03), '#e9e7e1', 'd.6', .004 if y else 0) for u, v, p, t in ((0, .19, .42, .045), (0, -.19, .42, .045), (.19, 0, .045, .42), (-.19, 0, .045, .42), *(((k, 0, .02, .36) for k in (-.1, 0, .1)) if y else ()), *(((0, k, .36, .02) for k in (-.1, 0, .1)) if y else ()))]; s.o.birles(q, np.diag([.82, 1.18, 1]) @ don('z', pi / 4), A(m, n, .05))
        if f == 1: s.klima(m - .75, .02); s.o.tup(egri([(m - .4, .1, .2), (m - .3, -.15, .15), (m - .75, -.35, .1), (m - .8, -.7, .1)], 10 if y else 4), .02, '#e6e4dd', 'd.6', 6)
        # balkonların altındaki koyu dikdörtgen süsler
        kt(8.15, 9.95, .22, .72, 0, .014, '#8b8c86', 'd.85', .004); kt(22.35, 23.65, .22, .7, 0, .014, '#5b5f63', 'd.85', .004)
        for x in (7.25, 15.3, 24.4): s.cb((x, 0, .09), (x, 2.95, .09), .052, '#dddbd4', 'd.45', 12); [kt(x - .065, x + .065, u, u + .03, 0, .15, '#a9adb0', 'm.4', .004) for u in (.6, 2.1)]
        # köşe taşları
        N = 8 if y else 1; [kt(p, q, 2.95 * i / N + .01, 2.95 * (i + 1) / N - .01, 0, .045, renk('#e3e3df') * (.97 + .03 * (i % 2)), 'd.8', .012) for i in range(N) for p, q in ((.0, .3), (27.2, EN3))]; kt(0, EN3, 2.9, 2.95, 0, .02, renk(K) * .85, 'd.9'); s.doku(.5, 27, R, K, 8); return s
    EN3 = 27.5; return yap
for f in (1, 2, 3): yaz(f'dk_karsiust{f}', karsiust(f))

# ---------------- halıcı ile şarküterinin olduğu bina: çıkmalı kiremit rengi balkonlar, baklava süsler, mavi doğramalar
PEMBE, KIREMIT = '#f1ddd0', '#d08663'
def bayrakk(s, x, y, G, z, dik=False):  # ay yıldızlı bayrak, (x, y) sol alt köşe; dik: ay yukarıda asılı
    q = Orgu(); W = 1.5 * G; m = 22 if s.y else 9; q.kutu((W / 2, G / 2, 0), (W, G, .012), '#c8102e', 'd.8'); X, Y = G * .42, G / 2; t0, f0 = .5645, .7323
    P = []
    for i in range(m + 1): t, f = t0 + (2 * pi - 2 * t0) * i / m, f0 + (2 * pi - 2 * f0) * i / m; P += [(X + G * .25 * math.cos(t), Y + G * .25 * math.sin(t), .008), (X + G * (.0625 + .2 * math.cos(f)), Y + G * .2 * math.sin(f), .008)]
    q.ekle(P, [(i * 2, i * 2 + 2, i * 2 + 3, i * 2 + 1) for i in range(m)], '#f6f4f0', 'd.8'); c = (X + G * .35, Y, .008); L = [(c[0] + G * (.048 if i % 2 else .125) * math.cos(pi + i * pi / 5), Y + G * (.048 if i % 2 else .125) * math.sin(pi + i * pi / 5), .008) for i in range(10)]
    q.ekle([c] + L, [(0, 1 + i, 1 + (i + 1) % 10) for i in range(10)], '#f6f4f0', 'd.8'); s.o.birles(q, don('z', -pi / 2) if dik else np.eye(3), A(x, y + (W if dik else 0), z))
class Cikma(Kat):
    """Yanları kırık, öne çıkan balkon; plan soldan sağa dört köşe"""
    def plan(s, a, b, i=0.): e, k = 1.05 - i, .34; return [(a + i, 0), (a + k + i * .8, e), (b - k - i * .8, e), (b - i, 0)]
    def serit(s, P, y0, y1, c, m='d.85', ters=False):
        for (p, u), (q, v) in zip(P, P[1:]): F = [(p, y0, u), (q, y0, v), (q, y1, v), (p, y1, u)]; s.o.ekle(F, [(3, 2, 1, 0) if ters else (0, 1, 2, 3)], c, m)
    def kapak(s, P, y, c, m='d.85', alt=False): n = len(P); s.o.ekle([(x, y, z) for x, z in P], [tuple(range(n))[::-1] if alt else tuple(range(n))], c, m)
    def halka(s, D_, I_, y, c, m='d.85'):  # iki plan arasındaki üst yüz
        s.o.ekle([(x, y, z) for x, z in D_ + I_], [(i, i + 1, 5 + i, 4 + i) for i in range(3)], c, m)
    def baklava(s, x, y, z, h=.3):
        q = Orgu(); k = .004 if s.y else 0; [q.kutu((u, v, 0), (p, t, .03), '#efece6', 'd.6', k) for u, v, p, t in ((0, h * .62, h * 1.32, .04), (0, -h * .62, h * 1.32, .04), (h * .62, 0, .04, h * 1.32), (-h * .62, 0, .04, h * 1.32))]
        if s.y:
            [q.torna([(r - .013, -.012), (r - .013, .012), (r + .013, .012), (r + .013, -.012)], '#efece6', 'd.6', 12, 'z', (u, v, 0)) for u, v, r in ((h * .28, h * .28, .065), (-h * .28, h * .28, .065), (h * .28, -h * .28, .065), (-h * .28, -h * .28, .065), (0, 0, .05))]; [q.kutu((0, 0, 0), p, '#efece6', 'd.6') for p in ((h * 1.24, .02, .02), (.02, h * 1.24, .02))]
        s.o.birles(q, np.diag([.92, 1.02, 1]) @ don('z', pi / 4), A(x, y, z))
    def korkulukluk(s, a, b, camli_, R):  # duvarın altındaki dolu korkuluk, ortasında çentik
        D_, I_ = s.plan(a, b), s.plan(a, b, .13); m, w, c = (a + b) / 2, min(1.0, (b - a) * .2), renk(KIREMIT); u0, u1, un = -.38, .8, .5; (l, e), (r, _) = D_[1], D_[2]; ei = I_[1][1]
        s.serit([D_[0], D_[1], (m - w, e)], u0, u1, c); s.serit([(m + w, e), D_[2], D_[3]], u0, u1, c); s.serit([(m - w, e), (m + w, e)], u0, un, c); s.serit([I_[0], I_[1], (m - w, ei)], 0, u1, renk(PEMBE) * .95, 'd.9', True); s.serit([(m + w, ei), I_[2], I_[3]], 0, u1, renk(PEMBE) * .95, 'd.9', True); s.serit([(m - w, ei), (m + w, ei)], 0, un, renk(PEMBE) * .95, 'd.9', True)
        for A0, B0 in ((D_[:2] + [(m - w, e)], I_[:2] + [(m - w, ei)]), ([(m + w, e)] + D_[2:], [(m + w, ei)] + I_[2:])): s.o.ekle([(x, u1, z) for x, z in A0 + B0], [(0, 1, 4, 3), (1, 2, 5, 4)], c * .95, 'd.8')
        s.kt(m - w, m + w, un - .02, un, ei, e, c * .95, 'd.8'); [s.kt(x - .004, x + .004, un, u1, ei, e, c * .9, 'd.85') for x in (m - w, m + w)]
        s.kapak(D_, u0, renk(PEMBE) * .92, alt=True); s.kapak(I_, .02, '#a9a196'); s.baklava(m, .08, e + .012, .27)
        if s.y: [s.serit([(x, z + .004) for x, z in D_], h, h + .012, c * .84) for h in (.77,)]
        if camli_: s.kt(m - w, m + w, un, u1, ei + .03, ei + .05, '#7f95ab', 'd.08'); [s.dogra(x - .025, x + .025, un, u1, ei + .02, ei + .08, PVC) for x in (m - w + .025, m, m + w - .025)]; [s.dogra(m - w, m + w, h, h + .045, ei + .02, ei + .08, PVC) for h in (un, u1 - .045)]
        else:
            DK = '#24211f'; [s.cb((m - w, h, e - .04), (m + w, h, e - .04), .011, DK, 'm.55') for h in (un + .05, u1 - .01)]; [s.cb((x, un, e - .04), (x, u1 - .01, e - .04), .007, DK, 'm.55', 5) for x in np.linspace(m - w + .06, m + w - .06, 13 if s.y else 4)]
            if s.y: [s.o.torna([(.045, -.006), (.06, -.006), (.06, .006), (.045, .006)], DK, 'm.55', 12, 'z', (x, un + .15, e - .04)) for x in np.linspace(m - w + .2, m + w - .2, 5)]
    def cambalkon(s, a, b, n, cam, R, cita='#b4b8ba', pur='d.06', kalin=.012, ust=2.57):
        P = s.plan(a, b, .06); (l, e), (r, _) = P[1], P[2]; y0, y1 = .8, ust; w = (r - l) / n; c = renk(cam)
        for i in range(n): x0, x1 = l + w * i, l + w * (i + 1); s.o.ekle([(x0, y0, e), (x1, y0, e), (x1, y1, e), (x0, y1, e)], [(0, 1, 2, 3)], c * R.uniform(.72, 1.3), pur)
        for p, q in ((P[0], P[1]), (P[2], P[3])):
            k = 2
            for i in range(k): (x0, z0), (x1, z1) = [(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t) for t in (i / k, (i + 1) / k)]; s.o.ekle([(x0, y0, z0), (x1, y0, z1), (x1, y1, z1), (x0, y1, z0)], [(0, 1, 2, 3)], c * R.uniform(.7, 1.1), pur); s.cb((x1, y0, z1), (x1, y1, z1), kalin * 1.2, cita, 'm.4', 5)
            [s.cb((p[0], h, p[1]), (q[0], h, q[1]), .03, cita, 'm.45', 6) for h in (y0 + .02, y1 - .03)]
        for i in range(n + 1): x = l + w * i; s.kt(x - kalin, x + kalin, y0, y1, e - .02, e + .016, cita, 'm.4')
        for h in (y0, y1 - .06): s.dogra(l, r, h, h + .06, e - .04, e + .03, cita, 'm.45')
        if kalin > .02: s.dogra(l, r, y1 - .5, y1 - .45, e - .03, e + .02, cita, 'm.45')
    def ic(s, a, b, kapi, p0, p1, c, R):  # açık balkonun arkasındaki duvar: beyaz sıva, kapı, pencere
        s.kt(a + .02, b - .02, .02, 2.57, 0, .014, '#ece8e0', 'd.9'); [s.kt(*k, .014, .06, c, 'd.5', .006) for k in ((kapi, kapi + .07, .04, 2.16), (kapi + .75, kapi + .82, .04, 2.16), (kapi, kapi + .82, 2.09, 2.16), (kapi, kapi + .82, .04, .7), (kapi, kapi + .82, 1.62, 1.68))]; s.kt(kapi + .07, kapi + .75, .7, 2.1, .014, .024, '#c8c4ba', 'd.3'); s.mandal(kapi + .11, 1.05, .06)
        n = max(2, round((p1 - p0) / .6)); s.kt(p0, p1, .85, 2.16, .014, .022, '#27323a', 'd.06'); s.perde(p0 + .05, p1 - .05, .9, 2.12, .042, '#d9d3c4'); [s.dogra(x - .03, x + .03, .85, 2.16, .02, .07, c) for x in np.linspace(p0 + .03, p1 - .03, n + 1)]; [s.dogra(p0, p1, h, h + .06, .02, .07, c) for h in (.85, 1.72, 2.1)]; s.kt(p0 - .05, p1 + .05, .79, .85, .0, .11, '#cbc6ba', 'd.6', .008)
    def tac(s, a, b):  # en üst balkonun üstündeki kiremit rengi bant
        D_ = s.plan(a, b); s.serit(D_, 2.55, 2.93, KIREMIT); s.kapak(D_, 2.55, renk(PEMBE) * .92, alt=True); s.kapak(D_, 2.93, '#8d8378'); s.serit([(x, z + .02) for x, z in D_], 2.89, 2.94, renk('#7b5a4c')); s.baklava((a + b) / 2, 2.74, D_[1][1] + .012, .2)
def hali(y):
    s = Kat(y); kt = s.kt; EN, D0, K, MV = 15.0, -.14, PEMBE, '#1f4fb0'; kt(0, EN, 2.45, U, D0, 0, K); kt(0, EN, -.6, .3, D0, .012, '#cfc4ba', 'd.9')
    for a, b in ((0, .15), (3.0, 3.3), (4.7, 4.95), (6.15, 6.4), (8.75, 9.3), (14.88, EN)): kt(a, b, 0, 2.45, D0, 0, K)
    # şarküteri: beyaz doğramalı iki camlı bölüm
    BZ = '#e9e8e3'; s.pencere(.15, 2.15, .3, 2.45, 2, BZ); s.pencere(2.15, 3.0, .06, 2.45, 1, BZ, (2.05,)); kt(2.21, 2.94, .12, .5, -.09, -.05, BZ, 'd.45', .006); s.kol(2.27, .9, 1.35, -.028); s.esik(2.15, 3.0); s.pencere(3.3, 4.7, .3, 2.45, 1, BZ); s.denizlik(.13, 2.15, .27, '#d9d3c8'); s.denizlik(3.28, 4.72, .27, '#d9d3c8')
    # apartman girişi: iki basamak, koyu ahşap kapı, sayaç dolabı ve sarı gaz hattı
    for a, b in ((4.91, 4.95), (6.15, 6.19)): kt(a, b, 0, 2.45, -1.3, D0, '#d8cdc4')
    kt(4.95, 6.15, 2.42, 2.46, -1.3, 0, '#cfc5bb'); kt(4.95, 6.15, 0, 2.45, -1.35, -1.3, '#cfc5bb'); [kt(4.95, 6.15, -.4, .17 * i, -1.3, .28 - .3 * i, '#a9a399', 'd.7', .01) for i in (1, 2)]; kt(5.05, 6.05, .34, 2.35, -1.3, -1.25, '#40201c', 'd.4', .01); [kt(x, x + .4, u, v, -1.25, -1.235, '#55302a', 'd.4', .012) for x in (5.12, 5.58) for u, v in ((.45, 1.2), (1.32, 2.2))]; s.kol(5.52, 1.1, 1.55, -1.25, '#c8a44e')
    s.sayac(6.02, 1.25, .0, '#e6b41e'); s.gaz([(6.02, 1.8, .07), (6.02, 2.5, .07), (6.3, 2.5, .07), (6.3, 2.86, .07)]); s.gaz([(6.1, 1.25, .07), (6.1, .12, .07), (6.27, .12, .07)]); kt(5.9, 6.22, .0, .42, .02, .2, '#c9cac6', 'd.5', .012); y and [kt(5.94, 6.18, .1 + i * .06, .125 + i * .06, .2, .206, '#a3a5a2', 'd.6') for i in range(4)]
    # halıcı: canlı mavi doğrama
    s.pencere(6.4, 8.75, .3, 2.45, 2, MV, (2.02,)); s.denizlik(6.36, 8.79, .25, MV); kt(6.4, 8.75, .06, .3, D0, .0, K)
    s.pencere(9.3, 10.55, .12, 2.45, 2, MV, (2.02,)); s.pencere(10.55, 11.95, .06, 2.45, 1, MV, (2.02,)); s.dogra(10.66, 11.84, .1, .24, -.1, -.02, MV); [s.dogra(x, x + .07, .1, 2.02, -.1, -.02, MV) for x in (10.63, 11.8)]; s.dogra(10.63, 11.87, .98, 1.06, -.1, -.01, '#c8352b'); s.kol(11.72, .85, 1.35, -.02, '#d9dbdc'); s.esik(10.55, 11.95); s.pencere(11.95, 14.88, .12, 2.45, 2, MV, (2.02,)); kt(9.3, 10.55, .02, .12, D0, .02, '#2a5bb8', 'd.5', .006); kt(11.95, 14.88, .02, .12, D0, .02, '#2a5bb8', 'd.5', .006); kt(10.5, 12.0, -.4, .05, .0, .42, '#b3ada2', 'd.75', .012)
    kt(8.95, 9.12, 1.45, 1.68, 0, .02, '#5b2f36', 'd.5', .004); s.boru(9.02, 1.9, 2.9, .06, .03, '#77706a'); s.o.tup([(0.1, 2.9, .03), (6.2, 2.88, .03), (9.0, 2.9, .03), (14.9, 2.87, .03)], .012, '#3b3a3a', 'd.7', 5 if y else 3); return s
yaz('dk_hali', hali)
def haliust(f):
    def yap(y):
        s = Cikma(y); kt = s.kt; R = random.Random(130 + f); K = PEMBE; P1, P2 = BOS['hali'][f - 1]; KH = '#6b2f24' if f == 1 else None; CR = '#f3f0ea'
        for i, (a, b, u, v) in enumerate((P1, P2)):
            s.pvc(a, b, u, v, 2, K, R, cerceve=CR, perde=.75, prf=KH)
            if (f, i) == (3, 0): kt(a + .02, b - .02, u + .55, v, -.06, -.03, '#eceae4', 'd.6'); s.y and [kt(a + .02, b - .02, h, h + .006, -.03, -.026, '#cfccc4', 'd.6') for h in np.arange(u + .58, v, .05)]; kt(a - .02, b + .02, v - .02, v + .16, -.03, .1, '#f1efea', 'd.5', .012)
        L, S_ = (.05, 3.75), (9.35, 14.95)
        s.korkulukluk(*L, f == 3, R); s.korkulukluk(*S_, f != 1, R)
        if f == 1: s.cambalkon(*L, 5, '#aeb9bd', R, '#eeede8', 'd.12', .03)
        elif f == 2: s.cambalkon(*L, 7, '#d6d0c3', R, '#dedbd2', 'd.85', .008)
        else: s.ic(*L, .5, 1.75, 3.2, '#5d3b2c', R)
        if f == 3:  # kaldırılmış beyaz tente
            s.o.ekle([(.35, 2.5, .3), (3.45, 2.5, .3), (3.62, 2.12, 1.32), (.18, 2.12, 1.32)], [(0, 3, 2, 1), (0, 1, 2, 3)], '#e9e7e0', 'd.9'); s.cb((.18, 2.12, 1.32), (3.62, 2.12, 1.32), .02, '#d9d9d6', 'm.4')
        if f == 1: s.ic(*S_, 10.0, 11.35, 13.1, '#7a3a28', R); s.cb((13.9, 2.3, .02), (13.9, 2.25, .2), .03, '#2a2a2b', 'd.5')
        else: s.cambalkon(*S_, 8, ('#2a3557', '#26304f', '#3a4664')[f - 2], R, '#c4c8ca')
        if f == 4: s.tac(*L); s.tac(*S_)
        if f == 3: bayrakk(s, 6.38, .15, .52, .02)
        for x, h in ((6.65, 2.3), (6.95, 1.1)): kt(x, x + .12, h, h + .12, 0, .012, '#8f8a84', 'd.7', .004)
        if f in (2, 3): s.o.birles(Orgu().torna([(.0, 0), (.045, .0), (.055, .16), (.0, .17)], '#2a2b2d', 'd.5', 10 if y else 4, 'z'), don('x', .5), A(8.95, 2.1, .02)); s.o.tup(egri([(8.95, 2.1, .03), (9.05, 1.5, .02), (8.98, .7, .02), (9.02, .0, .02)], 8 if y else 3), .008, '#d6d2ca', 'd.7', 4)
        s.doku(4, 9, R, K, 5); return s
    return yap
for f in (1, 2, 3, 4): yaz(f'dk_haliust{f}', haliust(f))

# ---------------- yan sokağın köşesindeki sarı bina: bordo panolu balkonlar, Fransız pencereler, köşe taşları
SARI, KAPLAMA, KREM2 = '#f3e4a0', '#b9aa99', '#f7efe0'
def sari(y):
    s = Kat(y); kt = s.kt; EN, D0, K, FR, H0 = 17.5, -.14, KAPLAMA, '#3a3a3d', .36; kt(0, EN, 2.45, U, D0, 0, K); kt(0, EN, -.6, .02, D0, .0, '#857d73')
    SU = ((0, .35), (2.75, 3.15), (5.4, 5.85), (7.45, 7.8), (9.1, 9.5), (12.65, 13.1), (17.05, EN))
    for a, b in SU: kt(a, b, 0, 2.45, D0, .07, K, 'd.45', .01); y and [kt(a, b, h, h + .008, .07, .0715, renk(K) * .6, 'd.7') for h in (.85, 1.7)]
    for i in range(14 if y else 1): n = 14 if y else 1; kt(EN * i / n + .004, EN * (i + 1) / n - .004, 2.45, 2.93, 0, .1, renk('#c2b8ac') * (.97 + .03 * (i % 2)), 'd.42', .008)
    kt(0, EN, 2.93, 2.97, 0, .12, '#9b9084', 'd.5')
    # sol dükkân: boydan camlar
    for a, b, n in ((.35, 2.75, 2), (3.15, 5.4, 2), (7.8, 9.1, 1)): s.pencere(a, b, .3, 2.45, n, FR, (2.0,)); kt(a, b, 0, .3, D0, .0, renk(K) * .9, 'd.6'); s.denizlik(a - .02, b + .02, .27, '#8f867b')
    # apartman girişi: içeri çekik kapı, basamaklar, paslanmaz tırabzan, üstte yazısız mermer levha
    for a, b in ((5.81, 5.85), (7.45, 7.49)): kt(a, b, 0, 2.45, -1.4, D0, '#c9b89f')
    kt(5.85, 7.45, 2.42, 2.46, -1.4, 0, '#cfc4b2'); kt(5.85, 7.45, 0, 2.45, -1.45, -1.4, '#c9b89f'); kt(6.0, 7.3, H0, 2.3, -1.4, -1.35, '#a98a66', 'd.45', .01); [kt(x, x + .5, u, v, -1.35, -1.335, '#b99a75', 'd.45', .012) for x in (6.09, 6.71) for u, v in ((H0 + .1, 1.15), (1.27, 2.2))]; s.kol(6.62, 1.1, 1.55, -1.35)
    [kt(5.85, 7.45, -.5, .18 * i, -1.4, .7 - .35 * i, '#b7ada0', 'd.6', .01) for i in (1, 2)]; kt(5.95, 7.35, 2.46, 2.92, .1, .13, '#ddd6cb', 'd.3', .01); y and [kt(6.0 + p, 6.0 + p + .02, 2.52, 2.86, .13, .134, '#b0a08f', 'd.4') for p in (0, 1.26)]
    def tirabzan(x, c, m='m.3'): s.o.tup([(x, 0 - .1, .72), (x, 1.0, .72), (x, 1.3, .0)], .018, c, m, 8 if y else 4); s.cb((x, .55, .72), (x, .85, .0), .011, c, m, 6); s.cb((x, .3, .36), (x, 1.15, .36), .011, c, m, 6)
    [tirabzan(x, '#d3d6d8') for x in (5.92, 7.38)]
    # orta dükkân: koyu basamak, siyah korkuluk, kapı
    s.pencere(9.5, 10.3, H0, 2.45, 1, FR, (2.05,)); s.pencere(10.3, 11.75, H0, 2.45, 2, FR, (2.05,)); s.kol(10.98, 1.05, 1.5, -.02); s.dogra(10.36, 11.69, 1.15, 1.22, -.1, -.01, '#c8352b'); s.pencere(11.75, 12.65, H0, 2.45, 1, FR, (2.05,)); kt(9.5, 12.65, 0, H0, D0, .0, '#5f6062', 'd.6')
    [kt(9.95, 12.1, -.5, .18 * i, 0, 1.1 - .32 * i, '#67686a', 'd.7', .01) for i in (1, 2)]; [tirabzan(x, '#1f2022', 'm.5') for x in (10.0, 12.05)]; [s.cb((9.55, h, .75), (10.0, h, .72), .014, '#1f2022', 'm.5') for h in (.55, 1.0)]; s.cb((9.55, -.1, .75), (9.55, 1.0, .75), .018, '#1f2022', 'm.5')
    # köşe dükkân: çıkma kapı kasası, taş basamaklar
    s.pencere(13.1, 14.25, .3, 2.45, 1, FR); s.pencere(15.75, 17.05, .3, 2.45, 1, FR); [kt(a, b, 0, .3, D0, 0, renk(K) * .9, 'd.6') for a, b in ((13.1, 14.25), (15.75, 17.05))]; [kt(a, b, .0, 2.45, D0, .16, FR, 'd.45', .01) for a, b in ((14.25, 14.42), (15.58, 15.75))]; kt(14.25, 15.75, 2.28, 2.45, D0, .16, FR, 'd.45', .01); s.pencere(14.42, 15.58, H0, 2.28, 2, FR); s.kol(14.93, 1.05, 1.5, -.02); s.kol(15.07, 1.05, 1.5, -.02); kt(14.42, 15.58, 0, H0, D0, .0, '#8c8378')
    [kt(12.95, 16.35, -.5, .18 * i, 0, 1.15 - .34 * i, '#c7beb1', 'd.6', .012) for i in (1, 2)]; y and [kt(12.95, 16.35, .18 * i - .03, .18 * i + .002, 1.15 - .34 * i - .01, 1.17 - .34 * i, '#b3a99b', 'd.55', .006) for i in (1, 2)]
    kt(12.8, 12.95, 1.5, 1.75, .07, .09, '#eceae4', 'd.5', .004); kt(17.1, 17.4, 2.56, 2.84, .1, .13, '#e9ecef', 'd.4', .006); s.o.birles(Orgu().torna([(.0, 0), (.05, .0), (.055, .14), (.0, .15)], '#e6e6e2', 'd.4', 12 if y else 5, 'z'), don('x', .5), A(17.25, 2.35, .1)); return s
yaz('dk_sari', sari)
def sarikat(ad, f, tohum, F_, P_, B_, durum, boru, taslar, ek):
    """Sarı binanın bir üst katı. F_: Fransız pencereler, P_: pencereler, B_: bordo panolu balkonlar; durum: her balkon için None = açık, renk = camlı"""
    def yap(y):
        s = Kat(y); kt = s.kt; R = random.Random(tohum + f); K = SARI; G = BOS[ad][f - 1]; KR, BR_ = '#d5d8da', '#93283a'
        for a, b, u, v in (G[i] for i in F_):  # boydan kanatlar, beyaz söve, önünde paslanmaz korkuluk
            s.pvc(a, b, u, v, 2 if b - a < 1.5 else 3, K, R, ustcam=.5, cerceve=KREM2, perde=.7); kt(a - .24, b + .24, v + .17, v + .25, 0, .09, KREM2, 'd.6', .012); kt(a - .28, b + .28, -.12, .02, 0, .46, renk(K) * .97, 'd.85', .01)
            X = np.linspace(a - .24, b + .24, 5 if b - a > 1.45 else 4); [s.cb((x, -.42, .47), (x, 1.02, .47), .016, KR, 'm.25', 5) for x in X]; [s.cb((X[0], h, .47), (X[-1], h, .47), .018 if h > 1 else .009, KR, 'm.25', 8 if h > 1 else 5) for h in ((1.02, .82, .62, .42, .22) if y else (1.02, .5))]; [s.cb((x, h, 0), (x, h, .47), .012, KR, 'm.25', 6) for x in (X[0], X[-1]) for h in ((1.02, .6, .22) if y else (1.02,))]
        for P in (G[i] for i in P_): s.pvc(*P, 2, K, R, cerceve=KREM2, perde=.8); kt(P[0] - .22, P[1] + .22, P[3] + .17, P[3] + .24, 0, .08, KREM2, 'd.6', .012)
        for j, (a, b, u, v) in enumerate(G[i] for i in B_):
            cam = durum[f - 1][j]
            if cam and cam[0] == '#': s.camli(a, b, u, v, 5, K, cam, 'd.06')
            else: s.acik(a, b, u, v, K, R, renkk='#e9e7e1')
            if cam == 'yarim': w = (b - a) / 5; [kt(a + w * i, a + w * (i + 1), 1.0, v, -.09, -.075, renk('#6f93ad') * (.9 + .1 * i), 'd.06') for i in range(2)]; [kt(a + w * i - .012, a + w * i + .012, .04, v, -.1, -.06, '#c4c7c8', 'm.4') for i in (0, 1, 2)]
            kt(a - .06, b + .06, -.14, .03, 0, .44, renk(K) * .97, 'd.85', .01); X = np.linspace(a, b, 5); [s.cb((x, -.45, .45), (x, 1.02, .45), .017, KR, 'm.25', 5) for x in X]; s.cb((a, 1.02, .45), (b, 1.02, .45), .02, KR, 'm.25', 8)
            for x0, x1 in zip(X, X[1:]): kt(x0 + .04, x1 - .04, .16, .9, .425, .44, renk(BR_) * R.uniform(.92, 1.06), 'd.4', .004)
            for x in (a, b): kt(x - .008, x + .008, .16, .9, .04, .42, renk(BR_) * .9, 'd.4'); s.cb((x, 1.02, 0), (x, 1.02, .45), .014, KR, 'm.25', 6)
            N = 7 if y else 1; [kt(a - .14 - (.09 if i % 2 else 0), a - .02, 2.95 * i / N + .008, 2.95 * (i + 1) / N - .008, 0, .035, KREM2, 'd.8') for i in range(N)]
        N = 8 if y else 1  # köşe taşları
        for i in range(N):
            e = .16 if i % 2 and y else 0; p, q = 2.95 * i / N + .01, 2.95 * (i + 1) / N - .01
            for x, sag in taslar: kt(x - (.3 + e if sag else 0), x + (0 if sag else .3 + e), p, q, 0, .045, KREM2, 'd.8')
        for x in boru: s.cb((x, 0, .08), (x, 2.95, .08), .05, '#c9cccb', 'd.4', 12); [kt(x - .06, x + .06, h, h + .03, 0, .13, '#a9adb0', 'm.4', .004) for h in (.6, 2.1)]
        ek(s, f, R); return s
    return yap
def sariek(s, f, R):
    kt = s.kt; s.doku(7, 9.8, R, SARI, 4)
    if f == 1:  # korkuluktan sarkan bayrak, köşedeki iki yüzlü ışıklı kutu
        bayrakk(s, 11.1, -.08, .72, .475, True); kt(16.75, 16.93, .25, 1.75, .14, .8, '#26282b', 'd.45', .015); [kt(x, x + .006, .33, 1.67, .2, .74, '#c42632', 'd.35') for x in (16.744, 16.93)]; [s.cb((16.84, h, 0), (16.84, h, .2), .02, '#3a3c3e', 'm.5') for h in (.5, 1.5)]
for f in (1, 2, 3): yaz(f'dk_sariust{f}', sarikat('sari', f, 150, (0, 4), (2,), (1, 3), ((None, 'yarim'), ('#25304a', 'yarim'), (None, '#8fa3ad'), ('#9fb0b4', '#2b3238')), (6.55, 13.4), ((0, 0), (17.5, 1)), sariek))

# aynı binanın yan sokağa bakan yüzü; arkasındaki eş binada da kullanılır (altında camlı dükkânlar)
FUME2 = '#5a5d66'
def yan(y):
    s = Kat(y); kt = s.kt; EN, D0, K = 25.0, -.14, SARI; kt(0, EN, 2.5, U, D0, 0, K); kt(0, EN, -.7, .32, D0, .02, FUME2, 'd.7'); G = ((1.3, 7.3), (8.4, 11.6), (12.3, 14.7), (15.3, 17.9), (18.4, 20.9), (21.6, 24.6))
    for a, b in zip([0] + [g[1] for g in G], [g[0] for g in G] + [EN]): kt(a, b, .3, 2.5, D0, 0, K)
    for a, b in G:  # koyu gri kepenk panoları
        kt(a, b, .3, 2.5, D0, -.05, FUME2, 'd.5'); n = max(1, round((b - a) / 1.2)); [kt(a + (b - a) * i / n - .006, a + (b - a) * i / n + .006, .32, 2.48, -.05, -.044, renk(FUME2) * .6, 'd.7') for i in range(1, n) if y]; kt(a, b, 2.44, 2.5, -.05, .02, renk(FUME2) * .85, 'd.5', .006)
    kt(0, .95, 2.45, 2.93, 0, .1, '#c2b8ac', 'd.42', .008); kt(0, .95, 2.93, 2.97, 0, .12, '#9b9084', 'd.5'); s.boru(1.1, .06, 2.95, .08, .05, '#c9cccb'); s.klima(12.0, 1.75); s.klima(21.25, 1.75); kt(.45, .8, 1.25, 1.55, 0, .012, '#e0862f', 'd.5', .004)
    s.boru(11.95, .06, 2.95, .08, .05, '#c9cccb'); s.doku(1, 24, random.Random(3), K, 3); return s
yaz('dk_yan', yan)
def arka(y):
    s = Kat(y); kt = s.kt; EN, D0, K, AL = 25.0, -.14, SARI, '#c9cccb'; kt(0, EN, 2.5, U, D0, 0, K); kt(0, EN, -.9, .14, D0, .02, '#8f8a80', 'd.85'); G = ((.6, 4.6), (5.1, 8.6), (9.1, 12.2), (12.8, 16.4), (17.0, 20.4), (21.0, 24.4))
    for a, b in zip([0] + [g[1] for g in G], [g[0] for g in G] + [EN]): kt(a, b, .1, 2.5, D0, 0, K)
    for i, (a, b) in enumerate(G):
        k = a + .95; s.pencere(a, k, .08, 2.5, 1, AL, (2.1,)); s.kol(k - .12, .9, 1.4, -.02); s.esik(a, k); s.pencere(k, b, .4, 2.5, 3 if b - k > 2.6 else 2, AL, (2.1,)); kt(k, b, .1, .4, D0, 0, K); s.denizlik(k, b + .02, .37, '#d9d3c4'); kt(a - .05, b + .05, 2.5, 2.88, 0, .09, ('#e7e8e6', '#2f7f96', '#e7e8e6', '#3a5a86', '#e7e8e6', '#2f7f96')[i], 'd.45', .01)
    s.klima(8.85, 1.75); s.klima(16.7, 1.75); s.boru(12.5, .06, 2.95, .08, .05, '#c9cccb'); return s
yaz('dk_arka', arka)
for f in (1, 2): yaz(f'dk_yanust{f}', sarikat('yan', f, 170, (0, 5), (2, 3), (1, 4), (('#2f3a40', '#59676d'), ('yarim', '#8fa3ad'), ('#8397a1', '#93a6ae'), ('yarim', '#8b9da6')), (2.55, 12.0, 21.25), ((0, 0),), lambda s, f, R: s.doku(5, 8, R, SARI, 5)))

# ---------------- kaldırımdaki eşyalar
def dondurma(y):  # dondurma dolabı; ön yüzün resmi oyunda
    s = Kat(y); s.kt(-.75, .75, .1, .86, -.32, .32, '#f1efec', 'd.35', .02); s.kt(-.78, .78, .86, .93, -.35, .35, '#c1272d', 'd.35', .015); [s.kt(a, b, .93, .945, -.3, .3, '#2c3840', 'd.05', .004) for a, b in ((-.72, -.01), (.01, .72))]; s.kt(-.74, .74, .06, .1, -.3, .3, '#3a3c3e', 'd.6'); [s.o.birles(Orgu().torna([(.0, -.015), (.035, -.015), (.035, .015), (.0, .015)], '#2a2a2a', 'd.6', 10 if y else 5, 'x'), np.eye(3), A(x, .035, z)) for x in (-.62, .62) for z in (-.22, .22)]; y and [s.kt(.752, .757, .16 + i * .035, .175 + i * .035, -.2, .2, '#6d7072', 'd.6') for i in range(9)]; return s
yaz('dk_dondurma', dondurma)
def tabure(y):
    s = Kat(y); s.kt(-.16, .16, .43, .47, -.16, .16, '#ffffff', 't.5', .012); [s.cb((a * .19, 0, b * .19), (a * .13, .44, b * .13), .014, '#ffffff', 't.5', 8) for a in (-1, 1) for b in (-1, 1)]; [s.cb((a * .165, .18, -b * .165), (c * .165, .18, d * .165), .009, '#ffffff', 't.5', 6) for a, b, c, d in ((-1, 1, 1, -1), (-1, -1, 1, 1), (-1, 1, -1, 1), (1, 1, 1, 1))]; return s
yaz('dk_tabure', tabure)
def icecek(y):  # camlı içecek dolabı, markasız kırmızı
    s = Kat(y); KR = '#c41f2b'; s.kt(-.36, .36, .06, 1.95, -.33, .22, KR, 'd.35', .02); s.kt(-.36, .36, 1.62, 1.95, .22, .3, KR, 'd.35', .015); s.kt(-.3, .3, .3, 1.58, .22, .226, '#1d2326', 'd.1'); R = random.Random(5); C = ('#c5241f', '#d9692a', '#2f6fb0', '#e8b02e', '#3f8a4a', '#e9e6dc')
    for k in range(5): s.kt(-.29, .29, .32 + k * .25, .335 + k * .25, .222, .24, '#c9ccce', 'm.4'); [s.kt(-.28 + i * .081, -.215 + i * .081, .335 + k * .25, .52 + k * .25 + R.uniform(-.03, .02), .224, .238, C[(k + i // 3) % 6], 'd.3', .008) for i in range(7 if s.y else 0)]
    [s.dogra(*p, .22, .27, '#b81c28', 'd.35') for p in ((-.34, -.29, .28, 1.6), (.29, .34, .28, 1.6), (-.34, .34, .25, .3), (-.34, .34, 1.57, 1.62))]; s.cb((.3, .85, .3), (.3, 1.2, .3), .012, '#d9dbdc', 'm.3'); s.kt(-.34, .34, .06, .24, .2, .24, '#26282a', 'd.6'); s.kt(-.3, .3, 1.7, 1.88, .3, .304, '#f4f1ea', 'd.4', .01); return s
yaz('dk_icecek', icecek)
def ebis(y):  # kalın tekerlekli katlanır elektrikli bisiklet; x boyunca, önü sağda
    s = Kat(y); o = s.o; S_, GR = '#17191b', '#8f9497'; n = 26 if y else 10
    for x in (-.52, .52):
        o.torna([(.2, -.045), (.245, -.05), (.265, -.025), (.27, 0), (.265, .025), (.245, .05), (.2, .045)], '#1c1c1d', 'd.9', n, 'z', (x, .27, 0)); o.torna([(.0, -.04), (.055, -.04), (.055, .04), (.0, .04)], GR, 'm.35', 12 if y else 6, 'z', (x, .27, 0))
        for i in range(5): t = i / 5 * 2 * pi + .3; s.cb((x + math.cos(t) * .05, .27 + math.sin(t) * .05, 0), (x + math.cos(t) * .21, .27 + math.sin(t) * .21, 0), .016, S_, 'm.5', 6)
        for z in (-.075, .075): s.cb((x, .27, z), (x + (-.12 if x > 0 else .18), .58 if x > 0 else .42, z), .015, S_, 'm.45'); o.tup([(x + math.cos(t) * .3, .27 + math.sin(t) * .3, 0) for t in np.linspace(.35, 2.6, 12 if y else 4)], .034, S_, 'd.5', 6, yassi=(.25, 1.5)) if z > 0 else 0
    s.cb((.4, .56, 0), (-.05, .42, 0), .038, S_, 'm.45', 12); s.cb((-.05, .42, 0), (-.34, .42, 0), .03, S_, 'm.45', 10); s.cb((.4, .52, 0), (.27, 1.05, 0), .02, S_, 'm.45', 10); s.cb((.27, 1.05, -.27), (.27, 1.05, .27), .013, S_, 'm.45', 8); [s.cb((.26, 1.05, k * .17), (.24, 1.05, k * .29), .018, '#26282a', 'd.8', 8) for k in (-1, 1)]; s.cb((-.12, .42, 0), (-.27, .84, 0), .017, GR, 'm.4', 8); s.kt(-.42, -.14, .84, .9, -.09, .09, '#1f2022', 'd.7', .025); s.kt(-.02, .3, .43, .53, -.055, .055, '#222427', 'd.5', .02); s.kt(-.78, -.4, .6, .625, -.09, .09, S_, 'm.5', .006); [s.cb((-.72, .61, k), (-.52, .3, k), .008, S_, 'm.5', 6) for k in (-.08, .08)]; o.torna([(.0, -.02), (.05, -.02), (.055, .02), (.0, .02)], '#e9e9e4', 'd.2', 12 if y else 6, 'x', (.385, .74, 0)); o.torna([(.07, -.008), (.085, -.008), (.085, .008), (.07, .008)], GR, 'm.4', 16 if y else 6, 'z', (-.1, .3, .07)); s.cb((-.1, .3, .08), (-.02, .16, .1), .01, GR, 'm.4', 6); s.cb((-.1, .3, -.08), (-.18, .44, -.1), .01, GR, 'm.4', 6); s.cb((-.2, .3, .1), (-.3, .0, .2), .009, GR, 'm.4', 6); return s
yaz('dk_ebis', ebis)

print({o.name: ucgen([o]) for o in obs}); AZ or disa('cadde', obs, True)
if '--resim' in sys.argv:
    d = sys.argv[sys.argv.index('--resim') + 1]; g = {o.name: o for o in obs}
    for ad, l, goz, bak in RESIM: (not AZ or ad in AZ) and goruntu(os.path.join(d, ad + '.png'), [g[k] for k in l], goz, bak, en=1200, boy=640, mercek=30)
